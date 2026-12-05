import type { ExamThemeDomain } from '../types/unifiedExamTraining';

export interface UnifiedThemeBlueprint {
  setNumber: number;
  slug: string;
  domain: ExamThemeDomain;
  domainLabelDe: string;
  title: string;
  // Level-calibrated Reading texts (3 distinct texts per set!)
  readingTextsBasic: [
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string },
  ];
  readingTextsAdvanced: [
    { title: string; body: string },
    { title: string; body: string },
    { title: string; body: string },
  ];
  readingQuestions: {
    targetIndex: 0 | 1 | 2;
    promptBasic: string;
    promptAdvanced: string;
    options: [string, string, string]; // correct is always mapped via correctIndex
    correctIndex: 0 | 1 | 2;
    explanationDe: string;
    explanationAr: string;
    evidenceQuote: string;
  }[];
  // Sprachbausteine (used for TELC)
  sprachbausteineTitle: string;
  sprachbausteineBodyBasic: string;
  sprachbausteineBodyAdvanced: string;
  sprachbausteineItems: {
    prompt: string;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanationDe: string;
    explanationAr: string;
  }[];
  // Hören
  listeningTitle: string;
  listeningTranscriptBasic: { speaker: string; text: string }[];
  listeningTranscriptAdvanced: { speaker: string; text: string }[];
  listeningQuestions: {
    prompt: string;
    isTrueFalse: boolean;
    options?: [string, string, string];
    correctKey: string;
    explanationDe: string;
    explanationAr: string;
  }[];
  // Schreiben
  writingTaskType: string;
  writingTitle: string;
  writingSituation: string;
  writingRegister: 'formell' | 'halbformell' | 'informell';
  writingPoints: [string, string, string, string];
  writingModelBasic: string;
  writingModelAdvanced: string;
  // Sprechen (Teil 1, 2, 3)
  speakingPart1Topic: string;
  speakingPart1Task: string;
  speakingPart2Topic: string;
  speakingPart2Task: string;
  speakingPart3Topic: string;
  speakingPart3Task: string;
  speakingDialogues: [
    { speaker: string; text: string }[],
    { speaker: string; text: string }[],
    { speaker: string; text: string }[],
  ];
}

export const THEME_BLUEPRINTS_PART_1: UnifiedThemeBlueprint[] = [
  // SET 1: Gesundheit, Medizin & Pflege — Krankenhausalltag & Pflegeberufe
  {
    setNumber: 1,
    slug: 'krankenhaus-pflege',
    domain: 'gesundheit',
    domainLabelDe: 'Gesundheit, Medizin & Pflege',
    title: 'Krankenhausalltag & Pflegeberufe',
    readingTextsBasic: [
      {
        title: 'Frühdienst auf der Station',
        body: 'Um sechs Uhr morgens beginnt der Frühdienst im Klinikum Nord. Zuerst sprechen die Pflegekräfte kurz mit der Nachtschicht. Danach messen sie Fieber und Blutdruck und bringen das Frühstück zu den Patienten.',
      },
      {
        title: 'Ausbildung in der Pflege',
        body: 'In Deutschland dauert die Ausbildung zur Pflegefachkraft drei Jahre. Die Auszubildenden lernen in der Berufsschule und arbeiten praktisch im Krankenhaus. Schon im ersten Jahr bekommen sie ein gutes Gehalt.',
      },
      {
        title: 'Neue Ruhezeiten für Besucher',
        body: 'Ab nächsten Monat gelten neue Besuchszeiten von 14 bis 19 Uhr. Am Vormittag finden viele Untersuchungen statt, deshalb sollen Angehörige erst am Nachmittag kommen. Ausnahmen gelten nur für die Kinderstation.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Übergabe und Koordination im Klinikalltag',
        body: 'Pünktlich um sechs Uhr morgens übernimmt der Frühdienst im Klinikum Nord die Verantwortung für dreißig stationäre Patienten. In einer strukturierten Übergabe berichtet die Nachtschicht über Vitalwerte, Medikationsänderungen und besondere Vorkommnisse, bevor die morgendliche Visite vorbereitet wird.',
      },
      {
        title: 'Generalistische Pflegeausbildung mit Perspektive',
        body: 'Seit der Reform vereint die dreijährige generalistische Pflegeausbildung Kranken-, Kinderkranken- und Altenpflege unter einem Dach. Durch die europaweite Anerkennung und attraktive Ausbildungsvergütungen gewinnt das Berufsfeld zunehmend internationale Bewerber, obwohl der Schichtdienst hohe Belastbarkeit erfordert.',
      },
      {
        title: 'Angepasste Besuchsregelung zur Patientenentlastung',
        body: 'Um diagnostische Abläufe am Vormittag störungsfrei zu gestalten, begrenzt die Klinikleitung die regulären Besuchszeiten künftig auf das Zeitfenster von 14 bis 19 Uhr. Medizinisch begründete Ausnahmen bleiben auf der Pädiatrie und der Palliativstation nach Rücksprache weiterhin bestehen.',
      },
    ],
    readingQuestions: [
      {
        targetIndex: 0,
        promptBasic: 'Was machen die Pflegekräfte im Frühdienst zuerst?',
        promptAdvanced: 'Welcher Schritt steht am Beginn des Frühdienstes im Klinikum Nord?',
        options: [
          'Sie führen die Übergabe mit der Nachtschicht durch.',
          'Sie entlassen die Patienten nach Hause.',
          'Sie öffnen die Cafeteria für Besucher.',
        ],
        correctIndex: 0,
        explanationDe: 'In Text 1 findet direkt zu Dienstbeginn die Übergabe mit der Nachtschicht statt.',
        explanationAr: 'في النص 1 تبدأ الوردية الصباحية مباشرة بتسليم المعلومات من الوردية الليلية.',
        evidenceQuote: 'übergabe / sprechen die Pflegekräfte kurz mit der Nachtschicht',
      },
      {
        targetIndex: 1,
        promptBasic: 'Wie lange dauert die Ausbildung zur Pflegefachkraft in Deutschland?',
        promptAdvanced: 'Welches Merkmal kennzeichnet die generalistische Pflegeausbildung laut Text 2?',
        options: [
          'Sie dauert ein Jahr und ist unbezahlt.',
          'Sie dauert drei Jahre und wird vergütet.',
          'Sie findet ausschließlich online statt.',
        ],
        correctIndex: 1,
        explanationDe: 'Text 2 nennt ausdrücklich eine dreijährige Dauer mit Vergütung.',
        explanationAr: 'يذكر النص 2 بوضوح أن مدة التكوين ثلاث سنوات مع راتب تدريبي.',
        evidenceQuote: 'drei Jahre / Ausbildungsvergütungen',
      },
      {
        targetIndex: 2,
        promptBasic: 'Warum sollen Besucher erst ab 14 Uhr ins Krankenhaus kommen?',
        promptAdvanced: 'Aus welchem Grund werden Besuche auf den Nachmittag verlegt?',
        options: [
          'Weil das Krankenhaus morgens geschlossen ist.',
          'Weil am Vormittag Untersuchungen und Abläufe stattfinden.',
          'Weil der Parkplatz erst nachmittags öffnet.',
        ],
        correctIndex: 1,
        explanationDe: 'Am Vormittag sollen Untersuchungen ohne Störungen ablaufen.',
        explanationAr: 'في الفترة الصباحية تُجرى الفحوصات الطبية دون إزعاج.',
        evidenceQuote: 'diagnostische Abläufe am Vormittag / Untersuchungen',
      },
      {
        targetIndex: 2,
        promptBasic: 'Wo gibt es eine Ausnahme bei den Besuchszeiten?',
        promptAdvanced: 'Für welche Bereiche gelten laut Text 3 weiterhin Ausnahmeregelungen?',
        options: [
          'In der Verwaltung und Kantine.',
          'Auf der Kinderstation (Pädiatrie).',
          'In der Apotheke im Erdgeschoss.',
        ],
        correctIndex: 1,
        explanationDe: 'Text 3 nennt ausdrücklich Ausnahmen für die Kinderstation bzw. Pädiatrie.',
        explanationAr: 'يذكر النص 3 استثناءً واضحاً لقسم الأطفال.',
        evidenceQuote: 'Kinderstation / Pädiatrie',
      },
      {
        targetIndex: 1,
        promptBasic: 'Welche Aussage zur Pflegeausbildung stimmt?',
        promptAdvanced: 'Welche Herausforderung wird am Ende von Text 2 erwähnt?',
        options: [
          'Der Schichtdienst verlangt hohe Belastbarkeit.',
          'Man darf nur im Heimatland arbeiten.',
          'Es gibt keine praktischen Einsätze.',
        ],
        correctIndex: 0,
        explanationDe: 'Der Beruf bietet gute Chancen, erfordert aber im Schichtdienst Belastbarkeit.',
        explanationAr: 'يتطلب العمل بنظام الورديات قدرة عالية على التحمل.',
        evidenceQuote: 'Schichtdienst hohe Belastbarkeit erfordert',
      },
    ],
    sprachbausteineTitle: 'E-Mail an die Pflegedienstleitung',
    sprachbausteineBodyBasic:
      'Sehr geehrte Frau Keller, ich interessiere mich sehr [1] eine Ausbildung in Ihrer Klinik. [2] ich bereits ein Praktikum gemacht habe, kenne ich den Alltag auf der Station. Ich möchte wissen, [3] noch Plätze frei sind. [4] des Praktikums habe ich viel gelernt. Über eine Antwort [5] ich mich sehr freuen.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrte Frau Keller, mit großem Interesse bewerbe ich mich [1] einen Ausbildungsplatz in Ihrem Klinikum. [2] ich bereits ein sechsmonatiges Pflegepraktikum absolviert habe, bin ich mit dem Schichtbetrieb vertraut. Gerne wüsste ich, [3] eine Hospitation vorab möglich wäre. [4] meiner Tätigkeit habe ich Teamfähigkeit unter Beweis gestellt. Über eine Einladung [5] ich mich sehr freuen.',
    sprachbausteineItems: [
      {
        prompt: 'Lücke [1]: Präposition nach „sich interessieren / sich bewerben“',
        options: ['für / um', 'über', 'auf'],
        correctIndex: 0,
        explanationDe: 'Man interessiert sich „für“ etwas bzw. bewirbt sich „um“ einen Platz.',
        explanationAr: 'الفعل يأخذ حرف الجر für / um حسب السياق.',
      },
      {
        prompt: 'Lücke [2]: Kausaler Nebensatz am Satzanfang',
        options: ['Obwohl', 'Da', 'Trotzdem'],
        correctIndex: 1,
        explanationDe: '„Da“ leitet einen begründenden Nebensatz am Satzanfang ein.',
        explanationAr: 'أداة الربط السببية Da تبدأ جملة فرعية في بداية الجملة.',
      },
      {
        prompt: 'Lücke [3]: Indirekte Ja/Nein-Frage',
        options: ['ob', 'dass', 'weil'],
        correctIndex: 0,
        explanationDe: 'Nach „wissen / fragen“ ohne Fragewort steht „ob“.',
        explanationAr: 'في السؤال غير المباشر دون أداة استفهام نستخدم ob.',
      },
      {
        prompt: 'Lücke [4]: Temporale Präposition mit Genitiv',
        options: ['Während', 'Ohne', 'Gegen'],
        correctIndex: 0,
        explanationDe: '„Während“ + Genitiv beschreibt den Zeitraum des Praktikums.',
        explanationAr: 'حرف الجر Während يدل على المدة الزمنية مع المضاف إليه.',
      },
      {
        prompt: 'Lücke [5]: Höflicher Konjunktiv II am Briefende',
        options: ['werde', 'würde', 'will'],
        correctIndex: 1,
        explanationDe: 'Standardformel für höfliche Schreiben: „würde ich mich sehr freuen“.',
        explanationAr: 'الصيغة المهذبة القياسية في نهاية الرسالة هي würde ich mich freuen.',
      },
    ],
    listeningTitle: 'Interview mit einer Stationsleitung im Klinikum',
    listeningTranscriptBasic: [
      { speaker: 'Moderator', text: 'Hallo Frau Demir! Sie arbeiten seit zehn Jahren als Pflegefachkraft. Was gefällt Ihnen besonders?' },
      { speaker: 'Frau Demir', text: 'Der Kontakt mit den Menschen ist wunderbar. Kein Tag ist langweilig, und wir helfen uns im Team immer gegenseitig.' },
      { speaker: 'Moderator', text: 'Was ist manchmal schwierig?' },
      { speaker: 'Frau Demir', text: 'Der Nachtdienst ist am Anfang anstrengend. Aber danach habe ich meistens drei freie Tage am Stück.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Moderator', text: 'Frau Demir, Sie leiten seit fünf Jahren die chirurgische Station. Was motiviert Sie trotz des Fachkräftemangels?' },
      { speaker: 'Frau Demir', text: 'Ganz klar der Zusammenhalt im interdisziplinären Team und die Dankbarkeit der Patientinnen und Patienten nach einer gelungenen Genesung.' },
      { speaker: 'Moderator', text: 'Wie gelingt der Ausgleich zum belastenden Schichtdienst?' },
      { speaker: 'Frau Demir', text: 'Wir arbeiten inzwischen mit einem Wunschdienstplan. Wer Nachtschichten übernimmt, erhält verbindlich drei zusammenhängende Erholungstage.' },
    ],
    listeningQuestions: [
      {
        prompt: 'Frau Demir schätzt besonders die gute Zusammenarbeit im Team.',
        isTrueFalse: true,
        correctKey: 'richtig',
        explanationDe: 'Sie betont ausdrücklich den Zusammenhalt bzw. die gegenseitige Hilfe im Team.',
        explanationAr: 'تؤكد السيدة دمير بوضوح على روح التعاون داخل الفريق.',
      },
      {
        prompt: 'Nach Nachtschichten bekommt Frau Demir in der Regel drei freie Tage am Stück.',
        isTrueFalse: true,
        correctKey: 'richtig',
        explanationDe: 'Sie erwähnt direkt drei zusammenhängende freie Tage bzw. Erholungstage.',
        explanationAr: 'تذكر حصولها على ثلاثة أيام راحة متتالية بعد الوردية الليلية.',
      },
      {
        prompt: 'Frau Demir findet ihren Berufsalltag meistens eintönig und langweilig.',
        isTrueFalse: true,
        correctKey: 'falsch',
        explanationDe: 'Sie beschreibt die Arbeit als abwechslungsreich und erfüllend.',
        explanationAr: 'تصف عملها بأنه متنوع ومليء بالتواصل الإنساني وليس مملاً.',
      },
      {
        prompt: 'Welche Regelung hilft dem Team beim Dienstplan?',
        isTrueFalse: false,
        options: [
          'Es gibt feste Erholungstage nach Nachtdiensten.',
          'Nachtschichten wurden komplett abgeschafft.',
          'Jeder arbeitet nur zwei Stunden täglich.',
        ],
        correctKey: 'a',
        explanationDe: 'Nach der Nachtschicht folgen drei freie Erholungstage.',
        explanationAr: 'بعد العمل الليلي يحصل الموظف على أيام راحة ثابتة.',
      },
    ],
    writingTaskType: 'Formelle Bewerbungsanfrage',
    writingTitle: 'Anfrage für ein Pflegepraktikum im Krankenhaus',
    writingSituation: 'Sie möchten ein vierwöchiges Pflegepraktikum in einer deutschen Klinik absolvieren.',
    writingRegister: 'formell',
    writingPoints: [
      'Vorstellung Ihrer Person und aktuelles Sprachniveau',
      'Warum Sie im Bereich Pflege und Medizin arbeiten möchten',
      'Gewünschter Zeitraum für das Praktikum',
      'Bitte um Informationen zu den benötigten Unterlagen',
    ],
    writingModelBasic:
      'Sehr geehrte Damen und Herren,\n\nmein Name ist Nadia Benali und ich lerne derzeit Deutsch. Ich möchte bald eine Ausbildung in der Pflege beginnen, weil ich sehr gerne mit Menschen arbeite und kranken Personen helfen möchte.\n\nDeshalb frage ich an, ob ich im nächsten Monat ein Praktikum bei Ihnen machen kann. Welche Unterlagen soll ich Ihnen schicken?\n\nVielen Dank im Voraus!\nMit freundlichen Grüßen\nNadia Benali',
    writingModelAdvanced:
      'Sehr geehrte Damen und Herren,\n\nmit großem Interesse verfolge ich die Arbeit Ihres Klinikums und möchte mich heute um ein vierwöchiges Pflegepraktikum bewerben. Derzeit bereite ich mich intensiv auf meine Deutschprüfung vor und plane im kommenden Herbst den Einstieg in die generalistische Pflegeausbildung.\n\nDer Umgang mit Patientinnen und Patienten sowie die Arbeit in einem engagierten Team motivieren mich besonders. Gerne würde ich das Praktikum im Zeitraum vom 1. bis 30. Mai absolvieren, um den Stationsalltag praxisnah kennenzulernen.\n\nKönnten Sie mir bitte mitteilen, welche Unterlagen und Impfnachweise für eine Bewerbung erforderlich sind? Über eine positive Rückmeldung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nNadia Benali',
    speakingPart1Topic: 'Gesundheit & Pflegeberufe',
    speakingPart1Task: 'Stellen Sie einen Gesundheitsberuf vor, den Sie wichtig finden, und erklären Sie warum.',
    speakingPart2Topic: 'Wie können Pflegeberufe attraktiver werden?',
    speakingPart2Task: 'Diskutieren Sie über Arbeitszeiten, Bezahlung und Anerkennung im Gesundheitswesen.',
    speakingPart3Topic: 'Erste-Hilfe-Kurs für die Lerngruppe organisieren',
    speakingPart3Task: 'Planen Sie gemeinsam Termin, Ort, Kursleitung und Kosten für einen Erste-Hilfe-Workshop.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Ich möchte heute über den Beruf der Pflegefachkraft sprechen, weil er für unsere Gesellschaft unverzichtbar ist.' },
        { speaker: 'Prüfer/in', text: 'Welche Eigenschaften braucht man Ihrer Meinung nach besonders?' },
        { speaker: 'Prüfling', text: 'Vor allem Geduld, Empathie und die Fähigkeit, auch in stressigen Situationen ruhig zu bleiben.' },
      ],
      [
        { speaker: 'Partner A', text: 'Meiner Ansicht nach sind verlässliche Dienstpläne genauso wichtig wie ein höheres Gehalt.' },
        { speaker: 'Partner B', text: 'Da stimme ich dir zu. Außerdem sollte digitale Dokumentation mehr Zeit für die Patienten schaffen.' },
      ],
      [
        { speaker: 'Partner A', text: 'Sollen wir den Erste-Hilfe-Kurs am Samstagvormittag im Gemeindezentrum buchen?' },
        { speaker: 'Partner B', text: 'Gute Idee! Ich rufe beim Roten Kreuz an und frage nach den Gruppenpreisen.' },
      ],
    ],
  },

  // SET 2: Gesundheit, Medizin & Pflege — Gesunde Ernährung & Prävention
  {
    setNumber: 2,
    slug: 'gesunde-ernaehrung',
    domain: 'gesundheit',
    domainLabelDe: 'Gesundheit, Medizin & Pflege',
    title: 'Gesunde Ernährung & Prävention',
    readingTextsBasic: [
      {
        title: 'Frisches Kochen in der Schulkantine',
        body: 'In der Gesamtschule am Park kocht das Küchenteam jetzt jeden Tag frisch. Es gibt weniger Zucker und mehr regionales Gemüse. Viele Schüler essen seitdem lieber in der Mensa.',
      },
      {
        title: 'Warum genug Wasser so wichtig ist',
        body: 'Ärzte raten Erwachsenen, mindestens anderthalb Liter Wasser am Tag zu trinken. Wer zu wenig trinkt, wird schnell müde und kann sich beim Lernen schlechter konzentrieren.',
      },
      {
        title: 'Vorsorge beim Hausarzt',
        body: 'Die gesetzliche Krankenkasse bezahlt regelmäßige Vorsorgeuntersuchungen. Dabei prüft die Ärztin Blutwerte und Kreislauf, damit Krankheiten früh erkannt werden.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Ernährungswende in Gemeinschaftsküchen',
        body: 'Immer mehr Kantinen und Schulmensen reduzieren stark verarbeitete Fertigprodukte zugunsten saisonaler Vollwertkost. Eine aktuelle Studie zeigt, dass transparente Herkunftsangaben und ansprechende vegetarische Gerichte die Akzeptanz bei Jugendlichen deutlich steigern.',
      },
      {
        title: 'Flüssigkeitshaushalt und kognitive Leistung',
        body: 'Schon ein leichter Flüssigkeitsmangel von zwei Prozent beeinträchtigt nachweislich die Reaktionsfähigkeit und Konzentration im Arbeitsalltag. Ernährungsmediziner empfehlen daher ungesüßte Getränke wie Leitungswasser oder Kräutertee statt zuckerhaltiger Erfrischungsgetränke.',
      },
      {
        title: 'Prävention statt teurer Spätbehandlung',
        body: 'Gesetzliche Krankenkassen fördern neben dem regulären Check-up ab 35 Jahren auch zertifizierte Ernährungs- und Bewegungskurse. Wer rechtzeitig Risikofaktoren wie Bluthochdruck erkennt, senkt das Risiko chronischer Folgeerkrankungen erheblich.',
      },
    ],
    readingQuestions: [
      {
        targetIndex: 0,
        promptBasic: 'Was hat sich in der Schulkantine geändert?',
        promptAdvanced: 'Welche Maßnahme verbessert laut Text 1 die Akzeptanz gesunder Mensagerichte?',
        options: [
          'Es wird frisch mit regionalen, weniger verarbeiteten Zutaten gekocht.',
          'Die Kantine bietet nur noch Süßigkeiten an.',
          'Die Schüler müssen ihr eigenes Geschirr mitbringen.',
        ],
        correctIndex: 0,
        explanationDe: 'Text 1 beschreibt frische Zubereitung mit regionalem Gemüse bzw. Vollwertkost.',
        explanationAr: 'يوضح النص 1 أن الطهي الطازج بالمكونات الإقليمية يرفع الإقبال.',
        evidenceQuote: 'kocht das Küchenteam jetzt jeden Tag frisch / saisonaler Vollwertkost',
      },
      {
        targetIndex: 1,
        promptBasic: 'Was passiert, wenn man zu wenig Wasser trinkt?',
        promptAdvanced: 'Welche Folge hat bereits ein geringer Flüssigkeitsmangel laut Text 2?',
        options: [
          'Man schläft zwölf Stunden länger.',
          'Konzentration und Leistungsfähigkeit lassen nach.',
          'Man braucht keinen Sport mehr zu machen.',
        ],
        correctIndex: 1,
        explanationDe: 'Flüssigkeitsmangel führt zu Müdigkeit und geringerer Konzentration.',
        explanationAr: 'نقص السوائل يؤدي إلى التعب وضعف التركيز.',
        evidenceQuote: 'Konzentration / beeinträchtigt nachweislich die Reaktionsfähigkeit',
      },
      {
        targetIndex: 2,
        promptBasic: 'Wer übernimmt die Kosten für regelmäßige Vorsorgeuntersuchungen?',
        promptAdvanced: 'Was unterstützen gesetzliche Krankenkassen laut Text 3?',
        options: [
          'Nur teure Wellness-Hotels im Ausland.',
          'Regelmäßige Vorsorgeuntersuchungen und Präventionskurse.',
          'Keine medizinischen Untersuchungen.',
        ],
        correctIndex: 1,
        explanationDe: 'Gesetzliche Krankenkassen zahlen Check-ups und zertifizierte Präventionskurse.',
        explanationAr: 'تغطي شركات التأمين الصحي الفحوصات الوقائية والدورات المعتمدة.',
        evidenceQuote: 'gesetzliche Krankenkasse bezahlt regelmäßige Vorsorgeuntersuchungen',
      },
      {
        targetIndex: 1,
        promptBasic: 'Welche Getränke empfehlen Mediziner für den Alltag?',
        promptAdvanced: 'Wozu raten Ernährungsmediziner in Text 2?',
        options: [
          'Zuckerhaltige Energydrinks.',
          'Wasser oder ungesüßten Kräutertee.',
          'Ausschließlich starken Espresso.',
        ],
        correctIndex: 1,
        explanationDe: 'Wasser und ungesüßte Tees sind optimal für den Flüssigkeitshaushalt.',
        explanationAr: 'ينصح الأطباء بالماء والشاي غير المحلى.',
        evidenceQuote: 'Leitungswasser oder Kräutertee',
      },
      {
        targetIndex: 2,
        promptBasic: 'Warum sind Vorsorgetermine sinnvoll?',
        promptAdvanced: 'Welchen Nutzen hat das frühzeitige Erkennen von Risikofaktoren?',
        options: [
          'Es senkt das Risiko chronischer Folgeerkrankungen.',
          'Man muss nie wieder Gemüse essen.',
          'Man erhält automatisch ein Rezept für Urlaub.',
        ],
        correctIndex: 0,
        explanationDe: 'Früherkennung beugt chronischen Erkrankungen wirksam vor.',
        explanationAr: 'الكشف المبكر يقلل خطر الأمراض المزمنة بشكل كبير.',
        evidenceQuote: 'früh erkannt / senkt das Risiko chronischer Folgeerkrankungen',
      },
    ],
    sprachbausteineTitle: 'Kursanmeldung Ernährungsberatung',
    sprachbausteineBodyBasic:
      'Liebe Frau König, ich möchte mich [1] Ihren Kurs „Gesund kochen“ anmelden. Ich arbeite viel [2] habe abends wenig Zeit zum Kochen. Deshalb suche ich schnelle Rezepte, [3] gesund und günstig sind. Findet der Kurs [4] Dienstag statt? Ich freue mich [5] Ihre Rückmeldung.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrte Frau König, hiermit melde ich mich verbindlich [1] Ihr Präventionsseminar „Alltagstaugliche Ernährung“ an. [2] mein Berufsalltag sehr hektisch ist, möchte ich künftig bewusster kochen. Besonders interessiere ich mich für Gerichte, [3] sich gut vorbereiten lassen. Wird der Kurs [4] den Krankenkassen bezuschusst? Ich freue mich [5] eine kurze Bestätigung.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Präposition bei „sich anmelden“', options: ['für', 'mit', 'aus'], correctIndex: 0, explanationDe: '„sich für einen Kurs anmelden“ verlangt „für“ + Akkusativ.', explanationAr: 'الفعل sich anmelden يأخذ حرف الجر für.' },
      { prompt: 'Lücke [2]: Passende Verbindung', options: ['obwohl / und', 'sondern', 'trotz'], correctIndex: 0, explanationDe: 'Verbindet die Aussage logisch mit dem Arbeitsalltag.', explanationAr: 'تربط الجملتين منطقياً.' },
      { prompt: 'Lücke [3]: Relativpronomen Plural', options: ['den', 'die', 'das'], correctIndex: 1, explanationDe: 'Plural Nominativ „Rezepte / Gerichte, die ...“.', explanationAr: 'ضمير الوصل للجمع في حالة الرفع هو die.' },
      { prompt: 'Lücke [4]: Präposition (Wochentag / Passiv-Agens)', options: ['am / von', 'bei', 'nach'], correctIndex: 0, explanationDe: 'Zeitpunkt „am Dienstag“ bzw. Passiv „von den Krankenkassen“.', explanationAr: 'نستخدم am للأيام و von في المبني للمجهول.' },
      { prompt: 'Lücke [5]: „sich freuen“ auf etwas Zukünftiges', options: ['über', 'auf', 'für'], correctIndex: 1, explanationDe: 'Bei etwas Zukünftigem steht „sich freuen auf“ + Akkusativ.', explanationAr: 'مع المستقبل نستخدم sich freuen auf.' },
    ],
    listeningTitle: 'Radiotipp: Gesund frühstücken vor der Arbeit',
    listeningTranscriptBasic: [
      { speaker: 'Sprecherin', text: 'Viele Menschen trinken morgens nur schnell einen Kaffee. Doch ohne Frühstück sinkt die Energie schon um zehn Uhr.' },
      { speaker: 'Ernährungsberater', text: 'Ein gutes Frühstück muss nicht kompliziert sein. Haferflocken mit Obst und Joghurt dauern nur drei Minuten.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Moderatorin', text: 'Herr Dr. Brandt, ist das Frühstück wirklich die wichtigste Mahlzeit des Tages?' },
      { speaker: 'Dr. Brandt', text: 'Entscheidend ist weniger die Uhrzeit als die Zusammensetzung: Komplexe Kohlenhydrate wie Vollkornbrot oder Haferflocken halten den Blutzucker stabil und verhindern Heißhunger am Vormittag.' },
    ],
    listeningQuestions: [
      { prompt: 'Haferflocken oder Vollkornprodukte helfen, die Energie am Vormittag stabil zu halten.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Der Experte empfiehlt Haferflocken bzw. komplexe Kohlenhydrate.', explanationAr: 'ينصح الخبير بالشوفان والحبوب الكاملة للحفاظ على الطاقة.' },
      { prompt: 'Ein gesundes Frühstück erfordert laut dem Experten mindestens eine Stunde Zubereitungszeit.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Er betont, dass es einfach und in wenigen Minuten zuzubereiten ist.', explanationAr: 'يؤكد أن الإفطار الصحي لا يستغرق سوى دقائق قليلة.' },
      { prompt: 'Nur Kaffee am Morgen führt häufig zu einem schnellen Energieabfall.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Ohne ausgewogene Mahlzeit sinkt die Energie bzw. entsteht Heißhunger.', explanationAr: 'الاكتفاء بالقهوة يؤدي سريعاً إلى هبوط الطاقة.' },
      { prompt: 'Was empfiehlt der Berater konkret?', isTrueFalse: false, options: ['Haferflocken mit Obst oder Vollkornbrot.', 'Gar nichts bis zum Abendessen essen.', 'Nur süße Limonade trinken.'], correctKey: 'a', explanationDe: 'Haferflocken und Vollkorn liefern anhaltende Energie.', explanationAr: 'الشوفان والخبز الكامل يمنحان طاقة مستمرة.' },
    ],
    writingTaskType: 'Forumsbeitrag',
    writingTitle: 'Gesunde Ernährung im stressigen Berufs- und Lernalltag',
    writingSituation: 'In einem Gesundheitsforum wird diskutiert, wie man sich trotz wenig Zeit gesund ernähren kann.',
    writingRegister: 'halbformell',
    writingPoints: [
      'Ihre eigene Meinung zu Fertigprodukten und Fast Food',
      'Wie Ihre eigene Ernährung im Alltag aussieht',
      'Zwei praktische Tipps für schnelles, gesundes Kochen',
      'Wie Arbeitgeber oder Schulen gesunde Ernährung fördern können',
    ],
    writingModelBasic:
      'Hallo zusammen,\n\nich finde das Thema sehr wichtig. Fast Food geht zwar schnell, aber man wird davon schnell müde. Deshalb koche ich abends oft Suppe oder Salat und nehme am nächsten Tag eine Portion mit.\n\nMein Tipp ist: Am Wochenende einkaufen und Gemüse vorbereiten. Außerdem sollten Schulen und Firmen frisches Obst anbieten.\nViele Grüße, Samir',
    writingModelAdvanced:
      'Hallo zusammen,\n\ngerade im vollgepackten Lern- und Berufsalltag greifen viele Menschen aus Zeitmangel zu stark verarbeiteten Fertigprodukten. Kurzfristig spart das zwar Mühe, langfristig leidet darunter jedoch sowohl die Konzentration als auch die Gesundheit.\n\nIch selbst habe gute Erfahrungen damit gemacht, zweimal pro Woche größere Portionen mit frischem Gemüse und Hülsenfrüchten vorzukochen. Mein wichtigster Tipp lautet daher: feste Einkaufslisten nutzen und gesunde Snacks wie Nüsse oder Obst immer griffbereit halten.\n\nDarüber hinaus könnten Arbeitgeber und Bildungseinrichtungen viel bewirken, indem sie bezuschusste, frisch gekochte Menüs in der Kantine anbieten. So wird gesunde Ernährung zur einfachsten Wahl im Alltag.\n\nViele Grüße\nSamir',
    speakingPart1Topic: 'Essgewohnheiten im Alltag',
    speakingPart1Task: 'Erzählen Sie, was Sie typischerweise essen und ob Sie gerne selbst kochen.',
    speakingPart2Topic: 'Zuckersteuer auf Süßgetränke – sinnvoll oder übertrieben?',
    speakingPart2Task: 'Tauschen Sie Pro- und Kontra-Argumente zu staatlichen Regeln für gesunde Ernährung aus.',
    speakingPart3Topic: 'Gemeinsames internationales Kochtreffen planen',
    speakingPart3Task: 'Einigen Sie sich auf gesunde Rezepte, Einkaufsliste, Ort und Uhrzeit.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Ich koche am liebsten abends frisch mit viel Gemüse, weil ich dann genau weiß, welche Zutaten im Essen sind.' },
        { speaker: 'Prüfer/in', text: 'Kaufen Sie dafür eher auf dem Wochenmarkt oder im Supermarkt ein?' },
      ],
      [
        { speaker: 'Partner A', text: 'Eine höhere Steuer auf sehr süße Getränke könnte Jugendliche motivieren, öfter Wasser zu wählen.' },
        { speaker: 'Partner B', text: 'Vielleicht, aber ich glaube, bessere Aufklärung in der Schule wirkt nachhaltiger als Verbote.' },
      ],
      [
        { speaker: 'Partner A', text: 'Wollen wir am Sonntag gemeinsam eine Linsensuppe und einen frischen Couscous-Salat kochen?' },
        { speaker: 'Partner B', text: 'Klingt köstlich! Ich besorge das Gemüse auf dem Markt und bringe Gewürze mit.' },
      ],
    ],
  },

  // SET 3: Gesundheit, Medizin & Pflege — Stress, Burnout & Sport im Alltag
  {
    setNumber: 3,
    slug: 'stress-burnout-sport',
    domain: 'gesundheit',
    domainLabelDe: 'Gesundheit, Medizin & Pflege',
    title: 'Stress, Burnout & Sport im Alltag',
    readingTextsBasic: [
      {
        title: 'Bewegung in der Mittagspause',
        body: 'Schon ein kurzer Spaziergang von zwanzig Minuten nach dem Mittagessen senkt den Stress. Man bekommt frische Luft und arbeitet am Nachmittag wieder ruhiger und konzentrierter.',
      },
      {
        title: 'Warnsignale bei Dauerstress',
        body: 'Wer monatelang schlecht schläft, ständig erschöpft ist und keine Freude mehr an Hobbys hat, sollte diese Zeichen ernst nehmen. Ein Gespräch mit dem Hausarzt hilft frühzeitig.',
      },
      {
        title: 'Sportvereine für alle Altersgruppen',
        body: 'In Deutschland bieten Sportvereine günstige Kurse für Yoga, Schwimmen und Laufen an. Gemeinsam in der Gruppe bleibt man motivierter und lernt neue Menschen kennen.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Aktive Pausen gegen mentale Erschöpfung',
        body: 'Arbeitspsychologen weisen darauf hin, dass stundenlanges Sitzen vor dem Bildschirm ohne echte Unterbrechungen die Fehlerquote erhöht. Bereits zwanzig Minuten zügiges Gehen im Freien bauen Stresshormone messbar ab und regenerieren die Aufmerksamkeit.',
      },
      {
        title: 'Burnout frühzeitig erkennen und vorbeugen',
        body: 'Dauerhafte Überforderung zeigt sich häufig zunächst durch Schlafstörungen, innere Unruhe und emotionale Distanzierung von der eigenen Tätigkeit. Unternehmen reagieren zunehmend mit klaren Erreichbarkeitsgrenzen nach Feierabend sowie anonymen Beratungsangeboten.',
      },
      {
        title: 'Breitensport im Verein als sozialer Ausgleich',
        body: 'Über 27 Millionen Menschen in Deutschland sind Mitglied in einem Sportverein. Neben der körperlichen Fitness stärkt regelmäßiges Gruppentraining das Zugehörigkeitsgefühl und bietet Neuankömmlingen eine unkomplizierte Möglichkeit zur gesellschaftlichen Teilhabe.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Wie hilft ein kurzer Spaziergang in der Mittagspause?', promptAdvanced: 'Welchen Effekt haben aktive Pausen im Freien laut Text 1?', options: ['Sie bauen Stress ab und verbessern die Konzentration.', 'Sie ersetzen den Nachtschlaf vollständig.', 'Sie verlängern die Arbeitszeit um zwei Stunden.'], correctIndex: 0, explanationDe: 'Zwanzig Minuten Gehen senken Stresshormone und fördern die Konzentration.', explanationAr: 'المشي لمدة عشرين دقيقة يخفض هرمونات التوتر ويحسن التركيز.', evidenceQuote: 'bauen Stresshormone messbar ab' },
      { targetIndex: 1, promptBasic: 'Welches Zeichen deutet auf zu viel Stress hin?', promptAdvanced: 'Was zählt laut Text 2 zu den frühen Warnsignalen von Dauerstress?', options: ['Anhaltende Schlafstörungen und Erschöpfung.', 'Große Lust auf neue Freizeitaktivitäten.', 'Guter Appetit nach dem Sport.'], correctIndex: 0, explanationDe: 'Schlafstörungen und anhaltende Erschöpfung sind typische Warnsignale.', explanationAr: 'اضطرابات النوم والإرهاق المستمر من أبرز علامات الإنذار.', evidenceQuote: 'Schlafstörungen, innere Unruhe' },
      { targetIndex: 2, promptBasic: 'Welchen Vorteil hat ein Sportverein?', promptAdvanced: 'Welche soziale Funktion erfüllen Sportvereine laut Text 3?', options: ['Man trainiert günstiger und knüpft leicht soziale Kontakte.', 'Man muss täglich an Wettkämpfen teilnehmen.', 'Vereine sind nur für Profisportler offen.'], correctIndex: 0, explanationDe: 'Vereine stärken Motivation, Gemeinschaft und gesellschaftliche Teilhabe.', explanationAr: 'الأندية الرياضية تعزز التحفيز والاندماج الاجتماعي.', evidenceQuote: 'Zugehörigkeitsgefühl / neue Menschen kennen' },
      { targetIndex: 1, promptBasic: 'Was sollte man bei langem Stress tun?', promptAdvanced: 'Wie reagieren moderne Unternehmen auf das Burnout-Risiko?', options: ['Mit klaren Erreichbarkeitsgrenzen und Beratungsangeboten.', 'Mit mehr Überstunden am Wochenende.', 'Durch Abschaffung der Pausen.'], correctIndex: 0, explanationDe: 'Klare Grenzen nach Feierabend und Beratung entlasten Beschäftigte.', explanationAr: 'تضع الشركات حدوداً واضحة للتواصل بعد الدوام وتوفر الاستشارات.', evidenceQuote: 'Erreichbarkeitsgrenzen nach Feierabend' },
      { targetIndex: 0, promptBasic: 'Was passiert bei langem Sitzen ohne Pause?', promptAdvanced: 'Welche Gefahr birgt ununterbrochene Bildschirmarbeit?', options: ['Die Fehlerquote steigt und die Aufmerksamkeit sinkt.', 'Man wird automatisch kreativer.', 'Die Augen erholen sich schneller.'], correctIndex: 0, explanationDe: 'Ohne Pausen nimmt die Konzentration ab und Fehler häufen sich.', explanationAr: 'العمل المتواصل دون استراحة يرفع نسبة الأخطاء.', evidenceQuote: 'Fehlerquote erhöht' },
    ],
    sprachbausteineTitle: 'Mitgliedschaft im Sportverein',
    sprachbausteineBodyBasic:
      'Hallo Sportteam, ich möchte gerne [1] Ihrem Verein schwimmen lernen. Seit einem Jahr arbeite ich im Büro [2] habe oft Rückenschmerzen. Deshalb [3] ich zweimal pro Woche Sport machen. Kann ich nächste Woche [4] ein Probetraining vorbeikommen? Ich danke Ihnen [5] Voraus.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrtes Vereinsteam, ich interessiere mich für eine Mitgliedschaft [1] Ihrer Lauf- und Rückenschulgruppe. [2] ich beruflich überwiegend am Schreibtisch sitze, suche ich einen verlässlichen Ausgleich nach Feierabend. Daher [3] ich gerne zweimal wöchentlich trainieren. Wäre es möglich, kommende Woche [4] einem unverbindlichen Probetraining teilzunehmen? Vielen Dank [5] Voraus.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Lokale Präposition (Dativ)', options: ['in', 'an', 'zu'], correctIndex: 0, explanationDe: '„in Ihrem Verein / in Ihrer Gruppe“ (Wo? → Dativ).', explanationAr: 'نستخدم in مع حالة الجر للدلالة على المكان.' },
      { prompt: 'Lücke [2]: Begründung / Verbindung', options: ['Da / und', 'Trotzdem', 'Oder'], correctIndex: 0, explanationDe: 'Verbindet die Bürotätigkeit begründend mit dem Wunsch nach Ausgleich.', explanationAr: 'تربط السبب بالنتيجة بشكل منطقي.' },
      { prompt: 'Lücke [3]: Modalverb für Wunsch', options: ['möchte / würde', 'darf nicht', 'muss nicht'], correctIndex: 0, explanationDe: 'Drückt den persönlichen Wunsch höflich aus.', explanationAr: 'يعبّر عن الرغبة بشكل مهذب.' },
      { prompt: 'Lücke [4]: Präposition bei „teilnehmen“ / „vorbeikommen“', options: ['an / für', 'über', 'gegen'], correctIndex: 0, explanationDe: '„an einem Probetraining teilnehmen“ bzw. „für ein Probetraining“.', explanationAr: 'teilnehmen an / für.' },
      { prompt: 'Lücke [5]: Feste Wendung „im Voraus“', options: ['im', 'am', 'zum'], correctIndex: 0, explanationDe: 'Die feste Redewendung lautet immer „im Voraus“.', explanationAr: 'التعبير الثابت هو دائماً im Voraus.' },
    ],
    listeningTitle: 'Gespräch über Stressabbau vor Prüfungen',
    listeningTranscriptBasic: [
      { speaker: 'Lina', text: 'Ich bin so nervös wegen der Deutschprüfung nächste Woche! Ich lerne bis Mitternacht.' },
      { speaker: 'Karim', text: 'Das ist zu viel! Mach lieber nach jeder Stunde zehn Minuten Pause und geh abends kurz joggen. Dann schläfst du viel besser.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Lina', text: 'Karim, seit Tagen lerne ich zehn Stunden am Stück für meine B2-Prüfung, aber irgendwie bleibt kaum noch etwas hängen.' },
      { speaker: 'Karim', text: 'Kein Wunder – dein Gehirn braucht Erholungsphasen, um neue Vokabeln zu festigen. Plane feste Sporteinheiten ein und schalte das Handy spätestens um 22 Uhr aus.' },
    ],
    listeningQuestions: [
      { prompt: 'Lina hat das Gefühl, dass sie trotz langen Lernens erschöpft ist.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Sie lernt sehr spät bzw. zehn Stunden am Stück und ist gestresst.', explanationAr: 'تدرس لينا ساعات طويلة وتشعر بالإرهاق.' },
      { prompt: 'Karim empfiehlt regelmäßige Pausen und Bewegung.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Er rät zu Pausen, Joggen bzw. festen Sporteinheiten.', explanationAr: 'ينصح كريم بالاستراحات المنتظمة والرياضة.' },
      { prompt: 'Karim schlägt vor, die ganze Nacht durchzulernen.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Im Gegenteil: Er betont Schlaf und Erholungsphasen.', explanationAr: 'بالعكس، يؤكد على أهمية النوم والراحة.' },
      { prompt: 'Was rät Karim für den Abend?', isTrueFalse: false, options: ['Rechtzeitig abschalten und gut schlafen.', 'Drei Tassen Kaffee trinken.', 'Noch mehr Prüfungen bis 2 Uhr lösen.'], correctKey: 'a', explanationDe: 'Erholung und Schlaf festigen das Gelernte.', explanationAr: 'الراحة والنوم الجيد يثبّتان المعلومات.' },
    ],
    writingTaskType: 'Informelle E-Mail / Ratgeber',
    writingTitle: 'Tipps gegen Prüfungsstress an einen Freund',
    writingSituation: 'Ein Freund schreibt Ihnen, dass er vor seiner Deutschprüfung sehr gestresst ist und schlecht schläft.',
    writingRegister: 'informell',
    writingPoints: [
      'Verständnis für seine Situation zeigen',
      'Wie Sie selbst mit Stress vor Prüfungen umgehen',
      'Zwei konkrete Sport- oder Entspannungstipps',
      'Vorschlag für ein gemeinsames Treffen am Wochenende',
    ],
    writingModelBasic:
      'Lieber Omar,\n\nich verstehe dich sehr gut, vor Prüfungen bin ich auch oft nervös. Mir hilft es, einen festen Lernplan zu machen und abends eine halbe Stunde spazieren zu gehen. Außerdem trinke ich abends keinen Kaffee mehr.\n\nWollen wir am Samstag zusammen im Park laufen und danach kurz üben? Melde dich!\nLiebe Grüße, Tarek',
    writingModelAdvanced:
      'Lieber Omar,\n\nvielen Dank für deine Nachricht! Ich kann total nachvollziehen, dass dich die bevorstehende Prüfung gerade unter Druck setzt – mir ging es vor meinem letzten Termin ganz ähnlich.\n\nMir hat es enorm geholfen, meinen Tag klar in Lernblöcke und echte Pausen einzuteilen. Wenn ich merke, dass die Konzentration nachlässt, gehe ich dreißig Minuten joggen oder mache kurze Atemübungen am offenen Fenster. Genauso wichtig ist es, das Smartphone eine Stunde vor dem Schlafen wegzulegen.\n\nWie wäre es, wenn wir uns am Samstagnachmittag im Stadtpark treffen, eine lockere Runde drehen und danach bei einem Tee gemeinsam den mündlichen Teil üben? Schreib mir einfach, wann es dir passt!\n\nHerzliche Grüße\nTarek',
    speakingPart1Topic: 'Sport und Entspannung in meinem Alltag',
    speakingPart1Task: 'Berichten Sie, welche Sportart oder Entspannungsmethode Ihnen besonders gut hilft.',
    speakingPart2Topic: 'Sollten Firmen verpflichtende Sportpausen einführen?',
    speakingPart2Task: 'Diskutieren Sie Vor- und Nachteile von betrieblicher Gesundheitsförderung.',
    speakingPart3Topic: 'Gemeinsamen Wandertag am Wochenende planen',
    speakingPart3Task: 'Planen Sie Route, Treffpunkt, Verpflegung und Anreise mit der Bahn.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Nach einem langen Lerntag gehe ich gern schwimmen, weil ich dabei sofort abschalten kann.' },
        { speaker: 'Prüfer/in', text: 'Wie oft schaffen Sie es pro Woche ins Schwimmbad?' },
      ],
      [
        { speaker: 'Partner A', text: 'Freiwillige Sportangebote vom Arbeitgeber finde ich super, aber Zwang würde eher zusätzlichen Stress auslösen.' },
        { speaker: 'Partner B', text: 'Genau, ein Zuschuss zum Sportverein lässt jedem die freie Wahl.' },
      ],
      [
        { speaker: 'Partner A', text: 'Sollen wir am Sonntag um neun Uhr am Hauptbahnhof starten und die Strecke am See entlang wandern?' },
        { speaker: 'Partner B', text: 'Perfekt! Ich bringe Obst und belegte Brötchen für unsere Pause mit.' },
      ],
    ],
  },

  // SET 4: Arbeit, Beruf & Ausbildung — Ausbildung in Deutschland & Fachkräftemangel
  {
    setNumber: 4,
    slug: 'ausbildung-fachkraeftemangel',
    domain: 'arbeit',
    domainLabelDe: 'Arbeit, Beruf & Ausbildung',
    title: 'Ausbildung in Deutschland & Fachkräftemangel',
    readingTextsBasic: [
      {
        title: 'Das duale System erklärt',
        body: 'In Deutschland lernen Auszubildende an zwei Orten: drei bis vier Tage arbeiten sie direkt im Betrieb, und ein bis zwei Tage besuchen sie die Berufsschule. So verbindet man Theorie und Praxis.',
      },
      {
        title: 'Viele offene Stellen im Handwerk',
        body: 'Bäckereien, Elektriker und Heizungsfirmen suchen dringend neue Mitarbeiter. Weil viele ältere Fachkräfte in Rente gehen, haben junge Bewerber mit guten Deutschkenntnissen sehr gute Chancen.',
      },
      {
        title: 'Unterstützung für internationale Azubis',
        body: 'Mehrere Handwerkskammern bieten kostenlose Hilfe bei der Wohnungssuche und Sprachkurse neben der Ausbildung an. Paten im Betrieb helfen bei Fragen im Alltag.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Erfolgsmodell Duale Berufsausbildung',
        body: 'Das deutsche duale Ausbildungssystem genießt international hohes Ansehen, da betriebliche Praxis und theoretischer Berufsschulunterricht eng verzahnt sind. Über 320 staatlich anerkannte Ausbildungsberufe eröffnen Absolventen krisensichere Karrieren bis hin zum Meistertitel.',
      },
      {
        title: 'Demografischer Wandel verschärft Fachkräftemangel',
        body: 'Besonders in der Pflege, Elektrotechnik, Gastronomie und Logistik bleiben zehntausende Ausbildungsstellen unbesetzt. Durch das modernisierte Fachkräfteeinwanderungsgesetz wurden Anerkennungsverfahren beschleunigt und Wege für qualifizierte Bewerber aus Drittstaaten erleichtert.',
      },
      {
        title: 'Willkommenskultur als Schlüssel zum Ausbildungserfolg',
        body: 'Erfolgreiche Ausbildungsbetriebe setzen längst nicht mehr nur auf fachliche Einarbeitung, sondern begleiten internationale Auszubildende auch bei Behördengängen, Wohnungssuche und berufsbegleitender Sprachförderung. Studien belegen, dass Mentoring-Programme die Abbruchquote drastisch senken.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Wo lernen Auszubildende im dualen System?', promptAdvanced: 'Was ist das Kernprinzip der dualen Berufsausbildung?', options: ['Im Ausbildungsbetrieb und in der Berufsschule.', 'Nur zu Hause am Computer.', 'Zuerst drei Jahre an der Universität.'], correctIndex: 0, explanationDe: 'Duale Ausbildung kombiniert Praxis im Betrieb mit Unterricht in der Berufsschule.', explanationAr: 'يجمع التكوين المزدوج بين العمل التطبيقي في الشركة والدراسة في المدرسة المهنية.', evidenceQuote: 'Betrieb / Berufsschule' },
      { targetIndex: 1, promptBasic: 'Warum gibt es so viele freie Stellen im Handwerk?', promptAdvanced: 'Welche Branchen sind laut Text 2 besonders vom Fachkräftemangel betroffen?', options: ['Weil viele erfahrene Fachkräfte in den Ruhestand gehen (Pflege, Handwerk, Logistik).', 'Weil niemand mehr Häuser baut.', 'Weil alle Betriebe geschlossen wurden.'], correctIndex: 0, explanationDe: 'Der demografische Wandel sorgt für zahlreiche offene Stellen in Handwerk, Pflege und Technik.', explanationAr: 'التحول الديموغرافي وتقاعد الموظفين يخلقان فرصاً كبيرة.', evidenceQuote: 'Pflege, Elektrotechnik, Gastronomie und Logistik' },
      { targetIndex: 2, promptBasic: 'Wobei helfen Kammern und Betriebe internationalen Auszubildenden?', promptAdvanced: 'Welche Wirkung haben Mentoring- und Begleitprogramme laut Text 3?', options: ['Sie unterstützen bei Wohnung, Behörden und Sprache und senken Abbrüche.', 'Sie bezahlen Flugreisen in den Urlaub.', 'Sie ersetzen die Abschlussprüfung.'], correctIndex: 0, explanationDe: 'Begleitung bei Alltag, Wohnung und Sprache reduziert die Abbruchquote deutlich.', explanationAr: 'برامج المرافقة والسكن واللغة تقلل بشكل كبير من نسبة التوقف عن التكوين.', evidenceQuote: 'Wohnungssuche / Abbruchquote drastisch senken' },
      { targetIndex: 0, promptBasic: 'Welche Perspektive bietet eine abgeschlossene Ausbildung?', promptAdvanced: 'Welcher Weiterbildungsweg wird am Ende von Text 1 genannt?', options: ['Die Weiterbildung bis zum Meistertitel.', 'Man darf den Beruf nicht wechseln.', 'Man muss danach das Land verlassen.'], correctIndex: 0, explanationDe: 'Nach der Ausbildung stehen Aufstiegswege wie der Meistertitel offen.', explanationAr: 'بعد التكوين المهني يمكن الترقية حتى شهادة الماستر المهني (Meister).', evidenceQuote: 'Meistertitel' },
      { targetIndex: 1, promptBasic: 'Was hilft internationalen Bewerbern besonders?', promptAdvanced: 'Was hat das Fachkräfteeinwanderungsgesetz bewirkt?', options: ['Beschleunigte Verfahren und leichtere Wege für qualifizierte Bewerber.', 'Höhere Gebühren für alle Sprachschulen.', 'Ein Verbot von Praktika.'], correctIndex: 0, explanationDe: 'Anerkennung und Zuwanderungswege wurden vereinfacht und beschleunigt.', explanationAr: 'سهّل القانون الاعتراف بالشهادات وإجراءات الهجرة المهنية.', evidenceQuote: 'Anerkennungsverfahren beschleunigt' },
    ],
    sprachbausteineTitle: 'Anfrage an die Handwerkskammer',
    sprachbausteineBodyBasic:
      'Sehr geehrte Damen und Herren, ich plane [1] nächsten Jahr eine Ausbildung als Elektroniker in Deutschland. Ich habe [2] das B1-Zertifikat bestanden und lerne weiter B2. Können Sie mir sagen, [3] Betriebe Bewerbungen aus Marokko annehmen? Außerdem brauche ich Informationen [4] die Anerkennung meines Schulabschlusses. Ich bedanke mich herzlich [5] Ihre Hilfe.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrte Damen und Herren, ich beabsichtige, [1] kommenden Ausbildungsjahr eine duale Ausbildung im Bereich Elektrotechnik aufzunehmen. Ich verfüge [2] über das Zertifikat B1 und bereite mich aktuell auf B2 vor. Könnten Sie mir mitteilen, [3] Mitgliedsbetriebe derzeit internationale Bewerber einstellen? Zudem benötige ich Auskunft [4] das Anerkennungsverfahren meines Abiturs. Ich danke Ihnen herzlich [5] Ihre Unterstützung.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Zeitangabe mit „Jahr / Ausbildungsjahr“', options: ['im', 'am', 'auf'], correctIndex: 0, explanationDe: 'Bei Zeiträumen wie „Jahr“ steht immer „im“ (in dem).', explanationAr: 'مع السنة نستخدم دائماً im.' },
      { prompt: 'Lücke [2]: Zeitadverb „schon / bereits“', options: ['bereits', 'niemals', 'kaum'], correctIndex: 0, explanationDe: '„bereits“ (schon) zeigt ein erreichtes Ergebnis an.', explanationAr: 'bereits تعني بالفعل.' },
      { prompt: 'Lücke [3]: Fragewort für Auswahl „welche“', options: ['welche', 'wann', 'woher'], correctIndex: 0, explanationDe: '„welche Betriebe“ fragt gezielt nach bestimmten Unternehmen.', explanationAr: 'أداة الاستفهام welche تسأل عن أي الشركات.' },
      { prompt: 'Lücke [4]: Präposition nach „Informationen / Auskunft“', options: ['über', 'bei', 'mit'], correctIndex: 0, explanationDe: 'Man bittet um Informationen „über“ ein Thema (+ Akkusativ).', explanationAr: 'معلومات حول موضوع معين تأخذ حرف الجر über.' },
      { prompt: 'Lücke [5]: Präposition nach „sich bedanken / danken“', options: ['für', 'zu', 'von'], correctIndex: 0, explanationDe: 'Man dankt jemandem „für“ etwas (+ Akkusativ).', explanationAr: 'الفعل danken يأخذ حرف الجر für.' },
    ],
    listeningTitle: 'Erfahrungsbericht eines Auszubildenden aus Casablanca',
    listeningTranscriptBasic: [
      { speaker: 'Reporterin', text: 'Hallo Yassine! Du machst seit einem Jahr eine Ausbildung als Mechatroniker in München. Wie war der Start?' },
      { speaker: 'Yassine', text: 'Die ersten zwei Monate waren aufregend, weil die Fachwörter neu waren. Aber mein Ausbilder hat mir alles geduldig erklärt und die Kollegen sind sehr freundlich.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Reporterin', text: 'Yassine, du bist vor einem Jahr für deine Mechatroniker-Ausbildung nach München gezogen. Was war deine größte Hürde?' },
      { speaker: 'Yassine', text: 'Eindeutig die technische Fachsprache in der Berufsschule. Seit ich jedoch jeden Abend zwanzig Fachbegriffe in einer Lernliste wiederhole und mit den Kollegen pausenlos Deutsch spreche, laufen die Prüfungen hervorragend.' },
    ],
    listeningQuestions: [
      { prompt: 'Yassine macht eine Ausbildung im technischen Bereich in München.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Er macht eine Ausbildung als Mechatroniker in München.', explanationAr: 'يقوم ياسين بتكوين مهني في الميكاترونيك بميونيخ.' },
      { prompt: 'Zu Beginn fand Yassine besonders die Fachbegriffe herausfordernd.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Die Fachwörter bzw. Fachsprache waren anfangs neu und schwierig.', explanationAr: 'كانت المصطلحات التقنية التحدي الأكبر في البداية.' },
      { prompt: 'Yassine hat die Ausbildung wegen unfreundlicher Kollegen abgebrochen.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Seine Kollegen sind freundlich und die Prüfungen laufen hervorragend.', explanationAr: 'زملاؤه لطفاء وتجري امتحاناته بشكل ممتاز.' },
      { prompt: 'Was hilft Yassine beim Lernen der Fachsprache?', isTrueFalse: false, options: ['Regelmäßiges Wiederholen von Fachbegriffen und Deutschsprechen im Betrieb.', 'Gar keine Berufsschule mehr besuchen.', 'Nur auf Englisch kommunizieren.'], correctKey: 'a', explanationDe: 'Tägliches Wiederholen und Sprechen im Alltag sichern seinen Erfolg.', explanationAr: 'المراجعة اليومية والتحدث بالألمانية في العمل.' },
    ],
    writingTaskType: 'Bewerbungs-E-Mail',
    writingTitle: 'Bewerbung um einen Ausbildungsplatz in Deutschland',
    writingSituation: 'Sie haben auf einer Jobbörse einen freien Ausbildungsplatz gefunden und senden Ihre Bewerbung.',
    writingRegister: 'formell',
    writingPoints: [
      'Für welchen Ausbildungsberuf Sie sich bewerben',
      'Ihre schulische Vorbildung und Sprachkenntnisse',
      'Warum Sie sich genau für diesen Betrieb interessieren',
      'Wann Sie für ein Online-Vorstellungsgespräch verfügbar sind',
    ],
    writingModelBasic:
      'Sehr geehrte Damen und Herren,\n\nich möchte mich um die Ausbildung als Fachinformatiker bewerben. Ich habe das Abitur gemacht und spreche Deutsch auf dem Niveau B1. Computer und Technik machen mir schon lange großen Spaß.\n\nIch würde mich sehr über ein Online-Gespräch freuen. Ich habe von Montag bis Freitag ab 14 Uhr Zeit.\n\nMit freundlichen Grüßen\nAmine Idrissi',
    writingModelAdvanced:
      'Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Stellenanzeige gelesen und bewerbe mich hiermit um einen Ausbildungsplatz als Mechatroniker zum kommenden Ausbildungsbeginn.\n\nNach meinem naturwissenschaftlichen Abitur habe ich bereits erste praktische Erfahrungen in einer Werkstatt gesammelt und meine Deutschkenntnisse gezielt bis zum Niveau B2 ausgebaut. Besonders schätze ich an Ihrem Unternehmen die moderne Ausbildungsabteilung und die hohe Übernahmequote.\n\nFür ein persönliches oder digitales Vorstellungsgespräch stehe ich Ihnen jederzeit flexibel zur Verfügung. Im Anhang sende ich Ihnen meinen Lebenslauf sowie mein Sprachzertifikat.\n\nMit freundlichen Grüßen\nAmine Idrissi',
    speakingPart1Topic: 'Mein Traumberuf / Meine Ausbildung',
    speakingPart1Task: 'Stellen Sie Ihren Wunschberuf vor und erklären Sie, welche Aufgaben Sie erwarten.',
    speakingPart2Topic: 'Studium oder duale Ausbildung – was bietet bessere Chancen?',
    speakingPart2Task: 'Vergleichen Sie Theorie, Praxis, Einkommen und Karrierechancen beider Wege.',
    speakingPart3Topic: 'Infoveranstaltung zum Thema Ausbildung organisieren',
    speakingPart3Task: 'Planen Sie gemeinsam Einladungen, Referenten, Technik und Ablauf.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Ich möchte eine Ausbildung in der Elektrotechnik machen, weil erneuerbare Energien weltweit immer wichtiger werden.' },
        { speaker: 'Prüfer/in', text: 'Was reizt Sie besonders am dualen System?' },
      ],
      [
        { speaker: 'Partner A', text: 'Bei einer Ausbildung verdient man sofort eigenes Geld und sammelt echte Berufserfahrung.' },
        { speaker: 'Partner B', text: 'Stimmt, und wer später noch studieren möchte, kann das in Deutschland sogar berufsbegleitend tun.' },
      ],
      [
        { speaker: 'Partner A', text: 'Sollen wir jemanden einladen, der bereits eine Ausbildung in Deutschland macht?' },
        { speaker: 'Partner B', text: 'Super Idee! Echte Erfahrungsberichte helfen den Teilnehmern am meisten.' },
      ],
    ],
  },

  // SET 5: Arbeit, Beruf & Ausbildung — Bewerbung, Vorstellungsgespräch & Arbeitsrecht
  {
    setNumber: 5,
    slug: 'bewerbung-arbeitsrecht',
    domain: 'arbeit',
    domainLabelDe: 'Arbeit, Beruf & Ausbildung',
    title: 'Bewerbung, Vorstellungsgespräch & Arbeitsrecht',
    readingTextsBasic: [
      {
        title: 'Was gehört in eine deutsche Bewerbung?',
        body: 'Für eine Bewerbung in Deutschland braucht man ein kurzes Anschreiben, einen übersichtlichen Lebenslauf und Kopien der wichtigsten Zeugnisse. Alle Dateien schickt man am besten als eine einzige PDF-Datei.',
      },
      {
        title: 'Pünktlichkeit beim Vorstellungsgespräch',
        body: 'Kommen Sie zum Gespräch fünf bis zehn Minuten vor dem Termin an. Informieren Sie sich vorher auf der Webseite der Firma und bereiten Sie zwei eigene Fragen vor.',
      },
      {
        title: 'Probezeit und Urlaubsanspruch',
        body: 'In vielen Arbeitsverträgen dauert die Probezeit sechs Monate. Danach gilt ein strengerer Kündigungsschutz. Vollzeitbeschäftigte haben in Deutschland gesetzlich mindestens zwanzig Urlaubstage pro Jahr.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Überzeugende Bewerbungsunterlagen im deutschen Markt',
        body: 'Personalverantwortliche prüfen eingehende Unterlagen oft in wenigen Minuten. Entscheidend sind ein chronologisch lückenloser Lebenslauf, ein individuell auf die Stelle zugeschnittenes Anschreiben sowie sauber zusammengefügte PDF-Dokumente ohne Rechtschreibfehler.',
      },
      {
        title: 'Souveränes Auftreten im Auswahlgespräch',
        body: 'Neben fachlicher Qualifikation achten Arbeitgeber im Vorstellungsgespräch besonders auf Authentizität und Vorbereitung. Wer konkrete Beispiele für gelöste Probleme nennt und durchdachte Rückfragen zur Einarbeitung stellt, hebt sich positiv von Mitbewerbern ab.',
      },
      {
        title: 'Wichtige Grundlagen des deutschen Arbeitsrechts',
        body: 'Jeder Arbeitsvertrag regelt Arbeitszeit, Vergütung, Probezeit und Kündigungsfristen verbindlich. Während der maximal sechsmonatigen Probezeit beträgt die Kündigungsfrist zwei Wochen; darüber hinaus garantiert das Bundesurlaubsgesetz bezahlten Erholungsurlaub sowie Entgeltfortzahlung im Krankheitsfall.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'In welchem Format schickt man Bewerbungsunterlagen am besten?', promptAdvanced: 'Worauf achten Personalverantwortliche bei Bewerbungsunterlagen besonders?', options: ['Als sauber zusammengefügte, fehlerfreie PDF-Datei mit Lebenslauf und Anschreiben.', 'Als zehn einzelne Fotos per Chat.', 'Ohne Lebenslauf und ohne Zeugnisse.'], correctIndex: 0, explanationDe: 'Ein ordentliches PDF mit Lebenslauf, Anschreiben und Zeugnissen ist Standard.', explanationAr: 'يُفضل إرسال ملف PDF واحد ومنظم يضم السيرة الذاتية ورسالة التقديم والشهادات.', evidenceQuote: 'PDF-Datei / PDF-Dokumente' },
      { targetIndex: 1, promptBasic: 'Was sollte man vor dem Vorstellungsgespräch tun?', promptAdvanced: 'Wie überzeugt man laut Text 2 im Auswahlgespräch?', options: ['Sich über das Unternehmen informieren und eigene Fragen vorbereiten.', 'Erst eine Stunde nach dem Termin erscheinen.', 'Keine Fragen zum Betrieb stellen.'], correctIndex: 0, explanationDe: 'Gute Vorbereitung auf die Firma und durchdachte Rückfragen wirken professionell.', explanationAr: 'التحضير الجيد عن الشركة وطرح أسئلة ذكية يتركان انطباعاً ممتازاً.', evidenceQuote: 'Webseite der Firma / durchdachte Rückfragen' },
      { targetIndex: 2, promptBasic: 'Wie lange dauert die Probezeit oft maximal?', promptAdvanced: 'Welche Regelung gilt während der gesetzlichen Probezeit?', options: ['Maximal sechs Monate mit verkürzter Kündigungsfrist.', 'Fünf Jahre ohne Urlaub.', 'Nur zwei Tage.'], correctIndex: 0, explanationDe: 'Die Probezeit dauert maximal sechs Monate (Kündigungsfrist 2 Wochen).', explanationAr: 'تمتد فترة التجربة بحد أقصى ستة أشهر.', evidenceQuote: 'sechs Monate / sechsmonatigen Probezeit' },
      { targetIndex: 2, promptBasic: 'Welche Rechte haben Arbeitnehmer in Deutschland?', promptAdvanced: 'Was sichert das Arbeitsrecht neben dem Urlaubsanspruch zu?', options: ['Bezahlten Erholungsurlaub und Entgeltfortzahlung bei Krankheit.', 'Kostenlose Flugtickets jeden Monat.', 'Verzicht auf schriftliche Verträge.'], correctIndex: 0, explanationDe: 'Urlaubsanspruch und Lohnfortzahlung im Krankheitsfall sind gesetzlich geschützt.', explanationAr: 'يضمن القانون الإجازة المدفوعة واستمرار الراتب أثناء المرض.', evidenceQuote: 'Entgeltfortzahlung im Krankheitsfall' },
      { targetIndex: 1, promptBasic: 'Wann sollte man zum persönlichen Termin ankommen?', promptAdvanced: 'Wodurch heben sich Kandidaten positiv ab?', options: ['Durch Pünktlichkeit und konkrete Beispiele für gelöste Aufgaben.', 'Indem sie die Fragen der Prüfer unterbrechen.', 'Indem sie erst nach dem Gehalt fragen, ohne sich vorzustellen.'], correctIndex: 0, explanationDe: 'Pünktlichkeit und konkrete Praxisbeispiele überzeugen Personaler.', explanationAr: 'الالتزام بالوقت وذكر أمثلة عملية مقنعة.', evidenceQuote: 'konkrete Beispiele für gelöste Probleme' },
    ],
    sprachbausteineTitle: 'Terminbestätigung Vorstellungsgespräch',
    sprachbausteineBodyBasic:
      'Sehr geehrter Herr Schulz, vielen Dank [1] Ihre freundliche Einladung zum Gespräch. Ich bestätige gerne den Termin [2] Donnerstag um 10 Uhr. [3] ich mit dem Zug anreise, plane ich genug Zeit ein. Bitte teilen Sie mir mit, [4] ich noch Unterlagen mitbringen soll. Ich freue mich sehr [5] das Kennenlernen.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrter Herr Schulz, herzlichen Dank [1] die Einladung zum persönlichen Auswahlgespräch. Hiermit bestätige ich verbindlich den Termin [2] kommenden Donnerstag um 10:00 Uhr. [3] meine Anreise mit der Bahn erfolgt, kalkuliere ich ausreichend Pufferzeit ein. Bitte informieren Sie mich kurz, [4] ich Originale meiner Zeugnisse vorlegen soll. Ich freue mich sehr [5] unser Gespräch.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Präposition nach „Dank“', options: ['für', 'mit', 'über'], correctIndex: 0, explanationDe: '„Vielen Dank für ...“ (+ Akkusativ).', explanationAr: 'الشكر يأخذ دائماً حرف الجر für.' },
      { prompt: 'Lücke [2]: Präposition vor Wochentag', options: ['am', 'im', 'um'], correctIndex: 0, explanationDe: 'Vor Wochentagen steht „am“.', explanationAr: 'قبل أيام الأسبوع نستخدم am.' },
      { prompt: 'Lücke [3]: Kausale Konjunktion', options: ['Da', 'Trotzdem', 'Bevor'], correctIndex: 0, explanationDe: 'Begründet die eingeplante Pufferzeit am Satzanfang.', explanationAr: 'تدل Da على السبب في بداية الجملة.' },
      { prompt: 'Lücke [4]: Indirekte Frage', options: ['ob', 'weil', 'damit'], correctIndex: 0, explanationDe: 'Indirekte Entscheidungsfrage nach „mitteilen / informieren“.', explanationAr: 'السؤال غير المباشر يتطلب ob.' },
      { prompt: 'Lücke [5]: „sich freuen auf“ (Zukunft)', options: ['auf', 'an', 'von'], correctIndex: 0, explanationDe: 'Zukünftiges Ereignis → „sich freuen auf“.', explanationAr: 'للحدث المستقبلي نستخدم auf.' },
    ],
    listeningTitle: 'Tipps einer Personalberaterin für das Job-Interview',
    listeningTranscriptBasic: [
      { speaker: 'Interviewer', text: 'Frau Lindner, was ist der häufigste Fehler im Vorstellungsgespräch?' },
      { speaker: 'Frau Lindner', text: 'Viele Bewerber lernen lange Sätze auswendig. Viel besser ist es, ruhig und ehrlich zu sprechen und kurz nachzufragen, wenn man eine Frage nicht sofort versteht.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Interviewer', text: 'Frau Lindner, woran scheitern ansonsten gut qualifizierte Bewerber im Interview am häufigsten?' },
      { speaker: 'Frau Lindner', text: 'Oft wirken auswendig gelernte Standardantworten unnatürlich. Personaler schätzen es viel mehr, wenn Bewerber authentisch bleiben, ihre Motivation mit echten Erfahrungen belegen und bei Bedarf höflich um eine Wiederholung der Frage bitten.' },
    ],
    listeningQuestions: [
      { prompt: 'Auswendig gelernte Standardantworten wirken im Gespräch oft unnatürlich.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Frau Lindner warnt vor auswendig gelernten Sätzen.', explanationAr: 'تحذر المستشارة من حفظ الإجابات الجاهزة عن ظهر قلب.' },
      { prompt: 'Man darf im Vorstellungsgespräch höflich nachfragen, wenn man etwas nicht verstanden hat.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Sie rät ausdrücklich dazu, kurz und höflich nachzufragen.', explanationAr: 'تنصح بالسؤال بأدب إذا لم يُفهم السؤال.' },
      { prompt: 'Bewerber sollten möglichst schnell und ohne Pausen sprechen.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Sie empfiehlt, ruhig und ehrlich zu sprechen.', explanationAr: 'تنصح بالتحدث بهدوء وصدق.' },
      { prompt: 'Was kommt bei Personalern besonders gut an?', isTrueFalse: false, options: ['Authentizität und echte Erfahrungsbeispiele.', 'Keine Vorbereitung auf die Firma.', 'Sehr leises Flüstern.'], correctKey: 'a', explanationDe: 'Ehrliche Motivation mit eigenen Beispielen überzeugt am meisten.', explanationAr: 'الصدق وذكر تجارب حقيقية.' },
    ],
    writingTaskType: 'Formelle E-Mail',
    writingTitle: 'Bitte um Terminverschiebung eines Vorstellungsgesprächs',
    writingSituation: 'Sie sind zu einem Gespräch eingeladen, haben an diesem Tag aber eine wichtige Sprachprüfung.',
    writingRegister: 'formell',
    writingPoints: [
      'Dank für die Einladung und Ihr großes Interesse an der Stelle',
      'Höfliche Erklärung, warum Sie den ersten Termin nicht wahrnehmen können',
      'Zwei konkrete alternative Terminvorschläge',
      'Entschuldigung für die Umstände und freundlicher Abschluss',
    ],
    writingModelBasic:
      'Sehr geehrte Frau Weber,\n\nvielen Dank für die Einladung zum Gespräch. Ich interessiere mich sehr für die Stelle. Leider habe ich am Dienstag meine Deutschprüfung und kann nicht kommen.\n\nKönnen wir uns am Mittwoch oder Donnerstag treffen? Entschuldigen Sie bitte die Umstände.\n\nMit freundlichen Grüßen\nSalma Haddad',
    writingModelAdvanced:
      'Sehr geehrte Frau Weber,\n\nvielen Dank für Ihr Vertrauen und die freundliche Einladung zum Vorstellungsgespräch. Ich freue mich sehr über Ihr Interesse an meiner Bewerbung.\n\nLeider findet genau am vorgeschlagenen Dienstagvormittag meine offizielle Deutschprüfung statt, die ich nicht verschieben kann. Daher möchte ich Sie höflich bitten, einen alternativen Gesprächstermin zu vereinbaren.\n\nAm Mittwoch ganztägig sowie am Donnerstag ab 13:00 Uhr bin ich zeitlich völlig flexibel. Für die entstehenden Umstände bitte ich vielmals um Entschuldigung und danke Ihnen für Ihr Verständnis.\n\nMit freundlichen Grüßen\nSalma Haddad',
    speakingPart1Topic: 'Vorbereitung auf ein Vorstellungsgespräch',
    speakingPart1Task: 'Erklären Sie, wie man sich optimal auf ein Bewerbungsgespräch vorbereitet.',
    speakingPart2Topic: 'Online-Interview oder persönliches Gespräch vor Ort?',
    speakingPart2Task: 'Diskutieren Sie die Vor- und Nachteile von Video-Vorstellungsgesprächen.',
    speakingPart3Topic: 'Bewerbungs-Workshop für Absolventen planen',
    speakingPart3Task: 'Organisieren Sie gemeinsam Lebenslauf-Check, Rollenspiele und Zeitplan.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Vor jedem Gespräch lese ich die Webseite des Betriebs gründlich und überlege mir zwei konkrete Fragen zur Einarbeitung.' },
        { speaker: 'Prüfer/in', text: 'Wie gehen Sie mit Nervosität um?' },
      ],
      [
        { speaker: 'Partner A', text: 'Video-Interviews sparen Reisekosten, besonders wenn man sich aus dem Ausland bewirbt.' },
        { speaker: 'Partner B', text: 'Richtig, allerdings spürt man die Arbeitsatmosphäre im Team erst beim Besuch vor Ort wirklich.' },
      ],
      [
        { speaker: 'Partner A', text: 'Sollen wir im ersten Teil die Lebensläufe prüfen und danach zehn Minuten Probe-Interviews üben?' },
        { speaker: 'Partner B', text: 'Ausgezeichnet! Ich bereite typische Fragen auf Karteikarten vor.' },
      ],
    ],
  },

  // SET 6: Arbeit, Beruf & Ausbildung — Homeoffice & flexible Arbeitszeitmodelle
  {
    setNumber: 6,
    slug: 'homeoffice-arbeitszeit',
    domain: 'arbeit',
    domainLabelDe: 'Arbeit, Beruf & Ausbildung',
    title: 'Homeoffice & flexible Arbeitszeitmodelle',
    readingTextsBasic: [
      {
        title: 'Arbeiten von zu Hause',
        body: 'Viele Büroangestellte arbeiten heute zwei Tage pro Woche im Homeoffice. Sie sparen den täglichen Weg zur Arbeit und können Familie und Beruf leichter verbinden.',
      },
      {
        title: 'Warum das Büro wichtig bleibt',
        body: 'Im Büro sprechen Kollegen schneller miteinander und lösen Probleme oft spontan. Neue Mitarbeiter lernen ihre Aufgaben außerdem leichter, wenn jemand direkt neben ihnen sitzt.',
      },
      {
        title: 'Vier-Tage-Woche im Test',
        body: 'Einige mittelständische Unternehmen testen eine Vier-Tage-Woche bei gleichem Gehalt. Erste Berichte zeigen, dass die Mitarbeiter zufriedener sind und seltener krank werden.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Hybrides Arbeiten als neuer Standard',
        body: 'Nach den Erfahrungen der letzten Jahre kombinieren zahlreiche Unternehmen zwei bis drei Präsenztage mit mobiler Arbeit. Beschäftigte schätzen insbesondere den Wegfall langer Pendelzeiten, benötigen jedoch klare Rituale, um Beruf und Privatleben sauber abzugrenzen.',
      },
      {
        title: 'Teamkultur und Einarbeitung vor Ort',
        body: 'Führungskräfte beobachten, dass kreativer Austausch und spontane Hilfestellungen im gemeinsamen Büro deutlich leichter entstehen als in getakteten Videokonferenzen. Gerade beim Onboarding neuer Teammitglieder bleibt persönliche Präsenz ein zentraler Erfolgsfaktor.',
      },
      {
        title: 'Pilotprojekte zur Vier-Tage-Woche',
        body: 'In einem bundesweiten Pilotprojekt erprobten 45 Betriebe verkürzte Arbeitszeiten bei vollem Lohnausgleich. Durch gestraffte Besprechungen und fokussierte Arbeitsphasen blieb die Produktivität stabil, während Stresswerte und krankheitsbedingte Fehlzeiten sanken.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Welchen Vorteil hat das Homeoffice laut Text 1?', promptAdvanced: 'Welcher zentrale Vorteil und welche Herausforderung des Homeoffice werden in Text 1 genannt?', options: ['Man spart Pendelzeit, muss aber Beruf und Privatleben klar trennen.', 'Man braucht keinen Computer mehr.', 'Man arbeitet überhaupt nicht mehr mit Kollegen.'], correctIndex: 0, explanationDe: 'Zeitersparnis beim Pendeln ist ein Plus; klare Abgrenzung zum Feierabend bleibt wichtig.', explanationAr: 'يوفر وقت التنقل لكنه يتطلب فصلاً واضحاً بين العمل والحياة الخاصة.', evidenceQuote: 'Wegfall langer Pendelzeiten / Beruf und Privatleben sauber abzugrenzen' },
      { targetIndex: 1, promptBasic: 'Für wen ist die Arbeit im Büro besonders hilfreich?', promptAdvanced: 'Warum bleibt das Büro laut Text 2 bedeutsam?', options: ['Für neue Mitarbeiter und spontanen Austausch im Team.', 'Nur für den Hausmeister.', 'Weil es zu Hause kein Internet gibt.'], correctIndex: 0, explanationDe: 'Neue Kollegen lernen vor Ort schneller und spontaner Austausch gelingt besser.', explanationAr: 'المكتب مهم لاندماج الموظفين الجدد وتبادل الأفكار العفوي.', evidenceQuote: 'Onboarding neuer Teammitglieder / spontane Hilfestellungen' },
      { targetIndex: 2, promptBasic: 'Welches Ergebnis gab es beim Test der Vier-Tage-Woche?', promptAdvanced: 'Was beobachteten die Betriebe im Pilotprojekt zur Vier-Tage-Woche?', options: ['Weniger Fehlzeiten und höhere Zufriedenheit bei stabiler Leistung.', 'Alle Betriebe gingen bankrott.', 'Die Gehälter wurden halbiert.'], correctIndex: 0, explanationDe: 'Produktivität blieb stabil, Stress und Krankheitstage nahmen ab.', explanationAr: 'انخفضت أيام المرض وبقيت الإنتاجية مستقرة مع رضا أعلى.', evidenceQuote: 'Produktivität stabil / Fehlzeiten sanken' },
      { targetIndex: 2, promptBasic: 'Wie konnten die Firmen in vier Tagen gleich viel schaffen?', promptAdvanced: 'Wodurch wurde die Effizienz in Text 3 gesteigert?', options: ['Durch kürzere Besprechungen und fokussiertes Arbeiten.', 'Durch Nachtschichten am Sonntag.', 'Durch Verzicht auf Kundenkontakt.'], correctIndex: 0, explanationDe: 'Gestraffte Meetings und konzentrierte Phasen erhielten die Produktivität.', explanationAr: 'تقليص الاجتماعات والعمل المركّز حافظا على الإنتاجية.', evidenceQuote: 'gestraffte Besprechungen und fokussierte Arbeitsphasen' },
      { targetIndex: 0, promptBasic: 'Wie arbeiten viele Büroangestellte heute?', promptAdvanced: 'Was bedeutet „hybrides Arbeiten“ in Text 1?', options: ['Eine Mischung aus Bürotagen und Arbeit von zu Hause.', 'Arbeiten nur im Ausland.', 'Arbeiten ohne Vertrag.'], correctIndex: 0, explanationDe: 'Hybrid verbindet Präsenztage im Büro mit mobilem Arbeiten.', explanationAr: 'العمل الهجين يجمع بين أيام في المكتب وأيام من المنزل.', evidenceQuote: 'kombinieren zahlreiche Unternehmen zwei bis drei Präsenztage mit mobiler Arbeit' },
    ],
    sprachbausteineTitle: 'Antrag auf mobiles Arbeiten',
    sprachbausteineBodyBasic:
      'Sehr geehrter Herr Vogel, ich arbeite sehr gerne in unserem Team. [1] ich jeden Tag neunzig Minuten mit dem Bus fahre, möchte ich fragen, [2] ich mittwochs und freitags im Homeoffice arbeiten darf. Zu Hause habe ich einen ruhigen Schreibtisch [3] schnelles Internet. Selbstverständlich bin ich telefonisch immer [4] erreichen. Vielen Dank [5] Ihr Verständnis.',
    sprachbausteineBodyAdvanced:
      'Sehr geehrter Herr Vogel, ich schätze die Zusammenarbeit im Team sehr. [1] mein täglicher Arbeitsweg insgesamt anderthalb Stunden beansprucht, möchte ich anfragen, [2] eine hybride Regelung mit zwei Homeoffice-Tagen möglich wäre. Mein häuslicher Arbeitsplatz ist ruhig [3] technisch vollständig ausgestattet. Selbstverständlich bleibe ich während der Kernarbeitszeit jederzeit [4] erreichen. Ich danke Ihnen [5] Ihre Prüfung meines Antrags.',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Kausale Einleitung', options: ['Da', 'Obwohl', 'Während'], correctIndex: 0, explanationDe: 'Begründet den Wunsch nach Homeoffice.', explanationAr: 'أداة سبب في بداية الجملة.' },
      { prompt: 'Lücke [2]: Indirekte Frage', options: ['ob', 'dass', 'wann'], correctIndex: 0, explanationDe: 'Nach „fragen / anfragen“ folgt „ob“.', explanationAr: 'نستخدم ob بعد فعل السؤال.' },
      { prompt: 'Lücke [3]: Aufzählende Konjunktion', options: ['und', 'aber', 'denn'], correctIndex: 0, explanationDe: 'Verbindet zwei positive Eigenschaften.', explanationAr: 'تربط بين ميزتين إيجابيتين.' },
      { prompt: 'Lücke [4]: „zu erreichen sein“', options: ['zu', 'zum', 'bei'], correctIndex: 0, explanationDe: 'Feste Konstruktion: „sein + zu + Infinitiv“ (erreichbar sein).', explanationAr: 'التركيب القياسي هو zu erreichen.' },
      { prompt: 'Lücke [5]: Präposition nach „danken“', options: ['für', 'über', 'mit'], correctIndex: 0, explanationDe: '„für Ihr Verständnis / Ihre Prüfung“.', explanationAr: 'حرف الجر بعد danken هو für.' },
    ],
    listeningTitle: 'Umfrage am Bahnhof: Homeoffice oder Büro?',
    listeningTranscriptBasic: [
      { speaker: 'Reporter', text: 'Arbeiten Sie lieber im Büro oder zu Hause?' },
      { speaker: 'Frau Becker', text: 'Am liebsten beides! Montags und dienstags treffe ich mein Team im Büro, und am Ende der Woche arbeite ich in Ruhe zu Hause an langen Texten.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Reporter', text: 'Guten Morgen! Wenn Sie frei wählen dürften: vollständiges Homeoffice oder Büro?' },
      { speaker: 'Frau Becker', text: 'Ehrlich gesagt keines der Extreme. Die Mischung macht es: Zwei Tage Präsenz für Abstimmungen und persönliche Gespräche, und drei Tage konzentriertes Arbeiten zu Hause ohne Pendelstress.' },
    ],
    listeningQuestions: [
      { prompt: 'Frau Becker bevorzugt eine Mischung aus Büro und Homeoffice.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Sie findet die Kombination aus Präsenztagen und Homeoffice ideal.', explanationAr: 'تفضل السيدة بيكر المزج بين المكتب والعمل من المنزل.' },
      { prompt: 'Zu Hause erledigt sie gern Aufgaben, für die man Ruhe braucht.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Konzentriertes Arbeiten ohne Pendelstress schätzt sie am Homeoffice.', explanationAr: 'تنجز في المنزل المهام التي تحتاج إلى هدوء وتركيز.' },
      { prompt: 'Frau Becker möchte ihre Kollegen gar nicht mehr persönlich treffen.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Persönliche Gespräche und Abstimmungen im Büro sind ihr wichtig.', explanationAr: 'تقدّر اللقاءات المباشرة مع الفريق في المكتب.' },
      { prompt: 'Wofür nutzt sie die Bürotage vor allem?', isTrueFalse: false, options: ['Für Teamgespräche und Abstimmungen.', 'Nur für die Mittagspause.', 'Um schneller nach Hause zu fahren.'], correctKey: 'a', explanationDe: 'Die Präsenztage dienen dem Austausch mit dem Team.', explanationAr: 'تُخصص أيام المكتب للتنسيق والاجتماعات المباشرة.' },
    ],
    writingTaskType: 'Stellungnahme / Leserbrief',
    writingTitle: 'Flexibles Arbeiten – Zukunft oder Risiko?',
    writingSituation: 'Eine Berufszeitschrift fragt Leserinnen und Leser nach ihrer Meinung zu Homeoffice und flexiblen Arbeitszeiten.',
    writingRegister: 'formell',
    writingPoints: [
      'Warum das Thema aktuell so viele Menschen bewegt',
      'Zwei Vorteile flexibler Arbeitsmodelle',
      'Mögliche Nachteile für Teams oder Berufe ohne Homeoffice-Möglichkeit',
      'Ihr persönliches Fazit für die Arbeitswelt der Zukunft',
    ],
    writingModelBasic:
      'Sehr geehrte Redaktion,\n\nich finde flexible Arbeitszeiten sehr sinnvoll. Man spart viel Zeit im Verkehr und kann Familie und Beruf besser planen. Natürlich können nicht alle Berufe von zu Hause arbeiten, zum Beispiel in der Pflege oder im Handwerk. Deshalb brauchen diese Berufe andere Vorteile wie gute Bezahlung und verlässliche Pläne.\n\nMit freundlichen Grüßen\nRami Mansour',
    writingModelAdvanced:
      'Sehr geehrte Redaktion,\n\nmit großem Interesse habe ich Ihren Beitrag zur Zukunft flexibler Arbeitsmodelle gelesen. Seit der digitalen Transformation ist die Vereinbarkeit von Beruf, Familie und Lebensqualität zu einem entscheidenden Faktor bei der Arbeitgeberwahl geworden.\n\nZu den größten Vorteilen zählen der Wegfall belastender Pendelzeiten sowie eigenverantwortliches, konzentriertes Arbeiten. Gleichzeitig darf nicht übersehen werden, dass dauerhafte Isolation den Teamzusammenhalt schwächen kann und Branchen wie Pflege, Handwerk oder Gastronomie naturgemäß Präsenz erfordern.\n\nMeines Erachtens liegt die Lösung in fairen, branchenspezifischen Modellen: hybride Lösungen im Büro sowie verlässliche Schichtpläne und Zeitwertkonten in Präsenzberufen.\n\nMit freundlichen Grüßen\nRami Mansour',
    speakingPart1Topic: 'Mein idealer Arbeitsplatz',
    speakingPart1Task: 'Beschreiben Sie, wie Ihr idealer Arbeitsplatz und Ihr optimaler Arbeitstag aussehen.',
    speakingPart2Topic: 'Vier-Tage-Woche für alle Berufe – realistisch?',
    speakingPart2Task: 'Diskutieren Sie Chancen und Grenzen verkürzter Arbeitswochen.',
    speakingPart3Topic: 'Gemeinsamen Team-Ausflug organisieren',
    speakingPart3Task: 'Planen Sie einen Teamtag für Kollegen aus Büro und Homeoffice (Ort, Aktivität, Budget).',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'An meinem idealen Arbeitsplatz habe ich klare Aufgaben, respektvolle Kollegen und die Möglichkeit, mich regelmäßig weiterzubilden.' },
        { speaker: 'Prüfer/in', text: 'Arbeiten Sie lieber allein oder im Team?' },
      ],
      [
        { speaker: 'Partner A', text: 'In vielen Büroberufen lässt sich eine Vier-Tage-Woche sicher testen, aber in Kliniken fehlt dafür oft das Personal.' },
        { speaker: 'Partner B', text: 'Das stimmt, deshalb sollte jedes Unternehmen individuelle Arbeitszeitmodelle anbieten.' },
      ],
      [
        { speaker: 'Partner A', text: 'Wie wäre es mit einer Bootsfahrt und anschließendem Abendessen, damit sich die Homeoffice-Kollegen besser kennenlernen?' },
        { speaker: 'Partner B', text: 'Klasse Vorschlag! Ich schicke heute eine kurze Umfrage für den besten Termin.' },
      ],
    ],
  },

  // SET 7: Wohnen, Alltag & Konsum — Wohnungssuche & Mietvertrag
  {
    setNumber: 7,
    slug: 'wohnungssuche-mietvertrag',
    domain: 'wohnen',
    domainLabelDe: 'Wohnen, Alltag & Konsum',
    title: 'Wohnungssuche & Mietvertrag',
    readingTextsBasic: [
      {
        title: 'Kaltmiete und Warmmiete verstehen',
        body: 'In deutschen Wohnungsanzeigen stehen oft zwei Preise. Die Kaltmiete ist nur der Preis für die Räume. Bei der Warmmiete kommen Nebenkosten wie Heizung, Wasser und Müllabfuhr dazu.',
      },
      {
        title: 'Unterlagen für die Besichtigung',
        body: 'In großen Städten gibt es viele Interessenten für eine Wohnung. Nehmen Sie zur Besichtigung Ihren Ausweis, Gehaltsnachweise oder den Ausbildungsvertrag mit.',
      },
      {
        title: 'Die Mietkaution',
        body: 'Bevor man einzieht, verlangt der Vermieter meistens eine Kaution. Sie darf gesetzlich maximal drei Kaltmieten betragen. Beim Auszug bekommt man das Geld zurück, wenn alles in Ordnung ist.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Nebenkosten und Warmmiete genau prüfen',
        body: 'Wohnungssuchende sollten in Inseraten stets zwischen Kaltmiete und Gesamtmiete unterscheiden. Während Heizung, Wasser und Hausmeisterservice über die monatlichen Betriebskosten abgerechnet werden, müssen Strom und Internet fast immer separat angemeldet werden.',
      },
      {
        title: 'Vollständige Bewerbungsmappe auf dem Wohnungsmarkt',
        body: 'Auf angespannten städtischen Wohnungsmärkten entscheidet oft die Vorbereitung bei der Besichtigung. Neben der Selbstauskunft und Einkommensnachweisen erwarten viele Vermieter eine aktuelle Schufa-Auskunft sowie eine Vorvermieterbescheinigung.',
      },
      {
        title: 'Gesetzlicher Schutz bei Kaution und Übergabeprotokoll',
        body: 'Die Mietkaution ist in Deutschland gesetzlich auf höchstens drei Nettokaltmieten begrenzt und darf in drei Monatsraten gezahlt werden. Beim Einzug empfiehlt der Mieterbund ein detailliertes Übergabeprotokoll, in dem vorhandene Mängel und Zählerstände schriftlich festgehalten werden.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Was ist in der Warmmiete enthalten?', promptAdvanced: 'Welche Kosten müssen Mieter trotz Warmmiete meist zusätzlich abschließen?', options: ['Heizung und Wasser sind in der Warmmiete; Strom und Internet meist extra.', 'Alle Möbel und Lebensmittel.', 'Nur die Müllabfuhr ohne Miete.'], correctIndex: 0, explanationDe: 'Warmmiete deckt Nebenkosten wie Heizung/Wasser; Strom & Internet laufen meist separat.', explanationAr: 'الإيجار الدافئ يشمل التدفئة والماء، بينما الكهرباء والإنترنت غالباً بعقد منفصل.', evidenceQuote: 'Strom und Internet fast immer separat' },
      { targetIndex: 1, promptBasic: 'Welche Dokumente sollte man zur Wohnungsbesichtigung mitnehmen?', promptAdvanced: 'Was gehört laut Text 2 in eine vollständige Mietbewerbung?', options: ['Ausweis, Einkommensnachweis/Vertrag und ggf. Schufa-Auskunft.', 'Nur ein Foto vom Urlaub.', 'Gar keine Unterlagen.'], correctIndex: 0, explanationDe: 'Vollständige Nachweise erhöhen die Chancen bei der Besichtigung.', explanationAr: 'إحضار الهوية وإثبات الدخل أو عقد التكوين يرفع فرص القبول.', evidenceQuote: 'Selbstauskunft und Einkommensnachweisen' },
      { targetIndex: 2, promptBasic: 'Wie hoch darf die Kaution maximal sein?', promptAdvanced: 'Welche gesetzliche Grenze gilt für die Mietkaution?', options: ['Höchstens drei Kaltmieten.', 'Zwölf Warmmieten.', 'Zehn Prozent des Jahresgehalts.'], correctIndex: 0, explanationDe: 'Die Kaution darf gesetzlich maximal drei Kaltmieten betragen.', explanationAr: 'لا يجوز أن يتجاوز مبلغ التأمين ثلاثة أشهر من الإيجار الصافي.', evidenceQuote: 'maximal drei Kaltmieten / drei Nettokaltmieten' },
      { targetIndex: 2, promptBasic: 'Warum ist ein Übergabeprotokoll beim Einzug sinnvoll?', promptAdvanced: 'Welchen Zweck erfüllt das Übergabeprotokoll in Text 3?', options: ['Es dokumentiert vorhandene Mängel und Zählerstände schriftlich.', 'Es ersetzt den Personalausweis.', 'Es halbiert die Miete automatisch.'], correctIndex: 0, explanationDe: 'Schriftliche Dokumentation schützt beim späteren Auszug vor Streit.', explanationAr: 'توثيق العيوب وقراءة العدادات يحمي المستأجر عند المغادرة.', evidenceQuote: 'vorhandene Mängel und Zählerstände schriftlich festgehalten' },
      { targetIndex: 2, promptBasic: 'Wann erhält der Mieter die Kaution zurück?', promptAdvanced: 'Wie darf die Kaution bezahlt werden?', options: ['In drei Monatsraten; beim ordnungsgemäßen Auszug gibt es sie zurück.', 'Sie gehört für immer dem Vermieter.', 'Sie wird nur in bar bezahlt.'], correctIndex: 0, explanationDe: 'Ratenzahlung in drei Schritten ist erlaubt; Rückzahlung erfolgt nach Auszug.', explanationAr: 'يجوز دفع التأمين على ثلاث دفعات ويُسترد عند المغادرة السليمة.', evidenceQuote: 'drei Monatsraten' },
    ],
    sprachbausteineTitle: 'Anfrage zu einer 2-Zimmer-Wohnung',
    sprachbausteineBodyBasic:
      'Sehr geehrter Herr Brandt, ich habe Ihre Anzeige [1] die 2-Zimmer-Wohnung gelesen. Die Wohnung gefällt mir sehr gut, [2] sie nah am Bahnhof liegt. Ich bin Auszubildender und suche eine ruhige Wohnung [3] sofort. Wann könnte ich die Wohnung [4]? Alle wichtigen Unterlagen bringe ich gerne [5].',
    sprachbausteineBodyAdvanced:
      'Sehr geehrter Herr Brandt, mit großem Interesse habe ich Ihr Inserat [1] die helle 2-Zimmer-Wohnung gelesen. Die Lage ist ideal, [2] mein Ausbildungsbetrieb nur zehn Minuten entfernt liegt. Ich suche ein langfristiges Mietverhältnis [3] nächstmöglichen Zeitpunkt. Wann wäre es möglich, die Räume zu [4]? Sämtliche Nachweise bringe ich selbstverständlich [5].',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Präposition bei „Anzeige / Inserat“', options: ['für', 'mit', 'aus'], correctIndex: 0, explanationDe: '„Anzeige für eine Wohnung“.', explanationAr: 'إعلان لشقة يأخذ حرف الجر für.' },
      { prompt: 'Lücke [2]: Kausale Konjunktion (Verb am Ende)', options: ['weil', 'aber', 'oder'], correctIndex: 0, explanationDe: '„weil“ leitet den begründenden Nebensatz ein.', explanationAr: 'أداة التعليل weil تجعل الفعل في نهاية الجملة.' },
      { prompt: 'Lücke [3]: Zeitlicher Beginn', options: ['ab / zum', 'ohne', 'gegen'], correctIndex: 0, explanationDe: '„ab sofort“ bzw. „zum nächstmöglichen Zeitpunkt“.', explanationAr: 'ab sofort / zum Zeitpunkt.' },
      { prompt: 'Lücke [4]: Verb „besichtigen“', options: ['besichtigen', 'kaufen', 'bauen'], correctIndex: 0, explanationDe: 'Eine Mietwohnung wird vor Vertragsschluss „besichtigt“.', explanationAr: 'الفعل الصحيح لمعاينة الشقة هو besichtigen.' },
      { prompt: 'Lücke [5]: Trennbares Verb „mitbringen“', options: ['mit', 'weg', 'ab'], correctIndex: 0, explanationDe: '„Unterlagen mitbringen“ → Verbzusatz „mit“ am Satzende.', explanationAr: 'الفعل المنفصل mitbringen يضع mit في النهاية.' },
    ],
    listeningTitle: 'Telefonat mit einer Hausverwaltung wegen eines Schadens',
    listeningTranscriptBasic: [
      { speaker: 'Mieter', text: 'Guten Tag, hier spricht Herr Alami aus der Goethestraße 14. In meinem Bad tropft der Wasserhahn seit gestern stark.' },
      { speaker: 'Hausverwaltung', text: 'Danke für den Anruf, Herr Alami! Unser Handwerker kann morgen zwischen 9 und 11 Uhr vorbeikommen. Passt Ihnen das?' },
      { speaker: 'Mieter', text: 'Ja, morgen Vormittag bin ich zu Hause. Vielen Dank!' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Mieter', text: 'Guten Tag, hier spricht Karim Alami, dritter Stock links in der Goethestraße 14. Seit gestern Abend schließt das Heizungsventil im Wohnzimmer nicht mehr richtig und verliert leicht Wasser.' },
      { speaker: 'Hausverwaltung', text: 'Gut, dass Sie uns sofort Bescheid geben, Herr Alami. Ich beauftrage direkt unseren Sanitärbetrieb. Wäre ein Termin morgen zwischen 9 und 11 Uhr bei Ihnen realisierbar?' },
      { speaker: 'Mieter', text: 'Ja, ich arbeite morgen vormittags im Homeoffice und kann den Techniker hereinlassen.' },
    ],
    listeningQuestions: [
      { prompt: 'Herr Alami ruft wegen eines Wasser- bzw. Heizungsproblems in seiner Wohnung an.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Er meldet einen tropfenden Hahn bzw. ein undichtes Heizungsventil.', explanationAr: 'يتصل السيد العلمي للإبلاغ عن تسرب ماء في شقته.' },
      { prompt: 'Der Handwerker soll am nächsten Tag zwischen 9 und 11 Uhr kommen.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Die Hausverwaltung schlägt morgen von 9 bis 11 Uhr vor.', explanationAr: 'يأتي الفني غداً بين الساعة 9 و11 صباحاً.' },
      { prompt: 'Herr Alami muss die Reparatur selbst im Baumarkt erledigen.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Die Hausverwaltung schickt einen Fachbetrieb.', explanationAr: 'إدارة العقار هي التي ترسل الفني المختص.' },
      { prompt: 'Warum kann Herr Alami morgen Vormittag öffnen?', isTrueFalse: false, options: ['Er ist zu Hause bzw. arbeitet im Homeoffice.', 'Er hat den Schlüssel verloren.', 'Seine Nachbarin ist im Urlaub.'], correctKey: 'a', explanationDe: 'Er ist vormittags in der Wohnung anwesend.', explanationAr: 'لأنه موجود في المنزل صباح الغد.' },
    ],
    writingTaskType: 'Formelle Beschwerde / Mängelanzeige',
    writingTitle: 'Heizung in der Mietwohnung defekt',
    writingSituation: 'Seit drei Tagen funktioniert die Heizung in Ihrer Wohnung nicht mehr, obwohl es draußen kalt ist.',
    writingRegister: 'formell',
    writingPoints: [
      'Genaue Beschreibung des Problems seit drei Tagen',
      'Welche Räume betroffen sind und wie kalt es ist',
      'Bitte um schnelle Reparatur innerhalb einer festen Frist',
      'Ihre telefonische Erreichbarkeit für den Handwerkertermin',
    ],
    writingModelBasic:
      'Sehr geehrte Hausverwaltung,\n\nseit drei Tagen funktioniert meine Heizung im Wohnzimmer und Schlafzimmer nicht mehr. In der Wohnung ist es nur 14 Grad kalt.\n\nBitte schicken Sie bis spätestens Donnerstag einen Handwerker. Sie erreichen mich täglich ab 16 Uhr unter meiner Handynummer.\n\nMit freundlichen Grüßen\nYoussef Chahid',
    writingModelAdvanced:
      'Sehr geehrte Damen und Herren,\n\nhiermit möchte ich Ihnen einen dringenden Mangel in meiner Wohnung (2. OG rechts) melden: Seit drei Tagen bleiben die Heizkörper im Wohn- und Schlafzimmer trotz voll aufgedrehter Thermostate komplett kalt. Bei den aktuellen Außentemperaturen sinkt die Raumtemperatur auf unter 15 Grad.\n\nDa dieser Zustand die Wohnqualität erheblich beeinträchtigt, bitte ich Sie um eine umgehende Behebung des Schadens bis spätestens kommenden Donnerstag.\n\nFür eine Terminabsprache mit dem Heizungstechniker bin ich telefonisch werktags ab 15:00 Uhr erreichbar. Vielen Dank für Ihre rasche Unterstützung.\n\nMit freundlichen Grüßen\nYoussef Chahid',
    speakingPart1Topic: 'Wohnen in der Stadt oder auf dem Land?',
    speakingPart1Task: 'Beschreiben Sie Ihre aktuelle Wohnsituation und wo Sie langfristig gerne leben möchten.',
    speakingPart2Topic: 'Wohngemeinschaft (WG) oder eigene Wohnung?',
    speakingPart2Task: 'Vergleichen Sie Kosten, Privatsphäre und Alltag in einer WG und allein.',
    speakingPart3Topic: 'Einweihungsparty für die neue Wohnung planen',
    speakingPart3Task: 'Planen Sie gemeinsam Einladungen, Musik, Nachbarn informieren und Buffet.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Ich wohne derzeit in einer kleinen Wohnung am Stadtrand, weil die Mieten dort günstiger sind und man schnell im Grünen ist.' },
        { speaker: 'Prüfer/in', text: 'Wie lange brauchen Sie morgens bis ins Zentrum?' },
      ],
      [
        { speaker: 'Partner A', text: 'Gerade am Anfang der Ausbildung ist eine WG toll, weil man Kosten teilt und sofort Anschluss findet.' },
        { speaker: 'Partner B', text: 'Stimmt, aber man braucht klare Regeln fürs Putzen und für Ruhezeiten.' },
      ],
      [
        { speaker: 'Partner A', text: 'Wir sollten vor der Party einen netten Zettel im Treppenhaus aufhängen, damit die Nachbarn Bescheid wissen.' },
        { speaker: 'Partner B', text: 'Sehr gute Idee! Und ab 22 Uhr drehen wir die Musik einfach leiser.' },
      ],
    ],
  },

  // SET 8: Wohnen, Alltag & Konsum — Nachbarschaft & gemeinschaftliches Wohnen
  {
    setNumber: 8,
    slug: 'nachbarschaft-gemeinschaft',
    domain: 'wohnen',
    domainLabelDe: 'Wohnen, Alltag & Konsum',
    title: 'Nachbarschaft & gemeinschaftliches Wohnen',
    readingTextsBasic: [
      {
        title: 'Hausordnung und Ruhezeiten',
        body: 'In deutschen Mehrfamilienhäusern gilt ab 22 Uhr die Nachtruhe. Auch am Sonntag sollte man nicht bohren oder laute Maschinen benutzen. Rücksicht hilft allen Bewohnern.',
      },
      {
        title: 'Nachbarschaftshilfe per App',
        body: 'Immer mehr Menschen nutzen lokale Plattformen, um Werkzeuge auszuleihen oder älteren Nachbarn beim Einkaufen zu helfen. So entstehen echte Freundschaften im Viertel.',
      },
      {
        title: 'Mehrgenerationenhäuser im Trend',
        body: 'In einem Mehrgenerationenhaus leben junge Familien, Studierende und Senioren unter einem Dach. Alle helfen einander – zum Beispiel bei der Kinderbetreuung oder am Computer.',
      },
    ],
    readingTextsAdvanced: [
      {
        title: 'Rücksichtsvolles Zusammenleben im Mehrfamilienhaus',
        body: 'Ein harmonisches Hausklima hängt maßgeblich von gegenseitigem Respekt und klaren Absprachen ab. Die Hausordnung regelt nicht nur Nacht- und Sonntagsruhe ab 22 Uhr, sondern auch die gemeinschaftliche Nutzung von Innenhöfen, Fahrradkellern und Waschräumen.',
      },
      {
        title: 'Digitale Nachbarschaftsnetzwerke beleben Stadtviertel',
        body: 'Anonyme Großstadthäuser verändern sich durch verifizierte Nachbarschaftsplattformen spürbar. Bewohner tauschen selten genutzte Geräte, organisieren Straßenfeste oder unterstützen mobil eingeschränkte Nachbarn – ein spürbarer Gewinn gegen städtische Vereinsamung.',
      },
      {
        title: 'Mehrgenerationenprojekte als Antwort auf den Wandel',
        body: 'In gemeinschaftlichen Wohnprojekten teilen Jung und Alt bewusst Gemeinschaftsräume und Alltagshilfe. Während Studierende günstig wohnen und im Gegenzug Einkäufe erledigen, profitieren Familien von der Lebenserfahrung und Verlässlichkeit älterer Hausbewohner.',
      },
    ],
    readingQuestions: [
      { targetIndex: 0, promptBasic: 'Ab welcher Uhrzeit gilt meistens die Nachtruhe?', promptAdvanced: 'Was regelt die Hausordnung neben der Nachtruhe ab 22 Uhr?', options: ['Ab 22 Uhr; außerdem Sonntagsruhe und gemeinschaftliche Bereiche.', 'Erst ab 2 Uhr morgens.', 'Es gibt keine Regeln in Mehrfamilienhäusern.'], correctIndex: 0, explanationDe: 'Nachtruhe gilt ab 22 Uhr; dazu kommen Sonntagsruhe und Gemeinschaftsflächen.', explanationAr: 'يبدأ وقت الهدوء الليلي من الساعة 22:00 إضافة إلى راحة الأحد.', evidenceQuote: 'ab 22 Uhr / Innenhöfen, Fahrradkellern' },
      { targetIndex: 1, promptBasic: 'Wofür nutzen viele Menschen Nachbarschafts-Apps?', promptAdvanced: 'Welches gesellschaftliche Problem mildern lokale Nachbarschaftsnetzwerke laut Text 2?', options: ['Werkzeuge leihen, Hilfe organisieren und Vereinsamung entgegenwirken.', 'Nur internationale Flugreisen buchen.', 'Mietverträge kündigen.'], correctIndex: 0, explanationDe: 'Sie fördern Austausch, gegenseitige Hilfe und wirken Einsamkeit entgegen.', explanationAr: 'تساعد على استعارة الأدوات والتعاون وتقليل الوحدة في المدن.', evidenceQuote: 'gegen städtische Vereinsamung' },
      { targetIndex: 2, promptBasic: 'Wer wohnt in einem Mehrgenerationenhaus?', promptAdvanced: 'Wie funktioniert der gegenseitige Nutzen in Mehrgenerationenprojekten?', options: ['Junge und ältere Menschen teilen Räume und helfen sich im Alltag.', 'Nur Kinder ohne Eltern.', 'Ausschließlich Unternehmen.'], correctIndex: 0, explanationDe: 'Studierende, Familien und Senioren unterstützen sich wechselseitig.', explanationAr: 'يتشارك الشباب والعائلات وكبار السن المساحات والمساعدة المتبادلة.', evidenceQuote: 'junge Familien, Studierende und Senioren' },
      { targetIndex: 0, promptBasic: 'Was sollte man am Sonntag im Haus vermeiden?', promptAdvanced: 'Wovon hängt ein gutes Hausklima laut Text 1 ab?', options: ['Laute Arbeiten wie Bohren vermeiden und respektvoll absprechen.', 'Den Briefkasten nicht leeren.', 'Die Fenster geschlossen halten.'], correctIndex: 0, explanationDe: 'Rücksichtnahme und Einhalten der Sonntagsruhe fördern das Miteinander.', explanationAr: 'تجنب الضوضاء يوم الأحد والاحترام المتبادل.', evidenceQuote: 'Sonntag sollte man nicht bohren / gegenseitigem Respekt' },
      { targetIndex: 2, promptBasic: 'Wie können Studierende in solchen Projekten helfen?', promptAdvanced: 'Welche Unterstützung leisten Studierende laut Text 3?', options: ['Sie übernehmen Einkäufe oder helfen am Computer.', 'Sie bauen das Dach neu.', 'Sie zahlen die Miete der Nachbarn.'], correctIndex: 0, explanationDe: 'Alltagshilfe wie Einkaufen oder Technik-Unterstützung entlastet Senioren.', explanationAr: 'يساعد الطلاب في التسوق أو استخدام الحاسوب.', evidenceQuote: 'Einkäufe erledigen / am Computer' },
    ],
    sprachbausteineTitle: 'Nachricht an die Nachbarn im Haus',
    sprachbausteineBodyBasic:
      'Liebe Nachbarn, am Samstag ziehe ich [1] den dritten Stock ein. Zwischen 10 und 15 Uhr wird es [2] etwas lauter sein, weil wir Möbel tragen. Ich bitte Sie herzlich [3] Verständnis. Falls der Aufzug kurz blockiert ist, [4] Sie bitte kurz Bescheid. Ich freue mich [5] eine gute Nachbarschaft!',
    sprachbausteineBodyAdvanced:
      'Liebe Hausgemeinschaft, am kommenden Samstag ziehe ich [1] die Wohnung im dritten Obergeschoss ein. Zwischen 10:00 und 15:00 Uhr lässt sich ein gewisser Lärmpegel leider [2] ganz vermeiden. Ich bitte Sie daher freundlich [3] Ihr Verständnis. Sollte der Aufzug kurzzeitig belegt sein, [4] Sie mich gerne direkt an. Auf ein angenehmes Miteinander freue ich mich [5] sehr!',
    sprachbausteineItems: [
      { prompt: 'Lücke [1]: Wechselpräposition (Wohin? → Akkusativ)', options: ['in', 'im', 'bei'], correctIndex: 0, explanationDe: '„einziehen in + Akkusativ“ (in den dritten Stock / in die Wohnung).', explanationAr: 'حرف الجر in مع حالة النصب للدلالة على الانتقال.' },
      { prompt: 'Lücke [2]: Sinnvolle Ergänzung', options: ['leider / nicht', 'niemals', 'trotz'], correctIndex: 0, explanationDe: 'Höfliche Abschwächung bei Umzugslärm.', explanationAr: 'صيغة مهذبة للاعتذار عن الضوضاء.' },
      { prompt: 'Lücke [3]: Präposition nach „bitten“', options: ['um', 'für', 'über'], correctIndex: 0, explanationDe: '„jemanden um Verständnis bitten“ erfordert immer „um“.', explanationAr: 'الفعل bitten يأخذ دائماً حرف الجر um.' },
      { prompt: 'Lücke [4]: Höflicher Imperativ (Sie)', options: ['geben / sprechen', 'gibt', 'gegeben'], correctIndex: 0, explanationDe: 'Imperativ Sie-Form: „geben Sie Bescheid“ / „sprechen Sie mich an“.', explanationAr: 'صيغة الأمر المهذبة بصيغة Sie.' },
      { prompt: 'Lücke [5]: Ergänzung bei „sich freuen“', options: ['auf / schon', 'mit', 'aus'], correctIndex: 0, explanationDe: '„Ich freue mich auf ...“ bzw. „freue ich mich schon sehr“.', explanationAr: 'صيغة التطلع للمستقبل.' },
    ],
    listeningTitle: 'Gespräch im Treppenhaus über ein Hoffest',
    listeningTranscriptBasic: [
      { speaker: 'Frau Klein', text: 'Hallo Herr Nouri! Wir möchten nächsten Samstag um 16 Uhr ein kleines Hoffest machen. Haben Sie Lust zu kommen?' },
      { speaker: 'Herr Nouri', text: 'Sehr gerne! Ich kann marokkanischen Minztee und Gebäck mitbringen.' },
    ],
    listeningTranscriptAdvanced: [
      { speaker: 'Frau Klein', text: 'Guten Abend, Herr Nouri! Einige Mieter planen am Samstag ab 16 Uhr ein Nachbarschaftsfest im Innenhof, damit sich alle besser kennenlernen.' },
      { speaker: 'Herr Nouri', text: 'Was für eine schöne Initiative! Ich beteilige mich sehr gerne und bringe frischen Minztee sowie hausgemachtes Gebäck mit.' },
    ],
    listeningQuestions: [
      { prompt: 'Im Haus wird am Samstag ein gemeinsames Nachbarschaftsfest geplant.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Frau Klein lädt zum Hoffest am Samstag ab 16 Uhr ein.', explanationAr: 'تُخطط الجارة لحفل جيران يوم السبت في الفناء الداخلي.' },
      { prompt: 'Herr Nouri möchte Minztee und Gebäck beisteuern.', isTrueFalse: true, correctKey: 'richtig', explanationDe: 'Er bietet direkt an, Minztee und Gebäck mitzubringen.', explanationAr: 'يعرض السيد نوري إحضار الشاي بالنعناع والحلويات.' },
      { prompt: 'Herr Nouri lehnt die Einladung ab, weil er keine Zeit hat.', isTrueFalse: true, correctKey: 'falsch', explanationDe: 'Er sagt begeistert und gerne zu.', explanationAr: 'يقبل الدعوة بسرور وحماس.' },
      { prompt: 'Wann beginnt das Fest?', isTrueFalse: false, options: ['Am Samstag um 16 Uhr.', 'Am Montag um 8 Uhr.', 'Am Sonntag um Mitternacht.'], correctKey: 'a', explanationDe: 'Samstag ab 16 Uhr im Innenhof.', explanationAr: 'يوم السبت الساعة الرابعة عصراً.' },
    ],
    writingTaskType: 'Halbformelle Nachricht',
    writingTitle: 'Einladung zum gemeinsamen Nachbarschaftsfest',
    writingSituation: 'Sie organisieren mit zwei Nachbarn ein kleines Sommerfest im Innenhof Ihres Wohnhauses.',
    writingRegister: 'halbformell',
    writingPoints: [
      'Anlass, Datum, Uhrzeit und Ort des Festes',
      'Bitte, dass jeder eine Kleinigkeit zum Buffet mitbringt',
      'Hinweis auf Rücksicht und Ende der Musik um 22 Uhr',
      'Kontaktmöglichkeit für Rückmeldungen',
    ],
    writingModelBasic:
      'Liebe Nachbarinnen und Nachbarn,\n\nwir laden Sie herzlich zu unserem Sommerfest am Samstag, den 14. Juni, ab 16 Uhr im Innenhof ein. Es wäre schön, wenn jede Wohnung einen Salat, Kuchen oder Getränke mitbringt.\n\nNatürlich endet die Musik pünktlich um 22 Uhr. Bitte schreiben Sie mir bis Donnerstag kurz eine Nachricht an Tür 3B.\n\nViele Grüße\nDas Organisationsteam',
    writingModelAdvanced:
      'Liebe Nachbarinnen und Nachbarn,\n\num das Miteinander in unserem Haus zu stärken und neue Bewohner willkommen zu heißen, laden wir Sie herzlich zu einem kleinen Sommerfest am Samstag, den 14. Juni, ab 16:00 Uhr in unseren Innenhof ein.\n\nFür Tische, Sitzgelegenheiten und Grundgetränke ist gesorgt; über einen kleinen Beitrag zum gemeinsamen Buffet – ob herzhaft oder süß – freuen wir uns sehr. Selbstverständlich achten wir auf ein rücksichtsvolles Ende der Musik um 22:00 Uhr.\n\nFür eine bessere Planung geben Sie uns bitte bis Donnerstag kurz Bescheid (Wohnung 3B oder per E-Mail). Wir freuen uns auf einen gemütlichen Abend!\n\nHerzliche Grüße\nIhre Nachbarschafts-Initiative',
    speakingPart1Topic: 'Gute Nachbarschaft – was gehört dazu?',
    speakingPart1Task: 'Erzählen Sie, was für Sie eine gute Nachbarschaft ausmacht.',
    speakingPart2Topic: 'Anonymität in Großstädten – wie entsteht mehr Gemeinschaft?',
    speakingPart2Task: 'Tauschen Sie Ideen aus, wie Nachbarn in großen Städten leichter in Kontakt kommen.',
    speakingPart3Topic: 'Gemeinsamen Garten- oder Putztag im Hof planen',
    speakingPart3Task: 'Planen Sie Aufgabenverteilung, Werkzeuge, Uhrzeit und kleines Dankeschön-Essen.',
    speakingDialogues: [
      [
        { speaker: 'Prüfling', text: 'Für mich beginnt gute Nachbarschaft mit einem freundlichen Gruß im Treppenhaus und gegenseitiger Hilfsbereitschaft.' },
        { speaker: 'Prüfer/in', text: 'Haben Sie schon einmal Pakete für Nachbarn angenommen?' },
      ],
      [
        { speaker: 'Partner A', text: 'Ein jährliches Hoffest bricht sofort das Eis, weil man plötzlich die Gesichter hinter den Klingelschildern kennt.' },
        { speaker: 'Partner B', text: 'Ja, und auch ein kleines Bücherregal im Eingangsbereich sorgt oft für nette Gespräche.' },
      ],
      [
        { speaker: 'Partner A', text: 'Wollen wir am Samstag um 10 Uhr starten und gemeinsam Blumen im Hof pflanzen?' },
        { speaker: 'Partner B', text: 'Gern! Ich kaufe die Blumenerde und bringe Arbeitshandschuhe mit.' },
      ],
    ],
  },
];
