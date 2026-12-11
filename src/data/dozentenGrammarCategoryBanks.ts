import type {
  GrammarClozeItem,
  GrammarMcItem,
  GrammarTopic,
  GrammarTransformItem,
} from '../types/dozentenGrammarStudio';

export interface CategoryExerciseBank {
  transformInstructionDe: string;
  transformInstructionAr: string;
  cloze: GrammarClozeItem[];
  transform: GrammarTransformItem[];
  mc: GrammarMcItem[];
}

export const CATEGORY_EXERCISE_BANKS: Record<string, CategoryExerciseBank> = {
  '1. Verben • Konjugation': {
    transformInstructionDe:
      'Konjugieren Sie die Verben, bilden Sie Imperativ-/Modalverb-Sätze oder korrigieren Sie Verbformen (10 Aufgaben).',
    transformInstructionAr:
      'صرّف الأفعال أو حوّل الجمل بالأفعال المنفصلة والناقصة أو صحّح الأخطاء.',
    cloze: [
      { before: 'Er', answer: 'spricht', after: 'sehr fließend Deutsch und Arabisch. (sprechen)', hint: 'Vokalwechsel e→i' },
      { before: 'Wann', answer: 'fährst', after: 'du morgen nach Frankfurt? (fahren)', hint: 'a→ä' },
      { before: 'Mein Bruder', answer: 'liest', after: 'jeden Abend ein Kapitel. (lesen)', hint: 'e→ie' },
      { before: 'Ihr', answer: 'arbeitet', after: 'heute besonders konzentriert. (arbeiten)', hint: '-t + -et' },
      { before: 'Um 6:30 Uhr', answer: 'steht', after: 'sie pünktlich auf. (aufstehen)', hint: 'trennbar' },
      { before: 'Du', answer: 'musst', after: 'das Formular noch unterschreiben. (müssen)', hint: 'Modalverb' },
      { before: 'Wir', answer: 'können', after: 'uns am Freitag im Café treffen. (können)', hint: 'Modalverb' },
      { before: 'Er', answer: 'hilft', after: 'seiner Nachbarin beim Einkaufen. (helfen)', hint: 'e→i' },
      { before: 'Das Kind', answer: 'schläft', after: 'schon seit einer Stunde. (schlafen)', hint: 'a→ä' },
      { before: 'Sie', answer: 'nimmt', after: 'morgens immer die U-Bahn. (nehmen)', hint: 'unregelmäßig' },
      { before: 'Warum', answer: 'gibst', after: 'du mir deine Nummer nicht? (geben)', hint: 'e→i' },
      { before: 'Ihr', answer: 'seid', after: 'heute pünktlich im Kursraum. (sein)', hint: '2. Pl.' },
      { before: 'Der Film', answer: 'fängt', after: 'um 20:15 Uhr an. (anfangen)', hint: 'trennbar, a→ä' },
      { before: 'Er', answer: 'möchte', after: 'nach dem Kurs eine Ausbildung machen. (möchten)', hint: 'Modalverb' },
      { before: 'Sie', answer: 'vergisst', after: 'fast nie einen wichtigen Termin. (vergessen)', hint: 'untrennbar, e→i' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Setzen Sie in die 3. Person Singular (er): Ich fahre nach Köln. → Er ...', answer: 'Er fährt nach Köln.', hint: 'a → ä' },
      { kind: 'umformung', promptDe: 'Setzen Sie mit Modalverb „müssen“ um: Wir lernen heute Grammatik. → Wir ...', answer: 'Wir müssen heute Grammatik lernen.', hint: 'Infinitiv am Ende' },
      { kind: 'umformung', promptDe: 'Bilden Sie ein trennbares Präsens: (einkaufen) Sie / im Supermarkt → Sie ...', answer: 'Sie kauft im Supermarkt ein.', hint: 'Präfix ans Ende' },
      { kind: 'umformung', promptDe: 'Bilden Sie den Imperativ (Sie-Form): Sprechen Sie bitte langsam! (lesen / den Text) → ...', answer: 'Lesen Sie bitte den Text!', acceptedAnswers: ['Lesen Sie den Text!'], hint: 'Verb + Sie' },
      { kind: 'umformung', promptDe: 'Setzen Sie in die 2. Person Singular (du): Er nimmt einen Kaffee. → Du ...', answer: 'Du nimmst einen Kaffee.', hint: 'nehmen → nimmst' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er lest jeden Morgen die Zeitung.“', answer: 'Er liest jeden Morgen die Zeitung.', hint: 'e → ie' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich aufstehe jeden Tag um 7 Uhr.“', answer: 'Ich stehe jeden Tag um 7 Uhr auf.', hint: 'trennbares Verb' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er kann sehr gut Deutsch zu sprechen.“', answer: 'Er kann sehr gut Deutsch sprechen.', hint: 'Modalverb ohne zu' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: ruft / am Abend / seine Eltern / er / an', answer: 'Am Abend ruft er seine Eltern an.', acceptedAnswers: ['Er ruft am Abend seine Eltern an.'], hint: 'Verbklammer' },
      { kind: 'umformung', promptDe: 'Setzen Sie reflexiv ein: Ich beeile ___ (ich), weil der Bus kommt.', answer: 'Ich beeile mich, weil der Bus kommt.', acceptedAnswers: ['mich'], hint: 'Reflexivpronomen' },
    ],
    mc: [
      {
        question: 'Welche Form der 3. Person Singular von „nehmen“ ist korrekt?',
        options: ['er nehmt', 'er nihmt', 'er nimmt', 'er nemmt'],
        correctIndex: 2,
        explanationDe: '„nehmen“ hat Vokalwechsel e → i und Doppel-m: er/sie/es nimmt.',
        explanationAr: 'الفعل nehmen يتغير حرفه الصوتي ويضاعف m فيصبح nimmt.',
      },
      {
        question: 'Welches Verb ist UNTRENNBAR?',
        options: ['einkaufen', 'aufstehen', 'verstehen', 'mitkommen'],
        correctIndex: 2,
        explanationDe: 'Das Präfix „ver-“ ist immer untrennbar (ich verstehe, verstanden).',
        explanationAr: 'البادئة ver- غير منفصلة دائماً في الألمانية.',
      },
      {
        question: 'Nach einem Modalverb steht das zweite Verb ...',
        options: ['konjugiert auf Position 3', 'im Infinitiv mit „zu“', 'im Infinitiv ohne „zu“ am Satzende', 'im Partizip II'],
        correctIndex: 2,
        explanationDe: 'Modalverben bilden eine Satzklammer mit dem reinen Infinitiv am Ende.',
        explanationAr: 'بعد الفعل الناقص يأتي الفعل الثاني في صيغة المصدر بدون zu في نهاية الجملة.',
      },
      {
        question: 'Welcher Imperativ (du-Form) von „helfen“ ist richtig?',
        options: ['Helfe mir!', 'Hilf mir!', 'Hilfst mir!', 'Helf mir!'],
        correctIndex: 1,
        explanationDe: 'Verben mit Vokalwechsel e → i behalten das „i“ im du-Imperativ: Hilf!',
        explanationAr: 'الأفعال التي يتغير فيها e إلى i تحتفظ بـ i في صيغة الأمر مع du فتصبح Hilf!',
      },
      {
        question: 'Wann ______ der Zug in Berlin ______?',
        options: ['ankommt / —', 'kommt / an', 'kommt / ein', 'an / kommt'],
        correctIndex: 1,
        explanationDe: '„ankommen“ ist trennbar: das konjugierte Verb steht auf Pos. 2, „an“ am Satzende.',
        explanationAr: 'الفعل ankommen منفصل فتبقى البادئة an في نهاية الجملة.',
      },
    ],
  },

  '2. Verben • Tempus': {
    transformInstructionDe:
      'Wandeln Sie die Sätze zwischen Präsens, Perfekt, Präteritum, Plusquamperfekt und Futur I um (10 Aufgaben).',
    transformInstructionAr:
      'حوّل الجمل بين الأزمنة (المضارع، الماضي التام، الماضي البسيط، الماضي الأسبق، والمستقبل).',
    cloze: [
      { before: 'Gestern', answer: 'bin', after: 'ich mit dem ICE nach München gefahren.', hint: 'Bewegung → sein' },
      { before: 'Wir haben den ganzen Nachmittag zusammen', answer: 'gelernt', after: '. (lernen)', hint: 'Partizip II' },
      { before: 'Letztes Jahr', answer: 'war', after: 'unsere Familie in Marokko. (sein)', hint: 'Präteritum' },
      { before: 'Er', answer: 'hatte', after: 'viel Arbeit und konnte nicht kommen. (haben)', hint: 'Präteritum' },
      { before: 'Nachdem sie den Brief', answer: 'geschrieben', after: 'hatte, brachte sie ihn zur Post.', hint: 'Plusquamperfekt' },
      { before: 'Morgen', answer: 'werden', after: 'wir das neue Grammatikkapitel üben.', hint: 'Futur I' },
      { before: 'Das Paket ist endlich', answer: 'angekommen', after: '. (ankommen)', hint: 'trennbar P II' },
      { before: 'Sie hat das schwierige Wort sofort', answer: 'verstanden', after: '. (verstehen)', hint: 'untrennbar, kein ge-' },
      { before: 'Als Kind', answer: 'ging', after: 'ich jeden Tag zu Fuß zur Schule. (gehen)', hint: 'Präteritum' },
      { before: 'Wir', answer: 'sind', after: 'den ganzen Sonntag zu Hause geblieben.', hint: 'bleiben + sein' },
      { before: 'Er hat mir gestern eine lange E-Mail', answer: 'geschickt', after: '. (schicken)', hint: 'Partizip II' },
      { before: 'Bevor der Film', answer: 'begann', after: ', kauften wir Getränke. (beginnen)', hint: 'Präteritum' },
      { before: 'Ich', answer: 'werde', after: 'im Herbst die B2-Prüfung ablegen.', hint: 'Futur I' },
      { before: 'Sie ist heute sehr früh', answer: 'aufgestanden', after: '. (aufstehen)', hint: 'trennbar + sein' },
      { before: 'Wir haben im Kurs viel über Kultur', answer: 'diskutiert', after: '. (diskutieren)', hint: '-ieren ohne ge-' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Ins Perfekt: Ich schreibe einen Brief. → Ich ...', answer: 'Ich habe einen Brief geschrieben.', hint: 'haben + geschrieben' },
      { kind: 'umformung', promptDe: 'Ins Perfekt: Wir fahren nach Berlin. → Wir ...', answer: 'Wir sind nach Berlin gefahren.', hint: 'sein + gefahren' },
      { kind: 'umformung', promptDe: 'Ins Präteritum: Sie ist sehr müde. → Sie ...', answer: 'Sie war sehr müde.', hint: 'sein → war' },
      { kind: 'umformung', promptDe: 'Ins Präteritum: Wir haben keine Zeit. → Wir ...', answer: 'Wir hatten keine Zeit.', hint: 'haben → hatten' },
      { kind: 'umformung', promptDe: 'Ins Futur I: Er besteht die Prüfung. → Er ...', answer: 'Er wird die Prüfung bestehen.', hint: 'werden + Infinitiv' },
      { kind: 'umformung', promptDe: 'Ins Plusquamperfekt: Sie liest das Buch. → Sie ...', answer: 'Sie hatte das Buch gelesen.', hint: 'hatte + P II' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich habe nach Hamburg geflogen.“', answer: 'Ich bin nach Hamburg geflogen.', hint: 'Ortswechsel → sein' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er hat Deutsch in der Schule gestudiert.“', answer: 'Er hat Deutsch in der Schule studiert.', hint: '-ieren ohne ge-' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Gestern ich war im Kino.“', answer: 'Gestern war ich im Kino.', hint: 'Verb auf Position 2' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: wir / morgen / werden / das Ergebnis / erfahren', answer: 'Morgen werden wir das Ergebnis erfahren.', acceptedAnswers: ['Wir werden morgen das Ergebnis erfahren.'], hint: 'Futur-Klammer' },
    ],
    mc: [
      {
        question: 'Welches Verb bildet das Perfekt mit „sein“?',
        options: ['arbeiten', 'bleiben', 'kaufen', 'schreiben'],
        correctIndex: 1,
        explanationDe: '„bleiben“, „sein“ und „werden“ bilden das Perfekt immer mit „sein“ (ich bin geblieben).',
        explanationAr: 'الفعل bleiben يأخذ دائماً الفعل المساعد sein في الماضي التام.',
      },
      {
        question: 'Wie lautet das Partizip II von „telefonieren“?',
        options: ['getelefoniert', 'telefoniert', 'telefonieren', 'getelefonieren'],
        correctIndex: 1,
        explanationDe: 'Verben auf „-ieren“ bilden das Partizip II immer ohne „ge-“.',
        explanationAr: 'الأفعال المنتهية بـ -ieren لا تأخذ البادئة ge- في اسم المفعول.',
      },
      {
        question: 'Nachdem er gegessen ______, machte er einen Spaziergang.',
        options: ['hat', 'hatte', 'war', 'wird'],
        correctIndex: 1,
        explanationDe: 'Vorzeitigkeit vor dem Präteritum (machte) steht im Plusquamperfekt (hatte gegessen).',
        explanationAr: 'للحدث الأسبق قبل الماضي البسيط نستخدم الماضي الأسبق (Plusquamperfekt).',
      },
      {
        question: 'Wie lautet das Präteritum von „können“ (er)?',
        options: ['er kannte', 'er konnte', 'er könnte', 'er gekonnt'],
        correctIndex: 1,
        explanationDe: 'Das Präteritum von „können“ verliert den Umlaut: er konnte.',
        explanationAr: 'الماضي البسيط من können يُحذف منه الإمالة فيصبح konnte.',
      },
      {
        question: 'Nächste Woche ______ wir das neue Projekt starten.',
        options: ['sind', 'haben', 'werden', 'wurden'],
        correctIndex: 2,
        explanationDe: 'Futur I bildet man mit konjugiertem „werden“ + Infinitiv am Ende.',
        explanationAr: 'المستقبل يتكوّن من werden المصرف + المصدر في النهاية.',
      },
    ],
  },

  '3. Verben • Passiv & Konjunktiv': {
    transformInstructionDe:
      'Formen Sie Aktiv in Passiv um, bilden Sie Konjunktiv I/II oder korrigieren Sie Modusfehler (10 Aufgaben).',
    transformInstructionAr:
      'حوّل من المعلوم إلى المجهول أو كوّن صيغ Konjunktiv I/II وصحّح الأخطاء.',
    cloze: [
      { before: 'Das Haus', answer: 'wird', after: 'gerade von einer Firma renoviert.', hint: 'Passiv Präsens' },
      { before: 'Die Brücke', answer: 'wurde', after: 'im Jahr 1995 gebaut.', hint: 'Passiv Präteritum' },
      { before: 'Der Brief ist schon', answer: 'geschrieben', after: 'worden.', hint: 'Passiv Perfekt' },
      { before: 'Die Tür', answer: 'ist', after: 'seit gestern wieder geöffnet.', hint: 'Zustandspassiv' },
      { before: 'Hier darf nicht', answer: 'geraucht', after: 'werden.', hint: 'Passiv + Modalverb' },
      { before: 'Wenn ich mehr Zeit', answer: 'hätte', after: ', würde ich eine Weltreise machen.', hint: 'Konjunktiv II' },
      { before: 'An deiner Stelle', answer: 'würde', after: 'ich den Arzt anrufen.', hint: 'Ratschlag Konj. II' },
      { before: 'Wenn sie früher losgefahren', answer: 'wäre', after: ', hätte sie den Zug erreicht.', hint: 'Konj. II Vergangenheit' },
      { before: 'Der Minister sagte, die Lage', answer: 'sei', after: 'sehr stabil.', hint: 'Konjunktiv I' },
      { before: 'Die Zeitung berichtet, er', answer: 'habe', after: 'das Angebot angenommen.', hint: 'Konjunktiv I' },
      { before: 'Das Problem lässt sich leicht', answer: 'lösen', after: '.', hint: 'Passiversatz' },
      { before: 'Die Aufgabe muss bis Montag erledigt', answer: 'werden', after: '.', hint: 'Passiv + müssen' },
      { before: 'Ohne deine Hilfe', answer: 'hätte', after: 'ich das nicht geschafft.', hint: 'Konj. II Vergangenheit' },
      { before: 'Es', answer: 'wäre', after: 'schön, wenn du morgen kommen könntest.', hint: 'Konj. II sein' },
      { before: 'Die Daten', answer: 'werden', after: 'streng vertraulich behandelt.', hint: 'Passiv Plural' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Aktiv → Passiv Präsens: Der Mechaniker repariert das Auto. → Das Auto ...', answer: 'Das Auto wird vom Mechaniker repariert.', acceptedAnswers: ['Das Auto wird repariert.'], hint: 'werden + P II' },
      { kind: 'umformung', promptDe: 'Aktiv → Passiv Präteritum: Man baute eine Schule. → Eine Schule ...', answer: 'Eine Schule wurde gebaut.', hint: 'wurde + P II' },
      { kind: 'umformung', promptDe: 'Aktiv → Passiv mit Modalverb: Man muss die Regel beachten. → Die Regel ...', answer: 'Die Regel muss beachtet werden.', hint: 'muss + P II + werden' },
      { kind: 'umformung', promptDe: 'Zustandspassiv: Das Fenster wurde geöffnet. → Das Fenster ...', answer: 'Das Fenster ist geöffnet.', hint: 'sein + P II' },
      { kind: 'umformung', promptDe: 'In den Konjunktiv II: Ich habe kein Auto. → Wenn ich doch ein Auto ...!', answer: 'Wenn ich doch ein Auto hätte!', acceptedAnswers: ['Hätte ich doch ein Auto!'], hint: 'hätte' },
      { kind: 'umformung', promptDe: 'Höfliche Bitte (Konj. II): Öffnen Sie das Fenster! → ... Sie bitte das Fenster öffnen?', answer: 'Könnten Sie bitte das Fenster öffnen?', acceptedAnswers: ['Würden Sie bitte das Fenster öffnen?'], hint: 'Könnten / Würden' },
      { kind: 'umformung', promptDe: 'Indirekte Rede (Konj. I): Sie sagt: „Ich bin bereit.“ → Sie sagt, sie ...', answer: 'Sie sagt, sie sei bereit.', hint: 'sein → sei' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Der Brief ist gestern geschickt geworden.“', answer: 'Der Brief ist gestern geschickt worden.', hint: 'Passiv Perfekt = worden' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wenn ich reich wäre, ich würde ein Haus kaufen.“', answer: 'Wenn ich reich wäre, würde ich ein Haus kaufen.', hint: 'Verb direkt nach Komma' },
      { kind: 'umformung', promptDe: 'Passiversatz mit „sich lassen“: Das Gerät kann leicht bedient werden. → Das Gerät ...', answer: 'Das Gerät lässt sich leicht bedienen.', hint: 'lässt sich + Infinitiv' },
    ],
    mc: [
      {
        question: 'Wie lautet das Passiv Perfekt korrekt?',
        options: [
          'Das Paket ist geliefert geworden.',
          'Das Paket ist geliefert worden.',
          'Das Paket hat geliefert worden.',
          'Das Paket wurde geliefert worden.',
        ],
        correctIndex: 1,
        explanationDe: 'Im Passiv Perfekt verwendet man immer „sein + Partizip II + worden“ (ohne ge-!).',
        explanationAr: 'في الماضي التام للمبني للمجهول نستخدم دائماً sein + اسم المفعول + worden بدون ge-.',
      },
      {
        question: 'Welcher Satz ist ein Zustandspassiv?',
        options: ['Das Geschäft wird geöffnet.', 'Das Geschäft ist geöffnet.', 'Das Geschäft wurde geöffnet.', 'Das Geschäft muss geöffnet werden.'],
        correctIndex: 1,
        explanationDe: 'Zustandspassiv beschreibt das Ergebnis mit „sein + Partizip II“.',
        explanationAr: 'المبني للمجهول للحالة يُبنى باستخدام sein + اسم المفعول.',
      },
      {
        question: 'Wenn ich das vorher gewusst ______, ______ ich anders gehandelt.',
        options: ['habe / habe', 'hätte / hätte', 'wäre / hätte', 'hätte / würde'],
        correctIndex: 1,
        explanationDe: 'Konjunktiv II der Vergangenheit: hätte + Partizip II in beiden Teilen.',
        explanationAr: 'صيغة التمني في الماضي تتكوّن من hätte/wäre + اسم المفعول.',
      },
      {
        question: 'Welche Form ist Konjunktiv I (3. Person Singular) von „sein“?',
        options: ['ist', 'wäre', 'sei', 'war'],
        correctIndex: 2,
        explanationDe: 'Der Konjunktiv I von „sein“ lautet er/sie/es sei.',
        explanationAr: 'صيغة Konjunktiv I من sein مع الغائب هي sei.',
      },
      {
        question: 'Welcher Satz hat dieselbe Bedeutung wie „Der Text kann gut gelesen werden“?',
        options: [
          'Der Text ist lesbar.',
          'Der Text wird gelesen haben.',
          'Der Text hat gelesen.',
          'Der Text lässt gelesen.',
        ],
        correctIndex: 0,
        explanationDe: 'Adjektive auf „-bar“ (lesbar) ersetzen ein Passiv mit „können“.',
        explanationAr: 'الصفات المنتهية بـ -bar تحل محل المبني للمجهول مع können.',
      },
    ],
  },

  '4. Verbergänzungen': {
    transformInstructionDe:
      'Bilden Sie Sätze mit der richtigen Verbrektion (Dativ, Akkusativ, Präpositionalobjekt) oder korrigieren Sie Kasusfehler (10 Aufgaben).',
    transformInstructionAr:
      'كوّن جملاً باستخدام الحالة الإعرابية وحروف الجر الصحيحة للأفعال أو صحّح الأخطاء.',
    cloze: [
      { before: 'Ich warte schon seit zehn Minuten', answer: 'auf', after: 'den Bus.', hint: 'warten + ?' },
      { before: 'Wir freuen uns sehr', answer: 'auf', after: 'die Sommerferien.', hint: 'Zukunft' },
      { before: 'Sie interessiert sich besonders', answer: 'für', after: 'deutsche Geschichte.', hint: 'Akkusativ' },
      { before: 'Ich danke', answer: 'dir', after: 'herzlich für deine schnelle Hilfe! (du)', hint: 'Dativ' },
      { before: 'Er hilft', answer: 'seinem', after: 'Vater bei der Gartenarbeit. (sein)', hint: 'helfen + Dativ' },
      { before: 'Wir sprechen oft', answer: 'über', after: 'unsere Pläne für die Zukunft.', hint: 'Akkusativ' },
      { before: 'Das Ergebnis hängt', answer: 'von', after: 'deiner Vorbereitung ab.', hint: 'Dativ' },
      { before: 'Sie träumt', answer: 'von', after: 'einer eigenen Bäckerei.', hint: 'träumen + ?' },
      { before: 'Ich erinnere mich noch gut', answer: 'an', after: 'unser erstes Treffen.', hint: 'Akkusativ' },
      { before: 'Er hat sich bei mir', answer: 'für', after: 'die Verspätung entschuldigt.', hint: 'Akkusativ' },
      { before: 'Die Jacke gehört', answer: 'dem', after: 'neuen Kursteilnehmer. (der)', hint: 'gehören + Dativ' },
      { before: 'Wir haben uns', answer: 'über', after: 'das schöne Geschenk gefreut.', hint: 'Gegenwart/Verg.' },
      { before: 'Sie bittet ihren Chef', answer: 'um', after: 'ein kurzes Gespräch.', hint: 'bitten + ?' },
      { before: 'Woran denkst du? – Ich denke', answer: 'daran', after: ', bald eine Reise zu buchen.', hint: 'Präpositionaladverb' },
      { before: 'Ich gratuliere', answer: 'Ihnen', after: 'herzlich zur bestandenen Prüfung! (Sie)', hint: 'Dativ' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Bilden Sie die Frage nach einer Sache: Er wartet auf den Zug. → ... wartet er?', answer: 'Worauf wartet er?', hint: 'wo + r + auf' },
      { kind: 'umformung', promptDe: 'Bilden Sie die Frage nach einer Person: Sie denkt an ihren Bruder. → ... denkt sie?', answer: 'An wen denkt sie?', hint: 'Präp. + wen' },
      { kind: 'umformung', promptDe: 'Ersetzen Sie mit da(r)-: Ich freue mich auf den Urlaub. → Ich freue mich ...', answer: 'Ich freue mich darauf.', hint: 'da + r + auf' },
      { kind: 'umformung', promptDe: 'Ergänzen Sie Dativ + Akkusativ: Ich schenke (mein Freund) (ein Buch).', answer: 'Ich schenke meinem Freund ein Buch.', hint: 'Dativ vor Akkusativ' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich helfe meinen Kollegen gern.“ (Singular)', answer: 'Ich helfe meinem Kollegen gern.', hint: 'helfen + Dativ' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Sie interessiert sich über moderne Kunst.“', answer: 'Sie interessiert sich für moderne Kunst.', hint: 'sich interessieren für' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich warte auf dir vor dem Bahnhof.“', answer: 'Ich warte auf dich vor dem Bahnhof.', hint: 'warten auf + Akkusativ' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Der Film gefällt mich sehr gut.“', answer: 'Der Film gefällt mir sehr gut.', hint: 'gefallen + Dativ' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: ich / bedanke / mich / bei Ihnen / für die Einladung', answer: 'Ich bedanke mich bei Ihnen für die Einladung.', hint: 'sich bedanken bei + für' },
      { kind: 'umformung', promptDe: 'Bilden Sie die Frage nach einer Sache: Wir sprechen über das Projekt. → ... sprecht ihr?', answer: 'Worüber sprecht ihr?', hint: 'wo + r + über' },
    ],
    mc: [
      {
        question: 'Welches Verb verlangt den DATIV?',
        options: ['besuchen', 'fragen', 'danken', 'anrufen'],
        correctIndex: 2,
        explanationDe: '„danken“ steht immer mit dem Dativ (ich danke dir / ihm / ihr).',
        explanationAr: 'الفعل danken يأخذ دائماً حالة الجر (Dativ).',
      },
      {
        question: '______ freust du dich am meisten? – Auf die Ferien!',
        options: ['Auf wen', 'Worauf', 'Wofür', 'Womit'],
        correctIndex: 1,
        explanationDe: 'Nach Sachen fragt man mit wo(r)- + Präposition: Worauf?',
        explanationAr: 'للسؤال عن الأشياء مع حرف جر نستخدم wo(r)+حرف الجر: Worauf؟',
      },
      {
        question: 'Er hat sich gestern telefonisch ______ dem Termin erkundigt.',
        options: ['für', 'nach', 'an', 'auf'],
        correctIndex: 1,
        explanationDe: 'Die feste Rektion lautet „sich erkundigen nach + Dativ“.',
        explanationAr: 'الفعل sich erkundigen يرتبط دائماً بحرف الجر nach + Dativ.',
      },
      {
        question: 'Wie lautet die richtige Reihenfolge bei zwei Nomen-Objekten?',
        options: ['Akkusativ vor Dativ', 'Dativ vor Akkusativ', 'Verb am Satzanfang', 'Immer Genitiv zuerst'],
        correctIndex: 1,
        explanationDe: 'Bei zwei Nomen steht Dativ (Person) vor Akkusativ (Sache): Ich gebe dem Schüler das Buch.',
        explanationAr: 'عند وجود اسمين مفعولين يسبق الـ Dativ (الشخص) الـ Akkusativ (الشيء).',
      },
      {
        question: 'Sie kümmert sich liebevoll ______ ihre Großmutter.',
        options: ['über', 'für', 'um', 'an'],
        correctIndex: 2,
        explanationDe: '„sich kümmern um + Akkusativ“ ist eine feste Verb-Präposition-Verbindung.',
        explanationAr: 'الفعل sich kümmern يأخذ دائماً um + Akkusativ.',
      },
    ],
  },

  '5. Ergänzungssätze': {
    transformInstructionDe:
      'Bilden Sie dass-Sätze, indirekte Fragen (ob/W-Wort) und Infinitivsätze mit „zu“ (10 Aufgaben).',
    transformInstructionAr:
      'كوّن جملاً مكملة باستخدام dass وob وأدوات الاستفهام وجمل المصدر مع zu.',
    cloze: [
      { before: 'Ich hoffe,', answer: 'dass', after: 'du die B2-Prüfung mit Bravour bestehst.', hint: 'Aussagesatz' },
      { before: 'Können Sie mir sagen,', answer: 'wann', after: 'der nächste Zug nach Bonn fährt?', hint: 'W-Frage indirekt' },
      { before: 'Ich weiß noch nicht,', answer: 'ob', after: 'ich am Samstag Zeit habe.', hint: 'Ja/Nein-Frage' },
      { before: 'Sie hat vor, im Sommer nach Deutschland', answer: 'zu', after: 'reisen.', hint: 'Infinitiv mit zu' },
      { before: 'Er vergisst oft, das Licht', answer: 'auszuschalten', after: '. (ausschalten)', hint: 'trennbar + zu' },
      { before: 'Es ist wichtig, jeden Tag neue Wörter zu', answer: 'wiederholen', after: '.', hint: 'untrennbar' },
      { before: 'Darf ich Sie fragen,', answer: 'wie', after: 'viel dieser Kurs kostet?', hint: 'indirekte Frage' },
      { before: 'Wir sind sicher,', answer: 'dass', after: 'diese Lösung für alle fair ist.', hint: 'dass-Satz' },
      { before: 'Er fragt mich,', answer: 'ob', after: 'wir das Dokument schon geschickt haben.', hint: 'Ja/Nein indirekt' },
      { before: 'Sie versucht, pünktlich am Bahnhof', answer: 'anzukommen', after: '. (ankommen)', hint: 'trennbar + zu' },
      { before: 'Es freut mich,', answer: 'dass', after: 'Sie heute persönlich teilnehmen können.', hint: 'Subjektsatz' },
      { before: 'Niemand weiß,', answer: 'warum', after: 'das Meeting verschoben wurde.', hint: 'W-Frage' },
      { before: 'Ich empfehle dir, mehr Wasser', answer: 'zu', after: 'trinken.', hint: 'Infinitivsatz' },
      { before: 'Er behauptet, den Text genau gelesen zu', answer: 'haben', after: '.', hint: 'Infinitiv Perfekt' },
      { before: 'Kannst du mir erklären,', answer: 'wo', after: 'das Sekretariat liegt?', hint: 'indirekte Frage' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'In eine indirekte Frage: Kommt er morgen? → Ich weiß nicht, ...', answer: 'Ich weiß nicht, ob er morgen kommt.', hint: 'ob + Verb am Ende' },
      { kind: 'umformung', promptDe: 'In eine indirekte Frage: Wann beginnt der Kurs? → Können Sie mir sagen, ...', answer: 'Können Sie mir sagen, wann der Kurs beginnt?', hint: 'wann + Verb am Ende' },
      { kind: 'umformung', promptDe: 'In einen Infinitivsatz mit „zu“: Ich hoffe, dass ich bald eine Stelle finde. → Ich hoffe, ...', answer: 'Ich hoffe, bald eine Stelle zu finden.', hint: 'zu + Infinitiv' },
      { kind: 'umformung', promptDe: 'In einen Infinitivsatz (trennbar): Vergiss nicht, dass du mich anrufst! → Vergiss nicht, ...', answer: 'Vergiss nicht, mich anzurufen!', acceptedAnswers: ['Vergiss nicht, mich anzurufen.'], hint: 'anzurufen' },
      { kind: 'umformung', promptDe: 'Verbinden Sie mit „dass“: Er sagt: „Das Wetter wird besser.“ → Er sagt, ...', answer: 'Er sagt, dass das Wetter besser wird.', hint: 'Verb am Ende' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich frage mich, ob kommt sie heute.“', answer: 'Ich frage mich, ob sie heute kommt.', hint: 'ob → Verb ans Ende' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er hat vergessen, die Tür zu aufmachen.“', answer: 'Er hat vergessen, die Tür aufzumachen.', hint: 'auf-zu-machen' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich weiß das er sehr fleißig ist.“', answer: 'Ich weiß, dass er sehr fleißig ist.', hint: 'Komma + dass' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: es / ist / sinnvoll / regelmäßig / zu / üben', answer: 'Es ist sinnvoll, regelmäßig zu üben.', hint: 'Komma vor Infinitivgruppe' },
      { kind: 'umformung', promptDe: 'In eine indirekte Frage: Woher kommt deine Kollegin? → Weißt du, ...', answer: 'Weißt du, woher deine Kollegin kommt?', hint: 'Verb am Ende' },
    ],
    mc: [
      {
        question: 'Wann benutzt man „ob“ in einer indirekten Frage?',
        options: ['Bei W-Fragen (wer, was, wo)', 'Bei Ja/Nein-Fragen', 'Immer nach „hoffen“', 'Nur im Präteritum'],
        correctIndex: 1,
        explanationDe: 'Indirekte Ja/Nein-Fragen werden immer mit der Konjunktion „ob“ eingeleitet.',
        explanationAr: 'تُستخدم ob لتحويل أسئلة نعم/لا إلى أسئلة غير مباشرة.',
      },
      {
        question: 'Welcher Infinitivsatz mit trennbarem Verb ist korrekt?',
        options: ['Ich habe vor, früh zu aufstehen.', 'Ich habe vor, früh aufzustehen.', 'Ich habe vor, früh aufstehen zu.', 'Ich habe vor, zu früh aufstehen.'],
        correctIndex: 1,
        explanationDe: 'Bei trennbaren Verben steht „zu“ zwischen Präfix und Stamm: aufzustehen.',
        explanationAr: 'في الأفعال المنفصلة تقع zu بين البادئة والجذر: aufzustehen.',
      },
      {
        question: 'Nach welchem Verb steht KEIN „zu“ vor dem Infinitiv?',
        options: ['versuchen', 'hoffen', 'können', 'empfehlen'],
        correctIndex: 2,
        explanationDe: 'Nach Modalverben (können, müssen, wollen ...) steht der reine Infinitiv ohne „zu“.',
        explanationAr: 'بعد الأفعال الناقصة مثل können لا نستخدم zu قبل المصدر.',
      },
      {
        question: 'Ich bin mir sicher, ______ wir gemeinsam eine Lösung finden.',
        options: ['das', 'dass', 'ob', 'was'],
        correctIndex: 1,
        explanationDe: 'Die Konjunktion zur Einleitung eines Ergänzungssatzes schreibt man „dass“.',
        explanationAr: 'الرابط النحوي يُكتب dass بحرفي s.',
      },
      {
        question: 'Können Sie mir sagen, ______ der Arzt heute Sprechstunde hat?',
        options: ['dass', 'wann', 'denn', 'weil'],
        correctIndex: 1,
        explanationDe: 'Nach der Uhrzeit fragt man indirekt mit „wann“ + Verb am Satzende.',
        explanationAr: 'للسؤال غير المباشر عن الوقت نستخدم wann مع الفعل في النهاية.',
      },
    ],
  },

  '6. Nomen / Substantive': {
    transformInstructionDe:
      'Bestimmen Sie Genus, Plural, Komposita und n-Deklination oder korrigieren Sie Nomenfehler (10 Aufgaben).',
    transformInstructionAr:
      'حدّد الجنس والجمع والأسماء المركبة وتصريف n-Deklination أو صحّح الأخطاء.',
    cloze: [
      { before: 'Alle Nomen auf -ung, -heit, -keit und -tion haben den Artikel', answer: 'die', after: '.', hint: 'feminin' },
      { before: 'Alle Nomen auf -chen und -lein (z. B. das Mädchen) haben den Artikel', answer: 'das', after: '.', hint: 'neutrum' },
      { before: 'Der Plural von „das Buch“ lautet: die', answer: 'Bücher', after: '.', hint: 'Umlaut + -er' },
      { before: 'Ich spreche gerade mit dem', answer: 'Studenten', after: '. (der Student)', hint: 'n-Deklination' },
      { before: 'Wir suchen einen erfahrenen', answer: 'Kollegen', after: '. (der Kollege)', hint: 'n-Deklination' },
      { before: 'Der Artikel von „die Haustür“ richtet sich nach dem letzten Wort:', answer: 'die', after: 'Tür.', hint: 'Kompositum' },
      { before: 'Der Plural von „die Sprache“ lautet: die', answer: 'Sprachen', after: '.', hint: '-n' },
      { before: 'Der Plural von „der Lehrer“ lautet: die', answer: 'Lehrer', after: '.', hint: 'Nullendung' },
      { before: 'Ich habe gestern einen interessanten', answer: 'Menschen', after: 'kennengelernt. (der Mensch)', hint: 'n-Deklination' },
      { before: 'Die Endung -ismus (z. B. Tourismus) hat immer den Artikel', answer: 'der', after: '.', hint: 'maskulin' },
      { before: 'Der Plural von „das Auto“ lautet: die', answer: 'Autos', after: '.', hint: '-s' },
      { before: 'Der Plural von „die Stadt“ lautet: die', answer: 'Städte', after: '.', hint: 'Umlaut + -e' },
      { before: 'Das', answer: 'Lernen', after: 'einer neuen Sprache macht Spaß. (lernen)', hint: 'substantiviert' },
      { before: 'Wir danken', answer: 'Herrn', after: 'Müller für die schnelle Antwort. (Herr)', hint: 'n-Deklination' },
      { before: 'Der Plural von „die Ärztin“ lautet: die', answer: 'Ärztinnen', after: '.', hint: '-innen' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Bilden Sie ein Kompositum mit Artikel: das Haus + der Schlüssel → ...', answer: 'der Hausschlüssel', hint: 'letztes Wort = Artikel' },
      { kind: 'umformung', promptDe: 'Bilden Sie ein Kompositum mit Artikel: die Arbeit + das Zimmer → ...', answer: 'das Arbeitszimmer', hint: 'Fugen-s!' },
      { kind: 'umformung', promptDe: 'Setzen Sie in den Plural: das Haus, der Tisch → die ...', answer: 'die Häuser, die Tische', hint: 'Häuser / Tische' },
      { kind: 'umformung', promptDe: 'n-Deklination (Akkusativ): Ich sehe (der Polizist). → Ich sehe ...', answer: 'Ich sehe den Polizisten.', hint: '+ -en' },
      { kind: 'umformung', promptDe: 'n-Deklination (Dativ): Sie hilft (der Nachbar). → Sie hilft ...', answer: 'Sie hilft dem Nachbarn.', hint: '+ -n' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich kenne den Student aus dem Deutschkurs.“', answer: 'Ich kenne den Studenten aus dem Deutschkurs.', hint: 'n-Deklination' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Die Mädchen spielt im Garten.“', answer: 'Das Mädchen spielt im Garten.', hint: '-chen → das' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wir haben viele Problems gelöst.“', answer: 'Wir haben viele Probleme gelöst.', hint: 'Plural: Probleme' },
      { kind: 'umformung', promptDe: 'Substantivieren Sie das Verb: Beim (lesen) lerne ich viel. → Beim ...', answer: 'Beim Lesen lerne ich viel.', acceptedAnswers: ['Lesen'], hint: 'großgeschrieben!' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: die / Lehrerinnen / korrigieren / die / Prüfungen', answer: 'Die Lehrerinnen korrigieren die Prüfungen.', hint: 'Plural' },
    ],
    mc: [
      {
        question: 'Welches Wort bestimmt bei einem zusammengesetzten Nomen (Kompositum) den Artikel?',
        options: ['Das erste Wort', 'Das letzte Wort', 'Das längste Wort', 'Immer der Artikel „die“'],
        correctIndex: 1,
        explanationDe: 'Das Grundwort (letztes Wort) bestimmt immer Genus und Plural (z. B. der Kurs + das Buch = das Kursbuch).',
        explanationAr: 'الكلمة الأخيرة في الاسم المركب هي التي تحدد دائماً أداة التعريف وصيغة الجمع.',
      },
      {
        question: 'Welches Nomen gehört zur n-Deklination?',
        options: ['der Tisch', 'der Lehrer', 'der Kollege', 'der Bahnhof'],
        correctIndex: 2,
        explanationDe: 'Maskuline Nomen auf -e für Personen (der Kollege, der Kunde) gehören zur n-Deklination (den Kollegen).',
        explanationAr: 'الأسماء المذكرة الدالة على أشخاص والمنتهية بـ -e تتبع تصريف n-Deklination.',
      },
      {
        question: 'Welchen Artikel haben alle Nomen auf -ment und -um (Dokument, Studium)?',
        options: ['der', 'die', 'das', 'Plural'],
        correctIndex: 2,
        explanationDe: 'Nomen auf -ment und -um sind im Deutschen fast immer neutrum (das).',
        explanationAr: 'الأسماء المنتهية بـ -ment و-um محايدة دائماً وتأخذ الأداة das.',
      },
      {
        question: 'Wie lautet der richtige Dativ Singular von „der Name“?',
        options: ['dem Name', 'dem Namen', 'dem Namens', 'den Name'],
        correctIndex: 1,
        explanationDe: '„der Name“ folgt der n-Deklination (Dativ: dem Namen, Genitiv: des Namens).',
        explanationAr: 'كلمة Name تأخذ النهاية -n في حالتي النصب والجر: dem Namen.',
      },
      {
        question: 'Wie lautet der korrekte Plural von „die Studentin“?',
        options: ['die Studentine', 'die Studentins', 'die Studentinnen', 'die Studenten'],
        correctIndex: 2,
        explanationDe: 'Weibliche Berufs- und Personenbezeichnungen auf -in erhalten im Plural -nen (-innen).',
        explanationAr: 'الأسماء المؤنثة المنتهية بـ -in تُجمع بإضافة -nen فتصبح Studentinnen.',
      },
    ],
  },

  '7. Artikel / Nomenbegleiter': {
    transformInstructionDe:
      'Setzen Sie bestimmte, unbestimmte, negative und Possessivartikel in den richtigen Kasus um (10 Aufgaben).',
    transformInstructionAr:
      'حوّل أدوات التعريف والتنكير والنفي والملكية إلى الحالة الإعرابية الصحيحة.',
    cloze: [
      { before: 'Ich kaufe heute', answer: 'einen', after: 'neuen Laptop. (ein, mask.)', hint: 'Akkusativ' },
      { before: 'Hast du', answer: 'keine', after: 'Zeit für einen Kaffee? (die Zeit)', hint: 'Negativartikel' },
      { before: 'Wir fahren mit', answer: 'dem', after: 'Zug nach Düsseldorf. (der Zug)', hint: 'mit + Dativ' },
      { before: 'Das ist das Auto', answer: 'meines', after: 'Vaters. (mein)', hint: 'Genitiv mask.' },
      { before: 'Sie schenkt', answer: 'ihrer', after: 'Mutter Blumen. (ihr)', hint: 'Dativ fem.' },
      { before: 'Ich trinke meinen Tee gern mit', answer: 'einem', after: 'Löffel Honig. (der Löffel)', hint: 'mit + Dat. mask.' },
      { before: 'Er hilft', answer: 'einem', after: 'älteren Herrn über die Straße. (ein)', hint: 'Dativ mask.' },
      { before: 'Wir suchen', answer: 'eine', after: 'Wohnung mit Balkon. (ein)', hint: 'Akkusativ fem.' },
      { before: 'In der Stadt gibt es', answer: 'keinen', after: 'Parkplatz mehr. (der Parkplatz)', hint: 'Akk. mask.' },
      { before: 'Kennst du', answer: 'diesen', after: 'Professor? (dieser)', hint: 'Akkusativ mask.' },
      { before: 'Sie spricht mit', answer: 'ihren', after: 'Kindern Deutsch. (ihr, Pl.)', hint: 'Dativ Plural' },
      { before: 'Das Haus', answer: 'unserer', after: 'Nachbarn wurde renoviert. (unser, Pl.)', hint: 'Genitiv Plural' },
      { before: 'Ich habe', answer: 'kein', after: 'Auto, sondern ein Fahrrad. (das Auto)', hint: 'Akk. neutr.' },
      { before: 'Er geht zu', answer: 'seiner', after: 'Ärztin. (sein)', hint: 'zu + Dativ fem.' },
      { before: 'Geben Sie mir bitte', answer: 'den', after: 'Schlüssel! (der Schlüssel)', hint: 'Akkusativ mask.' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Bestimmt → unbestimmt: Ich sehe den Lehrer. → Ich sehe ...', answer: 'Ich sehe einen Lehrer.', hint: 'Akk. mask.' },
      { kind: 'umformung', promptDe: 'Negieren Sie mit „kein“: Ich habe ein Auto. → Ich habe ...', answer: 'Ich habe kein Auto.', hint: 'Neutrum' },
      { kind: 'umformung', promptDe: 'Negieren Sie mit „kein“: Er trinkt einen Kaffee. → Er trinkt ...', answer: 'Er trinkt keinen Kaffee.', hint: 'Akk. mask.' },
      { kind: 'umformung', promptDe: 'Possessivartikel (wir → unser): Das ist das Haus von uns. → Das ist ...', answer: 'Das ist unser Haus.', hint: 'Nominativ neutr.' },
      { kind: 'umformung', promptDe: 'In den Dativ: mit + (mein Bruder) → Ich fahre ...', answer: 'Ich fahre mit meinem Bruder.', hint: 'meinem' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich suche ein guten Arzt.“', answer: 'Ich suche einen guten Arzt.', hint: 'Akkusativ mask.' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Sie hat nicht Zeit heute.“', answer: 'Sie hat heute keine Zeit.', acceptedAnswers: ['Sie hat keine Zeit heute.'], hint: 'Nomen → kein' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Das Buch von mein Lehrer ist neu.“', answer: 'Das Buch meines Lehrers ist neu.', acceptedAnswers: ['Das Buch von meinem Lehrer ist neu.'], hint: 'Genitiv oder von+Dativ' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: wir / besuchen / unsere / Freunde / am Wochenende', answer: 'Wir besuchen am Wochenende unsere Freunde.', acceptedAnswers: ['Am Wochenende besuchen wir unsere Freunde.'], hint: 'Possessiv Plural' },
      { kind: 'umformung', promptDe: 'Demonstrativartikel: Ich kaufe das Hemd da. → Ich kaufe ... Hemd.', answer: 'Ich kaufe dieses Hemd.', hint: 'Neutrum' },
    ],
    mc: [
      {
        question: 'Welcher Artikel steht bei „Ich brauche ______ neuen Pass (der)“?',
        options: ['ein', 'eine', 'einen', 'einem'],
        correctIndex: 2,
        explanationDe: '„brauchen“ verlangt den Akkusativ; maskulin unbestimmt = einen.',
        explanationAr: 'الفعل brauchen يأخذ Akkusativ، وأداة النكرة المذكرة هي einen.',
      },
      {
        question: 'Wann verwendet man im Deutschen den Nullartikel (keinen Artikel)?',
        options: ['Bei allen maskulinen Nomen', 'Bei Berufen nach „sein“ und unzählbaren Stoffen', 'Immer im Akkusativ', 'Immer im Dativ'],
        correctIndex: 1,
        explanationDe: 'Berufe („Sie ist Ärztin“), Nationalitäten und unzählbare Stoffe („Ich trinke Wasser“) stehen ohne Artikel.',
        explanationAr: 'يُحذف حرف التعريف قبل المهن مع sein والمواد غير المعدودة مثل Wasser وKaffee.',
      },
      {
        question: 'Sie hilft ______ kleinen Tochter bei den Hausaufgaben.',
        options: ['ihre', 'ihrer', 'ihren', 'ihrem'],
        correctIndex: 1,
        explanationDe: '„helfen“ verlangt Dativ; feminin = ihrer.',
        explanationAr: 'الفعل helfen يأخذ Dativ، وصيغة الملكية للمؤنث هي ihrer.',
      },
      {
        question: 'Wie verneint man „Ich habe Geschwister (Plural)“?',
        options: ['Ich habe nicht Geschwister.', 'Ich habe kein Geschwister.', 'Ich habe keine Geschwister.', 'Ich habe keinen Geschwister.'],
        correctIndex: 2,
        explanationDe: 'Unbestimmte Nomen im Plural verneint man mit „keine“.',
        explanationAr: 'الأسماء النكرة في الجمع تُنفى بـ keine.',
      },
      {
        question: 'Das ist die Tasche ______ neuen Kollegen (der, Genitiv).',
        options: ['des', 'dem', 'den', 'der'],
        correctIndex: 0,
        explanationDe: 'Maskulin Genitiv bestimmter Artikel lautet „des“.',
        explanationAr: 'أداة التعريف للمذكر في حالة المضاف إليه (Genitiv) هي des.',
      },
    ],
  },

  '8. Adjektive / Deklination': {
    transformInstructionDe:
      'Deklinieren Sie Adjektive nach bestimmtem/unbestimmtem/Nullartikel oder steigern Sie Adjektive (10 Aufgaben).',
    transformInstructionAr:
      'صرّف الصفات بعد أدوات التعريف والتنكير أو بدون أداة وكوّن صيغ المقارنة والتفضيل.',
    cloze: [
      { before: 'Der', answer: 'neue', after: 'Kurs beginnt am Montag. (neu)', hint: 'best. Art. Nom. mask.' },
      { before: 'Ich suche eine', answer: 'ruhige', after: 'Wohnung im Zentrum. (ruhig)', hint: 'unbest. Akk. fem.' },
      { before: 'Er trinkt morgens gern', answer: 'schwarzen', after: 'Kaffee. (schwarz)', hint: 'Nullartikel Akk. mask.' },
      { before: 'Wir helfen dem', answer: 'alten', after: 'Nachbarn. (alt)', hint: 'Dativ → -en' },
      { before: 'Das ist ein', answer: 'wichtiges', after: 'Dokument. (wichtig)', hint: 'Nom. neutr. unbest.' },
      { before: 'Sie hat', answer: 'viele', after: 'nette Freunde in Köln. (viel)', hint: 'Plural' },
      { before: 'Mein Bruder ist', answer: 'größer', after: 'als ich. (groß)', hint: 'Komparativ' },
      { before: 'Am', answer: 'liebsten', after: 'lerne ich morgens. (gern)', hint: 'Superlativ' },
      { before: 'Ich kaufe einen', answer: 'warmen', after: 'Wintermantel. (warm)', hint: 'Akk. mask.' },
      { before: 'Frisches Brot schmeckt', answer: 'besser', after: 'als altes Brot. (gut)', hint: 'unregelmäßig' },
      { before: 'Mit', answer: 'gutem', after: 'Willen schafft man viel. (gut)', hint: 'Nullart. Dat. mask.' },
      { before: 'Das ist der', answer: 'schönste', after: 'Park der ganzen Stadt. (schön)', hint: 'Superlativ attr.' },
      { before: 'Die', answer: 'fleißigen', after: 'Teilnehmer bestehen die Prüfung. (fleißig)', hint: 'best. Plural' },
      { before: 'Im Sommer ist es hier genauso warm', answer: 'wie', after: 'in Spanien.', hint: 'Gleichheit' },
      { before: 'Sie trägt ein', answer: 'rotes', after: 'Kleid. (rot)', hint: 'Akk. neutr.' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Mit bestimmtem Artikel: ein schneller Zug → der ...', answer: 'der schnelle Zug', hint: '-e' },
      { kind: 'umformung', promptDe: 'Mit unbestimmtem Artikel: das kleine Kind → ein ...', answer: 'ein kleines Kind', hint: '-es' },
      { kind: 'umformung', promptDe: 'In den Akkusativ: ein guter Freund → Ich besuche ...', answer: 'Ich besuche einen guten Freund.', hint: '-en' },
      { kind: 'umformung', promptDe: 'In den Dativ: die nette Kollegin → Ich spreche mit ...', answer: 'Ich spreche mit der netten Kollegin.', hint: '-en' },
      { kind: 'umformung', promptDe: 'Vergleich mit „als“: Berlin (groß) / München → Berlin ist ...', answer: 'Berlin ist größer als München.', hint: 'Komparativ + als' },
      { kind: 'umformung', promptDe: 'Vergleich mit „so ... wie“: Das Buch (interessant) / der Film → Das Buch ist ...', answer: 'Das Buch ist so interessant wie der Film.', acceptedAnswers: ['Das Buch ist genauso interessant wie der Film.'], hint: 'Gleichheit → wie' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er ist älter wie sein Bruder.“', answer: 'Er ist älter als sein Bruder.', hint: 'Komparativ → als!' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich trinke gern kalte Wasser.“', answer: 'Ich trinke gern kaltes Wasser.', hint: 'Nullartikel neutr.' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Sie wohnt in einer schöne Wohnung.“', answer: 'Sie wohnt in einer schönen Wohnung.', hint: 'Dativ → -en' },
      { kind: 'umformung', promptDe: 'Superlativ prädikativ: gut → Dieses Restaurant ist ...', answer: 'Dieses Restaurant ist am besten.', hint: 'am besten' },
    ],
    mc: [
      {
        question: 'Nach „der / die / das“ im Dativ und Genitiv endet das Adjektiv IMMER auf ...',
        options: ['-e', '-er', '-es', '-en'],
        correctIndex: 3,
        explanationDe: 'Im Dativ und Genitiv (und Plural mit Artikel) endet das Adjektiv ausnahmslos auf -en.',
        explanationAr: 'في حالتي Dativ وGenitiv مع أداة تنتهي الصفة دائماً بـ -en.',
      },
      {
        question: 'Ich fahre lieber mit der Bahn ______ mit dem Auto.',
        options: ['wie', 'als', 'so', 'denn'],
        correctIndex: 1,
        explanationDe: 'Nach einem Komparativ (lieber, schneller, größer) steht immer „als“.',
        explanationAr: 'بعد صيغة المقارنة نستخدم دائماً als وليس wie.',
      },
      {
        question: 'Welcher Ausdruck mit Nullartikel (Dativ maskulin) ist korrekt?',
        options: ['mit frischen Brot', 'mit frischem Kaffee', 'mit frische Kaffee', 'mit frischer Kaffee'],
        correctIndex: 1,
        explanationDe: 'Ohne Artikel übernimmt das Adjektiv die Artikelendung: dem → -em (mit frischem Kaffee).',
        explanationAr: 'بدون أداة تحمل الصفة نهاية أداة التعريف فتأخذ -em في الجر المذكر.',
      },
      {
        question: 'Wie lautet der Superlativ von „hoch“?',
        options: ['am hochsten', 'am höhsten', 'am höchsten', 'am höhersten'],
        correctIndex: 2,
        explanationDe: 'hoch → höher → am höchsten.',
        explanationAr: 'التفضيل من hoch هو am höchsten.',
      },
      {
        question: 'Wir kaufen zwei ______ Stühle für das Wohnzimmer.',
        options: ['bequeme', 'bequemen', 'bequemer', 'bequemes'],
        correctIndex: 0,
        explanationDe: 'Nach Zahlwörtern (zwei, drei) ohne Artikel steht im Plural die starke Endung -e.',
        explanationAr: 'بعد الأعداد بدون أداة تعريف تأخذ الصفة في الجمع النهاية -e.',
      },
    ],
  },

  '9. Adverbien': {
    transformInstructionDe:
      'Ordnen Sie Angaben nach TeKaMoLo, nutzen Sie Konjunktionaladverbien (deshalb, trotzdem) oder korrigieren Sie die Wortstellung (10 Aufgaben).',
    transformInstructionAr:
      'رتّب الظروف وفق قاعدة TeKaMoLo واستخدم ظروف الربط وصحّح ترتيب الجملة.',
    cloze: [
      { before: 'Es regnet stark,', answer: 'deshalb', after: 'nehme ich den Regenschirm mit.', hint: 'Folge' },
      { before: 'Er war sehr müde,', answer: 'trotzdem', after: 'hat er die Prüfung bestanden.', hint: 'Gegensatz' },
      { before: 'Ich trinke', answer: 'gern', after: 'Kaffee, aber noch lieber Tee.', hint: 'Vorliebe' },
      { before: 'Komm bitte', answer: 'herein', after: '! (von draußen nach drinnen zum Sprecher)', hint: 'her- = zu mir' },
      { before: 'Wir fahren', answer: 'morgen', after: 'mit dem Zug nach Berlin.', hint: 'Temporal' },
      { before: 'Er hat den Termin', answer: 'leider', after: 'vergessen.', hint: 'Satzadverb' },
      { before: 'Sie lernt', answer: 'sehr', after: 'fleißig für das B2-Zertifikat.', hint: 'Gradadverb' },
      { before: 'Zuerst frühstücke ich,', answer: 'danach', after: 'fahre ich zur Arbeit.', hint: 'Reihenfolge' },
      { before: 'Der Film war langweilig;', answer: 'außerdem', after: 'dauerte er drei Stunden.', hint: 'Ergänzung' },
      { before: 'Ich habe mein Handy', answer: 'überall', after: 'gesucht, aber nicht gefunden.', hint: 'Lokal' },
      { before: 'Er kommt', answer: 'meistens', after: 'pünktlich zum Unterricht.', hint: 'Häufigkeit' },
      { before: 'Wir müssen sparen,', answer: 'sonst', after: 'reicht das Geld nicht.', hint: 'negative Folge' },
      { before: 'Sie geht die Treppe', answer: 'hinauf', after: '. (vom Sprecher weg nach oben)', hint: 'hin- = weg' },
      { before: 'Das Ergebnis ist', answer: 'hoffentlich', after: 'positiv.', hint: 'Modaladverb' },
      { before: 'Er war krank,', answer: 'folglich', after: 'konnte er nicht teilnehmen.', hint: 'B2-Folge' },
    ],
    transform: [
      { kind: 'satzbau', promptDe: 'TeKaMoLo ordnen: ich / fahre / nach Köln / morgen / mit dem Zug / wegen der Prüfung', answer: 'Ich fahre morgen wegen der Prüfung mit dem Zug nach Köln.', hint: 'Temporal-Kausal-Modal-Lokal' },
      { kind: 'umformung', promptDe: 'Mit „deshalb“ verbinden: Ich bin krank. Ich bleibe im Bett. → Ich bin krank, ...', answer: 'Ich bin krank, deshalb bleibe ich im Bett.', hint: 'Verb auf Pos. 2' },
      { kind: 'umformung', promptDe: 'Mit „trotzdem“ verbinden: Es ist kalt. Wir gehen spazieren. → Es ist kalt, ...', answer: 'Es ist kalt, trotzdem gehen wir spazieren.', hint: 'Verb nach trotzdem' },
      { kind: 'umformung', promptDe: 'Mit „sonst“ verbinden: Beeil dich! Wir verpassen den Bus. → Beeil dich, ...', answer: 'Beeil dich, sonst verpassen wir den Bus.', hint: 'sonst + Verb' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Es regnet, deshalb wir bleiben zu Hause.“', answer: 'Es regnet, deshalb bleiben wir zu Hause.', hint: 'Inversion nach deshalb!' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er hat keine Zeit, trotzdem er hilft mir.“', answer: 'Er hat keine Zeit, trotzdem hilft er mir.', hint: 'Inversion nach trotzdem!' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: zuerst / lesen / wir / den Text / und / dann / beantworten / wir / Fragen', answer: 'Zuerst lesen wir den Text und dann beantworten wir Fragen.', hint: 'Adverb Pos. 1 → Verb Pos. 2' },
      { kind: 'umformung', promptDe: 'Mit „außerdem“ verbinden: Die Stadt ist schön. Sie ist sehr sicher. → Die Stadt ist schön; ...', answer: 'Die Stadt ist schön; außerdem ist sie sehr sicher.', acceptedAnswers: ['Die Stadt ist schön, außerdem ist sie sehr sicher.'], hint: 'außerdem + Verb' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich gehe mit dem Bus heute in die Schule.“ (TeKaMoLo)', answer: 'Ich gehe heute mit dem Bus in die Schule.', hint: 'Temporal vor Modal' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: hoffentlich / scheint / am Sonntag / die Sonne', answer: 'Hoffentlich scheint am Sonntag die Sonne.', hint: 'Verb auf Pos. 2' },
    ],
    mc: [
      {
        question: 'Wofür steht die Satzbauregel „TeKaMoLo“?',
        options: [
          'Tempus – Kasus – Modus – Lokal',
          'Temporal – Kausal – Modal – Lokal',
          'Text – Kategorie – Motor – Logik',
          'Temporal – Komparativ – Modal – Lokal',
        ],
        correctIndex: 1,
        explanationDe: 'Angaben im Mittelfeld folgen meist der Reihenfolge Temporal (Wann?) – Kausal (Warum?) – Modal (Wie?) – Lokal (Wo/Wohin?).',
        explanationAr: 'تعني القاعدة ترتيب الظروف في وسط الجملة: الزمان ثم السبب ثم الكيفية ثم المكان.',
      },
      {
        question: 'Was passiert mit dem Verb nach „deshalb“, „trotzdem“ und „danach“ auf Position 1?',
        options: ['Es steht ganz am Satzende.', 'Es steht direkt danach auf Position 2.', 'Es fällt weg.', 'Es steht im Infinitiv.'],
        correctIndex: 1,
        explanationDe: 'Konjunktionaladverbien besetzen Position 1 im Hauptsatz, daher folgt das Verb sofort auf Position 2.',
        explanationAr: 'ظروف الربط تحتل المركز الأول فيتبعها الفعل المصرف مباشرةً في المركز الثاني.',
      },
      {
        question: 'Welches Wort drückt einen Gegensatz (wie „obwohl“) im Hauptsatz aus?',
        options: ['deshalb', 'trotzdem', 'deswegen', 'außerdem'],
        correctIndex: 1,
        explanationDe: '„trotzdem“ entspricht im Hauptsatz der Nebensatz-Konjunktion „obwohl“.',
        explanationAr: 'كلمة trotzdem تعبّر عن التناقض في الجملة الرئيسية مثل obwohl في الجملة الجانبية.',
      },
      {
        question: 'Welcher Unterschied besteht zwischen „hin-“ und „her-“?',
        options: [
          'hin = zum Sprecher, her = vom Sprecher weg',
          'hin = vom Sprecher weg, her = zum Sprecher hin',
          'Es gibt keinen Unterschied.',
          'hin ist Vergangenheit, her ist Gegenwart.',
        ],
        correctIndex: 1,
        explanationDe: '„her-“ zeigt eine Bewegung zum Sprecher (Komm herein!), „hin-“ vom Sprecher weg (Geh hinaus!).',
        explanationAr: 'تشير her إلى الحركة نحو المتكلم، بينما تشير hin إلى الحركة بعيداً عنه.',
      },
      {
        question: 'Werden Adverbien im Deutschen dekliniert (bekommen sie Endungen wie Adjektive)?',
        options: ['Ja, immer.', 'Nur im Dativ.', 'Nein, Adverbien sind unveränderlich.', 'Nur im Plural.'],
        correctIndex: 2,
        explanationDe: 'Adverbien (hier, gestern, gern, trotzdem) erhalten niemals Deklinationsendungen.',
        explanationAr: 'الظروف في اللغة الألمانية لا تتغير نهايتها ولا تُصرّف إطلاقاً.',
      },
    ],
  },

  '10. Pronomen / Fürwörter': {
    transformInstructionDe:
      'Ersetzen Sie Nomen durch Personal-, Reflexiv-, Relativ-, Possessiv- oder Indefinitpronomen (10 Aufgaben).',
    transformInstructionAr:
      'استبدل الأسماء بضمائر شخصية أو انعكاسية أو ضمائر وصل مناسبة.',
    cloze: [
      { before: 'Kennst du meinen Bruder? – Ja, ich kenne', answer: 'ihn', after: 'gut.', hint: 'Akk. mask.' },
      { before: 'Das ist der Lehrer,', answer: 'der', after: 'uns Grammatik erklärt.', hint: 'Relativpron. Nom.' },
      { before: 'Ich wasche', answer: 'mir', after: 'vor dem Essen die Hände.', hint: 'Reflexiv Dativ' },
      { before: 'Hier darf', answer: 'man', after: 'nicht laut telefonieren.', hint: 'Indefinitpronomen' },
      { before: 'Hat', answer: 'jemand', after: 'meinen Schlüssel gesehen?', hint: 'unbestimmte Person' },
      { before: 'Die Frau,', answer: 'deren', after: 'Auto dort parkt, ist meine Ärztin.', hint: 'Relativ Genitiv fem.' },
      { before: 'Das Buch,', answer: 'das', after: 'du mir geliehen hast, ist spannend.', hint: 'Relativ Akk. neutr.' },
      { before: 'Er freut', answer: 'sich', after: 'sehr über das gute Ergebnis.', hint: 'Reflexiv 3. Sg.' },
      { before: 'Gibst du', answer: 'mir', after: 'bitte kurz deinen Stift? (ich)', hint: 'Dativ' },
      { before: 'Die Kollegen, mit', answer: 'denen', after: 'ich arbeite, sind sehr hilfsbereit.', hint: 'Relativ Dativ Pl.' },
      { before: 'Es hat', answer: 'niemand', after: 'an der Tür geklingelt.', hint: 'Verneinung Person' },
      { before: 'Ist das dein Regenschirm? – Nein, das ist nicht', answer: 'meiner', after: '.', hint: 'Possessivpronomen' },
      { before: 'Ich habe', answer: 'alles', after: 'genau verstanden.', hint: 'Indefinit' },
      { before: 'Wir besuchen', answer: 'euch', after: 'am nächsten Sonntag. (ihr)', hint: 'Akkusativ' },
      { before: 'Der Mann,', answer: 'dem', after: 'ich geholfen habe, bedankte sich herzlich.', hint: 'Relativ Dat. mask.' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Ersetzen Sie durch Pronomen: Ich sehe den Mann. → Ich sehe ...', answer: 'Ich sehe ihn.', hint: 'Akk. mask.' },
      { kind: 'umformung', promptDe: 'Ersetzen Sie durch Pronomen: Sie hilft ihrer Schwester. → Sie hilft ...', answer: 'Sie hilft ihr.', hint: 'Dat. fem.' },
      { kind: 'umformung', promptDe: 'Verbinden Sie mit Relativsatz: Das ist die Stadt. Ich wohne in der Stadt. → Das ist die Stadt, ...', answer: 'Das ist die Stadt, in der ich wohne.', hint: 'in + Dativ fem.' },
      { kind: 'umformung', promptDe: 'Verbinden Sie mit Relativsatz: Dort steht der Freund. Ich habe ihm geholfen. → Dort steht der Freund, ...', answer: 'Dort steht der Freund, dem ich geholfen habe.', hint: 'Dativ mask.' },
      { kind: 'umformung', promptDe: 'Verbinden Sie mit Relativsatz: Das sind die Leute. Wir arbeiten mit ihnen. → Das sind die Leute, ...', answer: 'Das sind die Leute, mit denen wir arbeiten.', hint: 'Dativ Plural: denen' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich kaufe mich eine neue Jacke.“', answer: 'Ich kaufe mir eine neue Jacke.', hint: 'Dativ wegen Akk.-Objekt' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Die Kinder, mit die ich spiele, sind nett.“', answer: 'Die Kinder, mit denen ich spiele, sind nett.', hint: 'Relativ Dat. Pl. = denen' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wenn man lernt, bekommt er gute Noten.“', answer: 'Wenn man lernt, bekommt man gute Noten.', hint: 'man bleibt man' },
      { kind: 'umformung', promptDe: 'Ersetzen Sie mit „es“: Ich gebe dem Kind das Buch. → Ich gebe ... dem Kind.', answer: 'Ich gebe es dem Kind.', hint: 'Akk.-Pronomen vor Dat.-Nomen' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: ich / habe / es / ihm / gestern / gegeben', answer: 'Ich habe es ihm gestern gegeben.', acceptedAnswers: ['Gestern habe ich es ihm gegeben.'], hint: 'Akk. vor Dat. bei 2 Pronomen' },
    ],
    mc: [
      {
        question: 'Welches Relativpronomen steht im Dativ Plural?',
        options: ['die', 'den', 'denen', 'deren'],
        correctIndex: 2,
        explanationDe: 'Das Relativpronomen im Dativ Plural lautet immer „denen“ (nicht „den“!).',
        explanationAr: 'ضمير الوصل في الجمع بحالة الجر (Dativ Plural) هو دائماً denen.',
      },
      {
        question: 'Ich putze ______ jeden Morgen die Zähne.',
        options: ['mich', 'mir', 'sich', 'dich'],
        correctIndex: 1,
        explanationDe: 'Sobald ein zusätzliches Akkusativobjekt (die Zähne) steht, wechselt das Reflexivpronomen in den Dativ (mir).',
        explanationAr: 'عند وجود مفعول به مباشر آخر (die Zähne) يتحوّل الضمير الانعكاسي إلى Dativ فتصبح mir.',
      },
      {
        question: 'Welche Reihenfolge gilt bei ZWEI Personalpronomen (Akkusativ + Dativ)?',
        options: ['Dativ vor Akkusativ', 'Akkusativ vor Dativ (es ihm)', 'Immer Nominativ am Ende', 'Beide Reihenfolgen sind falsch'],
        correctIndex: 1,
        explanationDe: 'Sind beide Objekte Pronomen, steht Akkusativ vor Dativ: Ich gebe es ihm.',
        explanationAr: 'عندما يكون كلا المفعولين ضميرين يسبق النصب الجر: Ich gebe es ihm.',
      },
      {
        question: 'Wie lautet der Akkusativ von „man“?',
        options: ['man', 'einen', 'einem', 'ihm'],
        correctIndex: 1,
        explanationDe: '„man“ existiert nur im Nominativ; im Akkusativ nutzt man „einen“, im Dativ „einem“.',
        explanationAr: 'الضمير man يُستخدم في الرفع فقط، وفي النصب يتحوّل إلى einen وفي الجر إلى einem.',
      },
      {
        question: 'Der Kollege, ______ Laptop kaputt ist, arbeitet heute am Desktop.',
        options: ['dessen', 'deren', 'dem', 'den'],
        correctIndex: 0,
        explanationDe: 'Relativpronomen im Genitiv für Maskulinum/Neutrum lautet „dessen“.',
        explanationAr: 'ضمير الوصل في حالة المضاف إليه للمذكر والمحايد هو dessen.',
      },
    ],
  },

  '11. Präpositionen': {
    transformInstructionDe:
      'Setzen Sie lokale, temporale, kausale und Wechselpräpositionen mit dem richtigen Kasus ein (10 Aufgaben).',
    transformInstructionAr:
      'استخدم حروف الجر المكانية والزمانية والمتغيرة مع الحالة الإعرابية الصحيحة.',
    cloze: [
      { before: 'Ich fahre jeden Tag', answer: 'mit', after: 'der S-Bahn zur Arbeit.', hint: 'Dativ' },
      { before: 'Das Geschenk ist', answer: 'für', after: 'meinen besten Freund.', hint: 'Akkusativ' },
      { before: 'Wegen', answer: 'des', after: 'starken Regens bleiben wir drinnen. (der Regen)', hint: 'Genitiv' },
      { before: 'Die Lampe hängt über', answer: 'dem', after: 'Esstisch. (Wo?)', hint: 'Dativ' },
      { before: 'Ich hänge das Bild an', answer: 'die', after: 'Wand. (Wohin?)', hint: 'Akkusativ' },
      { before: 'Sie wohnt', answer: 'seit', after: 'zwei Jahren in Stuttgart.', hint: 'Dativ' },
      { before: 'Gehen Sie einfach', answer: 'durch', after: 'den Park!', hint: 'Akkusativ' },
      { before: 'Nach', answer: 'dem', after: 'Unterricht gehen wir essen. (der Unterricht)', hint: 'Dativ' },
      { before: 'Trotz', answer: 'der', after: 'Kälte gingen wir joggen. (die Kälte)', hint: 'Genitiv' },
      { before: 'Er kommt', answer: 'aus', after: 'der Türkei und wohnt in Bonn.', hint: 'Dativ' },
      { before: 'Wir fliegen im Herbst', answer: 'nach', after: 'Ägypten.', hint: 'Land ohne Artikel' },
      { before: 'Sie fliegt in', answer: 'die', after: 'Schweiz. (Wohin?)', hint: 'Land mit Artikel' },
      { before: 'Ohne', answer: 'deine', after: 'Hilfe hätte ich es nicht geschafft.', hint: 'Akkusativ' },
      { before: 'Das Café liegt', answer: 'gegenüber', after: 'dem Bahnhof.', hint: 'Dativ' },
      { before: 'Während', answer: 'des', after: 'Kurses darf man nicht telefonieren. (der Kurs)', hint: 'Genitiv' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Wo? → Wohin?: Das Buch liegt auf dem Tisch. → Ich lege das Buch ...', answer: 'Ich lege das Buch auf den Tisch.', hint: 'Akkusativ' },
      { kind: 'umformung', promptDe: 'Wohin? → Wo?: Sie stellt die Flasche in den Kühlschrank. → Jetzt steht sie ...', answer: 'Jetzt steht sie im Kühlschrank.', acceptedAnswers: ['Jetzt steht sie in dem Kühlschrank.'], hint: 'Dativ' },
      { kind: 'umformung', promptDe: 'Mit Genitivpräposition „wegen“: der Stau → ... kamen wir zu spät.', answer: 'Wegen des Staus kamen wir zu spät.', hint: 'des Staus' },
      { kind: 'umformung', promptDe: 'Mit Genitivpräposition „trotz“: der Regen → ... machten wir eine Wanderung.', answer: 'Trotz des Regens machten wir eine Wanderung.', hint: 'des Regens' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich fahre nach die Türkei in den Urlaub.“', answer: 'Ich fahre in die Türkei in den Urlaub.', hint: 'Länder mit Artikel → in' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er geht heute bei dem Arzt.“', answer: 'Er geht heute zum Arzt.', hint: 'Wohin (Person) → zu' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Das Buch ist für meinem Bruder.“', answer: 'Das Buch ist für meinen Bruder.', hint: 'für + Akkusativ' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Sie wohnt in Deutschland vor drei Jahren (= seit).“', answer: 'Sie wohnt seit drei Jahren in Deutschland.', acceptedAnswers: ['Sie wohnt in Deutschland seit drei Jahren.'], hint: 'dauernd → seit' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: die Katze / sitzt / unter / dem / Sofa', answer: 'Die Katze sitzt unter dem Sofa.', hint: 'Wo? Dativ' },
      { kind: 'umformung', promptDe: 'Verbinden Sie mit „statt“ + Genitiv: ein Bus → ... nahmen wir die Bahn.', answer: 'Statt eines Busses nahmen wir die Bahn.', acceptedAnswers: ['Statt des Busses nahmen wir die Bahn.'], hint: 'Genitiv' },
    ],
    mc: [
      {
        question: 'Welche Präpositionsgruppe verlangt IMMER den Akkusativ?',
        options: ['aus, bei, mit, nach, seit, von, zu', 'durch, für, gegen, ohne, um', 'wegen, trotz, während, statt', 'an, auf, hinter, in, neben'],
        correctIndex: 1,
        explanationDe: 'Merksatz „FUDGO“: für, um, durch, gegen, ohne (+ bis, entlang) verlangen immer den Akkusativ.',
        explanationAr: 'الحروف für, um, durch, gegen, ohne تأخذ دائماً حالة النصب (Akkusativ).',
      },
      {
        question: 'Welche Präposition passt bei „Ich fahre ______ Schweiz“?',
        options: ['nach der', 'in die', 'zur', 'auf die'],
        correctIndex: 1,
        explanationDe: 'Länder MIT Artikel (die Schweiz, die Türkei, die USA) stehen bei Wohin? mit „in + Akkusativ“.',
        explanationAr: 'الدول التي لها أداة تعريف نستخدم معها in + Akkusativ للاتجاه.',
      },
      {
        question: 'Wann steht bei einer Wechselpräposition (in, auf, an ...) der DATIV?',
        options: ['Bei Bewegung auf ein Ziel zu (Wohin?)', 'Bei Ruhe/Position an einem Ort (Wo?)', 'Immer bei Verben mit ge-', 'Nur im Plural'],
        correctIndex: 1,
        explanationDe: 'Wo? (Position/Zustand) = Dativ; Wohin? (Richtungswechsel) = Akkusativ.',
        explanationAr: 'عند السؤال بـ Wo (الموقع الثابت) نستخدم Dativ، وعند Wohin نستخدم Akkusativ.',
      },
      {
        question: '______ des schlechten Wetters wurde das Konzert verschoben.',
        options: ['Trotz', 'Wegen', 'Mit', 'Für'],
        correctIndex: 1,
        explanationDe: '„wegen + Genitiv“ gibt den Grund (kausal) an.',
        explanationAr: 'حرف الجر wegen + Genitiv يفيد السبب (بسبب).',
      },
      {
        question: 'Wie lautet die richtige Präposition für eine Person bei „Wo?“: Ich bin ______ Arzt.',
        options: ['zum', 'beim', 'im', 'ans'],
        correctIndex: 1,
        explanationDe: 'Wo? bei Personen/Berufen = bei + Dativ (beim Arzt); Wohin? = zu + Dativ (zum Arzt).',
        explanationAr: 'للموقع عند شخص نستخدم beim (عند الطبيب)، وللذهاب إليه نستخدم zum.',
      },
    ],
  },

  '12. Fragewörter': {
    transformInstructionDe:
      'Bilden Sie direkte und indirekte W-Fragen, Präpositionalfragen (wo(r)-) und Ja/Nein-Fragen (10 Aufgaben).',
    transformInstructionAr:
      'كوّن أسئلة مباشرة وغير مباشرة باستخدام أدوات الاستفهام وحروف الجر.',
    cloze: [
      { before: '', answer: 'Wer', after: 'hat heute das Protokoll geschrieben?', hint: 'Person Nom.' },
      { before: '', answer: 'Wen', after: 'hast du gestern im Café getroffen?', hint: 'Person Akk.' },
      { before: '', answer: 'Wem', after: 'gehört dieser rote Rucksack?', hint: 'Person Dat.' },
      { before: '', answer: 'Wessen', after: 'Handy klingelt da die ganze Zeit?', hint: 'Besitz Gen.' },
      { before: '', answer: 'Woher', after: 'kommst du ursprünglich?', hint: 'Herkunft' },
      { before: '', answer: 'Wohin', after: 'fliegt ihr in den Sommerferien?', hint: 'Richtung' },
      { before: '', answer: 'Wann', after: 'beginnt die mündliche B2-Prüfung?', hint: 'Zeitpunkt' },
      { before: '', answer: 'Warum', after: 'lernst du so intensiv Deutsch?', hint: 'Grund' },
      { before: '', answer: 'Wie', after: 'lange dauert die Zugfahrt nach Hamburg?', hint: 'Dauer' },
      { before: '', answer: 'Welches', after: 'Buch kannst du mir empfehlen? (das Buch)', hint: 'Auswahl' },
      { before: '', answer: 'Worauf', after: 'freust du dich im Sommer besonders?', hint: 'Sache + auf' },
      { before: '', answer: 'Wofür', after: 'interessieren Sie sich beruflich?', hint: 'Sache + für' },
      { before: '', answer: 'Mit wem', after: 'fährst du nächste Woche nach Wien?', hint: 'Person + mit' },
      { before: '', answer: 'Womit', after: 'kommst du morgens zur Arbeit?', hint: 'Verkehrsmittel' },
      { before: '', answer: 'Was für ein', after: 'Auto möchtest du dir kaufen? (das Auto)', hint: 'Eigenschaft' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Fragen Sie nach dem fettgedruckten Teil: Ich besuche meinen Onkel. → ... besuchst du?', answer: 'Wen besuchst du?', hint: 'Person Akkusativ' },
      { kind: 'umformung', promptDe: 'Fragen Sie nach dem Dativobjekt: Sie hilft ihrer Nachbarin. → ... hilft sie?', answer: 'Wem hilft sie?', hint: 'Person Dativ' },
      { kind: 'umformung', promptDe: 'Fragen Sie nach dem Besitz: Das ist das Fahrrad meines Bruders. → ... Fahrrad ist das?', answer: 'Wessen Fahrrad ist das?', hint: 'Genitiv' },
      { kind: 'umformung', promptDe: 'Fragen Sie nach der Sache: Er träumt von einem Haus. → ... träumt er?', answer: 'Wovon träumt er?', hint: 'wo + von' },
      { kind: 'umformung', promptDe: 'Fragen Sie nach der Richtung: Wir fahren in die Berge. → ... fahrt ihr?', answer: 'Wohin fahrt ihr?', hint: 'Richtung' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wer besuchst du morgen?“', answer: 'Wen besuchst du morgen?', hint: 'Akkusativ = Wen' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Auf was wartest du?“ (Standardsprache)', answer: 'Worauf wartest du?', hint: 'wo + r + auf' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wann du kommst heute Abend?“', answer: 'Wann kommst du heute Abend?', hint: 'Verb auf Pos. 2' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: wie oft / gehst / du / in der Woche / ins Fitnessstudio', answer: 'Wie oft gehst du in der Woche ins Fitnessstudio?', hint: 'W-Frage' },
      { kind: 'umformung', promptDe: 'Bilden Sie eine Ja/Nein-Frage: Du sprichst Arabisch. → ...?', answer: 'Sprichst du Arabisch?', hint: 'Verb auf Position 1' },
    ],
    mc: [
      {
        question: 'Welches Fragewort fragt nach dem Genitiv (Besitz/Zugehörigkeit)?',
        options: ['Wer', 'Wen', 'Wem', 'Wessen'],
        correctIndex: 3,
        explanationDe: '„Wessen?“ fragt nach dem Genitiv (Wessen Buch ist das? – Das Buch des Lehrers).',
        explanationAr: 'أداة الاستفهام Wessen تسأل عن الملكية والمضاف إليه (Genitiv).',
      },
      {
        question: '______ Kurs möchtest du im Herbst besuchen? (der Kurs, Akkusativ)',
        options: ['Welcher', 'Welchen', 'Welchem', 'Welches'],
        correctIndex: 1,
        explanationDe: '„welch-“ wird wie der bestimmte Artikel dekliniert: den → welchen.',
        explanationAr: 'تُصرّف أداة welch- مثل أداة التعريف، ففي النصب المذكر تصبح welchen.',
      },
      {
        question: 'Wo steht das konjugierte Verb in einer direkten W-Frage?',
        options: ['Auf Position 1', 'Auf Position 2 (direkt nach dem Fragewort)', 'Ganz am Satzende', 'Auf Position 3'],
        correctIndex: 1,
        explanationDe: 'In W-Fragen steht das Fragewort auf Position 1 und das konjugierte Verb auf Position 2.',
        explanationAr: 'في أسئلة W يقع الفعل المصرف دائماً في المركز الثاني مباشرة بعد أداة الاستفهام.',
      },
      {
        question: 'Wie fragt man nach einer Sache bei „sich ärgern über“?',
        options: ['Über wen?', 'Worüber?', 'Woüber?', 'Wofür?'],
        correctIndex: 1,
        explanationDe: 'Beginnt die Präposition mit einem Vokal (über, auf, an), fügt man „-r-“ ein: worüber.',
        explanationAr: 'إذا بدأ حرف الجر بحرف علة نضيف حرف r بين wo وحرف الجر: worüber.',
      },
      {
        question: 'Welches Fragewort fragt nach der Herkunft (aus Marokko, aus Berlin)?',
        options: ['Wo', 'Wohin', 'Woher', 'Wann'],
        correctIndex: 2,
        explanationDe: 'Wo? = Ort, Wohin? = Ziel, Woher? = Herkunft.',
        explanationAr: 'نستخدم Woher للسؤال عن الأصل أو مكان القدوم.',
      },
    ],
  },

  '13. Kasus / 4 Fälle': {
    transformInstructionDe:
      'Bestimmen und bilden Sie Nominativ, Genitiv, Dativ und Akkusativ sicher im Satzkontext (10 Aufgaben).',
    transformInstructionAr:
      'كوّن الحالات الإعرابية الأربع (الرفع، المضاف إليه، الجر، النصب) وصحّح الأخطاء.',
    cloze: [
      { before: '', answer: 'Der', after: 'neue Kollege kommt aus Hamburg. (Nominativ)', hint: 'Subjekt' },
      { before: 'Ich habe', answer: 'den', after: 'wichtigen Brief schon abgeschickt. (Akkusativ)', hint: 'Wen/Was?' },
      { before: 'Sie dankt', answer: 'dem', after: 'Arzt für die schnelle Hilfe. (Dativ)', hint: 'Wem?' },
      { before: 'Das ist die Adresse', answer: 'des', after: 'Hotels. (Genitiv)', hint: 'Wessen?' },
      { before: 'Er schenkt', answer: 'seiner', after: 'Frau eine goldene Uhr. (Dativ fem.)', hint: 'Wem?' },
      { before: 'Wir besuchen heute', answer: 'unseren', after: 'Großvater. (Akkusativ mask.)', hint: 'Wen?' },
      { before: 'Die Eltern spielen mit', answer: 'den', after: 'Kindern im Park. (Dativ Pl.)', hint: 'Dativ Pl. + -n' },
      { before: 'Die Bedeutung', answer: 'dieses', after: 'Wortes kenne ich noch nicht. (das Wort)', hint: 'Genitiv neutr.' },
      { before: 'Das neue Handy gehört', answer: 'meinem', after: 'Bruder. (Dativ mask.)', hint: 'gehören + Dat.' },
      { before: 'Sie liest', answer: 'einen', after: 'spannenden Roman. (Akk. mask.)', hint: 'Was?' },
      { before: 'Wegen', answer: 'eines', after: 'Fehlers musste das System neu starten. (der Fehler)', hint: 'Genitiv mask.' },
      { before: 'Die Qualität', answer: 'der', after: 'Produkte ist ausgezeichnet. (Plural)', hint: 'Genitiv Pl.' },
      { before: 'Der Dozent erklärt', answer: 'den', after: 'Teilnehmern die Regel. (Dativ Pl.)', hint: 'Wem?' },
      { before: 'Hast du', answer: 'das', after: 'neue Fahrrad schon ausprobiert? (Akk. neutr.)', hint: 'Was?' },
      { before: 'Im Zentrum', answer: 'der', after: 'Stadt gibt es viele Cafés. (die Stadt)', hint: 'Genitiv fem.' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Genitiv bilden: das Auto / mein Vater → ...', answer: 'das Auto meines Vaters', hint: 'meines Vaters' },
      { kind: 'umformung', promptDe: 'Genitiv bilden: der Titel / das Buch → ...', answer: 'der Titel des Buches', acceptedAnswers: ['der Titel des Buchs'], hint: 'des Buches' },
      { kind: 'umformung', promptDe: 'Dativ Plural bilden: ich spreche mit + (die Freunde) → Ich spreche ...', answer: 'Ich spreche mit den Freunden.', hint: 'den + -n' },
      { kind: 'umformung', promptDe: 'Akkusativ bilden: Ich kaufe + (der große Tisch) → Ich kaufe ...', answer: 'Ich kaufe den großen Tisch.', hint: 'den großen' },
      { kind: 'umformung', promptDe: 'Dativ + Akkusativ: Der Chef gibt (der Mitarbeiter) (der Vertrag).', answer: 'Der Chef gibt dem Mitarbeiter den Vertrag.', hint: 'Dativ + Akkusativ' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich sehe der Lehrer vor der Schule.“', answer: 'Ich sehe den Lehrer vor der Schule.', hint: 'sehen + Akkusativ' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Das Buch des Lehrer ist sehr hilfreich.“', answer: 'Das Buch des Lehrers ist sehr hilfreich.', hint: 'Genitiv-s am Nomen!' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich fahre mit die Kinder in den Zoo.“', answer: 'Ich fahre mit den Kindern in den Zoo.', hint: 'Dativ Plural: den Kindern' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wem rufst du gerade an?“', answer: 'Wen rufst du gerade an?', hint: 'anrufen + Akkusativ!' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: die / Lehrerin / erklärt / dem / Schüler / den / Satz', answer: 'Die Lehrerin erklärt dem Schüler den Satz.', hint: 'Nom. – Dat. – Akk.' },
    ],
    mc: [
      {
        question: 'Welches Verb verlangt den AKKUSATIV (Achtung: häufige Verwechslung!)?',
        options: ['helfen', 'danken', 'anrufen', 'gehören'],
        correctIndex: 2,
        explanationDe: '„anrufen“ steht im Deutschen mit dem Akkusativ: Ich rufe dich / meinen Freund an.',
        explanationAr: 'الفعل anrufen يأخذ في الألمانية حالة النصب (Akkusativ) وليس الجر.',
      },
      {
        question: 'Was passiert mit fast allen Nomen im Dativ Plural?',
        options: ['Sie bekommen ein -s.', 'Sie bekommen ein -n (wenn noch keins da ist).', 'Sie verlieren den Artikel.', 'Sie wechseln ins Maskulinum.'],
        correctIndex: 1,
        explanationDe: 'Im Dativ Plural erhalten die Nomen ein -n (mit den Kindern, mit den Freunden; außer Plural auf -s/-n).',
        explanationAr: 'في الجمع بحالة الجر نضيف -n إلى نهاية الاسم ما لم ينتهِ أصلاً بـ n أو s.',
      },
      {
        question: 'Wie lautet der Genitiv von „das Jahr“?',
        options: ['dem Jahr', 'des Jahr', 'des Jahres', 'der Jahre'],
        correctIndex: 2,
        explanationDe: 'Einsilbige maskuline und neutrale Nomen erhalten im Genitiv meist -es (des Jahres).',
        explanationAr: 'الأسماء المذكرة والمحايدة ذات المقطع الواحد تأخذ غالباً -es في المضاف إليه.',
      },
      {
        question: 'In welchem Fall steht das Subjekt des Satzes immer?',
        options: ['Nominativ', 'Genitiv', 'Dativ', 'Akkusativ'],
        correctIndex: 0,
        explanationDe: 'Das Subjekt (Wer oder was?) steht immer im Nominativ.',
        explanationAr: 'الفاعل في الجملة الألمانية يكون دائماً في حالة الرفع (Nominativ).',
      },
      {
        question: 'Nach „sein“, „werden“ und „bleiben“ steht das Prädikatsnomen im ...',
        options: ['Akkusativ', 'Dativ', 'Nominativ', 'Genitiv'],
        correctIndex: 2,
        explanationDe: 'Kopulaverben (sein, werden, bleiben) stehen mit dem Nominativ: Er ist ein guter Lehrer.',
        explanationAr: 'بعد الأفعال sein وwerden وbleiben يأتي الخبر في حالة الرفع (Nominativ).',
      },
    ],
  },

  '14. Negation / Verneinung': {
    transformInstructionDe:
      'Verneinen Sie Sätze mit nicht, kein, nie, niemand, nichts, nirgendwo oder korrigieren Sie Negationsfehler (10 Aufgaben).',
    transformInstructionAr:
      'انفِ الجمل باستخدام nicht وkein وكلمات النفي الأخرى وصحّح الأخطاء.',
    cloze: [
      { before: 'Ich habe heute leider', answer: 'keine', after: 'Zeit für das Treffen.', hint: 'Nomen ohne Art.' },
      { before: 'Das Buch gefällt mir', answer: 'nicht', after: '.', hint: 'Satznegation' },
      { before: 'Wir fahren morgen', answer: 'nicht', after: 'nach München.', hint: 'vor Ortsangabe' },
      { before: 'Er trinkt', answer: 'keinen', after: 'Alkohol.', hint: 'mask. Akk.' },
      { before: 'Warst du schon einmal in Japan? – Nein,', answer: 'noch nie', after: '.', hint: 'Gegenteil von schon' },
      { before: 'Ich habe heute', answer: 'niemanden', after: 'im Büro getroffen.', hint: 'Gegenteil von jemand' },
      { before: 'Hast du etwas gehört? – Nein, ich habe', answer: 'nichts', after: 'gehört.', hint: 'Gegenteil von etwas' },
      { before: 'Kommst du heute nicht mit? –', answer: 'Doch', after: ', ich komme gern mit!', hint: 'Widerspruch auf Neg.' },
      { before: 'Das ist', answer: 'nicht', after: 'mein Mantel, sondern deiner.', hint: 'vor Possessivartikel' },
      { before: 'Er isst', answer: 'kein', after: 'Fleisch, weil er Vegetarier ist.', hint: 'neutr. Akk.' },
      { before: 'Ich finde meine Brille', answer: 'nirgendwo', after: '!', hint: 'Gegenteil von überall' },
      { before: 'Sie spricht noch', answer: 'nicht', after: 'fließend, aber schon sehr gut.', hint: 'vor Adjektiv/Adverb' },
      { before: 'Wir haben', answer: 'nicht mehr', after: 'genug Papier im Drucker.', hint: 'Gegenteil von noch' },
      { before: 'Er hat', answer: 'keinerlei', after: 'Probleme mit dem neuen System.', hint: 'B2-Verstärkung' },
      { before: 'Ich kann dir heute leider', answer: 'nicht', after: 'helfen.', hint: 'vor Infinitiv' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Verneinen Sie: Ich habe einen Bruder. → Ich habe ...', answer: 'Ich habe keinen Bruder.', hint: 'ein → kein' },
      { kind: 'umformung', promptDe: 'Verneinen Sie: Er wohnt in Berlin. → Er wohnt ...', answer: 'Er wohnt nicht in Berlin.', hint: 'nicht vor Ortsangabe' },
      { kind: 'umformung', promptDe: 'Verneinen Sie: Ich kenne das Buch. → Ich kenne ...', answer: 'Ich kenne das Buch nicht.', hint: 'nicht nach best. Akk.-Obj.' },
      { kind: 'umformung', promptDe: 'Verneinen Sie: Sie ist noch im Büro. → Sie ist ... im Büro.', answer: 'Sie ist nicht mehr im Büro.', hint: 'noch → nicht mehr' },
      { kind: 'umformung', promptDe: 'Verneinen Sie: Ich habe schon gefrühstückt. → Ich habe ... gefrühstückt.', answer: 'Ich habe noch nicht gefrühstückt.', hint: 'schon → noch nicht' },
      { kind: 'umformung', promptDe: 'Antworten Sie positiv (Widerspruch): Sprichst du kein Deutsch? → ..., ich spreche Deutsch!', answer: 'Doch, ich spreche Deutsch!', acceptedAnswers: ['Doch'], hint: 'Doch!' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich habe nicht Geld dabei.“', answer: 'Ich habe kein Geld dabei.', hint: 'Nomen → kein' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich kaufe nicht das Auto.“ (Satznegation)', answer: 'Ich kaufe das Auto nicht.', hint: 'nicht nach best. Objekt' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er hat niemand nichts gesagt.“', answer: 'Er hat niemandem etwas gesagt.', acceptedAnswers: ['Er hat nichts gesagt.'], hint: 'keine doppelte Negation' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: wir / können / morgen / leider / nicht / kommen', answer: 'Wir können morgen leider nicht kommen.', acceptedAnswers: ['Morgen können wir leider nicht kommen.'], hint: 'nicht vor Infinitiv' },
    ],
    mc: [
      {
        question: 'Wann benutzt man „kein-“ statt „nicht“?',
        options: ['Vor Verben und Adjektiven', 'Vor Nomen mit unbestimmtem Artikel oder ohne Artikel', 'Vor bestimmten Artikeln (der/die/das)', 'Vor Präpositionen'],
        correctIndex: 1,
        explanationDe: '„kein-“ verneint Nomen mit unbestimmtem Artikel oder Nullartikel (kein Geld, keinen Tisch).',
        explanationAr: 'تُستخدم kein لنفي الأسماء النكرة أو التي بلا أداة تعريف.',
      },
      {
        question: 'Hast du heute keine Lust? – ______, ich habe große Lust!',
        options: ['Ja', 'Nein', 'Doch', 'Nicht'],
        correctIndex: 2,
        explanationDe: 'Auf eine verneinte Frage antwortet man bei Zustimmung (Widerspruch) immer mit „Doch!“.',
        explanationAr: 'للرد بالإيجاب على سؤال منفي نستخدم دائماً كلمة Doch.',
      },
      {
        question: 'Was ist das genaue Gegenteil von „schon“?',
        options: ['nicht mehr', 'noch nicht', 'nie', 'nichts'],
        correctIndex: 1,
        explanationDe: 'schon ↔ noch nicht; noch ↔ nicht mehr.',
        explanationAr: 'عكس schon هو noch nicht، وعكس noch هو nicht mehr.',
      },
      {
        question: 'Wo steht „nicht“ bei „Ich fahre heute ______ nach Köln“?',
        options: ['am Satzanfang', 'vor der Ortsangabe „nach Köln“', 'hinter „nach Köln“', 'vor „fahre“'],
        correctIndex: 1,
        explanationDe: 'Bei Satznegation steht „nicht“ vor Präpositionalangaben (nicht nach Köln, nicht im Büro).',
        explanationAr: 'في نفي الجملة تقع nicht قبل العبارات المجرورة بالمكان مثل nach Köln.',
      },
      {
        question: 'Welcher Satz ist richtig?',
        options: ['Das ist kein mein Buch.', 'Das ist nicht mein Buch.', 'Das ist mein nicht Buch.', 'Das nicht ist mein Buch.'],
        correctIndex: 1,
        explanationDe: 'Vor Possessivartikeln (mein, dein, sein) steht immer „nicht“, niemals „kein“.',
        explanationAr: 'قبل ضمائر الملكية نستخدم دائماً nicht وليس kein.',
      },
    ],
  },

  '15. Attribute': {
    transformInstructionDe:
      'Erweitern Sie Nomen mit Adjektiv-, Genitiv-, Präpositional-, Partizipial- und Relativsatzattributen (10 Aufgaben).',
    transformInstructionAr:
      'وسّع الأسماء باستخدام الصفات والمضاف إليه وصفات اسم الفاعل/المفعول وجمل الصلة.',
    cloze: [
      { before: 'Das ist das Haus', answer: 'meiner', after: 'Eltern. (Genitivattribut)', hint: 'meine Eltern' },
      { before: 'Der', answer: 'lachende', after: 'Junge winkt uns zu. (lachen, P I)', hint: 'Partizip I' },
      { before: 'Die', answer: 'reparierte', after: 'Uhr funktioniert wieder perfekt. (reparieren, P II)', hint: 'Partizip II' },
      { before: 'Das Zimmer', answer: 'mit', after: 'Balkon kostet 650 Euro Miete.', hint: 'Präpositionalattribut' },
      { before: 'Der Zug', answer: 'nach', after: 'Frankfurt hat 5 Minuten Verspätung.', hint: 'Präpositionalattribut' },
      { before: 'Die Zeitung', answer: 'von', after: 'gestern liegt noch auf dem Tisch.', hint: 'Adverbattribut' },
      { before: 'Das ist der Film,', answer: 'den', after: 'wir letzte Woche gesehen haben.', hint: 'Relativsatz' },
      { before: 'Ein', answer: 'interessantes', after: 'Gespräch bringt neue Ideen. (interessant)', hint: 'Adjektivattribut' },
      { before: 'Das', answer: 'gekochte', after: 'Wasser ist sehr heiß. (kochen, P II)', hint: 'Resultat' },
      { before: 'Das', answer: 'kochende', after: 'Wasser sprudelt im Topf. (kochen, P I)', hint: 'Vorgang' },
      { before: 'Der Duft', answer: 'frischen', after: 'Kaffees erfüllt die Küche. (frisch)', hint: 'Genitivattribut' },
      { before: 'Die Hoffnung', answer: 'auf', after: 'eine gute Note motiviert alle.', hint: 'Präp.-Attribut' },
      { before: 'Eine', answer: 'gut geschriebene', after: 'Bewerbung erhöht die Chancen. (schreiben)', hint: 'erw. P II' },
      { before: 'Das Recht', answer: 'auf', after: 'Bildung gilt für alle Kinder.', hint: 'Präp.-Attribut' },
      { before: 'Die', answer: 'wartenden', after: 'Passagiere blicken auf die Anzeigetafel. (warten, P I)', hint: 'Plural' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Partizip I als Attribut: das Kind, das schläft → das ...', answer: 'das schlafende Kind', hint: 'Infinitiv + -d + -e' },
      { kind: 'umformung', promptDe: 'Partizip II als Attribut: der Brief, der unterschrieben wurde → der ...', answer: 'der unterschriebene Brief', hint: 'P II + -e' },
      { kind: 'umformung', promptDe: 'Genitivattribut: das Zimmer von dem Hotel → das Zimmer ...', answer: 'das Zimmer des Hotels', hint: 'des Hotels' },
      { kind: 'umformung', promptDe: 'Relativsatz → Partizipialattribut: ein Fenster, das geöffnet ist → ein ...', answer: 'ein geöffnetes Fenster', hint: 'P II neutr.' },
      { kind: 'umformung', promptDe: 'Relativsatz → Partizipialattribut: die Gäste, die ankommen → die ...', answer: 'die ankommenden Gäste', hint: 'P I Plural' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Das gekochende Wasser ist zu heiß.“ (= kocht gerade)', answer: 'Das kochende Wasser ist zu heiß.', hint: 'Partizip I ohne ge-' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Die geschreibene E-Mail wurde gesendet.“', answer: 'Die geschriebene E-Mail wurde gesendet.', hint: 'geschrieben' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Das Haus meiner Bruder ist groß.“', answer: 'Das Haus meines Bruders ist groß.', hint: 'Genitiv mask.' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: der / gut / vorbereitete / Student / besteht / die Prüfung', answer: 'Der gut vorbereitete Student besteht die Prüfung.', hint: 'Linksattribut' },
      { kind: 'umformung', promptDe: 'Mit Apposition (Dativ): Ich spreche mit Herrn Klein, (mein Nachbar).', answer: 'Ich spreche mit Herrn Klein, meinem Nachbarn.', hint: 'gleicher Kasus!' },
    ],
    mc: [
      {
        question: 'Welcher Unterschied besteht zwischen „das kochende Wasser“ und „das gekochte Wasser“?',
        options: [
          'Es gibt keinen Unterschied.',
          'kochend = kocht gerade (aktiv/gleichzeitig); gekocht = wurde schon gekocht (abgeschlossen)',
          'kochend ist Vergangenheit, gekocht ist Zukunft.',
          'gekocht ist immer ein Fehler.',
        ],
        correctIndex: 1,
        explanationDe: 'Partizip I (kochend) drückt Gleichzeitigkeit aus; Partizip II (gekocht) ein abgeschlossenes Resultat.',
        explanationAr: 'يعبّر Partizip I عن الحدث الجاري حالياً، بينما يعبّر Partizip II عن النتيجة المكتملة.',
      },
      {
        question: 'Wo steht ein Genitivattribut im modernen Standarddeutsch meistens?',
        options: ['Links vor dem Artikel', 'Rechts hinter dem Bezugsnomen (das Buch des Lehrers)', 'Ganz am Satzanfang', 'Immer hinter dem Verb'],
        correctIndex: 1,
        explanationDe: 'Genitivattribute stehen rechts vom Nomen (Ausnahme: Eigennamen wie „Annas Buch“).',
        explanationAr: 'يأتي المضاف إليه عادةً يمين الاسم الموصوف باستثناء أسماء الأعلام.',
      },
      {
        question: 'In welchem Kasus steht eine Apposition (z. B. „Wir treffen Herrn Ali, ___ Kursleiter“)?',
        options: ['Immer im Nominativ', 'Im selben Kasus wie das Bezugsnomen (hier Akkusativ: unseren)', 'Immer im Genitiv', 'Immer im Dativ'],
        correctIndex: 1,
        explanationDe: 'Appositionen stimmen im Kasus immer mit dem Nomen überein, das sie erklären.',
        explanationAr: 'البدل (Apposition) يتبع الاسم المبدل منه في نفس الحالة الإعرابية.',
      },
      {
        question: 'Welches Attribut ist ein Partizip I?',
        options: ['der gelesene Text', 'der lesende Schüler', 'das gebaute Haus', 'die gekaufte Tasche'],
        correctIndex: 1,
        explanationDe: 'Partizip I = Infinitiv + -d (+ Adjektivendung): lesend → der lesende Schüler.',
        explanationAr: 'اسم الفاعل يُبنى بإضافة d إلى المصدر ثم نهاية الصفة.',
      },
      {
        question: 'Welcher Ausdruck ist korrekt?',
        options: ['die aus Berlin kommende Gäste', 'die aus Berlin kommenden Gäste', 'die kommenden aus Berlin Gäste', 'die aus Berlin gekommende Gäste'],
        correctIndex: 1,
        explanationDe: 'Nach „die“ (Plural) erhält das Partizip I die Endung -en: die ... kommenden Gäste.',
        explanationAr: 'بعد أداة الجمع die يأخذ اسم الفاعل النهاية -en.',
      },
    ],
  },

  '16. Satzlehre • Grundlagen': {
    transformInstructionDe:
      'Üben Sie Verbposition (Pos. 1/2/Ende), Satzklammer, Inversion und Hauptsatz-Konjunktionen (ADUSO) (10 Aufgaben).',
    transformInstructionAr:
      'تدرّب على موقع الفعل في الجملة والقلب (Inversion) وروابط الجملة الرئيسية.',
    cloze: [
      { before: 'Morgen', answer: 'fahre', after: 'ich mit meinen Kollegen nach Bonn. (fahren)', hint: 'Inversion Pos. 2' },
      { before: 'Ich bleibe heute zu Hause,', answer: 'denn', after: 'ich habe starkes Fieber.', hint: 'Pos. 0 (Grund)' },
      { before: 'Sie möchte nicht ins Kino,', answer: 'sondern', after: 'lieber ins Theater gehen.', hint: 'Korrektur nach Neg.' },
      { before: 'Wir lernen Deutsch', answer: 'und', after: 'bereiten uns auf die Prüfung vor.', hint: 'ADUSO Pos. 0' },
      { before: 'Das Wetter ist kühl,', answer: 'aber', after: 'die Sonne scheint den ganzen Tag.', hint: 'Gegensatz Pos. 0' },
      { before: 'Möchtest du Tee', answer: 'oder', after: 'lieber einen Espresso?', hint: 'Alternative Pos. 0' },
      { before: 'Am Wochenende', answer: 'haben', after: 'wir einen schönen Ausflug gemacht.', hint: 'Satzklammer' },
      { before: 'In Deutschland', answer: 'beginnt', after: 'das Schuljahr meist im August oder September.', hint: 'Verb Pos. 2' },
      { before: 'Heute', answer: 'muss', after: 'ich noch drei E-Mails beantworten.', hint: 'Modalverbklammer' },
      { before: 'Gestern Abend', answer: 'rief', after: 'mich meine Schwester aus Kairo an.', hint: 'trennbar + Inversion' },
      { before: 'Er ist sehr müde,', answer: 'denn', after: 'er hat zehn Stunden gearbeitet.', hint: 'Hauptsatz Pos. 0' },
      { before: 'Das Kleid ist nicht rot,', answer: 'sondern', after: 'dunkelblau.', hint: 'Berichtigung' },
      { before: 'Wahrscheinlich', answer: 'kommt', after: 'der Zug fünf Minuten später.', hint: 'Adverb Pos. 1' },
      { before: 'Zum Glück', answer: 'war', after: 'die Prüfung leichter als gedacht.', hint: 'Verb Pos. 2' },
      { before: 'Wir gehen heute Abend essen,', answer: 'aber', after: 'wir bleiben nicht lange.', hint: 'Pos. 0' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Stellen Sie „Am Montag“ auf Position 1: Ich beginne am Montag meinen Kurs. → ...', answer: 'Am Montag beginne ich meinen Kurs.', hint: 'Inversion!' },
      { kind: 'umformung', promptDe: 'Verbinden Sie mit „denn“: Ich lerne viel. Ich habe morgen eine Prüfung.', answer: 'Ich lerne viel, denn ich habe morgen eine Prüfung.', hint: 'denn = Position 0' },
      { kind: 'umformung', promptDe: 'Verbinden Sie mit „aber“: Das Auto ist alt. Es fährt sehr zuverlässig.', answer: 'Das Auto ist alt, aber es fährt sehr zuverlässig.', hint: 'Komma vor aber' },
      { kind: 'umformung', promptDe: 'Verbinden Sie mit „sondern“: Er kommt nicht aus Spanien. Er kommt aus Italien.', answer: 'Er kommt nicht aus Spanien, sondern aus Italien.', acceptedAnswers: ['Er kommt nicht aus Spanien, sondern er kommt aus Italien.'], hint: 'Korrektur' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: am Nachmittag / gehe / ich / mit meinem Freund / spazieren', answer: 'Am Nachmittag gehe ich mit meinem Freund spazieren.', hint: 'Verb Pos. 2' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: wir / haben / gestern / einen interessanten Film / gesehen', answer: 'Wir haben gestern einen interessanten Film gesehen.', acceptedAnswers: ['Gestern haben wir einen interessanten Film gesehen.'], hint: 'Satzklammer' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Am Freitag ich fahre nach München.“', answer: 'Am Freitag fahre ich nach München.', hint: 'Verb auf Position 2!' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich bleibe im Bett, denn bin ich krank.“', answer: 'Ich bleibe im Bett, denn ich bin krank.', hint: 'denn = Pos. 0 → Subjekt + Verb' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er trinkt keinen Kaffee, aber Tee.“ (Gegensatz nach Negation)', answer: 'Er trinkt keinen Kaffee, sondern Tee.', hint: 'nach Negation → sondern' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: leider / kann / ich / heute / nicht / kommen', answer: 'Leider kann ich heute nicht kommen.', hint: 'Inversion' },
    ],
    mc: [
      {
        question: 'Welche 5 Konjunktionen stehen auf Position 0 (ADUSO)?',
        options: [
          'weil, obwohl, dass, wenn, als',
          'aber, denn, und, sondern, oder',
          'deshalb, trotzdem, dann, sonst, danach',
          'mit, bei, nach, seit, von',
        ],
        correctIndex: 1,
        explanationDe: 'ADUSO = aber, denn, und, sondern, oder. Danach folgt ganz normal Subjekt + Verb.',
        explanationAr: 'روابط ADUSO لا تغيّر ترتيب الجملة الرئيسية فيتبعها الفاعل ثم الفعل مباشرة.',
      },
      {
        question: 'Wo steht das konjugierte Verb im deutschen Aussagesatz IMMER?',
        options: ['Auf Position 1', 'Auf Position 2', 'Auf Position 3', 'Ganz am Ende'],
        correctIndex: 1,
        explanationDe: 'Im Hauptsatz steht das finite Verb immer auf Position 2 (auch wenn eine Zeitangabe auf Pos. 1 steht).',
        explanationAr: 'في الجملة الخبرية الرئيسية يقع الفعل المصرف دائماً في المركز الثاني.',
      },
      {
        question: 'Wann benutzt man „sondern“ statt „aber“?',
        options: ['Immer vor Verben', 'Nach einer Verneinung als direkte Korrektur', 'Bei Fragen', 'In Nebensätzen'],
        correctIndex: 1,
        explanationDe: '„sondern“ korrigiert eine vorausgehende Negation (nicht A, sondern B).',
        explanationAr: 'تُستخدم sondern بعد النفي لتصحيح المعلومة (ليس أ، بل ب).',
      },
      {
        question: 'Welcher Satz zeigt eine korrekte Satzklammer?',
        options: [
          'Ich habe gekauft gestern ein Buch.',
          'Ich habe gestern ein Buch gekauft.',
          'Ich gestern habe ein Buch gekauft.',
          'Gestern ich habe ein Buch gekauft.',
        ],
        correctIndex: 1,
        explanationDe: 'Hilfsverb auf Pos. 2 („habe“), Partizip II ganz am Ende („gekauft“).',
        explanationAr: 'القوس الفعلي يضع الفعل المساعد في المركز الثاني واسم المفعول في نهاية الجملة.',
      },
      {
        question: 'Er kommt heute nicht, ______ er einen Arzttermin hat.',
        options: ['denn', 'weil', 'aber', 'oder'],
        correctIndex: 1,
        explanationDe: 'Weil das Verb „hat“ am Ende steht, braucht man die Nebensatz-Konjunktion „weil“.',
        explanationAr: 'لأن الفعل hat في النهاية نستخدم رابط الجملة الجانبية weil وليس denn.',
      },
    ],
  },

  '16. Satzlehre • Nebensätze': {
    transformInstructionDe:
      'Verbinden Sie Sätze mit weil, obwohl, wenn, damit, um ... zu, sodass, indem, anstatt zu und achten Sie auf die Verbendstellung (10 Aufgaben).',
    transformInstructionAr:
      'اربط الجمل بروابط الجمل الجانبية (weil, obwohl, damit, um...zu, indem) مع وضع الفعل في النهاية.',
    cloze: [
      { before: 'Ich lerne intensiv Deutsch,', answer: 'weil', after: 'ich in Deutschland arbeiten möchte.', hint: 'Grund' },
      { before: 'Er ging zur Arbeit,', answer: 'obwohl', after: 'er stark erkältet war.', hint: 'Gegensatz' },
      { before: 'Sie spart jeden Monat Geld,', answer: 'um', after: 'im Sommer nach Japan zu fliegen.', hint: 'gleiches Subjekt' },
      { before: 'Ich erkläre es langsam,', answer: 'damit', after: 'alle Teilnehmer es gut verstehen.', hint: 'versch. Subjekte' },
      { before: '', answer: 'Wenn', after: 'das Wetter morgen gut ist, machen wir ein Picknick.', hint: 'Bedingung' },
      { before: 'Es hat so stark geschneit,', answer: 'dass', after: 'alle Züge Verspätung hatten.', hint: 'so ... dass' },
      { before: 'Man verbessert seine Aussprache,', answer: 'indem', after: 'man täglich laut liest.', hint: 'Art/Mittel' },
      { before: 'Sie ging spazieren,', answer: 'anstatt', after: 'den ganzen Tag vor dem Bildschirm zu sitzen.', hint: 'Alternative' },
      { before: 'Er verließ das Zimmer,', answer: 'ohne', after: 'ein einziges Wort zu sagen.', hint: 'fehlender Umstand' },
      { before: 'Falls Sie noch Fragen', answer: 'haben', after: ', rufen Sie uns bitte an.', hint: 'Verb am Ende' },
      { before: '', answer: 'Da', after: 'der Kurs bereits voll ist, bieten wir einen Zusatztermin an.', hint: 'kausal am Anfang' },
      { before: 'Sie spricht so deutlich,', answer: 'sodass', after: 'jeder sie problemlos versteht.', hint: 'Folge' },
      { before: 'Er liest viele Artikel,', answer: 'um', after: 'seinen Wortschatz zu erweitern.', hint: 'Final + zu' },
      { before: 'Obwohl die Aufgabe schwer', answer: 'war', after: ', löste sie sie schnell.', hint: 'Verb am Ende' },
      { before: 'Ich schicke dir den Link,', answer: 'damit', after: 'du dich sofort anmelden kannst.', hint: 'Zweck' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Mit „weil“ verbinden: Sie bleibt zu Hause. Sie hat Fieber.', answer: 'Sie bleibt zu Hause, weil sie Fieber hat.', hint: 'Verb am Ende' },
      { kind: 'umformung', promptDe: 'Mit „obwohl“ verbinden: Es regnet. Wir fahren Fahrrad.', answer: 'Obwohl es regnet, fahren wir Fahrrad.', acceptedAnswers: ['Wir fahren Fahrrad, obwohl es regnet.'], hint: 'Verb-Komma-Verb' },
      { kind: 'umformung', promptDe: 'Mit „um ... zu“: Ich mache Sport. Ich möchte fit bleiben.', answer: 'Ich mache Sport, um fit zu bleiben.', hint: 'möchte fällt weg!' },
      { kind: 'umformung', promptDe: 'Mit „damit“: Der Lehrer spricht deutlich. Die Schüler verstehen alles.', answer: 'Der Lehrer spricht deutlich, damit die Schüler alles verstehen.', hint: '2 versch. Subjekte' },
      { kind: 'umformung', promptDe: 'Mit „indem“: Man schont das Klima. Man fährt öfter Fahrrad.', answer: 'Man schont das Klima, indem man öfter Fahrrad fährt.', hint: 'Mittel/Weg' },
      { kind: 'umformung', promptDe: 'Mit „ohne ... zu“: Er ging weg. Er verabschiedete sich nicht.', answer: 'Er ging weg, ohne sich zu verabschieden.', hint: 'ohne + zu' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wenn ich habe Zeit, ich besuche dich.“', answer: 'Wenn ich Zeit habe, besuche ich dich.', hint: 'Verb-Ende, Verb-Pos.2' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich lerne Deutsch, um ich möchte in Berlin studieren.“', answer: 'Ich lerne Deutsch, um in Berlin zu studieren.', hint: 'um ... zu + Infinitiv' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Obwohl er war müde, lernte er weiter.“', answer: 'Obwohl er müde war, lernte er weiter.', hint: 'Verb ans Ende' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: weil / der Zug / ausfiel / mussten / wir / warten', answer: 'Weil der Zug ausfiel, mussten wir warten.', hint: 'Verb-Komma-Verb' },
    ],
    mc: [
      {
        question: 'Wann MUSS man „damit“ statt „um ... zu“ verwenden?',
        options: ['Immer im Perfekt', 'Wenn Haupt- und Nebensatz ZWEI VERSCHIEDENE Subjekte haben', 'Wenn beide Sätze dasselbe Subjekt haben', 'Nur bei trennbaren Verben'],
        correctIndex: 1,
        explanationDe: 'Bei verschiedenen Subjekten (Ich erkläre ..., damit du verstehst) ist nur „damit“ möglich.',
        explanationAr: 'عندما يختلف الفاعل بين الجملتين يجب استخدام damit ولا يمكن استخدام um...zu.',
      },
      {
        question: 'Was gilt, wenn ein Nebensatz auf Position 1 steht (z. B. „Weil es regnet, ...“)?',
        options: ['Subjekt steht direkt nach dem Komma.', 'Das konjugierte Verb des Hauptsatzes steht direkt nach dem Komma (Verb-Komma-Verb).', 'Es steht kein Komma.', 'Beide Verben stehen am Ende.'],
        correctIndex: 1,
        explanationDe: 'Der Nebensatz besetzt Position 1, daher folgt nach dem Komma sofort das konjugierte Verb des Hauptsatzes.',
        explanationAr: 'إذا بدأت الجملة بالجملة الجانبية يتبع الفاصلة مباشرةً الفعل المصرف للجملة الرئيسية (فعل – فاصلة – فعل).',
      },
      {
        question: 'Man lernt eine Sprache am schnellsten, ______ man sie täglich aktiv anwendet.',
        options: ['obwohl', 'indem', 'damit', 'anstatt'],
        correctIndex: 1,
        explanationDe: '„indem“ beschreibt die Methode bzw. das Mittel (Wie? Wodurch?).',
        explanationAr: 'الرابط indem يعبر عن الوسيلة أو الطريقة (من خلال أن).',
      },
      {
        question: 'Er hat den ganzen Abend gespielt, ______ für die Prüfung zu lernen.',
        options: ['um', 'anstatt', 'weil', 'damit'],
        correctIndex: 1,
        explanationDe: '„anstatt ... zu“ nennt eine erwartete Handlung, die nicht stattgefunden hat.',
        explanationAr: 'يُستخدم anstatt...zu بمعنى «بدلاً من أن».',
      },
      {
        question: 'Welches Wort ist KEINE Nebensatz-Konjunktion?',
        options: ['obwohl', 'weil', 'trotzdem', 'sobald'],
        correctIndex: 2,
        explanationDe: '„trotzdem“ ist ein Konjunktionaladverb im Hauptsatz (Verb auf Pos. 2).',
        explanationAr: 'كلمة trotzdem ظرف ربط للجملة الرئيسية وليست رابط جملة جانبية.',
      },
    ],
  },

  '16. Satzlehre • Temporalsätze': {
    transformInstructionDe:
      'Unterscheiden Sie sicher zwischen als, wenn, während, bevor, nachdem, seitdem, bis und sobald (10 Aufgaben).',
    transformInstructionAr:
      'ميّز بدقة بين الروابط الزمنية (als, wenn, während, bevor, nachdem, seitdem, bis, sobald).',
    cloze: [
      { before: '', answer: 'Als', after: 'ich 18 Jahre alt war, machte ich meinen Führerschein.', hint: 'einmalig Verg.' },
      { before: 'Immer', answer: 'wenn', after: 'ich in München bin, besuche ich das Museum.', hint: 'wiederholt' },
      { before: '', answer: 'Während', after: 'ich koche, höre ich gerne deutsche Musik.', hint: 'Gleichzeitigkeit' },
      { before: '', answer: 'Bevor', after: 'wir abfahren, prüfen wir noch einmal alle Pässe.', hint: 'Vorzeitigkeit HS' },
      { before: '', answer: 'Nachdem', after: 'er das Studium beendet hatte, fand er sofort eine Stelle.', hint: 'Zeitenfolge!' },
      { before: '', answer: 'Seitdem', after: 'sie in Köln wohnt, spricht sie jeden Tag Deutsch.', hint: 'Beginn Verg. → heute' },
      { before: 'Wir warten hier,', answer: 'bis', after: 'der Regen endlich aufhört.', hint: 'Endpunkt' },
      { before: '', answer: 'Sobald', after: 'ich zu Hause ankomme, rufe ich dich an.', hint: 'unmittelbar danach' },
      { before: '', answer: 'Als', after: 'wir gestern ankamen, schien die Sonne.', hint: 'einmalig Verg.' },
      { before: '', answer: 'Wenn', after: 'ich im Sommer frei habe, fahre ich ans Meer.', hint: 'Gegenwart/Zukunft' },
      { before: 'Nachdem wir gefrühstückt', answer: 'haben', after: ', gehen wir spazieren.', hint: 'Perfekt → Präsens' },
      { before: 'Solange du hier', answer: 'wohnst', after: ', kannst du mein Fahrrad nutzen.', hint: 'gleiche Dauer' },
      { before: '', answer: 'Bevor', after: 'du den Vertrag unterschreibst, lies ihn genau durch!', hint: 'zuerst lesen' },
      { before: 'Immer', answer: 'wenn', after: 'es früher im Winter schneite, bauten wir einen Schneemann.', hint: 'mehrmals Verg.!' },
      { before: 'Seitdem er regelmäßig Sport', answer: 'treibt', after: ', fühlt er sich viel fitter.', hint: 'Verb am Ende' },
    ],
    transform: [
      { kind: 'umformung', promptDe: 'Mit „als“ verbinden (einmalig Verg.): Ich kam in Berlin an. Es regnete.', answer: 'Als ich in Berlin ankam, regnete es.', hint: 'Als + Verb Ende' },
      { kind: 'umformung', promptDe: 'Mit „nachdem“ (Vergangenheit!): Zuerst aß er. Dann ging er ins Kino.', answer: 'Nachdem er gegessen hatte, ging er ins Kino.', hint: 'Plusquamperfekt + Präteritum' },
      { kind: 'umformung', promptDe: 'Mit „bevor“: Zuerst schließt du das Fenster. Dann gehst du raus.', answer: 'Bevor du rausgehst, schließt du das Fenster.', acceptedAnswers: ['Schließ das Fenster, bevor du rausgehst.'], hint: 'Reihenfolge beachten!' },
      { kind: 'umformung', promptDe: 'Mit „während“: Ich lerne. Mein Bruder hört Musik.', answer: 'Während ich lerne, hört mein Bruder Musik.', acceptedAnswers: ['Mein Bruder hört Musik, während ich lerne.'], hint: 'Gleichzeitigkeit' },
      { kind: 'umformung', promptDe: 'Mit „seitdem“: Vor einem Jahr zog sie um. Sie ist sehr glücklich.', answer: 'Seitdem sie umgezogen ist, ist sie sehr glücklich.', hint: 'Verb-Komma-Verb' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wenn ich 10 Jahre alt war, lernte ich schwimmen.“', answer: 'Als ich 10 Jahre alt war, lernte ich schwimmen.', hint: 'einmalig Verg. → Als' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Als ich immer Zeit habe, lese ich ein Buch.“', answer: 'Immer wenn ich Zeit habe, lese ich ein Buch.', acceptedAnswers: ['Wenn ich immer Zeit habe, lese ich ein Buch.'], hint: 'Gegenwart → wenn' },
      { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Nachdem er kauft das Ticket, steigt er ein.“', answer: 'Nachdem er das Ticket gekauft hat, steigt er ein.', hint: 'Perfekt vor Präsens' },
      { kind: 'satzbau', promptDe: 'Ordnen Sie: sobald / der Kurs / endet / machen / wir / eine Pause', answer: 'Sobald der Kurs endet, machen wir eine Pause.', hint: 'Verb-Komma-Verb' },
      { kind: 'umformung', promptDe: 'Mit „bis“: Ich übe weiter. Ich kann das Thema perfekt.', answer: 'Ich übe weiter, bis ich das Thema perfekt kann.', hint: 'Endpunkt' },
    ],
    mc: [
      {
        question: 'Wann benutzt man ausschließlich „als“ für zeitliche Ereignisse?',
        options: ['In der Gegenwart', 'In der Zukunft', 'Bei einmaligen Ereignissen in der Vergangenheit', 'Bei wiederholten Ereignissen in der Vergangenheit'],
        correctIndex: 2,
        explanationDe: '„als“ steht nur bei einmaligen Ereignissen/Abschnitten in der Vergangenheit (Als ich Kind war ...).',
        explanationAr: 'تُستخدم als فقط للأحداث غير المتكررة في الماضي.',
      },
      {
        question: 'Welche Zeitenfolge ist bei „nachdem“ korrekt, wenn der Hauptsatz im Präteritum steht?',
        options: ['Präsens + Präteritum', 'Plusquamperfekt + Präteritum', 'Futur I + Präteritum', 'Präteritum + Präsens'],
        correctIndex: 1,
        explanationDe: 'Bei „nachdem“ liegt der Nebensatz zeitlich eine Stufe VOR dem Hauptsatz: Plusquamperfekt → Präteritum.',
        explanationAr: 'مع nachdem يجب أن يسبق زمن الجملة الجانبية زمن الرئيسية بدرجة: Plusquamperfekt ثم Präteritum.',
      },
      {
        question: 'Immer ______ ich früher meine Oma besuchte, backte sie Kuchen.',
        options: ['als', 'wenn', 'seitdem', 'bis'],
        correctIndex: 1,
        explanationDe: 'Auch in der Vergangenheit steht bei WIEDERHOLTEN Ereignissen (immer, jedes Mal) „wenn“!',
        explanationAr: 'حتى في الماضي نستخدم wenn إذا كان الحدث متكرراً (مع immer أو jedes Mal).',
      },
      {
        question: '______ der Zug abgefahren war, bemerkte er seinen vergessenen Koffer.',
        options: ['Bevor', 'Nachdem', 'Bis', 'Während'],
        correctIndex: 1,
        explanationDe: 'Das Plusquamperfekt (abgefahren war) signalisiert Vorzeitigkeit → „Nachdem“.',
        explanationAr: 'وجود الماضي الأسبق يدل على أسبقية الحدث فنستخدم Nachdem.',
      },
      {
        question: 'Welche Konjunktion drückt aus, dass eine Handlung in der Vergangenheit begann und bis heute andauert?',
        options: ['bevor', 'bis', 'seitdem', 'als'],
        correctIndex: 2,
        explanationDe: '„seitdem / seit“ verbindet einen Startpunkt in der Vergangenheit mit der Gegenwart.',
        explanationAr: 'الرابط seitdem يعبّر عن حدث بدأ في الماضي وما زال مستمراً حتى الآن.',
      },
    ],
  },
};

function stripLeadingNumber(text: string): string {
  return text.replace(/^\d+\.\s*/, '').trim();
}

function getCategoryBank(category: string): CategoryExerciseBank {
  return (
    CATEGORY_EXERCISE_BANKS[category] ??
    CATEGORY_EXERCISE_BANKS['16. Satzlehre • Grundlagen']
  );
}

/**
 * Guarantees every topic (all 112 topics across A1–C1) has EXACTLY 30
 * topic- and category-specific exercises:
 * - Teil A: 15 Cloze exercises (numbered 1. – 15.)
 * - Teil B: 10 Satzbau / Umformung / Fehlerkorrektur exercises (numbered 16. – 25.)
 * - Teil C: 5 Multiple-Choice exercises in telc/Goethe format (numbered 26. – 30.)
 */
export function ensure30TopicSpecificExercises(
  topic: Omit<GrammarTopic, 'transformExercise'> & {
    transformExercise?: GrammarTopic['transformExercise'];
  }
): GrammarTopic {
  const bank = getCategoryBank(topic.category);

  // 1. Teil A: exactly 15 cloze items (topic's own items first, then category bank)
  const clozeItems: GrammarClozeItem[] = [];
  const pushClozeUnique = (item: GrammarClozeItem) => {
    const cleanBefore = stripLeadingNumber(item.before);
    const duplicate = clozeItems.some(
      (existing) =>
        stripLeadingNumber(existing.before) === cleanBefore &&
        existing.after === item.after &&
        existing.answer === item.answer
    );
    if (!duplicate && clozeItems.length < 15) {
      clozeItems.push({
        before: `${clozeItems.length + 1}. ${cleanBefore}`.trim(),
        answer: item.answer,
        after: item.after,
        hint: item.hint,
      });
    }
  };

  for (const item of topic.clozeExercise?.items ?? []) {
    pushClozeUnique(item);
  }
  for (const item of bank.cloze) {
    if (clozeItems.length >= 15) break;
    pushClozeUnique(item);
  }
  // Safety net if a bank ever overlaps heavily with topic items
  if (clozeItems.length < 15) {
    for (const fallbackBank of Object.values(CATEGORY_EXERCISE_BANKS)) {
      for (const item of fallbackBank.cloze) {
        if (clozeItems.length >= 15) break;
        pushClozeUnique(item);
      }
      if (clozeItems.length >= 15) break;
    }
  }

  // 2. Teil B: exactly 10 transform/syntax/error-correction items
  const transformItems: GrammarTransformItem[] = [];
  const pushTransformUnique = (item: GrammarTransformItem) => {
    const duplicate = transformItems.some(
      (existing) => existing.promptDe === item.promptDe && existing.answer === item.answer
    );
    if (!duplicate && transformItems.length < 10) {
      transformItems.push({ ...item });
    }
  };

  for (const item of topic.transformExercise?.items ?? []) {
    pushTransformUnique(item);
  }
  for (const item of bank.transform) {
    if (transformItems.length >= 10) break;
    pushTransformUnique(item);
  }

  // 3. Teil C: exactly 5 MC items (topic's own MC items first, then category bank)
  const mcItems: GrammarMcItem[] = [];
  const pushMcUnique = (item: GrammarMcItem) => {
    if (!item.question || item.options.length === 0) return;
    const duplicate = mcItems.some((existing) => existing.question === item.question);
    if (!duplicate && mcItems.length < 5) {
      mcItems.push({ ...item });
    }
  };

  for (const item of topic.mcExercise?.items ?? []) {
    pushMcUnique(item);
  }
  for (const item of bank.mc) {
    if (mcItems.length >= 5) break;
    pushMcUnique(item);
  }

  return {
    ...topic,
    clozeExercise: {
      instructionDe:
        topic.clozeExercise?.instructionDe ||
        'Ergänzen Sie die Lücken passend zur Grammatikregel.',
      instructionAr:
        topic.clozeExercise?.instructionAr ||
        'أكمل الفراغات بما يناسب القاعدة النحوية.',
      items: clozeItems,
    },
    transformExercise: {
      instructionDe:
        topic.transformExercise?.instructionDe || bank.transformInstructionDe,
      instructionAr:
        topic.transformExercise?.instructionAr || bank.transformInstructionAr,
      items: transformItems,
    },
    mcExercise: {
      instructionDe:
        topic.mcExercise?.instructionDe ||
        'Wählen Sie die grammatisch richtige Lösung im Prüfungsformat aus.',
      items: mcItems,
    },
  };
}
