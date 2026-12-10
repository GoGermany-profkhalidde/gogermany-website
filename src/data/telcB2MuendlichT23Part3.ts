import type { TelcB2MuendlichT23Topic } from '../types/telcB2MuendlichT23';
import { TELC_B2_MUENDLICH_T2_INSTRUCTION_DE } from '../utils/telcB2MuendlichT23Logic';

export const TELC_B2_MUENDLICH_T23_PART3: TelcB2MuendlichT23Topic[] = [
  {
    id: 'b2-muendlich-t23-25',
    number: 25,
    numberLabel: '25',
    title: 'Zweisprachigkeit bei Kindern',
    titleAr: 'ثنائية اللغة لدى الأطفال',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Weltweit wächst heute die Mehrheit der Menschen mit mehr als einer Sprache auf. Die Beweggründe für eine zwei- oder mehrsprachige Erziehung sind dabei sehr unterschiedlich: Viele Familien leben in mehrsprachigen Regionen, andere geben neben der jeweiligen Landessprache auch die Herkunftssprache der Eltern oder Großeltern weiter. Sogar eine Erziehung in einer Fremdsprache kann gelingen, sofern die Eltern sie sicher beherrschen und im Alltag selbstverständlich verwenden. Wer mit seinen Kindern die eigene Muttersprache spricht, stärkt zugleich die kulturelle Identität und eröffnet ihnen spätere Chancen in Schule, Beruf und auf Reisen.',
        'Darüber hinaus fördert Mehrsprachigkeit nicht nur kommunikative oder berufliche Fähigkeiten, sondern prägt auch den Blick auf die Welt. Fachleute betonen, dass mehrsprachige Kinder anderen Kulturen häufig offener und toleranter begegnen. Während man früher befürchtete, eine doppelte Sprachentwicklung könne Kinder überfordern oder hemmen, sind heute die kognitiven Vorteile wissenschaftlich gut belegt: Kinder trennen die Sprachen zuverlässig und bauen in beiden getrennte Kompetenzen auf.',
        'Die sogenannte Critical-Period-Hypothese nimmt an, dass Kinder neue Sprachen besonders leicht und nachhaltig erwerben. Zwar halten Sprachforscher wie François Grosjean dagegen, dass Mehrsprachigkeit in jedem Lebensalter erreichbar bleibt und Erwachsene häufig lediglich einen Akzent behalten. Dennoch bleibt ein klarer Unterschied bestehen: Erwachsene müssen Grammatik und Wortschatz meist bewusst pauken, während Kinder beides spielerisch und intuitiv aufnehmen.',
      ],
    },
    teil3: {
      titleDe: 'Spiele-Messe im Kulturzentrum mitplanen',
      titleAr: 'المشاركة في تخطيط معرض للألعاب في المركز الثقافي',
      promptDe:
        'In einem Kulturzentrum Ihrer Stadt ist eine Spiele-Messe geplant und Sie sollen bei der Vorbereitung mithelfen. Überlegen Sie gemeinsam, welche Aufgaben Sie übernehmen können – denken Sie dabei zum Beispiel an Informationsmaterial, Plakate und passende Programmpunkte.',
    },
    help: {
      proArguments: [
        {
          de: 'Mehrsprachige Kinder entwickeln ein besseres Sprachgefühl, mehr Offenheit gegenüber anderen Kulturen und starke Vorteile im späteren Beruf.',
          ar: 'يكتسب الأطفال متعددو اللغات حساً لغوياً أقوى وانفتاحاً أكبر على الثقافات الأخرى ومزايا مهمة في حياتهم المهنية لاحقاً.',
        },
        {
          de: 'Das Sprechen der Familiensprache hält die emotionale Bindung zu Großeltern und zur eigenen kulturellen Herkunft lebendig.',
          ar: 'التحدث بلغة الأسرة يحافظ على الروابط العاطفية مع الأجداد والهوية الثقافية الأصلية.',
        },
        {
          de: 'Im Kindesalter gelingt der Spracherwerb intuitiv und akzentfrei, ohne dass Vokabeln und Grammatik mühsam auswendig gelernt werden müssen.',
          ar: 'في سن الطفولة يتم اكتساب اللغة بشكل فطري ومن دون لهجة ثقيلة، من دون الحاجة لحفظ المفردات والقواعد بصعوبة.',
        },
      ],
      contraArguments: [
        {
          de: 'Wenn Eltern Sprachen im Alltag inkonsequent mischen, kann sich der Wortschatz in beiden Sprachen anfangs etwas langsamer aufbauen.',
          ar: 'إذا خلط الوالدان اللغتين بشكل غير منتظم في الحياة اليومية، فقد يتطور المخزون اللغوي في البداية بوتيرة أبطأ.',
        },
        {
          de: 'Ohne gezielte Unterstützung durch Bücher, Kurse oder Kontakte droht die schwächere Sprache beim Schuleintritt wieder verloren zu gehen.',
          ar: 'من دون دعم مستمر عبر الكتب أو الدورات أو التواصل، قد تضعف اللغة الثانوية عند دخول المدرسة.',
        },
        {
          de: 'Fremdsprachliche Erziehung durch Eltern, die die Sprache selbst nicht sicher beherrschen, kann Fehler verfestigen und Stress erzeugen.',
          ar: 'التربية بلغة أجنبية لا يتقنها الوالدان جيداً قد ترسّخ الأخطاء وتسبب توتراً داخل الأسرة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Überzeugung nach ist Zweisprachigkeit ein großes Geschenk, solange jedes Elternteil konsequent bei seiner stärksten Sprache bleibt.',
          ar: 'بحسب قناعتي، فإن ثنائية اللغة هدية عظيمة ما دام كل والد يلتزم بثبات بلغته الأقوى.',
        },
        {
          de: 'Aus eigener Erfahrung weiß ich, wie wertvoll es ist, schon früh zwischen zwei Sprachen wechseln zu können.',
          ar: 'أعرف من تجربتي الشخصية مدى قيمة القدرة على التنقل بين لغتين منذ سن مبكرة.',
        },
        {
          de: 'Entscheidend ist jedoch, dass das Kind Freude am Sprechen behält und keinen Leistungsdruck erlebt.',
          ar: 'الأهم مع ذلك هو أن يحتفظ الطفل بمتعة التحدث ولا يشعر بضغط الأداء.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir gestalten auffällige Poster und mehrsprachige Flyer für Schulen, Bibliotheken und Familienzentren.',
          ar: 'نصمم ملصقات لافتة ومنشورات متعددة اللغات للمدارس والمكتبات ومراكز الأسرة.',
        },
        {
          de: 'Wir richten verschiedene Spielestationen nach Altersgruppen ein – von Brettspielen bis zu kreativen Teamspielen.',
          ar: 'نجهز محطات ألعاب متنوعة حسب الفئات العمرية، من ألعاب الطاولة إلى الألعاب الجماعية الإبداعية.',
        },
        {
          de: 'Wir organisieren freiwillige Erklärhelfer, eine kleine Cafeteria und ein Abschluss-Turnier mit kleinen Preisen.',
          ar: 'ننظم متطوعين لشرح القواعد ومقهى صغيراً وبطولة ختامية بجوائز رمزية.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-26',
    number: 26,
    numberLabel: '26',
    title: 'Sollen Schönheitsoperationen bei Minderjährigen verboten werden?',
    titleAr: 'هل ينبغي حظر عمليات التجميل للقاصرين؟',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Immer wieder fordern Politikerinnen und Politiker ein gesetzliches Verbot medizinisch nicht notwendiger Schönheitsoperationen bei Jugendlichen unter achtzehn Jahren. Sie argumentieren, dass solche Eingriffe bei Minderjährigen einer Körperverletzung gleichkommen und besonders hohe gesundheitliche Risiken bergen, da sich der Körper noch im Wachstum befindet.',
        'Ausnahmen sollen allerdings dort gelten, wo eine Operation medizinisch oder psychisch zwingend geboten ist – etwa nach schweren Verbrennungen oder Unfällen im Gesicht. Kritiker eines pauschalen Verbots wenden jedoch ein, dass sich seelisches Leid und ästhetische Wünsche kaum sauber voneinander trennen lassen. Wo beginnt die Strafbarkeit: bei abstehenden Ohren, einem auffälligen Muttermal oder einer Brustverkleinerung?',
        'Zudem greift ein staatliches Verbot in das Erziehungsrecht der Eltern ein. Befürworter halten dem entgegen, dass der Schutz des Kindes Vorrang habe, weil manche Eltern dem Druck ihrer Kinder nicht standhalten. Gegner betonen hingegen, Gesetze könnten verzerrte Schönheitsideale nicht beseitigen – wichtiger seien schulische Aufklärung, Stärkung des Selbstwertgefühls und verantwortungsbewusste Ärztinnen und Ärzte, die Eltern ehrlich beraten.',
      ],
    },
    teil3: {
      titleDe: 'Kinderbetreuung und Alltagshilfe für eine Familie organisieren',
      titleAr: 'تنظيم رعاية الأطفال ومساعدة الأسرة في المهام اليومية',
      promptDe:
        'Eine befreundete Mutter braucht vorübergehend dringend Unterstützung im Alltag mit ihren Kindern. Planen Sie gemeinsam die Kinderbetreuung: Abholen von der Schule, Hilfe bei Hausaufgaben und Spielzeit, tägliche Aufgaben wie Kochen, Einkaufen und Aufräumen sowie regelmäßige Rückmeldungen an die Mutter.',
    },
    help: {
      proArguments: [
        {
          de: 'Ein Verbot schützt Jugendliche vor gefährlichen Eingriffen, solange Körper und Persönlichkeit noch nicht vollständig ausgereift sind.',
          ar: 'الحظر يحمي المراهقين من التدخلات الخطيرة ما دام الجسم والشخصية لم يكتمل نموهما بعد.',
        },
        {
          de: 'Viele Minderjährige stehen unter dem Druck sozialer Medien und würden vorschnelle Entscheidungen später bereuen.',
          ar: 'يتعرض كثير من القاصرين لضغط وسائل التواصل الاجتماعي وقد يندمون لاحقاً على قرارات متسرعة.',
        },
        {
          de: 'Klare gesetzliche Grenzen entlasten Eltern und schützen Jugendliche vor unseriösen Kliniken mit rein kommerziellen Interessen.',
          ar: 'الحدود القانونية الواضحة تخفف العبء عن الوالدين وتحمي الشباب من العيادات غير الموثوقة ذات الأهداف التجارية فقط.',
        },
      ],
      contraArguments: [
        {
          de: 'In der Praxis ist es extrem schwierig, juristisch eindeutig zwischen rein ästhetischen Wünschen und schwerem psychischem Leid zu unterscheiden.',
          ar: 'من الصعب جداً عملياً التمييز القانوني الدقيق بين الرغبات التجميلية البحتة والمعاناة النفسية الشديدة.',
        },
        {
          de: 'Ein striktes Verbot könnte Betroffene dazu verleiten, riskante Eingriffe im Ausland unter schlechteren Bedingungen durchführen zu lassen.',
          ar: 'قد يدفع الحظر الصارم البعض إلى إجراء عمليات خطيرة في الخارج تحت ظروف أقل أماناً.',
        },
        {
          de: 'Die Verantwortung sollte bei aufgeklärten Eltern, Kinderpsychologen und seriösen Fachärzten bleiben, statt vollständig an Gerichte verlagert zu werden.',
          ar: 'ينبغي أن تبقى المسؤولية بيد الأهل الواعين والأطباء النفسيين والمختصين الموثوقين بدلاً من نقلها بالكامل إلى القضاء.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich bin klar gegen rein kosmetische Operationen bei Minderjährigen, befürworte aber medizinisch geprüfte Ausnahmen.',
          ar: 'أنا ضد العمليات التجميلية البحتة للقاصرين بوضوح، لكنني أؤيد الاستثناءات الطبية المدروسة.',
        },
        {
          de: 'Statt nur auf Verbote zu setzen, sollten Schulen und Familien das Selbstbewusstsein junger Menschen stärken.',
          ar: 'بدلاً من الاكتفاء بالحظر، ينبغي أن تعزز المدارس والأسر ثقة الشباب بأنفسهم.',
        },
        {
          de: 'Eine verpflichtende psychologische Beratung vor jedem Eingriff halte ich für eine sehr sinnvolle Lösung.',
          ar: 'أرى أن الاستشارة النفسية الإلزامية قبل أي تدخل تمثل حلاً منطقياً للغاية.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir teilen die Woche fair auf: Wer holt die Kinder ab, wer hilft bei den Hausaufgaben und wer geht mit ihnen auf den Spielplatz?',
          ar: 'نقسم أيام الأسبوع بشكل عادل: من يصطحب الأطفال من المدرسة، ومن يساعدهم في الواجبات، ومن يلعب معهم؟',
        },
        {
          de: 'Wir erstellen einen einfachen Essens- und Einkaufsplan und kochen größere Portionen zum Aufwärmen vor.',
          ar: 'نضع خطة بسيطة للوجبات والتسوق ونحضر كميات إضافية يسهل تسخينها لاحقاً.',
        },
        {
          de: 'Abends schicken wir der Mutter eine kurze Nachricht über den Tag der Kinder und klären, welche Aufgaben am nächsten Tag anstehen.',
          ar: 'نرسل للأم كل مساء رسالة قصيرة نطمئنها فيها على الأطفال ونتفق على احتياجات اليوم التالي.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-27',
    number: 27,
    numberLabel: '27',
    title: 'Wie lange dürfen Jugendliche abends ausgehen?',
    titleAr: 'إلى أي ساعة يُسمح للمراهقين بالخروج مساءً؟',
    categoryDe: 'Gesellschaft',
    categoryAr: 'المجتمع',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'In vielen Familien sorgt die Frage nach der abendlichen Rückkehrzeit für hitzige Diskussionen. Häufig setzen Eltern für ihre minderjährigen Kinder 22.00 Uhr als feste Grenze und verweisen auf das Jugendschutzgesetz, das für Unter-16-Jährige bei zahlreichen öffentlichen Veranstaltungen diese Zeit vorsieht. Rechtlich regelt das Gesetz jedoch lediglich den Aufenthalt an bestimmten Orten; wie lange Jugendliche generell wegbleiben dürfen, entscheiden letztlich die Eltern.',
        'Viele Jugendliche fordern dagegen, am Wochenende bis 23.00 Uhr oder Mitternacht unterwegs sein zu dürfen. Wenn Eltern frühzeitige Rückkehrzeiten verlangen, geht es ihnen meist nicht nur um rechtliche Vorschriften oder ihre Aufsichtspflicht. Vor allem wollen sie ihre Kinder vor riskanten Situationen, schlechtem Einfluss und Gefahren schützen, die junge Menschen manchmal noch nicht sicher einschätzen können.',
        'Gleichzeitig gehört es zur Erziehung, Jugendlichen Schritt für Schritt Eigenverantwortung zuzutrauen. Das gelingt jedoch nur auf der Grundlage gegenseitigen Vertrauens: Eltern müssen wissen, wo und mit wem ihr Kind unterwegs ist, und sich auf getroffene Absprachen verlassen können. Ein gewisser Vertrauensvorschuss ist daher unverzichtbar, um Schutz und Selbstständigkeit in ein gesundes Gleichgewicht zu bringen.',
      ],
    },
    teil3: {
      titleDe: 'Blutspendeaktion an einer Gesundheitszentrale organisieren',
      titleAr: 'تنظيم حملة للتبرع بالدم في مركز صحي بالمدينة',
      promptDe:
        'An einer Gesundheitszentrale in Ihrer Stadt soll eine Blutspendeaktion stattfinden, und Sie helfen bei der Planung. Überlegen Sie gemeinsam, was Sie vorbereiten können – etwa Informationsmaterial, Plakate, Werbung sowie die Betreuung der Spenderinnen und Spender.',
    },
    help: {
      proArguments: [
        {
          de: 'Klare Ausgehzeiten schützen Jugendliche vor Übermüdung, riskanten nächtlichen Heimwegen und negativen Einflüssen.',
          ar: 'تحديد ساعات العودة الواضحة يحمي المراهقين من الإرهاق ومخاطر العودة ليلاً والتأثيرات السلبية.',
        },
        {
          de: 'Feste Regeln geben Eltern Sicherheit und helfen dabei, ihrer gesetzlichen Fürsorge- und Aufsichtspflicht gerecht zu werden.',
          ar: 'القواعد الواضحة تمنح الأهل شعوراً بالأمان وتساعدهم على الوفاء بمسؤوليتهم التربوية والقانونية.',
        },
        {
          de: 'Altersgerechte Stufen – unter der Woche früher, am Wochenende schrittweise länger – fördern Verlässlichkeit und Reife.',
          ar: 'التدرج حسب العمر — عودة أبكر أيام الدراسة ووقت أطول تدريجياً في عطلة نهاية الأسبوع — يعزز الالتزام والنضج.',
        },
      ],
      contraArguments: [
        {
          de: 'Zu strenge Verbote führen oft zu Streit, Heimlichkeiten oder dazu, dass Jugendliche ihre Eltern anlügen.',
          ar: 'القيود الصارمة جداً تؤدي غالباً إلى خلافات أو تصرفات سرية أو عدم مصارحة الأهل.',
        },
        {
          de: 'Wer nie Vertrauen und eigene Spielräume erhält, lernt nur schwer, selbstständig Grenzen zu setzen und Verantwortung zu tragen.',
          ar: 'من لا يُمنح الثقة ومساحة من الاستقلالية يصعب عليه تعلم ضبط النفس وتحمل المسؤولية.',
        },
        {
          de: 'Starre Uhrzeiten berücksichtigen oft nicht, ob es sich um eine sichere Privatfeier mit Abholung oder um einen Clubbesuch handelt.',
          ar: 'المواعيد الجامدة لا تراعي أحياناً ما إذا كان الأمر يتعلق بحفلة عائلية آمنة مع توصيل أم بسهرة في مكان عام.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Meinung nach sollte die Ausgehzeit vom Alter, der Reife und der Zuverlässigkeit des Jugendlichen abhängen.',
          ar: 'برأيي يجب أن يعتمد وقت السهر على عمر المراهق ونضجه ومدى التزامه بالوعود.',
        },
        {
          de: 'Offene Absprachen und ein vereinbarter sicherer Heimweg funktionieren deutlich besser als blinde Verbote.',
          ar: 'الاتفاقات الصريحة وترتيب طريق عودة آمن أنجح بكثير من المنع الأعمى.',
        },
        {
          de: 'Wenn ein Jugendlicher das Vertrauen einhält, kann man die Zeiten am Wochenende schrittweise lockern.',
          ar: 'عندما يلتزم الشاب بالثقة، يمكن توسيع وقت الخروج في عطلة نهاية الأسبوع تدريجياً.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir entwerfen informative Plakate und digitale Beiträge, die die wichtigsten Voraussetzungen für eine Blutspende verständlich erklären.',
          ar: 'نصمم ملصقات توعوية ومنشورات رقمية تشرح بوضوح أهم شروط التبرع بالدم.',
        },
        {
          de: 'Wir organisieren einen Online-Terminplan, damit keine langen Warteschlangen entstehen, und kümmern uns um Snacks und Getränke für danach.',
          ar: 'ننظم جدول مواعيد عبر الإنترنت لتجنب الازدحام، ونجهز وجبات خفيفة ومشروبات للمتبرعين بعد التبرع.',
        },
        {
          de: 'Wir sprechen lokale Vereine, Universitäten und Betriebe an, um möglichst viele Erstspender zu motivieren.',
          ar: 'نتواصل مع النوادي المحلية والجامعات والشركات لتشجيع أكبر عدد ممكن من المتبرعين الجدد.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-28',
    number: 28,
    numberLabel: '28',
    title: 'Pro und Contra von der Ganztagsschule',
    titleAr: 'إيجابيات وسلبيات المدرسة ذات اليوم الكامل',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Die Wahl der passenden Schulform stellt viele Familien in Deutschland vor eine anspruchsvolle Aufgabe, da das Bildungssystem je nach Bundesland unterschiedlich organisiert ist. Nach der Grundschule stehen verschiedene weiterführende Wege wie Hauptschule, Realschule, Gesamtschule oder Gymnasium offen.',
        'Deutlich erkennbar ist jedoch ein landesweiter Ausbau von Ganztagsschulen – sowohl in der Grundschule als auch in den Klassen fünf bis zehn. Besuchten im Jahr 2002 erst rund zehn Prozent der Schülerinnen und Schüler eine Ganztagsschule, kletterte dieser Anteil bis 2014 auf knapp 36 Prozent und erreichte 2016 bereits 42,5 Prozent. Auch Umfragen zeigen breite Zustimmung: Rund 78 Prozent befürworteten 2019 eine weitere Ausweitung. Eine Ganztagsschule umfasst an mindestens drei Tagen pro Woche wenigstens sieben Zeitstunden Betreuung und Unterricht, wobei Konzepte und Elternbeiträge regional stark variieren.',
        'Ob Schülerinnen und Schüler im Ganztagsbetrieb grundsätzlich bessere schulische Ergebnisse erzielen als in der Halbtagsschule, lässt sich nicht pauschal beantworten. Zahlreiche Faktoren – von der pädagogischen Qualität bis zur Familiensituation – beeinflussen den Erfolg. Am Ende hängt die richtige Entscheidung von den individuellen Bedürfnissen des Kindes und seiner Eltern ab.',
      ],
    },
    teil3: {
      titleDe: 'Deutschland-Urlaub für einen Freund aus Amerika planen',
      titleAr: 'تخطيط عطلة في ألمانيا لصديق قادم من أمريكا',
      promptDe:
        'Ein Freund reist aus Amerika nach Deutschland, um hier Urlaub zu machen. Überlegen Sie gemeinsam, wie Sie ihn unterstützen und welche Reiseroute, Unterkünfte, Sehenswürdigkeiten und praktischen Tipps Sie für ihn vorbereiten können.',
    },
    help: {
      proArguments: [
        {
          de: 'Ganztagsschulen erleichtern berufstätigen Eltern die Vereinbarkeit von Familie und Beruf erheblich.',
          ar: 'تسهل المدارس ذات اليوم الكامل على الوالدين العاملين التوفيق بين الأسرة والعمل بشكل كبير.',
        },
        {
          de: 'Hausaufgabenbetreuung, Förderkurse und Arbeitsgemeinschaften vor Ort verbessern die Chancengleichheit für Kinder aus verschiedenen Elternhäusern.',
          ar: 'متابعة الواجبات ودورات الدعم والأنشطة المدرسية تعزز تكافؤ الفرص بين الأطفال من مختلف الخلفيات الأسرية.',
        },
        {
          de: 'Gemeinsame Mahlzeiten, Sport und kreative Angebote am Nachmittag stärken das soziale Miteinander.',
          ar: 'الوجبات المشتركة والرياضة والأنشطة الإبداعية بعد الظهر تقوّي الروابط الاجتماعية بين الطلاب.',
        },
      ],
      contraArguments: [
        {
          de: 'Ein langer Schultag lässt Kindern weniger freie Zeit für Familie, eigene Hobbys, Vereine oder einfach zum Ausruhen.',
          ar: 'اليوم الدراسي الطويل يترك للأطفال وقتاً أقل للأسرة والهوايات الخاصة والنوادي أو للراحة.',
        },
        {
          de: 'Nicht jede Schule verfügt über genügend qualifiziertes Personal, gute Räume und gesunde Mittagsverpflegung.',
          ar: 'لا تمتلك كل مدرسة كوادر مؤهلة كافية أو غرفاً مناسبة أو وجبات غداء صحية.',
        },
        {
          de: 'Für manche Kinder ist ganztägiger Lärm in großen Gruppen ermüdend und belastet ihre Konzentration.',
          ar: 'بالنسبة لبعض الأطفال، فإن الضجيج طوال اليوم في مجموعات كبيرة أمر مرهق ويؤثر في تركيزهم.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich halte freiwillige Ganztagsangebote mit guter pädagogischer Ausstattung für die beste Lösung.',
          ar: 'أرى أن برامج اليوم الكامل الاختيارية ذات التجهيز التربوي الجيد هي أفضل حل.',
        },
        {
          de: 'Wichtig ist, dass der Nachmittag nicht nur aus trockenem Unterricht besteht, sondern Raum für Spiel, Sport und Erholung lässt.',
          ar: 'من المهم ألا يقتصر وقت بعد الظهر على دروس جافة، بل يترك مساحة للعب والرياضة والراحة.',
        },
        {
          de: 'Letztlich muss jede Familie selbst prüfen, was am besten zum Charakter und Rhythmus des Kindes passt.',
          ar: 'في النهاية يجب على كل أسرة أن تختار ما يناسب شخصية الطفل وإيقاعه اليومي.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir fragen unseren Freund nach seinen Interessen und stellen eine abwechslungsreiche Route aus Großstadt, Natur und historischen Orten zusammen.',
          ar: 'نسأل صديقنا عن اهتماماته ونعد له مساراً متنوعاً يجمع بين المدن الكبرى والطبيعة والأماكن التاريخية.',
        },
        {
          de: 'Wir helfen ihm bei Bahnverbindungen, dem Deutschlandticket, Unterkünften und wichtigen Alltagsregeln wie Öffnungszeiten oder Bargeld.',
          ar: 'نساعده في حجوزات القطارات وتذكرة ألمانيا والسكن ونصائح يومية مثل أوقات العمل والدفع النقدي.',
        },
        {
          de: 'Wir holen ihn am Flughafen ab, verbringen die ersten Tage gemeinsam mit ihm und laden ihn zu einem typisch deutschen Abendessen ein.',
          ar: 'نستقبله في المطار ونقضي معه الأيام الأولى وندعوه إلى عشاء ألماني تقليدي.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-29',
    number: 29,
    numberLabel: '29',
    title: 'Spielen für die Karriere',
    titleAr: 'اللعب من أجل المسيرة المهنية',
    categoryDe: 'Arbeit & Wirtschaft',
    categoryAr: 'العمل والاقتصاد',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Eine verlustreiche Fluggesellschaft retten, Streckenlizenzen sichern und mit begrenztem Budget neue oder gebrauchte Maschinen finanzieren – vor genau solchen Entscheidungen stehen junge Nachwuchskräfte in modernen Wirtschaftssimulationen. Wer sich verkalkuliert, verliert Marktanteile und sieht am Ende das rote Warnsignal. Der große Vorteil: Das gesamte Szenario findet gefahrlos am Computer statt.',
        'Auf dem Schulungscampus von Lufthansa trainieren angehende Führungskräfte beispielsweise stundenlang mit dem Lernspiel „Airline Company“, statt sich ausschließlich durch dicke Ordner und Vorträge zu arbeiten. Sie planen Routen, stellen Flotten zusammen, schulen Teams und starten Werbekampagnen. Da Flughäfen und technische Kennzahlen realitätsnah abgebildet sind, gewinnen junge Beschäftigte rasch ein Verständnis für komplexe Unternehmenszusammenhänge.',
        'Studien bestätigen, dass gemeinsames spielerisches Lernen motivierender ist und Wissen nachhaltiger verankert als traditionelle Seminare. Für die Generation der „Digital Natives“ zählen moderne Weiterbildungsangebote zudem zu den wichtigsten Kriterien bei der Wahl des Arbeitgebers. Allerdings schrecken die hohen Entwicklungskosten viele Firmen ab: Ein maßgeschneidertes Lernspiel kostet oft mindestens das Doppelte eines herkömmlichen E-Learning-Programms.',
      ],
    },
    teil3: {
      titleDe: 'Ausstellung „Weltreise“ im Rathaus mitplanen',
      titleAr: 'المشاركة في تخطيط معرض «رحلة حول العالم» في مبنى البلدية',
      promptDe:
        'Im Rathaus Ihrer Stadt soll eine Ausstellung mit dem Titel „Weltreise“ organisiert werden, und Sie unterstützen das Planungsteam. Überlegen Sie gemeinsam, wie Sie die Ausstellung gestalten und bewerben können – zum Beispiel mit Informationsmaterial, Postern und interaktiven Stationen.',
    },
    help: {
      proArguments: [
        {
          de: 'Simulationen erlauben es, komplexe wirtschaftliche Entscheidungen risikofrei auszuprobieren und direkt aus Fehlern zu lernen.',
          ar: 'تتيح المحاكاة تجربة قرارات اقتصادية معقدة من دون مخاطرة والتعلم المباشر من الأخطاء.',
        },
        {
          de: 'Spielerisches Lernen steigert Motivation, Teamgeist und Merkfähigkeit deutlich stärker als reine Frontalvorträge.',
          ar: 'التعلم باللعب يرفع الدافعية وروح الفريق والقدرة على التذكر بدرجة أكبر بكثير من المحاضرات التقليدية.',
        },
        {
          de: 'Innovative Schulungsformate machen Unternehmen für junge Fachkräfte als Arbeitgeber wesentlich attraktiver.',
          ar: 'أساليب التدريب المبتكرة تجعل الشركات أكثر جاذبية للكفاءات الشابة.',
        },
      ],
      contraArguments: [
        {
          de: 'Die Entwicklung individueller Lernspiele ist sehr teuer und für kleinere oder mittlere Betriebe kaum finanzierbar.',
          ar: 'تطوير ألعاب تعليمية مخصصة مكلف جداً ويصعب على الشركات الصغيرة والمتوسطة تحمله.',
        },
        {
          de: 'Computersimulationen bilden die Realität vereinfacht ab und können persönliche Führungserfahrung sowie echte Kundengespräche nicht vollständig ersetzen.',
          ar: 'المحاكاة الحاسوبية تبسّط الواقع ولا يمكنها أن تحل بالكامل محل الخبرة القيادية الحقيقية والتعامل المباشر مع العملاء.',
        },
        {
          de: 'Nicht alle Altersgruppen oder Lerntypen fühlen sich in spielerischen Wettbewerben gleichermaßen wohl.',
          ar: 'ليست جميع الفئات العمرية أو أنماط التعلم تشعر بالراحة نفسها في المسابقات والألعاب الرقمية.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde Simulationen in der beruflichen Weiterbildung äußerst sinnvoll, wenn sie durch anschließende Auswertungsgespräche ergänzt werden.',
          ar: 'أرى أن المحاكاة في التدريب المهني مفيدة للغاية إذا تلتها جلسات تحليل ومناقشة.',
        },
        {
          de: 'Besonders für den Berufseinstieg ist „Learning by Doing“ am Bildschirm eine hervorragende Brücke zwischen Theorie und Praxis.',
          ar: 'بالنسبة لبداية الحياة المهنية خصوصاً، يمثل التعلم بالتجربة على الشاشة جسراً ممتازاً بين النظرية والتطبيق.',
        },
        {
          de: 'Für kleinere Firmen könnten standardisierte oder branchenweite Lernspiele eine bezahlbare Alternative sein.',
          ar: 'للشركات الأصغر يمكن أن تكون الألعاب التعليمية القياسية المشتركة بديلاً ميسور التكلفة.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir gliedern die Ausstellung nach Kontinenten mit ausdrucksstarken Fotos, kurzen Länderprofilen und kleinen Hörstationen.',
          ar: 'نوزع المعرض حسب القارات مع صور معبرة وبطاقات تعريفية قصيرة ومحطات صوتية.',
        },
        {
          de: 'Wir gestalten auffällige Poster im Weltkarten-Design und verteilen Infoflyer in Schulen, Volkshochschulen und Cafés.',
          ar: 'نصمم ملصقات جذابة بطابع خريطة العالم ونوزع منشورات في المدارس ومعاهد الكبار والمقاهي.',
        },
        {
          de: 'Für Familien bieten wir ein kleines Weltreise-Quiz und am Eröffnungstag internationale Musik sowie kulinarische Kostproben an.',
          ar: 'نقدم للعائلات مسابقة «رحلة حول العالم» وفي يوم الافتتاح موسيقى عالمية وعينات من أطعمة متنوعة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-30',
    number: 30,
    numberLabel: '30',
    title: 'Praktische Lerntipps',
    titleAr: 'نصائح عملية للتعلم',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Wissenschaftliche Untersuchungen zeigen, dass wir Inhalte wesentlich besser behalten, wenn beim Lernen mehrere Sinne gleichzeitig angesprochen werden – also durch Lesen, Sehen, Hören, Sprechen und aktives Anwenden. Durchschnittswerte verdeutlichen diesen Effekt: Während beim reinen Hören etwa 20 Prozent und beim Sehen rund 30 Prozent im Gedächtnis bleiben, steigt die Quote bei Hören plus Sehen auf 50 Prozent, mit zusätzlichem Erklären auf 70 Prozent und beim eigenen praktischen Tun sogar auf 90 Prozent.',
        'Hilfreich ist es daher, neuen Stoff in eigenen Worten zusammenzufassen, Diagramme oder Skizzen zu zeichnen und bei Vorträgen Stichpunkte mitzuschreiben. Auch moderates Weiterüben eines bereits verstandenen Themas festigt das Langzeitgedächtnis. Dennoch lohnt sich maßloses Überlernen nicht: Ab einem gewissen Punkt bringt zusätzlicher Zeitaufwand kaum noch besseren Erfolg.',
        'Der wichtigste Schlüssel für dauerhaftes Wissen bleibt regelmäßiges Wiederholen in wachsenden Zeitabständen – idealerweise unterstützt durch einen persönlichen Wiederholungskalender. Ebenso spielen gutes Zeitmanagement, eine ruhige Lernumgebung und die Beachtung des eigenen Biorhythmus eine große Rolle, damit Gelerntes zuverlässig abrufbar bleibt.',
      ],
    },
    teil3: {
      titleDe: 'Überraschungshochzeit für einen gemeinsamen Freund planen',
      titleAr: 'تخطيط مفاجأة لحفل زفاف صديق مشترك',
      promptDe:
        'Ein gemeinsamer Freund heiratet bald und Sie möchten für ihn eine besondere Überraschung zur Hochzeit planen. Überlegen Sie gemeinsam kreative Überraschungsideen, klären Sie die Organisation und machen Sie einander konkrete Vorschläge.',
    },
    help: {
      proArguments: [
        {
          de: 'Mehrkanaliges Lernen verbindet verschiedene Gedächtnisspuren und macht selbst schwierige Inhalte deutlich leichter abrufbar.',
          ar: 'التعلم متعدد الحواس يربط مسارات الذاكرة المختلفة ويجعل استرجاع المعلومات الصعبة أسهل بكثير.',
        },
        {
          de: 'Gezielte Wiederholungen in wachsenden Abständen verhindern das schnelle Vergessen vor wichtigen Prüfungen.',
          ar: 'المراجعة المنتظمة على فترات متباعدة تمنع النسيان السريع قبل الامتحانات المهمة.',
        },
        {
          de: 'Das eigene Erklären oder Visualisieren zeigt sofort, ob man ein Thema wirklich verstanden hat.',
          ar: 'الشرح بكلماتك الخاصة أو رسم المخططات يكشف فوراً ما إذا كنت قد فهمت الموضوع حقاً.',
        },
      ],
      contraArguments: [
        {
          de: 'Aufwendige Diagramme, Karteikarten und Wiederholungspläne kosten Zeit, die unter starkem Termindruck oft knapp ist.',
          ar: 'إعداد المخططات وبطاقات المراجعة والجداول يستغرق وقتاً قد يكون محدوداً عند ضغط المواعيد.',
        },
        {
          de: 'Da jeder Mensch einen eigenen Lerntyp hat, passen starre Tipps nicht für alle Lernenden gleich gut.',
          ar: 'لأن لكل شخص نمط تعلم خاصاً به، فإن النصائح الجامدة لا تناسب جميع المتعلمين بالقدر نفسه.',
        },
        {
          de: 'Wer zu viele Techniken gleichzeitig ausprobiert, verliert leicht den Fokus auf den eigentlichen Lerninhalt.',
          ar: 'تجربة عدد كبير من أساليب التعلم في وقت واحد قد تشتت التركيز عن المادة الدراسية الأساسية.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Aus meiner eigenen Prüfungsvorbereitung kann ich bestätigen, dass lautes Erklären und aktives Üben am meisten bringen.',
          ar: 'من تجربتي في التحضير للامتحانات أؤكد أن الشرح بصوت عالٍ والتطبيق العملي هما الأكثر فاعلية.',
        },
        {
          de: 'Besonders überzeugend finde ich den Hinweis, das Überlernen nicht zu übertreiben und rechtzeitig Pausen einzulegen.',
          ar: 'أجد النصيحة بعدم المبالغة في الحفظ المفرط وأخذ فترات راحة في وقتها مقنعة جداً.',
        },
        {
          de: 'Ein einfacher Wochenplan, der zum eigenen Biorhythmus passt, nimmt enorm viel Prüfungsstress.',
          ar: 'وضع خطة أسبوعية بسيطة تناسب الإيقاع اليومي يقلل بدرجة كبيرة من توتر الامتحان.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir drehen heimlich ein emotionales Video mit Glückwünschen von Freunden und Verwandten, die nicht anreisen können.',
          ar: 'نصوّر سراً فيديو مؤثراً يضم تهاني الأصدقاء والأقارب الذين لم يتمكنوا من الحضور.',
        },
        {
          de: 'Wir gestalten ein hochwertiges Erinnerungs-Fotobuch oder organisieren einen Überraschungsauftritt mit Live-Musik.',
          ar: 'نصمم ألبوم صور تذكارياً فاخراً أو ننظم فقرة موسيقية حية مفاجئة خلال الحفل.',
        },
        {
          de: 'Wir stimmen den genauen Zeitpunkt diskret mit der Familie und dem Veranstalter ab und teilen Budget sowie Aufgaben fair auf.',
          ar: 'ننسق التوقيت الدقيق بسرية مع العائلة ومنظم الحفل ونوزع الميزانية والمهام بشكل عادل.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-31',
    number: 31,
    numberLabel: '31',
    title: 'Darf man behalten, was man findet?',
    titleAr: 'هل يجوز الاحتفاظ بما نجده؟',
    categoryDe: 'Gesellschaft',
    categoryAr: 'المجتمع',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Eine verlorene Geldbörse, ein Schmuckstück oder gar ein gewinnender Lottoschein auf der Straße – wie verhält man sich in einer solchen Situation richtig? Während viele Menschen Wertgegenstände selbstverständlich im Fundbüro abgeben, handeln andere nach dem alten Spruch, der Finder dürfe alles behalten. Rechtlich ist diese Haltung jedoch falsch und kann gravierende Folgen haben.',
        'Ein bekanntes Beispiel aus Deutschland zeigt die Strenge des Gesetzes: Ein Paar fand einen Lottoschein im Wert von 30.000 Euro, löste ihn ein und gab bereits die Hälfte des Geldes aus. Ein Gericht verurteilte die beiden zu einer Haftstrafe und verpflichtete sie, der ursprünglichen Käuferin die verbliebenen 15.000 Euro zu erstatten. In fast allen Ländern müssen Finder zumutbare Schritte unternehmen, um den rechtmäßigen Eigentümer zu ermitteln; als Anerkennung steht ihnen häufig ein gesetzlicher Finderlohn zu.',
        'Bei Kleinstbeträgen wie einer einzelnen Euro-Münze gilt zwar praktisch etwas anderes, doch grundsätzlich darf man eine Fundsache erst dann behalten, wenn trotz ordnungsgemäßer Meldung kein Eigentümer ausfindig gemacht werden konnte. Der beste Anspruch liegt stets beim Verlierer – doch zwischen Gesetz und gelebter Ehrlichkeit im Alltag klafft manchmal eine Lücke.',
      ],
    },
    teil3: {
      titleDe: 'Aufmunterungsplan für einen Freund im Krankenhaus',
      titleAr: 'خطة أسبوعية لإدخال السرور على صديق في المستشفى',
      promptDe:
        'Ihr gemeinsamer Freund Valentin hat sich das Bein gebrochen und muss noch eine ganze Woche im Krankenhaus bleiben. Da er nicht aufstehen darf, langweilt er sich sehr. Entwickeln Sie gemeinsam einen abwechslungsreichen Plan für die ganze Woche, um ihn aufzumuntern.',
    },
    help: {
      proArguments: [
        {
          de: 'Ehrliches Abgeben von Fundsachen stärkt das gegenseitige Vertrauen in der Gesellschaft und bewahrt den Verlierer vor großem Schaden.',
          ar: 'تسليم المفقودات بأمانة يعزز الثقة المتبادلة في المجتمع ويحمي صاحبها من خسارة كبيرة.',
        },
        {
          de: 'Klare Gesetze und ein fairer Finderlohn belohnen korrektes Verhalten und verhindern Fundunterschlagung.',
          ar: 'القوانين الواضحة والمكافأة العادلة للواجد تشجع السلوك النزيه وتمنع الاستيلاء غير المشروع.',
        },
        {
          de: 'Wer selbst schon einmal wichtige Dokumente oder Geld verloren hat, weiß die Erleichterung durch einen ehrlichen Finder zutiefst zu schätzen.',
          ar: 'كل من فقد وثائق مهمة أو مالاً يعرف تماماً حجم الارتياح عندما يعيدها شخص أمين.',
        },
      ],
      contraArguments: [
        {
          de: 'Manche Menschen empfinden den Weg zum Fundbüro und den Papierkram bei kleineren Beträgen als zu umständlich.',
          ar: 'يرى البعض أن الذهاب إلى مكتب المفقودات وإنجاز الإجراءات للمبالغ الصغيرة أمر معقد ومضيعة للوقت.',
        },
        {
          de: 'In wirtschaftlich schwierigen Situationen ist die Versuchung groß, anonymes Bargeld ohne Ausweis einfach einzustecken.',
          ar: 'في الظروف الاقتصادية الصعبة قد يكون الإغراء كبيراً للاحتفاظ بالنقود التي لا تحمل بطاقة هوية.',
        },
        {
          de: 'Einige zweifeln daran, ob abgegebene Gegenstände tatsächlich immer ihren ursprünglichen Besitzer erreichen.',
          ar: 'يشك البعض في أن الأشياء المسلَّمة تصل فعلاً دائماً إلى أصحابها الحقيقيين.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Für mich ist völlig klar: Wertvolle Fundsachen gehören ohne Zögern ins Fundbüro oder zur Polizei.',
          ar: 'بالنسبة لي الأمر واضح تماماً: المفقودات الثمينة يجب تسليمها دون تردد إلى مكتب المفقودات أو الشرطة.',
        },
        {
          de: 'Man sollte sich immer fragen, wie man selbst behandelt werden möchte, wenn man etwas Wichtiges verliert.',
          ar: 'ينبغي دائماً أن نسأل أنفسنا كيف نود أن يُعاملنا الآخرون لو فقدنا شيئاً مهماً.',
        },
        {
          de: 'Neben der gesetzlichen Pflicht spielt vor allem das eigene Gewissen eine entscheidende Rolle.',
          ar: 'إلى جانب الواجب القانوني، يلعب الضمير الشخصي دوراً حاسماً في هذه المواقف.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir koordinieren einen täglichen Besuchsplan, damit Valentin jeden Tag Besuch bekommt, aber nicht von zu vielen Gästen gleichzeitig überfordert wird.',
          ar: 'ننسق جدول زيارات يومياً حتى يزوره أحد الأصدقاء كل يوم من دون إرهاقه بعدد كبير دفعة واحدة.',
        },
        {
          de: 'Wir bringen ihm Abwechslung mit: spannende Bücher, Podcasts, kleine Kartenspiele, ein Tablet mit Filmen und sein Lieblingsessen (falls ärztlich erlaubt).',
          ar: 'نحضر له وسائل تسلية متنوعة: كتباً مشوقة، بودكاست، ألعاب ورق صغيرة، أفلاماً، وطعامه المفضل إن سمح الطبيب.',
        },
        {
          de: 'Wir organisieren einen kurzen Gruppen-Videoanruf mit dem ganzen Freundeskreis und erledigen kleine Alltagsdinge wie Blumen gießen oder Post leeren.',
          ar: 'ننظم مكالمة فيديو جماعية قصيرة مع الأصدقاء، ونهتم بشؤونه المنزلية مثل سقي النباتات وتفقد البريد.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-32',
    number: 32,
    numberLabel: '32',
    title: 'Ist Schulqualität messbar?',
    titleAr: 'هل يمكن قياس جودة المدارس؟',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Vergleichsstudien wie PISA, VERA oder bundesweite Ländervergleiche gehören heute fest zum deutschen Schulalltag. Sie sollen sichtbar machen, wo das Bildungssystem stark ist und wo Handlungsbedarf besteht. In der vierten und neunten Klasse werden regelmäßig Kompetenzen in Deutsch, Mathematik, der ersten Fremdsprache sowie in Biologie, Chemie und Physik auf Basis gemeinsamer Bildungsstandards der Kultusministerkonferenz überprüft. Aus Sicht der Befürworter belegt dies, dass schulische Leistungsfähigkeit durchaus objektiv messbar ist.',
        'Kritiker wenden jedoch ein, dass standardisierte Tests nur einen schmalen Ausschnitt erfassen – nämlich überprüfbare Fachziele. Die eigentliche pädagogische Qualität einer Schule lasse sich kaum in Zahlen pressen. Es bestehe sogar die Gefahr, dass Schulen sich einseitig auf prüfungsrelevante Fächer konzentrieren, während gute Unterrichtskultur und die gezielte Förderung schwächerer Kinder ins Hintertreffen geraten.',
        'Zudem bleiben zentrale Bildungsziele in solchen Rankings meist unsichtbar: Fühlen sich die Kinder an ihrer Schule wohl? Lernen sie Toleranz, Teamgeist, Kreativität und gesellschaftliches Engagement? Daher diskutieren Fachleute intensiv darüber, ob der zunehmende Testdruck Schülerinnen und Schülern wirklich hilft oder eher schadet.',
      ],
    },
    teil3: {
      titleDe: 'Sprachkurs-Exkursion zu einem Museum planen',
      titleAr: 'تخطيط رحلة ثقافية لدورة اللغة إلى متحف',
      promptDe:
        'Sie planen mit Ihrem Sprachkurs eine Exkursion zu einem Museum im deutschsprachigen Raum – zum Beispiel zur Pinakothek der Moderne in München. Einigen Sie sich schnell auf das Ziel und bereiten Sie gemeinsam Anreise, Museumsführung und weitere Aktivitäten am Zielort vor.',
    },
    help: {
      proArguments: [
        {
          de: 'Vergleichstests machen Defizite im Bildungssystem frühzeitig sichtbar und helfen der Politik, gezielt Fördermittel bereitzustellen.',
          ar: 'الاختبارات المقارنة تكشف أوجه القصور في النظام التعليمي مبكراً وتساعد على توجيه الدعم بشكل أدق.',
        },
        {
          de: 'Einheitliche Bildungsstandards schaffen Vergleichbarkeit zwischen Bundesländern und erleichtern faire Abschlüsse.',
          ar: 'المعايير التعليمية الموحدة تحقق القابلية للمقارنة بين الولايات وتدعم عدالة الشهادات.',
        },
        {
          de: 'Objektive Daten liefern Schulen wertvolles Feedback, in welchen Fächern Unterrichtsmethoden verbessert werden können.',
          ar: 'البيانات الموضوعية تمنح المدارس تغذية راجعة مفيدة لمعرفة المواد التي تحتاج إلى تطوير طرق تدريسها.',
        },
      ],
      contraArguments: [
        {
          de: 'Wichtige soziale Fähigkeiten wie Empathie, Kreativität, Teamfähigkeit und Wohlbefinden lassen sich durch Tests kaum messen.',
          ar: 'المهارات الاجتماعية المهمة كالتعاطف والإبداع والعمل الجماعي والشعور بالراحة يصعب قياسها بالاختبارات.',
        },
        {
          de: 'Zu viele Vergleichsarbeiten erzeugen hohen Druck bei Lehrkräften und Schülern und verleiten zum bloßen „Lernen für den Test“.',
          ar: 'كثرة الاختبارات المقارنة تخلق ضغطاً كبيراً على المعلمين والطلاب وتدفع إلى التعلم من أجل الامتحان فقط.',
        },
        {
          de: 'Testergebnisse hängen oft stark vom sozialen Umfeld ab und sagen allein wenig über das Engagement der Schule aus.',
          ar: 'نتائج الاختبارات تتأثر غالباً بالبيئة الاجتماعية ولا تعكس وحدها حجم الجهد التربوي للمدرسة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Ansicht nach sind Leistungstests ein nützliches Werkzeug, aber niemals der einzige Maßstab für eine gute Schule.',
          ar: 'في رأيي أن اختبارات الأداء أداة مفيدة، لكنها ليست أبداً المعيار الوحيد لجودة المدرسة.',
        },
        {
          de: 'Eine wirklich gute Schule zeichnet sich sowohl durch fundiertes Fachwissen als auch durch ein respektvolles Lernklima aus.',
          ar: 'المدرسة الجيدة حقاً تتميز بالمعرفة العلمية المتينة وبمناخ تعليمي يسوده الاحترام في آنٍ واحد.',
        },
        {
          de: 'Deshalb sollten neben Noten auch Rückmeldungen von Eltern, Schülern und unabhängigen Schulbesuchen berücksichtigt werden.',
          ar: 'لذلك ينبغي أخذ آراء الأهل والطلاب والزيارات التقييمية المستقلة في الاعتبار إلى جانب الدرجات.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir einigen uns auf die Pinakothek der Moderne in München und buchen rechtzeitig Gruppentickets sowie eine deutschsprachige Führung auf B2-Niveau.',
          ar: 'نتفق على زيارة متحف «بيناكوتيك الفن الحديث» في ميونخ ونحجز مسبقاً تذاكر جماعية وجولة إرشادية مناسبة لمستوى B2.',
        },
        {
          de: 'Wir prüfen günstige Gruppentickets mit der Bahn und treffen uns morgens gemeinsam am Hauptbahnhof.',
          ar: 'نبحث عن تذاكر قطار جماعية مخفضة ونتفق على نقطة التقاء صباحية في المحطة الرئيسية.',
        },
        {
          de: 'Nach dem Museumsbesuch planen wir einen gemeinsamen Spaziergang durch die Innenstadt und ein Mittagessen, um unsere Eindrücke auf Deutsch auszutauschen.',
          ar: 'بعد زيارة المتحف نخطط لجولة مشتركة في وسط المدينة ووجبة غداء لتبادل الانطباعات باللغة الألمانية.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-33',
    number: 33,
    numberLabel: '33',
    title: 'Sind Klassenfahrten sinnvoll?',
    titleAr: 'هل الرحلات المدرسية مفيدة؟',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Klassenfahrten genießen bei vielen Schülerinnen und Schülern einen hohen Stellenwert, weil sie den Zusammenhalt stärken und neue Perspektiven eröffnen. Außerhalb des gewohnten Klassenzimmers lernen Jugendliche ihre Mitschülerinnen, Mitschüler und auch ihre Lehrkräfte von einer persönlicheren Seite kennen und üben zugleich eigenverantwortliches Handeln. Als sinnvolle Ziele für jüngere Jahrgänge gelten etwa die Nordsee, Köln oder Berlin, während für höhere Klassen auch europäische Länder wie Frankreich oder Spanien infrage kommen.',
        'Wichtig ist jedoch, dass die Kosten im Rahmen bleiben – etwa höchstens rund 500 Euro bei einer Dauer von maximal einer Woche –, damit auch Familien mit kleinerem Budget nicht ausgeschlossen werden. Bei finanziellen Engpässen sollten Schule, Gemeinde oder Fördervereine einspringen. Fernreisen nach Australien oder Südamerika halten viele hingegen für überzogen. Zudem trägt eine gute Mischung aus klarer Tagesstruktur, Sehenswürdigkeiten wie dem Brandenburger Tor oder dem Kölner Dom, Schülerwünschen und Erholungsphasen entscheidend zum Gelingen bei.',
        'Auch pädagogisch werden gemeinsame Fahrten meist positiv bewertet: Bei Stadtrallyes und Besichtigungen erleben Jugendliche Themen hautnah, die sonst nur im Schulbuch stehen. Gleichzeitig verbessern sich oft das Klassenklima und das Verhältnis zwischen Lernenden und Lehrenden – was dem späteren Unterricht direkt zugutekommt.',
      ],
    },
    teil3: {
      titleDe: 'Besuch im Kinderkrankenhaus organisieren',
      titleAr: 'تنظيم زيارة لإسعاد الأطفال في مستشفى الأطفال',
      promptDe:
        'Sie planen gemeinsam einen Besuch in einem Kinderkrankenhaus und möchten den jungen Patientinnen und Patienten eine Freude bereiten. Überlegen Sie, wie der Besuch gestaltet werden kann, was Sie mitbringen und wie Sie den Ablauf mit dem Krankenhaus abstimmen.',
    },
    help: {
      proArguments: [
        {
          de: 'Klassenfahrten fördern Gemeinschaftsgefühl, Toleranz und Freundschaften weit über den regulären Unterricht hinaus.',
          ar: 'تعزز الرحلات المدرسية روح الجماعة والتسامح وتكوين الصداقات خارج إطار الدروس العادية.',
        },
        {
          de: 'Kinder und Jugendliche sammeln Selbstständigkeit und lernen historische Orte oder Natur hautnah kennen.',
          ar: 'يكتسب الأطفال والشباب الاستقلالية ويتعرفون إلى المعالم التاريخية والطبيعة على أرض الواقع.',
        },
        {
          de: 'Ein entspannteres Verhältnis zwischen Lehrkräften und Klasse wirkt sich oft langfristig positiv auf die Lernatmosphäre aus.',
          ar: 'تحسّن العلاقة بين المعلمين والطلاب ينعكس إيجابياً على أجواء التعلم على المدى الطويل.',
        },
      ],
      contraArguments: [
        {
          de: 'Hohe Reisekosten können einkommensschwache Familien unter Druck setzen, wenn keine unbürokratische Förderung existiert.',
          ar: 'قد تشكل تكاليف السفر المرتفعة عبئاً على الأسر ذات الدخل المحدود إذا لم يتوفر دعم مالي ميسّر.',
        },
        {
          de: 'Für manche schüchterne Kinder oder bei Mobbing in der Klasse können mehrtägige Fahrten belastend statt entspannend sein.',
          ar: 'بالنسبة لبعض الأطفال الخجولين أو في حالات التنمر، قد تكون الرحلات لعدة أيام مصدراً للتوتر بدلاً من المتعة.',
        },
        {
          de: 'Lehrkräfte tragen rund um die Uhr eine sehr große Aufsichts- und Haftungsverantwortung.',
          ar: 'يتحمل المعلمون مسؤولية إشراف ومراقبة كبيرة على مدار الساعة طوال الرحلة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Meinung nach sind Klassenfahrten eine wertvolle Bereicherung, solange sie bezahlbar und gut organisiert bleiben.',
          ar: 'برأيي تعد الرحلات المدرسية إثراءً قيّماً ما دامت ميسورة التكلفة ومنظمة جيداً.',
        },
        {
          de: 'Man muss nicht um die halbe Welt fliegen – auch regionale Ziele bieten tolle Erlebnisse und schonen Klima und Geldbeutel.',
          ar: 'لا حاجة للسفر إلى الطرف الآخر من العالم؛ فالوجهات القريبة تمنح تجارب رائعة وتحافظ على المناخ والميزانية.',
        },
        {
          de: 'Besonders wichtig finde ich, dass die Klasse aktiv in die Programmgestaltung einbezogen wird.',
          ar: 'أرى أنه من المهم جداً إشراك الطلاب أنفسهم في اختيار وتخطيط برنامج الرحلة.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Zuerst stimmen wir Termin, Gruppengröße, Hygienevorschriften und passende Altersgruppen mit der Stationsleitung ab.',
          ar: 'ننسق أولاً الموعد وعدد المتطوعين وقواعد النظافة والفئات العمرية مع إدارة القسم في المستشفى.',
        },
        {
          de: 'Wir bereiten ruhige, fröhliche Aktivitäten vor: Vorlesen von Geschichten, Bastelsets, Malbücher, Zaubertricks oder ein kleines Puppentheater.',
          ar: 'نحضر أنشطة هادئة ومبهجة مثل قراءة القصص ومجموعات الأشغال اليدوية والتلوين أو مسرح دمى صغير.',
        },
        {
          de: 'Statt Süßigkeiten (wegen Allergien) bringen wir kleine, hygienisch verpackte Geschenke wie Stifte, Sticker oder Kinderbücher mit.',
          ar: 'بدلاً من الحلويات بسبب الحساسية، نحضر هدايا صغيرة مغلفة بصحية مثل الأقلام والملصقات وكتب الأطفال.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-34',
    number: 34,
    numberLabel: '34',
    title: 'Fernsehen macht Kinder dumm',
    titleAr: 'التلفاز يضر بذكاء الأطفال وتحصيلهم',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Ein übermäßiger Fernsehkonsum in der Kindheit kann langfristige Spuren in der Bildungsbiografie hinterlassen. Langzeitstudien deuten darauf hin, dass Kinder, die täglich sehr viele Stunden vor dem Bildschirm sitzen, später im Schnitt schlechtere Schulabschlüsse erreichen als Gleichaltrige mit geringerer Medienzeit. Auch ein eigener Fernseher im Kinderzimmer sowie ein sehr früher Einstieg in den Medienkonsum hängen laut Forschung häufiger mit Konzentrations- und Lernschwierigkeiten zusammen.',
        'Fachleute weisen zudem auf gesundheitliche Risiken hin: Passives Sitzen vor dem Gerät fördert Bewegungsmangel und kann ungesunde Gewohnheiten begünstigen. Untersuchungen zeigen sogar, dass Kinder mit mehr als drei Stunden täglichem Fernsehen häufiger ohne Schulabschluss blieben, während Kinder mit maßvoller Bildschirmzeit – unabhängig von Intelligenzquotient und sozialer Herkunft – häufiger ein Studium abschlossen.',
        'Gesundheitsorganisationen wie das Deutsche Grüne Kreuz raten daher zu klaren, alltagstauglichen Regeln statt völliger Verbote: Bis zu einer Stunde täglich für Filme oder Spiele gilt als vertretbar. Hausaufgaben sollten niemals neben einem laufenden Fernseher erledigt werden, weil Bild- und Tonreize die Gedächtnisbildung stören; ebenso sollte in der letzten Stunde vor dem Einschlafen auf Bildschirme verzichtet werden.',
      ],
    },
    teil3: {
      titleDe: 'Spendenaktion für Straßenkinder organisieren',
      titleAr: 'تنظيم حملة لجمع التبرعات لأطفال الشوارع',
      promptDe:
        'Sie möchten gemeinsam Geld für Straßenkinder sammeln, da eine Hilfsorganisation in den nächsten drei Monaten ein spezielles Förderprogramm startet. Besprechen Sie Ihre Spendenideen und einigen Sie sich genau darauf, wer welche Aufgaben bis wann übernimmt.',
    },
    help: {
      proArguments: [
        {
          de: 'Feste Bildschirmzeiten schützen Kinder vor Bewegungsmangel, Schlafstörungen und Konzentrationsproblemen in der Schule.',
          ar: 'تحديد أوقات الشاشة يحمي الأطفال من قلة الحركة واضطرابات النوم ومشكلات التركيز الدراسي.',
        },
        {
          de: 'Weniger passiver Konsum schafft Raum für Lesen, kreatives Spielen, Sport und Gespräche in der Familie.',
          ar: 'تقليل المشاهدة السلبية يفسح المجال للقراءة واللعب الإبداعي والرياضة والحوار الأسري.',
        },
        {
          de: 'Ein fernsehfreies Kinderzimmer hilft Eltern dabei, die Medieninhalte im Blick zu behalten und gemeinsam zu besprechen.',
          ar: 'إبقاء غرفة الطفل خالية من التلفاز يساعد الأهل على متابعة المحتوى ومناقشته مع الطفل.',
        },
      ],
      contraArguments: [
        {
          de: 'Die pauschale Aussage „Fernsehen macht dumm“ greift zu kurz, da hochwertige Kinder- und Wissenssendungen sehr lehrreich sein können.',
          ar: 'العبارة المطلقة بأن التلفاز يسبب الغباء مبالغ فيها، فالبرامج التثقيفية الجيدة للأطفال قد تكون مفيدة جداً.',
        },
        {
          de: 'Nicht allein die Bildschirmzeit zählt, sondern auch die Qualität der Sendungen und ob Eltern aktiv mit ihren Kindern sprechen.',
          ar: 'لا يتعلق الأمر بمدة المشاهدة وحدها، بل بجودة البرامج ومشاركة الأهل في مناقشتها مع أطفالهم.',
        },
        {
          de: 'In einer digitalen Welt müssen Kinder früh Medienkompetenz statt bloßer Verbote erlernen.',
          ar: 'في عالم رقمي يحتاج الأطفال إلى تعلم الوعي الإعلامي مبكراً بدلاً من المنع المطلق.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde die Überschrift zwar provokant, aber die Studienergebnisse zeigen deutlich, wie schädlich unkontrollierter Dauerkonsum ist.',
          ar: 'أرى أن العنوان مثير للجدل، لكن نتائج الدراسات تثبت بوضوح ضرر المشاهدة المفرطة غير المنضبطة.',
        },
        {
          de: 'Entscheidend sind klare Regeln: keine Bildschirme bei den Hausaufgaben und mindestens eine Stunde Ruhe vor dem Schlafen.',
          ar: 'الأهم هو وضع قواعد واضحة: لا شاشات أثناء الواجبات وساعة هدوء على الأقل قبل النوم.',
        },
        {
          de: 'Eltern sollten dabei selbst ein gutes Vorbild sein und nicht ständig aufs Smartphone oder den Fernseher schauen.',
          ar: 'يجب أن يكون الأهل قدوة جيدة وألا ينشغلوا هم أنفسهم بالهاتف والتلفاز طوال الوقت.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir organisieren einen Wohltätigkeits-Flohmarkt oder Kuchenverkauf an einem belebten Wochenende in der Schule oder im Stadtteilzentrum.',
          ar: 'ننظم سوقاً خيرياً للأغراض المستعملة أو بيع كعك في عطلة نهاية أسبوع مزدحمة بالمدرسة أو مركز الحي.',
        },
        {
          de: 'Wir starten parallel eine transparente Spendenaktion mit offiziellen Informationen der Hilfsorganisation und einem klaren Spendenziel.',
          ar: 'نطلق بالتوازي حملة تبرعات شفافة تتضمن معلومات رسمية عن المنظمة الخيرية وهدفاً مالياً واضحاً.',
        },
        {
          de: 'Wir erstellen einen dreimonatigen Zeitplan: Monat 1 Werbung & Genehmigungen, Monat 2 Hauptveranstaltung, Monat 3 Abrechnung und feierliche Übergabe.',
          ar: 'نضع جدولاً زمنياً لثلاثة أشهر: الشهر الأول للإعلان والتصاريح، الثاني للفعالية الرئيسية، والثالث للتوثيق وتسليم التبرعات.',
        },
      ],
    },
  },
];
