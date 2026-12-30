export interface OesdB2QuizItem {
  id: string;
  prompt: string;
  options: Array<{ key: string; label: string }>;
  correctKey: string;
  explanationDe: string;
}

export interface OesdB2GrammarUnit {
  id: string;
  title: string;
  summaryDe: string;
  summaryAr: string;
  rules: string[];
  examples: Array<{ de: string; ar: string }>;
  exercises: OesdB2QuizItem[];
}

export interface OesdB2VocabTopic {
  id: string;
  titleDe: string;
  titleAr: string;
  words: Array<{ de: string; ar: string; example: string }>;
  exercises: OesdB2QuizItem[];
}

export interface OesdB2RedemittelGroup {
  id: string;
  titleDe: string;
  titleAr: string;
  phrases: Array<{ de: string; ar: string }>;
}

export interface OesdB2DachEntry {
  de: string;
  at: string;
  ch: string;
  ar: string;
}

export const OESD_B2_GRAMMAR_UNITS: readonly OesdB2GrammarUnit[] = [
  {
    id: 'b2-gram-passiv',
    title: 'Passiv & Passiversatzformen (B2)',
    summaryDe:
      'In ÖSD-B2-Texten (Lesen Aufgabe 3 & 4) und formellen Briefen erscheinen häufig Passivformen und Alternativen wie „sich lassen“, „sein + zu + Infinitiv“ oder Adjektive auf „-bar“.',
    summaryAr:
      'في مستوى B2 نستخدم المبني للمجهول وبدائله مثل sich lassen و sein + zu + Infinitiv في النصوص الرسمية والمقالات.',
    rules: [
      'Vorgangspassiv Präsens/Präteritum: Das Problem wird / wurde rasch gelöst.',
      'Passiv mit Modalverb: Der Vertrag muss bis Freitag unterschrieben werden.',
      'Passiversatz „sich lassen + Infinitiv“: Das Gerät lässt sich leicht bedienen (= kann bedient werden).',
      'Passiversatz „sein + zu + Infinitiv“: Die Frist ist unbedingt einzuhalten (= muss eingehalten werden).',
    ],
    examples: [
      { de: 'Die Beschwerde muss innerhalb von drei Tagen bearbeitet werden.', ar: 'يجب معالجة الشكوى خلال ثلاثة أيام.' },
      { de: 'Dieses Missverständnis lässt sich telefonisch schnell klären.', ar: 'يمكن توضيح سوء الفهم هذا بسرعة عبر الهاتف.' },
      { de: 'Alle Unterlagen sind vollständig einzureichen.', ar: 'يجب تقديم جميع الوثائق كاملة.' },
    ],
    exercises: [
      {
        id: 'b2-gr-1',
        prompt: 'Das Formular ___ bis spätestens Montag vollständig ausgefüllt werden.',
        options: [
          { key: 'a', label: 'muss' },
          { key: 'b', label: 'lässt' },
          { key: 'c', label: 'ist' },
        ],
        correctKey: 'a',
        explanationDe: 'Passiv mit Modalverb: „muss + Partizip II + werden“.',
      },
      {
        id: 'b2-gr-2',
        prompt: 'Die neue Software ___ sehr intuitiv bedienen.',
        options: [
          { key: 'a', label: 'wird sich' },
          { key: 'b', label: 'lässt sich' },
          { key: 'c', label: 'ist zu' },
        ],
        correctKey: 'b',
        explanationDe: '„sich lassen + Infinitiv“ drückt eine Möglichkeit im Passiv aus (= kann bedient werden).',
      },
    ],
  },
  {
    id: 'b2-gram-konnektoren',
    title: 'Zweiteilige Konnektoren & Genitivpräpositionen',
    summaryDe:
      'Für eine flüssige Argumentation in Schreiben Aufgabe 2 und Sprechen Aufgabe 3 (Diskussion) sind strukturierende Konnektoren unverzichtbar.',
    summaryAr:
      'الروابط المزدوجة وحروف الجر مع المضاف إليه ترفع مستوى التعبير في كتابة الرأي والمناقشة الشفوية.',
    rules: [
      'zwar …, aber … (Einräumung): Zwar sind die Kosten höher, aber die Qualität überzeugt.',
      'einerseits …, andererseits … (Abwägung Pro & Contra).',
      'je + Komparativ …, desto + Komparativ … (Nebensatz + Hauptsatz mit Verb direkt nach desto-Gruppe).',
      'Genitivpräpositionen: aufgrund, trotz, während, infolge, angesichts (+ Genitiv).',
    ],
    examples: [
      { de: 'Aufgrund des starken Regens wurde die Veranstaltung verschoben.', ar: 'بسبب المطر الغزير تم تأجيل الفعالية.' },
      { de: 'Je früher man mit dem Training beginnt, desto sicherer besteht man die Prüfung.', ar: 'كلما بدأت التدريب مبكراً، نجحت في الامتحان بثقة أكبر.' },
      { de: 'Trotz der hohen Mieten ziehen viele junge Menschen in die Großstadt.', ar: 'رغم الإيجارات المرتفعة ينتقل كثير من الشباب إلى المدينة الكبرى.' },
    ],
    exercises: [
      {
        id: 'b2-gr-3',
        prompt: '___ der technischen Störung begann der Vortrag zwanzig Minuten später.',
        options: [
          { key: 'a', label: 'Aufgrund' },
          { key: 'b', label: 'Obwohl' },
          { key: 'c', label: 'Trotzdem' },
        ],
        correctKey: 'a',
        explanationDe: 'Vor einer Nomengruppe im Genitiv („der technischen Störung“) steht die Präposition „Aufgrund“.',
      },
      {
        id: 'b2-gr-4',
        prompt: 'Je länger ich über das Angebot nachdenke, ___ überzeugter bin ich.',
        options: [
          { key: 'a', label: 'als' },
          { key: 'b', label: 'desto' },
          { key: 'c', label: 'sondern' },
        ],
        correctKey: 'b',
        explanationDe: 'Die feste Korrelation lautet „je …, desto …“ (oder „je …, umso …“).',
      },
    ],
  },
  {
    id: 'b2-gram-konjunktiv',
    title: 'Konjunktiv II & Höfliche Beschwerden (Schreiben Aufgabe 1)',
    summaryDe:
      'In Beschwerdebriefen und Anfragen wirkt der Konjunktiv II sachlich, professionell und höflich statt aggressiv.',
    summaryAr:
      'صيغة Konjunktiv II تجعل رسالة الشكوى أو الاستفسار مهذبة ومهنية وفق معايير B2.',
    rules: [
      'Höfliche Bitte: Ich wäre Ihnen sehr dankbar, wenn Sie den Betrag erstatten könnten.',
      'Irreale Bedingung Vergangenheit: Hätte ich vorher davon gewusst, hätte ich das Paket nicht gebucht.',
      'Höflicher Vorschlag: Es wäre sinnvoll, die Öffnungszeiten zu verlängern.',
    ],
    examples: [
      { de: 'Könnten Sie mir bitte bis Ende der Woche eine schriftliche Rückmeldung geben?', ar: 'هل يمكنك إرسال رد كتابي لي قبل نهاية الأسبوع من فضلك؟' },
      { de: 'Hätten wir die Buchungsbestätigung früher geprüft, wäre der Fehler sofort aufgefallen.', ar: 'لو راجعنا تأكيد الحجز مبكراً لظهر الخطأ فوراً.' },
    ],
    exercises: [
      {
        id: 'b2-gr-5',
        prompt: 'Ich ___ Ihnen sehr dankbar, wenn Sie meine Anfrage rasch prüfen könnten.',
        options: [
          { key: 'a', label: 'bin' },
          { key: 'b', label: 'wäre' },
          { key: 'c', label: 'werde' },
        ],
        correctKey: 'b',
        explanationDe: 'Im höflichen Konjunktiv II verwendet man „wäre“ zusammen mit „wenn … könnten“.',
      },
      {
        id: 'b2-gr-6',
        prompt: '___ Sie mir rechtzeitig Bescheid gegeben, hätte ich den Termin verschieben können.',
        options: [
          { key: 'a', label: 'Hätten' },
          { key: 'b', label: 'Wären' },
          { key: 'c', label: 'Würden' },
        ],
        correctKey: 'a',
        explanationDe: 'Irrealer Konditionalsatz der Vergangenheit ohne „wenn“: „Hätten + Subjekt + … + Partizip II“.',
      },
    ],
  },
];

export const OESD_B2_VOCAB_TOPICS: readonly OesdB2VocabTopic[] = [
  {
    id: 'b2-voc-arbeit',
    titleDe: 'Arbeit, Karriere & Homeoffice',
    titleAr: 'العمل، المسار المهني والعمل عن بُعد',
    words: [
      { de: 'die Berufserfahrung sammeln', ar: 'يكتسب خبرة مهنية', example: 'Während des Praktikums konnte ich wertvolle Berufserfahrung sammeln.' },
      { de: 'die Arbeitsbedingungen (Pl.)', ar: 'ظروف العمل', example: 'Gute Arbeitsbedingungen steigern die Zufriedenheit im Team.' },
      { de: 'die Vereinbarkeit von Beruf und Familie', ar: 'التوفيق بين العمل والأسرة', example: 'Flexible Arbeitszeiten fördern die Vereinbarkeit von Beruf und Familie.' },
      { de: 'eine Beschwerde einreichen', ar: 'يقدّم شكوى رسمية', example: 'Wegen der mangelhaften Lieferung musste ich eine Beschwerde einreichen.' },
      { de: 'eine Entschädigung verlangen', ar: 'يطالب بتعويض', example: 'Bei mehrstündiger Verspätung können Fahrgäste eine Entschädigung verlangen.' },
    ],
    exercises: [
      {
        id: 'b2-v-1',
        prompt: 'Flexible Arbeitszeiten verbessern vor allem die ___ von Beruf und Familie.',
        options: [
          { key: 'a', label: 'Vereinbarkeit' },
          { key: 'b', label: 'Verspätung' },
          { key: 'c', label: 'Verpackung' },
        ],
        correctKey: 'a',
        explanationDe: '„die Vereinbarkeit von Beruf und Familie“ ist ein klassischer B2-Kernbegriff.',
      },
      {
        id: 'b2-v-2',
        prompt: 'Wegen der nicht erbrachten Leistung möchte ich eine teilweise ___ des Preises verlangen.',
        options: [
          { key: 'a', label: 'Erstattung' },
          { key: 'b', label: 'Eröffnung' },
          { key: 'c', label: 'Erinnerung' },
        ],
        correctKey: 'a',
        explanationDe: '„Erstattung“ (Rückzahlung eines Betrags) passt exakt in einen formellen Beschwerdebrief.',
      },
    ],
  },
  {
    id: 'b2-voc-umwelt',
    titleDe: 'Umwelt, Nachhaltigkeit & Konsum',
    titleAr: 'البيئة، الاستدامة والاستهلاك',
    words: [
      { de: 'ressourcenschonend handeln', ar: 'يتصرف بشكل يحافظ على الموارد', example: 'Unternehmen sollten verstärkt ressourcenschonend produzieren.' },
      { de: 'der ökologische Fußabdruck', ar: 'البصمة البيئية', example: 'Bahnreisen verringern den eigenen ökologischen Fußabdruck deutlich.' },
      { de: 'Verpackungsmüll vermeiden', ar: 'يتجنب نفايات التغليف', example: 'Unverpackt-Läden helfen dabei, unnötigen Verpackungsmüll zu vermeiden.' },
      { de: 'erneuerbare Energien ausbauen', ar: 'يوسّع الطاقات المتجددة', example: 'Der Ausbau erneuerbarer Energien ist entscheidend für den Klimaschutz.' },
    ],
    exercises: [
      {
        id: 'b2-v-3',
        prompt: 'Wer öfter mit dem Zug statt mit dem Flugzeug reist, verkleinert seinen ökologischen ___.',
        options: [
          { key: 'a', label: 'Fußabdruck' },
          { key: 'b', label: 'Fahrplan' },
          { key: 'c', label: 'Fortschritt' },
        ],
        correctKey: 'a',
        explanationDe: 'Feste Wendung im Themenfeld Umwelt: „der ökologische Fußabdruck“.',
      },
    ],
  },
  {
    id: 'b2-voc-medien',
    titleDe: 'Medien, Digitalisierung & Gesellschaft',
    titleAr: 'الإعلام، الرقمنة والمجتمع',
    words: [
      { de: 'kritisch hinterfragen', ar: 'يتساءل بشكل نقدي / يتحقق', example: 'Nachrichten aus sozialen Netzwerken sollte man stets kritisch hinterfragen.' },
      { de: 'die ständige Erreichbarkeit', ar: 'إمكانية الوصول الدائم', example: 'Ständige Erreichbarkeit per Smartphone kann zu Stress führen.' },
      { de: 'den Datenschutz gewährleisten', ar: 'يضمن حماية البيانات', example: 'Digitale Plattformen müssen einen strengen Datenschutz gewährleisten.' },
      { de: 'einen Kompromiss erzielen', ar: 'يتوصل إلى حل وسط', example: 'Nach einer langen Diskussion konnten beide Seiten einen Kompromiss erzielen.' },
    ],
    exercises: [
      {
        id: 'b2-v-4',
        prompt: 'Meldungen im Internet sollte man nicht blind glauben, sondern kritisch ___.',
        options: [
          { key: 'a', label: 'hinterfragen' },
          { key: 'b', label: 'herunterladen' },
          { key: 'c', label: 'verschweigen' },
        ],
        correctKey: 'a',
        explanationDe: '„etwas kritisch hinterfragen“ ist eine wichtige B2-Formulierung für Medienkompetenz.',
      },
    ],
  },
];

export const OESD_B2_REDEMITTEL: readonly OesdB2RedemittelGroup[] = [
  {
    id: 'b2-rede-beschwerde',
    titleDe: 'Schreiben Aufgabe 1 · Formeller Brief / Beschwerde',
    titleAr: 'الكتابة 1 · رسالة رسمية أو شكوى',
    phrases: [
      { de: 'Sehr geehrte Damen und Herren, ich wende mich heute mit einer Beschwerde an Sie, weil …', ar: 'سيداتي وسادتي، أتوجّه إليكم اليوم بشكوى لأن…' },
      { de: 'Leider entsprach Ihre Leistung in mehreren Punkten nicht der Beschreibung in Ihrer Anzeige.', ar: 'للأسف لم تطابق خدمتكم الوصف المذكور في إعلانكم في عدة نقاط.' },
      { de: 'Aus den genannten Gründen bitte ich Sie um eine anteilige Rückerstattung bis zum …', ar: 'للأسباب المذكورة أرجو منكم استرداداً جزئياً قبل تاريخ…' },
      { de: 'Sollte ich innerhalb von zehn Tagen keine Rückmeldung erhalten, sehe ich mich gezwungen, weitere Schritte einzuleiten.', ar: 'في حال عدم تلقي رد خلال عشرة أيام سأضطر لاتخاذ خطوات إضافية.' },
    ],
  },
  {
    id: 'b2-rede-meinung',
    titleDe: 'Schreiben Aufgabe 2 · Meinungsäußerung (Pro & Contra)',
    titleAr: 'الكتابة 2 · التعبير عن الرأي والموازنة',
    phrases: [
      { de: 'Das Thema … wird derzeit in den Medien und in der Gesellschaft kontrovers diskutiert.', ar: 'موضوع … يُناقش حالياً بشكل واسع ومثير للجدل في الإعلام والمجتمع.' },
      { de: 'Einerseits spricht vieles dafür, dass …, andererseits darf man nicht außer Acht lassen, dass …', ar: 'من جهة هناك أسباب كثيرة تؤيد أن…، ومن جهة أخرى لا ينبغي إغفال أن…' },
      { de: 'Meines Erachtens überwiegen langfristig die Vorteile, sofern klare Regeln eingehalten werden.', ar: 'في تقديري تغلب الإيجابيات على المدى الطويل بشرط الالتزام بقواعد واضحة.' },
      { de: 'Abschließend lässt sich festhalten, dass ein ausgewogener Mittelweg am sinnvollsten ist.', ar: 'ختاماً يمكن القول إن الحل الوسط المتوازن هو الأنسب.' },
    ],
  },
  {
    id: 'b2-rede-bild',
    titleDe: 'Sprechen Aufgabe 2 · Bildbeschreibung & Interpretation',
    titleAr: 'المحادثة 2 · وصف الصورة وتحليلها',
    phrases: [
      { de: 'Auf dem Bild, das ich ausgewählt habe, sieht man im Vordergrund … und im Hintergrund …', ar: 'في الصورة التي اخترتها نرى في المقدمة… وفي الخلفية…' },
      { de: 'Die Atmosphäre wirkt eher ruhig / dynamisch, was durch … unterstrichen wird.', ar: 'تبدو الأجواء هادئة / حيوية، وهو ما يؤكده…' },
      { de: 'Dieses Motiv greift ein aktuelles gesellschaftliches Thema auf, nämlich …', ar: 'تتناول هذه الصورة موضوعاً اجتماعياً راهناً، وهو…' },
    ],
  },
  {
    id: 'b2-rede-diskussion',
    titleDe: 'Sprechen Aufgabe 3 · Diskussion mit zwei Stellungnahmen',
    titleAr: 'المحادثة 3 · المناقشة بين موقفين متعارضين',
    phrases: [
      { de: 'Ich verstehe deinen Standpunkt durchaus, allerdings sehe ich darin das Risiko, dass …', ar: 'أتفهّم وجهة نظرك تماماً، غير أنني أرى في ذلك خطراً وهو…' },
      { de: 'Da stimme ich dir nur teilweise zu. Ein wichtiges Gegenargument ist aus meiner Sicht …', ar: 'أوافقك جزئياً فقط؛ فهناك حجة مضادة مهمة من وجهة نظري وهي…' },
      { de: 'Lass uns überlegen, ob wir beide Ansätze zu einem praktikablen Kompromiss verbinden können.', ar: 'دعنا نفكر إن كان بإمكاننا دمج الرأيين في حل وسط عملي.' },
    ],
  },
];

export const OESD_B2_DACH_ENTRIES: readonly OesdB2DachEntry[] = [
  { de: 'das Abitur', at: 'die Matura', ch: 'die Matura / Matur', ar: 'شهادة البكالوريا / الثانوية' },
  { de: 'der Januar', at: 'der Jänner', ch: 'der Januar', ar: 'شهر يناير' },
  { de: 'der Antrag', at: 'das Ansuchen', ch: 'das Gesuch', ar: 'الطلب الرسمي' },
  { de: 'das Krankenhaus', at: 'das Spital', ch: 'das Spital', ar: 'المستشفى' },
  { de: 'die Kasse', at: 'die Kassa', ch: 'die Kasse', ar: 'الصندوق / المحاسبة' },
  { de: 'Sonstiges', at: 'Allfälliges', ch: 'Varia / Diverses', ar: 'متفرقات (في جدول الأعمال)' },
  { de: 'die Tüte', at: 'das Sackerl', ch: 'der Sack / das Säckli', ar: 'الكيس' },
  { de: 'die Sahne', at: 'das Obers / Schlagobers', ch: 'der Rahm', ar: 'القشدة / الكريمة' },
  { de: 'der Blumenkohl', at: 'der Karfiol', ch: 'der Blumenkohl', ar: 'القرنبيط' },
  { de: 'das Fahrrad', at: 'das Fahrrad / Rad', ch: 'das Velo', ar: 'الدراجة الهوائية' },
  { de: 'der Bürgersteig', at: 'der Gehsteig', ch: 'das Trottoir', ar: 'الرصيف' },
  { de: 'zurück / Hin- und Rückfahrt', at: 'retour / Hin- und Retourfahrt', ch: 'retour', ar: 'ذهاباً وإياباً / عودة' },
];

export const OESD_B2_DACH_QUIZ: readonly OesdB2QuizItem[] = [
  {
    id: 'b2-dach-1',
    prompt: 'In einer österreichischen Universitäts-E-Mail steht: „Bitte reichen Sie Ihr Ansuchen bis 15. Jänner ein.“ Was bedeutet „Ansuchen“?',
    options: [
      { key: 'a', label: 'Antrag' },
      { key: 'b', label: 'Ausflug' },
      { key: 'c', label: 'Anschluss' },
    ],
    correctKey: 'a',
    explanationDe: '„das Ansuchen“ (A) bzw. „das Gesuch“ (CH) entspricht „der Antrag“ (D).',
  },
  {
    id: 'b2-dach-2',
    prompt: 'Auf einer Tagesordnung in Wien steht der letzte Punkt „Allfälliges“. Was ist damit gemeint?',
    options: [
      { key: 'a', label: 'Abschlussprüfung' },
      { key: 'b', label: 'Sonstiges / Verschiedenes' },
      { key: 'c', label: 'Anwesenheitsliste' },
    ],
    correctKey: 'b',
    explanationDe: '„Allfälliges“ (A) entspricht „Sonstiges“ (D) bzw. „Varia“ (CH).',
  },
  {
    id: 'b2-dach-3',
    prompt: 'In einem Hörtext aus der Schweiz sagt eine Sprecherin: „Ich fahre jeden Morgen mit dem Velo zur Arbeit.“ Was meint sie?',
    options: [
      { key: 'a', label: 'mit dem Bus' },
      { key: 'b', label: 'mit dem Fahrrad' },
      { key: 'c', label: 'mit der Straßenbahn' },
    ],
    correctKey: 'b',
    explanationDe: '„das Velo“ ist das gebräuchliche Schweizer Standardwort für „Fahrrad“.',
  },
];

export function getAllOesdB2LernstoffQuizItems(): OesdB2QuizItem[] {
  return [
    ...OESD_B2_GRAMMAR_UNITS.flatMap((u) => u.exercises),
    ...OESD_B2_VOCAB_TOPICS.flatMap((t) => t.exercises),
    ...OESD_B2_DACH_QUIZ,
  ];
}
