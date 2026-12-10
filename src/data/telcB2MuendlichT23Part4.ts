import type { TelcB2MuendlichT23Topic } from '../types/telcB2MuendlichT23';
import { TELC_B2_MUENDLICH_T2_INSTRUCTION_DE } from '../utils/telcB2MuendlichT23Logic';

export const TELC_B2_MUENDLICH_T23_PART4: TelcB2MuendlichT23Topic[] = [
  {
    id: 'b2-muendlich-t23-35',
    number: 35,
    numberLabel: '35',
    title: 'Orthographie und Handschrift heute',
    titleAr: 'الإملاء والكتابة اليدوية اليوم',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'In vielen Grundschulen lernen Kinder heute anders schreiben als frühere Generationen – etwa indem sie anfangs stärker nach dem Gehör schreiben und schrittweise zur korrekten Rechtschreibung finden. Gleichzeitig hat sich verändert, wie Schrift im Alltag genutzt und bewertet wird: Automatische Korrekturprogramme beseitigen am Computer oder Smartphone fast jeden Tippfehler, sodass manche sich fragen, ob die Freude am Formulieren wichtiger geworden ist als tadellose Orthographie.',
        'Noch deutlicher zeigt sich der Wandel bei der Handschrift. Sowohl Kinder als auch Erwachsene greifen immer seltener zu Stift und Papier und tippen stattdessen auf Tastaturen oder Touchscreens. Im Berufsleben haben E-Mails und digitale Dokumente den handgeschriebenen Brief weitgehend verdrängt; selbst schnelle Notizen zwischendurch landen meist direkt im Smartphone.',
        'Auch im privaten Umfeld schickt man eher eine kurze elektronische Nachricht oder eine digitale Geburtstagskarte, statt eine Postkarte von Hand zu schreiben. Viele junge und mittelalte Menschen kennen die Handschrift neuer Bekannter überhaupt nicht mehr. Bildungshistoriker wie Günther Böhme werten dies als Verlust an Persönlichkeit, da eine einheitlich getippte Schrift die individuelle Handschrift nach und nach verdränge – während Befürworter der Digitalisierung darin schlicht eine zeitgemäße Entwicklung sehen.',
      ],
    },
    teil3: {
      titleDe: 'Schreibwettbewerb an der Sprachschule planen',
      titleAr: 'تخطيط مسابقة للكتابة في مدرسة اللغات',
      promptDe:
        'Ihre Sprachschule möchte einen Schreibwettbewerb für alle Kursteilnehmerinnen und Kursteilnehmer veranstalten, und Sie helfen bei der Planung. Überlegen Sie gemeinsam passende Textsorten (z. B. Aufsätze, Briefe, Kurzgeschichten), Themen, Preise sowie einen realistischen Zeitplan.',
    },
    help: {
      proArguments: [
        {
          de: 'Schreiben mit der Hand schult Feinmotorik, Konzentration und Gedächtnis nachweislich besser als bloßes Tippen.',
          ar: 'الكتابة اليدوية تنمي المهارات الحركية الدقيقة والتركيز والذاكرة بدرجة أفضل من مجرد الطباعة.',
        },
        {
          de: 'Eine sichere Rechtschreibung bleibt in Bewerbungen, im Studium und im Beruf ein wichtiges Zeichen für Sorgfalt.',
          ar: 'الإملاء السليم يظل علامة مهمة على الدقة والاحترافية في طلبات التوظيف والدراسة والعمل.',
        },
        {
          de: 'Handgeschriebene Briefe oder Karten wirken besonders persönlich und drücken echte Wertschätzung aus.',
          ar: 'الرسائل والبطاقات المكتوبة بخط اليد تبدو أكثر دفئاً وخصوصية وتعبر عن تقدير حقيقي.',
        },
      ],
      contraArguments: [
        {
          de: 'In der modernen Arbeitswelt ist schnelles, fehlerfreies Tippen auf der Tastatur praktisch unverzichtbar.',
          ar: 'في عالم العمل الحديث أصبحت الطباعة السريعة والدقيقة على لوحة المفاتيح مهارة لا غنى عنها.',
        },
        {
          de: 'Digitale Texte lassen sich mühelos bearbeiten, durchsuchen, archivieren und weltweit sekundenschnell verschicken.',
          ar: 'النصوص الرقمية يسهل تعديلها والبحث فيها وأرشفتها وإرسالها عالمياً خلال ثوانٍ.',
        },
        {
          de: 'Rechtschreibprüfungen entlasten Menschen mit Lese-Rechtschreib-Schwäche und erleichtern das Schreiben in Fremdsprachen.',
          ar: 'برامج التدقيق الإملائي تساعد ذوي صعوبات الإملاء وتسهل الكتابة باللغات الأجنبية.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich bin der Ansicht, dass Kinder auch im digitalen Zeitalter zuerst eine lesbare Handschrift und solide Rechtschreibregeln lernen sollten.',
          ar: 'أرى أن الأطفال يجب أن يتعلموا في العصر الرقمي أيضاً خطاً واضحاً وقواعد إملاء متينة أولاً.',
        },
        {
          de: 'Sinnvoll ist kein Entweder-oder, sondern eine kluge Kombination aus Handschrift und souveräner Tastaturnutzung.',
          ar: 'الحل ليس في اختيار أحدهما وإلغاء الآخر، بل في الجمع الذكي بين الكتابة اليدوية وإتقان لوحة المفاتيح.',
        },
        {
          de: 'Sich blind auf die Autokorrektur zu verlassen, halte ich für riskant, weil sie Grammatik- und Bedeutungsfehler oft übersieht.',
          ar: 'الاعتماد الأعمى على التصحيح التلقائي أمر غير آمن لأنه يغفل غالباً أخطاء القواعد والمعنى.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir bieten zwei Kategorien nach Sprachniveau (A2/B1 und B2/C1) an und lassen Kurzgeschichten, persönliche Briefe oder Meinungsaufsätze zu.',
          ar: 'نقترح فئتين حسب المستوى اللغوي (A2/B1 و B2/C1) ونقبل القصص القصيرة والرسائل والمقالات الرأيية.',
        },
        {
          de: 'Als inspirierende Themen schlagen wir „Mein schönster Moment in Deutschland“ oder „Ein Brief an mein zukünftiges Ich“ vor.',
          ar: 'نقترح مواضيع ملهمة مثل «أجمل لحظة لي في ألمانيا» أو «رسالة إلى نفسي في المستقبل».',
        },
        {
          de: 'Wir legen eine Einsendefrist von drei Wochen fest, bilden eine Jury aus Lehrkräften und verleihen Buchgutscheine, Urkunden sowie eine Veröffentlichung im Schulheft.',
          ar: 'نحدد مهلة ثلاثة أسابيع للتسليم ونشكل لجنة تحكيم من المعلمين ونقدم قسائم كتب وشهادات ونشر النصوص الفائزة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-36',
    number: 36,
    numberLabel: '36',
    title: 'Pro-Argumente für Tierversuche: Lebensretter für Menschen',
    titleAr: 'حجج مؤيدة لتجارب الحيوانات: منقذة لحياة البشر',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Kaum ein wissenschaftliches Thema wird so leidenschaftlich diskutiert wie Tierversuche in der medizinischen Forschung. Befürworter weisen darauf hin, dass zahlreiche Durchbrüche gegen schwere Krankheiten wie Tuberkulose, Diabetes oder verschiedene Krebsarten ohne Tierexperimente nicht möglich gewesen wären. Neue Wirkstoffe ließen sich nicht allein an isolierten Zellkulturen im Labor testen, da das Zusammenspiel im gesamten Organismus entscheidend sei. Auch Computersimulationen stoßen an Grenzen, solange biologische Vorgänge noch nicht vollständig entschlüsselt sind. Zudem betonen Befürworter strenge gesetzliche Auflagen und Genehmigungsverfahren.',
        'Gegnerinnen und Gegner rücken hingegen das erhebliche Leiden der Versuchstiere in den Mittelpunkt. Viele Tiere empfinden während der Experimente starke Schmerzen und werden nach Abschluss der Studien getötet. Aus ethischer Sicht lehnen zahlreiche Menschen ab, fühlende Lebewesen für menschliche Zwecke leiden zu lassen – erst recht in der zweckfreien Grundlagenforschung ohne unmittelbar erkennbaren medizinischen Nutzen.',
        'Darüber hinaus bezweifeln Kritiker die Zuverlässigkeit vieler Ergebnisse: Trotz genetischer Ähnlichkeiten lassen sich Befunde von Mäusen oder Ratten oft nicht eins zu eins auf den menschlichen Körper übertragen. Da die Wissenschaft inzwischen große Fortschritte bei Organmodellen, Zellkulturen und modernen Computersimulationen erzielt hat, fordern Tierschützer eine konsequente Förderung und Ausweitung tierversuchsfreier Alternativen.',
      ],
    },
    teil3: {
      titleDe: 'Dreitägige Reise ans Meer mit dem Sprachkurs planen',
      titleAr: 'تخطيط رحلة لمدة ثلاثة أيام إلى البحر مع دورة اللغة',
      promptDe:
        'Sie möchten mit einigen Teilnehmerinnen und Teilnehmern aus Ihrem Sprachkurs eine dreitägige Reise ans Meer unternehmen. Überlegen Sie gemeinsam, welches Ziel passt, was Sie alles für die Fahrt benötigen, und planen Sie den gesamten Aufenthalt der Gruppe.',
    },
    help: {
      proArguments: [
        {
          de: 'In der lebensrettenden Medizin- und Krebsforschung gibt es bislang nicht für jede komplexe Fragestellung eine vollwertige Alternative.',
          ar: 'في أبحاث الطب والسرطان المنقذة للحياة لا يوجد حتى الآن بديل كامل لكل التساؤلات البيولوجية المعقدة.',
        },
        {
          de: 'Strenge Tierschutzgesetze und Ethikkommissionen verpflichten Labore, die Zahl der Tiere so gering wie möglich zu halten.',
          ar: 'القوانين الصارمة ولجان الأخلاقيات تلزم المختبرات بتقليل عدد الحيوانات المستخدمة إلى الحد الأدنى.',
        },
        {
          de: 'Die Prüfung neuer Medikamente schützt Patienten vor unvorhersehbaren, lebensgefährlichen Nebenwirkungen.',
          ar: 'اختبار الأدوية الجديدة يحمي المرضى من آثار جانبية خطيرة وغير متوقعة.',
        },
      ],
      contraArguments: [
        {
          de: 'Tiere sind leidensfähige Lebewesen; ihnen Schmerzen zuzufügen oder sie zu töten, ist moralisch äußerst problematisch.',
          ar: 'الحيوانات كائنات تشعر بالألم، وإلحاق الأذى بها أو قتلها يثير إشكالاً أخلاقياً كبيراً.',
        },
        {
          de: 'Ergebnisse aus Tierversuchen sind oft nur begrenzt auf den Menschen übertragbar und führen teilweise in die Irre.',
          ar: 'نتائج التجارب على الحيوانات لا تنطبق دائماً على الإنسان وقد تكون مضللة في بعض الحالات.',
        },
        {
          de: 'Für Kosmetik und viele Standardtests existieren längst moderne Ersatzmethoden wie künstliches Gewebe oder Simulationen.',
          ar: 'في مستحضرات التجميل وكثير من الاختبارات توجد بدائل حديثة كالأنسجة الصناعية والمحاكاة الحاسوبية.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Meinung nach sollten Tierversuche für Kosmetik und Alltagsprodukte weltweit streng verboten sein.',
          ar: 'برأيي يجب حظر تجارب الحيوانات في مستحضرات التجميل والمنتجات اليومية بشكل صارم عالمياً.',
        },
        {
          de: 'In der medizinischen Forschung sind sie allenfalls als letzter Ausweg vertretbar, wenn wirklich keine Alternative existiert.',
          ar: 'في الأبحاث الطبية يمكن تقبلها فقط كملاذ أخير عندما لا يتوفر أي بديل علمي آخر.',
        },
        {
          de: 'Staatliche Fördergelder müssen viel stärker in die Entwicklung tierversuchsfreier Forschungsmethoden fließen.',
          ar: 'يجب توجيه التمويل الحكومي بقوة أكبر نحو تطوير أساليب بحثية بديلة خالية من التجارب على الحيوانات.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir wählen ein gut erreichbares Ziel an der Nord- oder Ostsee und buchen rechtzeitig eine günstige Jugendherberge oder Ferienwohnung.',
          ar: 'نختار وجهة سهلة الوصول على بحر الشمال أو بحر البلطيق ونحجز مسبقاً بيت شباب أو شقة عطلات مناسبة السعر.',
        },
        {
          de: 'Wir teilen die drei Tage ausgewogen ein: Tag 1 Anreise & Strandspaziergang, Tag 2 Bootstour oder Radtour & gemeinsames Kochen, Tag 3 Altstadt & Rückfahrt.',
          ar: 'نوزع الأيام الثلاثة بتوازن: اليوم الأول للوصول والمشي على الشاطئ، الثاني لجولة قارب أو دراجات وطبخ جماعي، والثالث لزيارة المدينة والعودة.',
        },
        {
          de: 'Wir erstellen eine gemeinsame Pack- und Kostenliste (Gruppenticket, Wetterkleidung, Verpflegung) und benennen eine Person für die Gruppenkasse.',
          ar: 'نعد قائمة مشتركة للأمتعة والتكاليف (تذاكر جماعية، ملابس مناسبة للطقس، طعام) ونعين مسؤولاً عن الصندوق المشترك.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-37',
    number: 37,
    numberLabel: '37',
    title: 'Tiere als Geschenkidee - Eine Überlegung wert',
    titleAr: 'الحيوانات كفكرة هدية – أمر يستحق التفكير',
    categoryDe: 'Alltag & Umwelt',
    categoryAr: 'الحياة اليومية والبيئة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Vor Weihnachten oder großen Familienfesten liegt die Idee oft nahe: Kinder wünschen sich sehnlichst einen Hund oder eine Katze, und ältere Angehörige könnten mehr Gesellschaft und tägliche Bewegung gebrauchen. Der Gedanke an strahlende Gesichter bei der Übergabe macht ein Haustier auf den ersten Blick zu einer besonders herzlichen und originellen Geschenkidee.',
        'Allerdings hat das Verschenken von Tieren eine ernste Kehrseite. Selbst wenn ein Wunsch lange geäußert wurde, bleiben entscheidende Fragen offen: Passt das Tier wirklich zum Charakter und Alltag des Beschenkten? Sind ausreichend Zeit, Wohnraum, finanzielle Mittel für Tierarztkosten und Geduld vorhanden? Ein Haustier begleitet Menschen oft über zehn bis fünfzehn Jahre – diese Entscheidung darf niemals spontan aus Mitleid oder Feiertagsstimmung fallen.',
        'Tierschutzvereine berichten regelmäßig, dass verschenkte Tiere nach wenigen Wochen im Tierheim landen, weil Kinder rasch das Interesse verlieren oder der Pflegeaufwand unterschätzt wurde. Andererseits bieten gut überlegte Tieranschaffungen großen pädagogischen und gesundheitlichen Nutzen: Kinder lernen Verantwortung, und Senioren bleiben durch tägliche Spaziergänge aktiv. Daher raten Fachleute, das Tier stets gemeinsam auszusuchen – etwa über einen Gutschein für einen Besuch im Tierheim.',
      ],
    },
    teil3: {
      titleDe: 'Vierwöchigen Schüleraustausch im Heimatland organisieren',
      titleAr: 'تنظيم إقامة تبادل طلابي لمدة أربعة أسابيع في بلدك',
      promptDe:
        'Ihre Schule nimmt an einem Austauschprogramm mit deutschen Schülerinnen und Schülern teil, die vier Wochen in Ihrem Heimatland verbringen werden. Planen Sie gemeinsam den gesamten Aufenthalt mit konkreten Vorschlägen für Unterkunft, Schulalltag, Ausflüge und Kulturprogramm.',
    },
    help: {
      proArguments: [
        {
          de: 'Wenn der Wunsch zuvor gründlich mit allen Beteiligten abgesprochen wurde, schenkt ein Haustier jahrelange Freude und emotionale Nähe.',
          ar: 'إذا تم الاتفاق المسبق والمدروس مع جميع الأطراف، فإن الحيوان الأليف يمنح سنوات من السعادة والرفقة الدافئة.',
        },
        {
          de: 'Kinder lernen im Umgang mit einem Tier Rücksichtnahme, Verlässlichkeit und tägliche Verantwortung.',
          ar: 'يتعلم الأطفال من رعاية حيوان أليف الرفق والالتزام وتحمل المسؤولية اليومية.',
        },
        {
          de: 'Für alleinstehende oder ältere Menschen fördert besonders ein Hund regelmäßige Bewegung und soziale Kontakte.',
          ar: 'بالنسبة لكبار السن أو من يعيشون بمفردهم، يشجع اقتناء كلب على الحركة اليومية والتواصل الاجتماعي.',
        },
      ],
      contraArguments: [
        {
          de: 'Tiere sind lebendige Wesen mit eigenen Bedürfnissen und keine Überraschungsgegenstände, die man einfach umtauschen kann.',
          ar: 'الحيوانات كائنات حية لها احتياجاتها وليست هدايا مادية يمكن استبدالها بسهولة.',
        },
        {
          de: 'Ohne vorherige Absprache drohen Überforderung, Allergien, Mietverbote oder im schlimmsten Fall die Abgabe im Tierheim.',
          ar: 'من دون تشاور مسبق قد تظهر مشكلات مثل الإرهاق أو الحساسية أو شروط الإيجار أو التخلي عن الحيوان لاحقاً.',
        },
        {
          de: 'Futter, Versicherungen, Urlaubsbetreuung und Tierarztkosten verursachen langfristig hohe Ausgaben.',
          ar: 'الطعام والتأمين ورعاية الإجازات وتكاليف الطبيب البيطري تمثل نفقات مرتفعة على المدى الطويل.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich lehne Überraschungsgeschenke mit lebenden Tieren klar ab, weil die Verantwortung viel zu groß ist.',
          ar: 'أرفض بوضوح تقديم الحيوانات الحية كهدايا مفاجئة لأن المسؤولية المترتبة عليها كبيرة جداً.',
        },
        {
          de: 'Eine viel bessere Alternative ist ein liebevoll gestalteter Gutschein plus Fachbuch, damit der Beschenkte das Tier selbst aussuchen kann.',
          ar: 'البديل الأفضل بكثير هو تقديم قسيمة جميلة مع كتاب إرشادي ليختار الشخص الحيوان بنفسه في الوقت المناسب.',
        },
        {
          de: 'Vor der Anschaffung sollte die ganze Familie ehrlich klären, wer sich täglich um Pflege und Auslauf kümmert.',
          ar: 'قبل اقتناء أي حيوان يجب أن تتفق الأسرة بصدق على من سيتولى رعايته اليومية.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir organisieren sorgfältig ausgewählte Gastfamilien und erstellen ein Willkommenspaket mit Stadtplan, Notfallnummern und kulturellen Tipps.',
          ar: 'نرتب إقامة الطلاب لدى عائلات مضيفة مختارة بعناية ونعد حقيبة ترحيب تضم خريطة وأرقام الطوارئ ونصائح ثقافية.',
        },
        {
          de: 'Unter der Woche nehmen die Gäste am Unterricht, an Sprach-Tandems und an Sport- oder Koch-Workshops teil.',
          ar: 'خلال أيام الأسبوع يشارك الضيوف في الحصص الدراسية وجلسات التبادل اللغوي وورش الطبخ والرياضة.',
        },
        {
          de: 'An den Wochenenden planen wir Ausflüge zu historischen Sehenswürdigkeiten, Naturparks und zum Abschluss einen gemeinsamen Kulturabend.',
          ar: 'في عطلات نهاية الأسبوع ننظم رحلات للمعالم التاريخية والمحميات الطبيعية، ونختتم الشهر بأمسية ثقافية مشتركة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-38',
    number: 38,
    numberLabel: '38',
    title: 'Einkaufen mit dem elektronischen Personalausweis',
    titleAr: 'التسوق باستخدام بطاقة الهوية الإلكترونية',
    categoryDe: 'Alltag & Umwelt',
    categoryAr: 'الحياة اليومية والبيئة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Sicher im Netz einkaufen, das eigene Rentenkonto einsehen oder das Alter beim Online-Bestellen bestätigen – genau dafür wurde der elektronische Personalausweis (E-Perso) entwickelt. Mit Hilfe eines Lesegeräts oder Smartphones und der Ausweis-App lässt sich die eigene Identität digital nachweisen. In der Praxis griffen jedoch lange Zeit erstaunlich wenige Bürgerinnen und Bürger zu diesen Online-Funktionen.',
        'Ein wesentlicher Grund für die Zurückhaltung ist die Sorge um Datenschutz und Missbrauch persönlicher Daten. Hinzu kamen praktische Hürden: Der Ausweis wurde durch die Technik teurer (rund 30 Euro), die Online-Ausweisfunktion musste ausdrücklich aktiviert werden und anfangs war ein zusätzliches Lesegerät erforderlich. Gleichzeitig boten nur wenige Unternehmen entsprechende Dienste an, weil ihnen die technische Anbindung zu kostspielig war und andere Prüfverfahren bereits etabliert waren.',
        'Dennoch bleiben Fachleute und Behörden zuversichtlich. Vertreter des Bundesinnenministeriums betonen das Wechselspiel zwischen Angebot und Nachfrage: Je mehr Bürgerinnen und Bürger die digitale Identifizierung nutzen, desto rascher wachsen attraktive Online-Dienste in Verwaltung und Wirtschaft. Auch wenn anfangs nur ein kleiner Teil der rund 13,5 Millionen ausgegebenen Karten (etwa 3,8 Millionen) tatsächlich aktiviert war, stellt sich die Frage, ob der E-Perso endlich seinen Durchbruch schafft.',
      ],
    },
    teil3: {
      titleDe: 'Infotag „Lernen mit Musik“ an der Sprachschule planen',
      titleAr: 'تخطيط يوم تعريفي حول «التعلم بالموسيقى» في مدرسة اللغات',
      promptDe:
        'Ihre Sprachschule plant einen Infotag zum Thema „Lernen mit Musik“, und Sie unterstützen das Organisationsteam. Überlegen Sie gemeinsam, wie das Programm aussehen kann – denken Sie dabei auch an praktische Unterrichtsbeispiele, Workshops und Einladungen.',
    },
    help: {
      proArguments: [
        {
          de: 'Der elektronische Ausweis spart Behördengänge, Wartezeiten und Papierformulare und macht Online-Geschäfte fälschungssicherer.',
          ar: 'توفر الهوية الإلكترونية مراجعات الدوائر الرسمية وأوقات الانتظار والأوراق وتجعل المعاملات الإلكترونية أكثر أماناً.',
        },
        {
          de: 'Nutzer bestimmen per PIN selbst, welche Daten an einen Anbieter übermittelt werden, statt komplette Ausweiskopien zu versenden.',
          ar: 'يتحكم المستخدم عبر الرقم السري في البيانات التي يشاركها بدلاً من إرسال صور كاملة عن بطاقته.',
        },
        {
          de: 'Da moderne Smartphones heute als Lesegerät dienen, fallen frühere Zusatzkosten für Hardware weg.',
          ar: 'بما أن الهواتف الذكية الحديثة تعمل اليوم كقارئ للبطاقة، لم تعد هناك حاجة لشراء أجهزة إضافية.',
        },
      ],
      contraArguments: [
        {
          de: 'Viele Bürger befürchten Sicherheitslücken, Datendiebstahl oder komplizierte Einrichtungsschritte.',
          ar: 'يخشى كثير من المواطنين من الثغرات الأمنية أو سرقة البيانات أو تعقيد خطوات التفعيل.',
        },
        {
          de: 'Ältere Menschen oder Personen ohne modernes Smartphone könnten bei zunehmender Digitalisierung benachteiligt werden.',
          ar: 'قد يتضرر كبار السن أو من لا يملكون هواتف حديثة مع التوسع السريع في الرقمنة.',
        },
        {
          de: 'Solange nicht genügend Online-Shops und Ämter die Funktion anbieten, bleibt der praktische Nutzen begrenzt.',
          ar: 'ما لم تدعم المتاجر الإلكترونية والدوائر الرسمية هذه الميزة بشكل واسع، تبقى الفائدة العملية محدودة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde die Online-Ausweisfunktion grundsätzlich sehr fortschrittlich, vorausgesetzt sie bleibt einfach bedienbar und freiwillig.',
          ar: 'أرى أن ميزة الهوية الإلكترونية خطوة متقدمة جداً شرط أن تبقى سهلة الاستخدام واختيارية.',
        },
        {
          de: 'Um das Vertrauen der Bevölkerung zu gewinnen, braucht es bessere Aufklärung über Datenschutz und mehr alltagsnahe Anwendungen.',
          ar: 'لكسب ثقة الناس نحتاج إلى توعية أفضل حول حماية البيانات وتوفير تطبيقات عملية أكثر في الحياة اليومية.',
        },
        {
          de: 'Analog erreichbare Alternativen im Bürgeramt sollten trotzdem für alle erhalten bleiben.',
          ar: 'ومع ذلك ينبغي الإبقاء على البدائل الحضورية التقليدية في الدوائر الرسمية للجميع.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir zeigen in kurzen Probe-Lektionen, wie deutsche Songtexte beim Hörverstehen, Wortschatz und der Aussprache helfen.',
          ar: 'نقدم حصصاً تجريبية قصيرة توضح كيف تساعد كلمات الأغاني الألمانية في مهارة الاستماع والمفردات والنطق.',
        },
        {
          de: 'Wir richten Mitmach-Stationen ein: Lückentexte zu bekannten Liedern, gemeinsames Singen und eine Playlist nach Sprachniveaus A1 bis C1.',
          ar: 'نجهز محطات تفاعلية تشمل تمارين ملء الفراغات على أغانٍ معروفة وغناءً جماعياً وقائمة أغانٍ مصنفة من A1 إلى C1.',
        },
        {
          de: 'Wir laden Kursteilnehmer, Freunde und lokale Musiklehrer über Poster und soziale Medien ein und bieten in den Pausen Kaffee und Gebäck an.',
          ar: 'ندعو طلاب المعهد والأصدقاء ومعلمي الموسيقى عبر الملصقات ووسائل التواصل ونوفر ضيافة بسيطة خلال الاستراحات.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-39',
    number: 39,
    numberLabel: '39',
    title: 'Die Europäische Union – Pro-Contra',
    titleAr: 'الاتحاد الأوروبي – الإيجابيات والسلبيات',
    categoryDe: 'Gesellschaft',
    categoryAr: 'المجتمع',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Die Europäische Union ist über Jahrzehnte stetig gewachsen – unter anderem durch die große Osterweiterung 2004, den Beitritt Rumäniens und Bulgariens 2007 sowie Kroatiens im Jahr 2013; weitere südosteuropäische Staaten wie Albanien und Bosnien-Herzegowina streben ebenfalls eine Mitgliedschaft an. Während anfangs vor allem wirtschaftliche Zusammenarbeit im Mittelpunkt stand, umfasst die Gemeinschaft heute auch Außen-, Kultur-, Umwelt-, Bildungs- und Währungspolitik.',
        'Befürworter heben zahlreiche Vorteile hervor: Mitgliedstaaten arbeiten politisch enger zusammen, sichern Frieden in Europa und unterstützen wirtschaftlich schwächere Regionen mit Fördermitteln. Durch den zollfreien Binnenmarkt können Unternehmen ihre Waren leichter exportieren, was Wachstum und Wohlstand stärkt und das internationale Gewicht Europas vergrößert.',
        'Dennoch gibt es auch deutliche Kritikpunkte. Gemeinsame Gesetze lassen sich bei sehr unterschiedlichen nationalen Interessen oft nur mühsam finden – etwa bei der gemeinsamen Währung, der nicht alle Staaten wie Schweden beigetreten sind. Zudem fürchten kleinere Betriebe und Landwirte den starken Konkurrenzdruck im Binnenmarkt, während Kritiker bemängeln, dass das Gefälle zwischen wohlhabenden EU-Ländern und ärmeren Regionen außerhalb der Union wächst und Grenzen gegenüber Geflüchteten stärker abgeschottet werden.',
      ],
    },
    teil3: {
      titleDe: 'Wochenend-Kurztrip in eine europäische Stadt planen',
      titleAr: 'تخطيط رحلة قصيرة لعطلة نهاية الأسبوع إلى مدينة أوروبية',
      promptDe:
        'Sie sollen für Ihre Gruppe bzw. Firma einen Wochenend-Kurztrip in eine europäische Stadt organisieren. Die Interessen gehen weit auseinander: Einige wünschen sich Kultur und Geschichte, andere Natur und Wandern, wieder andere Shopping oder einen entspannten Tag am Strand. Finden Sie gemeinsam ein passendes Ziel und ein ausgewogenes Programm.',
    },
    help: {
      proArguments: [
        {
          de: 'Die EU sichert seit Jahrzehnten Frieden, Reisefreiheit sowie das Recht, in anderen Mitgliedstaaten zu studieren und zu arbeiten.',
          ar: 'يضمن الاتحاد الأوروبي منذ عقود السلام وحرية التنقل وحق الدراسة والعمل في الدول الأعضاء.',
        },
        {
          de: 'Der gemeinsame Binnenmarkt ohne Zölle und eine starke gemeinsame Stimme stärken die europäische Wirtschaft weltweit.',
          ar: 'السوق المشتركة دون جمارك والموقف الموحد يعززان الاقتصاد الأوروبي عالمياً.',
        },
        {
          de: 'Grenzüberschreitende Herausforderungen wie Klimaschutz, Verbraucherrechte und Forschung lassen sich gemeinsam viel wirksamer lösen.',
          ar: 'التحديات العابرة للحدود مثل حماية المناخ وحقوق المستهلك والبحث العلمي تُحل بفاعلية أكبر عبر التعاون المشترك.',
        },
      ],
      contraArguments: [
        {
          de: 'Viele Bürger empfinden europäische Entscheidungsprozesse als zu bürokratisch, langsam und weit entfernt vom Alltag.',
          ar: 'يرى كثير من المواطنين أن آليات اتخاذ القرار الأوروبية بيروقراطية وبطيئة وبعيدة عن همومهم اليومية.',
        },
        {
          de: 'Wirtschaftlich schwächere Branchen, kleinere Firmen und Bauern geraten durch harten grenzüberschreitenden Wettbewerb unter Druck.',
          ar: 'تواجه بعض القطاعات الأضعف والشركات الصغيرة والمزارعون ضغوطاً بسبب المنافسة الشديدة عبر الحدود.',
        },
        {
          de: 'Unterschiedliche politische und wirtschaftliche Interessen erschweren einheitliche Lösungen, etwa in der Finanz- oder Migrationspolitik.',
          ar: 'اختلاف المصالح السياسية والاقتصادية يصعّب الوصول إلى حلول موحدة، كما في السياسة المالية والهجرة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Trotz berechtigter Kritik an der Bürokratie überwiegen für mich die historischen und wirtschaftlichen Vorteile der Europäischen Union deutlich.',
          ar: 'رغم الانتقادات المشروعة للبيروقراطية، أرى أن المزايا التاريخية والاقتصادية للاتحاد الأوروبي تفوق السلبيات بوضوح.',
        },
        {
          de: 'Gerade für junge Menschen eröffnen Programme wie Erasmus und offene Grenzen enorme Perspektiven.',
          ar: 'بالنسبة للشباب خصوصاً، تفتح برامج مثل إيراسموس والحدود المفتوحة آفاقاً هائلة.',
        },
        {
          de: 'Wichtig ist, dass die EU transparenter wird und regionale Besonderheiten der Mitgliedstaaten respektiert.',
          ar: 'المهم أن يصبح الاتحاد الأوروبي أكثر شفافية وأن يحترم الخصوصيات الإقليمية لكل دولة عضو.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir wählen eine vielseitige Küstenstadt wie Barcelona, Lissabon oder Nizza – dort liegen Altstadt, Shopping, Strand und grüne Hügel zum Wandern nah beieinander.',
          ar: 'نختار مدينة ساحلية متنوعة مثل برشلونة أو لشبونة أو نيس، حيث تجتمع المدينة التاريخية والتسوق والشاطئ ومسارات المشي الجبلي.',
        },
        {
          de: 'Am Samstagvormittag machen wir gemeinsam eine kurze Stadtführung, nachmittags wählt jeder zwischen Wandern, Strand oder Einkaufsbummel.',
          ar: 'صباح السبت نقوم بجولة تعريفية مشتركة بالمدينة، وبعد الظهر يختار كل شخص بين المشي في الطبيعة أو الشاطئ أو التسوق.',
        },
        {
          de: 'Abends treffen wir uns alle zum gemeinsamen Abendessen in einem landestypischen Restaurant und tauschen unsere Eindrücke aus.',
          ar: 'في المساء نجتمع جميعاً على عشاء تقليدي محلي لتبادل الانطباعات والقصص.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-40',
    number: 40,
    numberLabel: '40',
    title: 'Die Kleinen wollen es wissen',
    titleAr: 'الصغار يريدون أن يعرفوا – جامعات الأطفال',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'In den Sommerferien freiwillig im Hörsaal sitzen? Für Hunderte Kinder zwischen acht und zwölf Jahren ist das an der Universität Tübingen seit 2002 längst ein echtes Highlight. Ohne Noten und Prüfungsdruck erklären Professorinnen und Professoren spannende Fragen des Lebens – etwa warum Spielen wichtig ist, weshalb Menschen sterben oder ob wir klüger sind als Roboter. Die Idee entstand ursprünglich an der Jungen Uni Innsbruck in Österreich und hat sich rasant verbreitet: Heute bieten über fünfzig deutsche Hochschulen eigene Kinderuniversitäten an.',
        'Nicht alle beobachten diesen Trend jedoch unkritisch. Kinderärzte begrüßen zwar grundsätzlich die spielerische Wissensvermittlung, mahnen aber, dass Ferien vor allem auch Raum für Bewegung und Sport brauchen, da viele Kinder ohnehin zu viel sitzen.',
        'Auch manche Eltern äußern Bedenken: Kinderuniversitäten würden vor allem Kinder aus bildungsnahen Haushalten mit ohnehin guten Schulnoten anziehen, während innovative Förderkonzepte für lernschwächere Schülerinnen und Schüler oft fehlten. Trotz dieser Einwände steigen die Anmeldezahlen von Jahr zu Jahr – denn für die jungen Zuhörerinnen und Zuhörer steht fest, dass neugieriges Forschen begeistert.',
      ],
    },
    teil3: {
      titleDe: 'Interkulturelles Sportfest in der Stadt mitplanen',
      titleAr: 'المشاركة في تخطيط مهرجان رياضي متعدد الثقافات في المدينة',
      promptDe:
        'In Ihrer Stadt wird ein interkulturelles Sportfest organisiert und Sie sollen bei der Planung mitwirken. Überlegen Sie gemeinsam, welche Sportarten, Rahmenprogramme, Verpflegungsideen und Werbemaßnahmen Menschen aller Herkunft zusammenbringen.',
    },
    help: {
      proArguments: [
        {
          de: 'Kinderuniversitäten wecken schon früh echte Begeisterung für Wissenschaft – ganz ohne Notendruck und Prüfungsangst.',
          ar: 'تثير جامعات الأطفال شغفاً مبكراً بالعلم والمعرفة من دون ضغط الدرجات أو قلق الامتحانات.',
        },
        {
          de: 'Kinder erleben echte Hochschulatmosphäre, was später Hemmschwellen gegenüber einem Studium abbauen kann.',
          ar: 'يعيش الأطفال أجواء الجامعة الحقيقية، مما يزيل الحواجز النفسية تجاه الدراسة الجامعية مستقبلاً.',
        },
        {
          de: 'Da die Teilnahme freiwillig ist, verbringen wissbegierige Kinder ihre Ferien sinnvoll und knüpfen Kontakte zu Gleichgesinnten.',
          ar: 'بما أن المشاركة اختيارية، يقضي الأطفال الفضوليون عطلتهم بشكل مفيد ويتعرفون إلى أقران يشاركونهم الاهتمام.',
        },
      ],
      contraArguments: [
        {
          de: 'Ferien sollten vorrangig der Erholung, freiem Spielen und viel körperlicher Bewegung dienen statt zusätzlichem Sitzen im Hörsaal.',
          ar: 'العطلات ينبغي أن تُخصص أساساً للراحة واللعب الحر والحركة البدنية بدلاً من الجلوس الإضافي في القاعات.',
        },
        {
          de: 'Das Angebot erreicht oft überwiegend Kinder aus akademischen Familien und vergrößert dadurch unter Umständen Bildungsunterschiede.',
          ar: 'غالباً ما تستقطب هذه الفعاليات أطفال الأسر الأكاديمية فقط، مما قد يوسع الفجوة التعليمية.',
        },
        {
          de: 'Überambitionierte Eltern könnten Kinder zur Teilnahme drängen, obwohl diese eigentlich eine Lernpause brauchen.',
          ar: 'قد يضغط بعض الآباء الطموحين على أطفالهم للمشاركة رغم حاجة الطفل الحقيقية للراحة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde Kinderuniversitäten eine großartige Idee, solange die Kinder wirklich aus eigenem Interesse hingehen.',
          ar: 'أرى أن جامعات الأطفال فكرة رائعة ما دام الأطفال يذهبون إليها برغبتهم الحقيقية.',
        },
        {
          de: 'Besonders wichtig wäre es, gezielt Schulen in sozial schwächeren Stadtteilen einzuladen, damit alle Kinder profitieren.',
          ar: 'من المهم جداً توجيه الدعوة بشكل خاص للمدارس في الأحياء الأقل حظاً حتى يستفيد جميع الأطفال.',
        },
        {
          de: 'Eine gelungene Kombination aus kurzen, kindgerechten Vorlesungen und aktiven Experimenten im Freien wäre ideal.',
          ar: 'الجمع بين محاضرات قصيرة مبسطة وتجارب عملية حركية في الهواء الطلق سيكون حلاً مثالياً.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir mischen Teams bewusst aus verschiedenen Kulturen und Altersgruppen – mit leicht zugänglichen Disziplinen wie Fußball, Volleyball, Staffellauf und Tauziehen.',
          ar: 'نشكل فرقاً مختلطة من ثقافات وأعمار مختلفة في ألعاب يسهل على الجميع المشاركة فيها ككرة القدم والطائرة وسباق التتابع وشد الحبل.',
        },
        {
          de: 'Neben den Turnieren organisieren wir internationale Essensstände, Musik aus aller Welt und eine Kinder-Mitmachzone.',
          ar: 'إلى جانب المباريات ننظم أكشاك طعام عالمية وموسيقى من ثقافات مختلفة ومنطقة ألعاب خاصة بالأطفال.',
        },
        {
          de: 'Wir werben mehrsprachig über Sportvereine, Sprachschulen und Jugendzentren und sorgen für Erste Hilfe, Schiedsrichter und kostenlose Wasserstationen.',
          ar: 'نعلن عن المهرجان بعدة لغات في النوادي ومدارس اللغات ومراكز الشباب، ونوفر الإسعافات الأولية والحكام ومحطات مياه مجانية.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-41',
    number: 41,
    numberLabel: '41',
    title: 'Ist bequemes Essen gut für uns?',
    titleAr: 'هل الطعام الجاهز المريح جيد لنا؟',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Unser Alltag wird immer dichter getaktet – und das spiegelt sich auch auf dem Teller wider. Vorgefertigte oder teilfertige Lebensmittel, sogenanntes Convenience Food, versprechen schnelle Zubereitung, gleichbleibenden Geschmack und Verfügbarkeit rund ums Jahr. Viele Berufstätige schätzen diese Zeitersparnis sehr. Kritiker sehen genau darin jedoch ein Problem: Essen werde zunehmend nebenbei und hastig konsumiert, statt als bewusste Pause im Tagesablauf.',
        'Hinzu kommen gesundheitliche und ökologische Einwände. Durch industrielle Verarbeitung und Konservierung gehen wertvolle Vitamine und Nährstoffe verloren; zugleich enthalten viele Fertiggerichte übermäßig viel Zucker, Salz und ungesunde Fette, was Übergewicht, Diabetes und Herz-Kreislauf-Erkrankungen begünstigen kann. Auch der hohe Verpackungsmüll und fehlende Saisonalität stehen in der Kritik.',
        'Befürworter halten dagegen, dass Bequemlichkeit und Qualität sich keineswegs ausschließen: Heute reiche die Palette von Bio-Fertiggerichten bis zu hochwertigen Spezialitäten. Für Gegner bleibt dennoch ein kultureller und sozialer Verlust bestehen – wenn kaum noch frisch gekocht wird, schwinden Kochkenntnisse und das gemeinsame Essen als verbindendes Ritual in Familie und Freundeskreis.',
      ],
    },
    teil3: {
      titleDe: 'Wohltätiges Theaterstück organisieren',
      titleAr: 'تنظيم عرض مسرحي خيري والتبرع بعائداته',
      promptDe:
        'Sie organisieren gemeinsam ein Theaterstück, dessen gesamter Erlös einem wohltätigen Zweck zugutekommen soll. Planen Sie alle wichtigen Schritte: Auswahl des Stücks, Rollen und Proben, Veranstaltungsort, Ticketverkauf sowie Auswahl des Spendenprojekts.',
    },
    help: {
      proArguments: [
        {
          de: 'Fertig- und Teilfertigprodukte sparen nach einem langen Arbeitstag wertvolle Zeit und erleichtern den Alltag von Alleinstehenden oder Familien.',
          ar: 'توفر الأطعمة الجاهزة وشبه الجاهزة وقتاً ثميناً بعد يوم عمل طويل وتسهل حياة الأفراد والأسر.',
        },
        {
          de: 'Gekühlte oder tiefgefrorene Produkte wie vorgeschnittenes Gemüse in Bio-Qualität können durchaus vitaminreich und praktisch sein.',
          ar: 'المنتجات المبردة أو المجمدة مثل الخضروات العضوية المقطعة مسبقاً قد تكون غنية بالفيتامينات وعملية جداً.',
        },
        {
          de: 'Genaue Portionsgrößen helfen manchmal sogar dabei, weniger Lebensmittel wegzuwerfen.',
          ar: 'تحديد حجم الحصص بدقة قد يساعد أحياناً في تقليل هدر الطعام.',
        },
      ],
      contraArguments: [
        {
          de: 'Stark verarbeitete Fertiggerichte enthalten oft versteckten Zucker, zu viel Salz, Zusatzstoffe und ungesunde Fette.',
          ar: 'تحتوي الوجبات المصنعة غالباً على سكريات مخفية وكميات كبيرة من الملح والمواد الحافظة والدهون غير الصحية.',
        },
        {
          de: 'Einzelverpackungen erzeugen enorme Mengen Plastikmüll und schaden der Umwelt.',
          ar: 'العبوات الفردية تنتج كميات ضخمة من النفايات البلاستيكية وتضر بالبيئة.',
        },
        {
          de: 'Wer kaum noch selbst kocht, verliert das Gefühl für frische Zutaten und pflegt seltener das gemeinsame Essen am Tisch.',
          ar: 'من لا يطبخ بنفسه يفقد الصلة بالمكونات الطازجة ويبتعد عن طقس تناول الطعام المشترك حول المائدة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Meinung nach spricht nichts dagegen, ab und zu bei Zeitmangel zu einem guten Fertigprodukt zu greifen – im Alltag sollte aber frisches Kochen überwiegen.',
          ar: 'برأيي لا مانع من استخدام وجبة جاهزة جيدة أحياناً عند ضيق الوقت، لكن الطبخ الطازج يجب أن يكون الأساس يومياً.',
        },
        {
          de: 'Ich unterscheide klar zwischen tiefgekühltem Naturgemüse und stark verarbeiteten Fertigmahlzeiten voller Zusatzstoffe.',
          ar: 'أميز بوضوح بين الخضار المجمدة الطبيعية وبين الوجبات المصنعة المليئة بالإضافات.',
        },
        {
          de: 'Wer am Wochenende vorkocht, isst unter der Woche genauso schnell, aber viel gesünder und günstiger.',
          ar: 'تحضير الوجبات مسبقاً في عطلة نهاية الأسبوع يمنح نفس السرعة خلال الأسبوع لكن بطريقة أصح وأوفر.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir wählen eine unterhaltsame, leicht verständliche Komödie und bitten ein lokales Kulturzentrum oder eine Schule um kostenlose Nutzung der Bühne.',
          ar: 'نختار مسرحية كوميدية ممتعة وسهلة الفهم ونطلب من مركز ثقافي محلي أو مدرسة استخدام المسرح مجاناً.',
        },
        {
          de: 'Wir legen einen festen Probenplan fest, organisieren einfache Requisiten und verkaufen Tickets sowohl online als auch an der Abendkasse.',
          ar: 'نضع جدول بروفات ثابتاً ونجهز ديكورات بسيطة ونبيع التذاكر عبر الإنترنت وعند مدخل القاعة.',
        },
        {
          de: 'In der Pause bieten wir selbst gebackenen Kuchen und Getränke gegen Spende an und übergeben den gesamten Erlös transparent an eine lokale Kinderhilfe.',
          ar: 'في الاستراحة نقدم كعكاً منزلياً ومشروبات مقابل تبرعات، ونسلم كامل العائدات بشفافية لجمعية محلية لرعاية الأطفال.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-42',
    number: 42,
    numberLabel: '42',
    title: 'Spezielle Schulen für hochbegabte Schüler: Separation oder Integration?',
    titleAr: 'مدارس خاصة للطلاب الموهوبين: الفصل أم الدمج؟',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Hochbegabte Kinder können ihre außergewöhnlichen Fähigkeiten nur dann voll entfalten, wenn ihre Talente früh erkannt und gezielt unterstützt werden. Unter Pädagogen und Bildungspolitikern wird jedoch seit Jahren kontrovers diskutiert, wie diese Förderung am besten gelingt: in eigenen Spezialschulen oder gemeinsam mit allen anderen Kindern im regulären Schulalltag.',
        'Befürworter spezieller Einrichtungen ziehen häufig den Vergleich zum Spitzensport oder zur Musik: Auch junge Athleten trainieren in Schwerpunktzentren, um Höchstleistungen zu erreichen. Da hochbegabte Kinder sehr unterschiedliche Stärken haben, ermöglichen kleine Spezialgruppen ein angepasstes Lerntempo ohne Langeweile. Kritiker warnen hingegen vor Ausgrenzung und elitärer Abschottung: Für eine ausgewogene Persönlichkeitsentwicklung bräuchten Kinder gemischte Klassen mit ganz unterschiedlichen Mitschülern, statt einseitig nur kognitiv gefördert zu werden.',
        'Zudem betonen Fachleute, dass Hochbegabung zunächst nur ein Potenzial darstellt. Damit daraus tatsächlich besondere Leistungen erwachsen, spielen neben hoher Intelligenz vor allem Kreativität, Motivation, soziale Kompetenz sowie ein wertschätzendes, liebevolles und zugleich anregendes Umfeld die entscheidende Rolle.',
      ],
    },
    teil3: {
      titleDe: 'Gemeinsamen Kinobesuch zum Kursabschluss planen',
      titleAr: 'تخطيط زيارة جماعية للسينما في اليوم الأخير من دورة اللغة',
      promptDe:
        'Am kommenden Freitag endet Ihr Deutschkurs, und Sie möchten zum Abschluss gemeinsam mit der Gruppe ins Kino gehen. Besprechen Sie das aktuelle Kinoprogramm, einigen Sie sich auf einen passenden Film, klären Sie Uhrzeit und Tickets und planen Sie, was Sie davor oder danach unternehmen.',
    },
    help: {
      proArguments: [
        {
          de: 'In speziellen Klassen oder Schulen werden hochbegabte Kinder individuell gefordert und leiden seltener unter Langeweile oder Unterforderung.',
          ar: 'في المدارس أو الصفوف الخاصة يحصل الطلاب الموهوبون على تحدٍ مناسب ويقل شعورهم بالملل أو عدم الاستفادة.',
        },
        {
          de: 'Sie treffen auf Gleichgesinnte mit ähnlichen Interessen, was das Gefühl verringert, ein Außenseiter zu sein.',
          ar: 'يلتقون بأقران يشاركونهم الاهتمامات نفسها، مما يقلل شعورهم بالعزلة أو الاختلاف.',
        },
        {
          de: 'Speziell geschulte Lehrkräfte können wissenschaftliche, künstlerische oder sprachliche Talente gezielt fördern.',
          ar: 'يمكن للمعلمين المدربين خصيصاً تنمية المواهب العلمية والفنية واللغوية بشكل منهجي.',
        },
      ],
      contraArguments: [
        {
          de: 'Eine räumliche Trennung birgt die Gefahr sozialer Abgrenzung und fördert mitunter ein elitäres Denken.',
          ar: 'الفصل المكاني يحمل خطر الانعزال الاجتماعي وقد يعزز أحياناً نزعة نخبوية.',
        },
        {
          de: 'Im späteren Berufs- und Alltagsleben müssen hochbegabte Menschen ebenfalls mit ganz unterschiedlichen Persönlichkeiten zusammenarbeiten.',
          ar: 'في الحياة المهنية واليومية لاحقاً سيتعامل الموهوبون مع مختلف الشخصيات، لذا يحتاجون إلى مهارات اجتماعية شاملة.',
        },
        {
          de: 'Statt getrennter Schulen wäre es gerechter, reguläre Schulen besser mit Förderkursen, Projektarbeit und Wahlmodulen auszustatten.',
          ar: 'بدلاً من عزل المدارس، من الأعدل تجهيز المدارس العادية بدورات إثرائية ومشاريع متقدمة ومجموعات مرنة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich plädiere für Integration mit gezielten Zusatzangeboten wie Fördergruppen, Wettbewerben oder dem Überspringen einzelner Kurse.',
          ar: 'أؤيد الدمج مع توفير برامج إضافية مخصصة كمجموعات التميز والمسابقات أو تسريع بعض المواد.',
        },
        {
          de: 'Nur bei extrem ausgeprägter Hochbegabung, wenn die Regelschule überfordert ist, halte ich eine Spezialschule für sinnvoll.',
          ar: 'أرى المدرسة الخاصة خياراً مناسباً فقط في حالات الموهبة الفائقة جداً عندما تعجز المدرسة العادية عن تلبية احتياجات الطفل.',
        },
        {
          de: 'Intelligenz allein reicht nicht – soziale Wärme und ein unterstützendes Umfeld sind mindestens genauso entscheidend.',
          ar: 'الذكاء وحده لا يكفي؛ فالدفء الاجتماعي والبيئة الداعمة لا تقل أهمية أبداً.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir schlagen zwei bis drei aktuelle deutsche Filme (z. B. eine Komödie oder ein Drama mit gut verständlicher Sprache) vor und lassen die Gruppe kurz abstimmen.',
          ar: 'نقترح فيلمين أو ثلاثة أفلام ألمانية حالية بلغة واضحة (مثل فيلم كوميدي أو درامي) ونجري تصويتاً سريعاً داخل المجموعة.',
        },
        {
          de: 'Wir reservieren rechtzeitig zusammenhängende Plätze für die Freitagabend-Vorstellung und prüfen Ermäßigungen für Kursteilnehmer.',
          ar: 'نحجز مقاعد متجاورة مسبقاً لعرض مساء الجمعة ونتحقق من وجود خصومات للطلاب.',
        },
        {
          de: 'Nach dem Film gehen wir gemeinsam in ein gemütliches Café neben dem Kino, um den Film zu besprechen und den Kursabschluss zu feiern.',
          ar: 'بعد الفيلم نذهب معاً إلى مقهى قريب لمناقشة الفيلم والاحتفال بانتهاء الدورة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-43',
    number: 43,
    numberLabel: '43',
    title: 'Wie sinnvoll sind Nahrungsergänzungsmittel?',
    titleAr: 'ما مدى جدوى المكملات الغذائية؟',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Kapseln, Pulver, Brausetabletten und Tropfen mit hoch dosierten Vitaminen, Mineralstoffen oder Spurenelementen füllen heute ganze Regale in Apotheken und Drogerien. Rechtlich zählen Nahrungsergänzungsmittel nicht zu den Arzneimitteln und besitzen keine nachgewiesene Heilwirkung; dennoch versprechen viele Produkte mehr Energie, Leistungsfähigkeit und starke Abwehrkräfte. Braucht der moderne Mensch solche Präparate tatsächlich?',
        'Viele Ernährungswissenschaftler betonen, dass eine abwechslungsreiche, frische Kost den Körper in der Regel vollständig mit allen notwendigen Nährstoffen versorgt. Befürworter wenden dagegen ein, dass Zeitmangel und Stress im Arbeitsalltag ausgewogene Mahlzeiten erschweren und den Nährstoffbedarf erhöhen. Zudem wird oft argumentiert, industriell erzeugte Lebensmittel enthielten heute weniger Vitamine als früher. In speziellen Lebenslagen – etwa bei rein veganer Ernährung (Vitamin B12), in der Schwangerschaft oder bei nachgewiesenem Mangel – empfehlen auch Ärztinnen und Ärzte gezielte Ergänzungen.',
        'Kritiker warnen jedoch davor, dass Nahrungsergänzungsmittel häufig ein teures Geschäft mit der Angst um die eigene Gesundheit sind. Tabletten können weder Bewegungsmangel noch eine dauerhaft ungesunde Lebensweise ausgleichen – und bei unkontrollierter Überdosierung sogar schaden.',
      ],
    },
    teil3: {
      titleDe: 'Vorbereitung auf ein Stellenangebot und Leben im Ausland',
      titleAr: 'الاستعداد لفرصة عمل والعيش في الخارج',
      promptDe:
        'Eine Person hat ein spannendes Stellenangebot im Ausland angenommen und plant, dort für längere Zeit zu leben. Überlegen Sie gemeinsam, wie man sich optimal auf den Umzug und das neue Leben vorbereitet, und sammeln Sie konkrete praktische Vorschläge.',
    },
    help: {
      proArguments: [
        {
          de: 'Bei einem ärztlich festgestellten Mangel – etwa an Vitamin D, Eisen oder Vitamin B12 – sind gezielte Präparate medizinisch sehr sinnvoll.',
          ar: 'عند وجود نقص مثبت طبياً مثل نقص فيتامين D أو الحديد أو B12 تكون المكملات الموجهة مفيدة جداً.',
        },
        {
          de: 'Für Schwangere, ältere Menschen, Leistungssportler oder Veganer können bestimmte Ergänzungen Mangelerscheinungen zuverlässig vorbeugen.',
          ar: 'بالنسبة للحوامل وكبار السن والرياضيين والنباتيين تساعد بعض المكملات على الوقاية من أعراض النقص.',
        },
        {
          de: 'In stressigen Übergangsphasen bieten geprüfte Produkte aus der Apotheke eine einfache Übergangshilfe.',
          ar: 'في فترات الضغط المؤقتة قد توفر المنتجات الموثوقة من الصيدلية دعماً عملياً سهلاً.',
        },
      ],
      contraArguments: [
        {
          de: 'Für gesunde Menschen mit ausgewogener Ernährung sind teure Vitaminpillen meist überflüssig und reine Geldverschwendung.',
          ar: 'بالنسبة للأشخاص الأصحاء ذوي التغذية المتوازنة تعد حبوب الفيتامينات الباهظة غير ضرورية ومضيعة للمال.',
        },
        {
          de: 'Hoch dosierte Präparate ohne ärztliche Kontrolle können Nebenwirkungen auslösen oder die Wirkung von Medikamenten stören.',
          ar: 'الجرعات العالية من دون إشراف طبي قد تسبب آثاراً جانبية أو تتداخل مع أدوية أخرى.',
        },
        {
          de: 'Die Werbung vermittelt den falschen Eindruck, Pillen könnten frisches Gemüse, Schlaf und Bewegung ersetzen.',
          ar: 'تعطي الإعلانات انطباعاً خاطئاً بأن الحبوب يمكن أن تغني عن الخضروات الطازجة والنوم والرياضة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Meinung nach sollte man Nahrungsergänzungsmittel nicht auf Verdacht, sondern erst nach einem Bluttest und ärztlicher Beratung einnehmen.',
          ar: 'برأيي لا ينبغي تناول المكملات بشكل عشوائي، بل بعد إجراء فحص دم واستشارة طبية.',
        },
        {
          de: 'Frisches Obst, Gemüse und vollwertige Mahlzeiten sind immer die beste und natürlichste Grundlage für die Gesundheit.',
          ar: 'الفواكه والخضروات الطازجة والوجبات المتكاملة تبقى دائماً الأساس الأفضل والأكثر طبيعية للصحة.',
        },
        {
          de: 'Im Winter halte ich nach Rücksprache mit dem Arzt allenfalls Vitamin D für sinnvoll.',
          ar: 'في فصل الشتاء أرى فيتامين D وحده مفيداً غالباً بعد استشارة الطبيب.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Zuerst erstellen wir eine Checkliste für Bürokratie: Visum, Arbeitsvertrag, Krankenversicherung, Abmeldung sowie internationale Bank- und Handytarife.',
          ar: 'نعد أولاً قائمة للإجراءات الرسمية: التأشيرة وعقد العمل والتأمين الصحي وتسجيل السكن والبنك وشريحة الهاتف.',
        },
        {
          de: 'Wir suchen frühzeitig eine Übergangswohnung in Arbeitsnähe und besuchen einen kompakten Sprach- und interkulturellen Vorbereitungskurs.',
          ar: 'نبحث مبكراً عن سكن مؤقت قريب من العمل ونلتحق بدورة مكثفة في اللغة والتعارف الثقافي.',
        },
        {
          de: 'Wir knüpfen schon vor der Abreise Kontakte über Expat-Gruppen oder künftige Kollegen und klären den Umzugstransport wichtiger Gegenstände.',
          ar: 'نبني شبكة علاقات قبل السفر عبر مجموعات المغتربين أو الزملاء الجدد ونرتب شحن الأغراض الضرورية.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-44',
    number: 44,
    numberLabel: '44',
    title: 'Verbot von Gewaltspielen: Pro und Kontra',
    titleAr: 'حظر ألعاب العنف: الإيجابيات والسلبيات',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Nach tragischen Gewalttaten und Amokläufen junger Täter flammt in Deutschland regelmäßig die Forderung von Politikern und Lehrkräften nach einem vollständigen Verbot gewaltverherrlichender Computerspiele auf. Zugleich herrscht jedoch große Unsicherheit, ob ein solches Verbot reale Gewalt tatsächlich verhindern kann und wie es sich im globalen Internet überhaupt wirksam durchsetzen ließe.',
        'Viele Fachleute und Politiker warnen davor, das komplexe Phänomen Jugendgewalt auf einen einzigen Sündenbock zu reduzieren. Aggressives Verhalten entsteht fast immer durch ein Zusammenspiel mehrerer Ursachen – insbesondere spielen das familiäre Umfeld, psychische Belastungen, Mobbing sowie Eltern und Lehrkräfte als verlässliche Vorbilder eine Schlüsselrolle.',
        'Befürworter strenger Verbote argumentieren hingegen, dass extreme Gewaltspiele das moralische Empfinden abstumpfen können: Wer im virtuellen Raum skrupellos Gewalt anwendet, werde als stark und siegreich belohnt, ohne friedliche Konfliktlösungen zu erleben. Bei labilen Jugendlichen könnten solche Denkmuster das Risiko aggressiver Handlungen verstärken. Einig sind sich viele Beobachter immerhin darin, dass sinnvolle, gewaltfreie Freizeitangebote und echte soziale Einbindung Jugendliche am besten schützen.',
      ],
    },
    teil3: {
      titleDe: 'Museumsbesuch mit Kursteilnehmerinnen und -teilnehmern planen',
      titleAr: 'تخطيط زيارة متحف مع زملاء دورة اللغة',
      promptDe:
        'Sie planen gemeinsam mit Ihren Kolleginnen und Kollegen aus dem Sprachkurs einen Museumsbesuch. Tauschen Sie Ihre Ideen aus und entwickeln Sie konkrete Vorschläge zu Auswahl des Museums, Termin, Anfahrt, Führung und einem gemeinsamen Abschluss.',
    },
    help: {
      proArguments: [
        {
          de: 'Ein strenger Jugendschutz und Verbote extrem brutaler Inhalte verhindern, dass Kinder und labile Jugendliche emotional abstumpfen.',
          ar: 'حماية الشباب الصارمة وحظر المحتوى شديد العنف تمنع تبلد المشاعر لدى الأطفال والمراهقين الحساسين.',
        },
        {
          de: 'Manche Spiele belohnen rücksichtslose Gewalt als schnelle Lösung und vermitteln verzerrte Vorbilder.',
          ar: 'بعض الألعاب تكافئ العنف كحل سريع وتقدم نماذج سلوكية مشوهة.',
        },
        {
          de: 'Klare staatliche Regeln unterstützen Eltern dabei, den Medienkonsum ihrer Kinder besser zu begrenzen.',
          ar: 'القواعد القانونية الواضحة تساعد الأهل على ضبط استهلاك أطفالهم للألعاب الرقمية.',
        },
      ],
      contraArguments: [
        {
          de: 'Millionen Menschen spielen weltweit Actionspiele, ohne jemals im echten Leben gewalttätig zu werden.',
          ar: 'ملايين الأشخاص حول العالم يلعبون ألعاب الحركة من دون أن يصبحوا عنيفين في الواقع أبداً.',
        },
        {
          de: 'Im Zeitalter internationaler Downloads und Streaming-Plattformen lässt sich ein nationales Verbot kaum wirksam kontrollieren.',
          ar: 'في عصر التحميل عبر الإنترنت يصعب عملياً تطبيق حظر وطني بشكل كامل وفعّال.',
        },
        {
          de: 'Verbote lenken von den wahren Ursachen von Jugendgewalt ab: Vernachlässigung, fehlende Perspektiven, Mobbing und mangelnde psychologische Hilfe.',
          ar: 'الحظر يصرف الانتباه عن الأسباب الحقيقية للعنف مثل الإهمال والتنمر وغياب الدعم النفسي والفرص.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich halte strenge Altersfreigaben und wirksame Kontrollen beim Verkauf für sinnvoller als pauschale Verbote für Erwachsene.',
          ar: 'أرى أن التصنيف العمري الصارم والرقابة الفعالة عند البيع أجدى من الحظر الشامل للبالغين.',
        },
        {
          de: 'Noch wichtiger als Verbote sind gute Elternarbeit, Schulpsychologen und attraktive Sport- und Jugendclubs.',
          ar: 'الأهم من المنع هو دور الأسرة والأخصائيين النفسيين في المدارس وتوفير نوادٍ رياضية وشبابية جاذبة.',
        },
        {
          de: 'Eltern sollten genau hinsehen, was ihre Kinder spielen, und mit ihnen über die Grenze zwischen Spiel und Realität sprechen.',
          ar: 'يجب على الأهل متابعة ما يلعبه أطفالهم والحوار معهم حول الفارق بين اللعبة والواقع.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir suchen ein thematisch spannendes Museum (z. B. Technik-, Geschichts- oder Kunstmuseum), das für verschiedene Interessen etwas bietet.',
          ar: 'نختار متحفاً جذاباً ومتنوعاً مثل متحف العلوم أو التاريخ أو الفن ليلبي اهتمامات مختلف الزملاء.',
        },
        {
          de: 'Wir wählen einen Nachmittag mit vergünstigtem Eintritt oder einen Sonntag, reservieren eine kompakte Führung oder Audioguides auf Deutsch.',
          ar: 'نختار موعداً بتذكرة مخفضة أو يوم أحد، ونحجز جولة إرشادية قصيرة أو أجهزة دليل صوتي بالألمانية.',
        },
        {
          de: 'Wir vereinbaren einen gemeinsamen Treffpunkt an der U-Bahn und planen anschließend eine kleine Kaffeerunde, um unsere Lieblingsstücke vorzustellen.',
          ar: 'نتفق على نقطة التقاء عند محطة المترو، وبعد الجولة نجلس في مقهى قريب ليتحدث كل منا عن أكثر عمل أعجبه.',
        },
      ],
    },
  },
];
