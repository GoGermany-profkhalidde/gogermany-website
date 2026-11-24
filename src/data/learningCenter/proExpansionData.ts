import type {
  GrammarTopic,
  LearningCenterLevel,
  QuizQuestion,
  VocabEntry,
} from '../../types/learningCenter';

export interface PlacementQuestion {
  id: string;
  level: LearningCenterLevel;
  skill: 'Grammatik' | 'Wortschatz' | 'Satzbau' | 'Prüfungsdeutsch';
  promptDe: string;
  promptAr: string;
  options: string[];
  correctAnswer: string;
  explanationDe: string;
  explanationAr: string;
}

export interface SentenceBuilderDrill {
  id: string;
  level: LearningCenterLevel;
  grammarFocusDe: string;
  grammarFocusAr: string;
  hintDe: string;
  hintAr: string;
  tokens: string[];
  translationAr: string;
  explanationDe: string;
  explanationAr: string;
}

export interface VerbDrillItem {
  id: string;
  level: LearningCenterLevel;
  infinitive: string;
  meaningAr: string;
  tenseLabelDe: string;
  pronoun: string;
  promptSentence: string;
  options: string[];
  correctAnswer: string;
  prepositionNote?: string;
  explanationDe: string;
  explanationAr: string;
}

/**
 * 18 zusätzliche prüfungsrelevante Grammatikthemen (A1–C1),
 * sodass Lernende den vollständigen GER-Lehrplan A1–C2 abdecken.
 */
export const PRO_GRAMMAR_TOPICS: GrammarTopic[] = [
  /* ============================== A1 ============================== */
  {
    id: 'gr-a1-modalverben',
    level: 'A1',
    titleDe: 'Modalverben (können, müssen, wollen, dürfen, sollen, möchten)',
    titleAr: 'الأفعال المساعدة في الألمانية (können, müssen, wollen, dürfen, sollen, möchten)',
    difficulty: 'leicht',
    summaryDe: 'Position 2 für das Modalverb, Infinitiv ganz am Satzende (Satzklammer).',
    summaryAr: 'الفعل المساعد في الموقع 2 والمصدر دائماً في نهاية الجملة (القوس الجملي).',
    explanationDe:
      'Modalverben drücken Fähigkeit (können), Notwendigkeit (müssen), Wunsch (wollen/möchten), Erlaubnis (dürfen) oder Rat/Auftrag (sollen) aus. Besonderheit im Präsens: Bei ich und er/sie/es gibt es keine Endung (-e/-t) und oft einen Vokalwechsel.',
    explanationAr:
      'تُعبّر الأفعال المساعدة عن القدرة أو الضرورة أو الرغبة أو الإذن أو النصيحة. المهم جداً: مع الضمير ich و er/sie/es لا نضيف النهاية المعتادة، والفعل الرئيسي يذهب إلى آخر الجملة في صيغة المصدر.',
    explanationDarija:
      'الأفعال المساعدة كيتحطّو فالبلاصة الثانية والفعل الرئيسي كيمشي للخر ديال الجملة بلا تصريف.',
    rules: [
      {
        titleDe: 'Satzklammer mit Modalverb',
        titleAr: 'القوس الجملي مع الفعل المساعد',
        pattern: 'Position 2 (Modalverb konjugiert) … Satzende (Infinitiv)',
        detailDe: 'Beispiel: Ich muss morgen früh zur Arbeit gehen.',
        detailAr: 'مثال: Ich muss morgen früh zur Arbeit gehen.',
      },
      {
        titleDe: 'Singular-Besonderheit (ich = er/sie/es)',
        titleAr: 'قاعدة المفرد (ich = er/sie/es)',
        pattern: 'ich kann / er kann · ich muss / sie muss · ich darf / man darf',
        detailDe: 'Im Singular ändert sich meist der Stammvokal; im Plural bleibt der Infinitivstamm.',
        detailAr: 'يتغير حرف العلة في المفرد غالباً، بينما يعود الجذر الأصلي في الجمع.',
      },
    ],
    examples: [
      { de: 'Ich kann schon gut Deutsch sprechen.', ar: 'أستطيع بالفعل التحدث بالألمانية جيداً.' },
      { de: 'Hier darf man nicht rauchen.', ar: 'لا يُسمح بالتدخين هنا.' },
      { de: 'Wir müssen bis Freitag das Formular abgeben.', ar: 'يجب علينا تسليم الاستمارة حتى يوم الجمعة.' },
    ],
    everydayUseDe: 'Unverzichtbar bei Arztterminen, Behörden, im Café und in A1/A2-Sprechen-Prüfungen.',
    everydayUseAr: 'أساسي جداً عند الطبيب وفي الدوائر الحكومية والمقهى وامتحانات التحدث A1 و A2.',
    commonMistakes: [
      {
        wrong: 'Ich muss gehen heute zum Arzt.',
        correct: 'Ich muss heute zum Arzt gehen.',
        explanationDe: 'Der Infinitiv „gehen“ gehört ganz ans Ende des Hauptsatzes.',
        explanationAr: 'الفعل في المصدر (gehen) يجب أن يأتي في نهاية الجملة.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a1-mod-p1',
        promptDe: 'Wähle die richtige Form: „Er ___ heute länger arbeiten.“',
        promptAr: 'اختر الصيغة الصحيحة: «هو يجب أن يعمل اليوم وقتاً أطول.»',
        options: ['muss', 'musst', 'müssen'],
        correctAnswer: 'muss',
        explanationDe: 'Bei er/sie/es hat „müssen“ kein -t: er muss.',
        explanationAr: 'مع er/sie/es لا نضيف -t للفعل müssen: er muss.',
      },
      {
        id: 'gr-a1-mod-p2',
        promptDe: 'Was drückt ein Verbot aus? „Hier ___ man nicht parken.“',
        promptAr: 'أي فعل يعبّر عن المنع؟ «هنا لا يُسمح بركن السيارة.»',
        options: ['darf', 'will', 'möchte'],
        correctAnswer: 'darf',
        explanationDe: '„nicht dürfen“ bedeutet Verbot / keine Erlaubnis.',
        explanationAr: '«nicht dürfen» تعني ممنوع / غير مسموح.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a1-mod-q1',
        promptDe: 'Welche Wortstellung ist korrekt?',
        promptAr: 'أي ترتيب جملة صحيح؟',
        options: [
          'Ich möchte einen Kaffee bestellen.',
          'Ich möchte bestellen einen Kaffee.',
          'Ich einen Kaffee möchte bestellen.',
        ],
        correctAnswer: 'Ich möchte einen Kaffee bestellen.',
        explanationDe: 'Modalverb auf Position 2, Infinitiv am Ende.',
        explanationAr: 'الفعل المساعد ثانياً والمصدر في النهاية.',
      },
    ],
  },
  {
    id: 'gr-a1-trennbare-verben',
    level: 'A1',
    titleDe: 'Trennbare und untrennbare Verben',
    titleAr: 'الأفعال المنفصلة وغير المنفصلة (Trennbare Verben)',
    difficulty: 'leicht',
    summaryDe: 'Präfixe wie auf-, an-, ein-, mit-, zurück- wandern im Hauptsatz ans Satzende.',
    summaryAr: 'البادئات المنفصلة مثل auf-, an-, ein-, mit- تنتقل إلى آخر الجملة في الحاضر.',
    explanationDe:
      'Viele deutsche Alltagsverben bestehen aus einer Vorsilbe (Präfix) und einem Basisverb: aufstehen, einkaufen, anrufen, abfahren. Ist die Vorsilbe betont (ab-, an-, auf-, aus-, ein-, fern-, mit-, vor-, zu-, zurück-), wird sie im Hauptsatz abgetrennt und steht ganz am Ende.',
    explanationAr:
      'كثير من الأفعال اليومية في الألمانية لها بادئة. إذا كانت البادئة منفصلة مثل (an-, auf-, ein-, aus-, mit-, ab-) فإنها تنفصل وتذهب إلى آخر الجملة الرئيسية.',
    rules: [
      {
        titleDe: 'Trennbare Vorsilben (betont)',
        titleAr: 'البادئات المنفصلة',
        pattern: 'an-, auf-, aus-, ein-, ab-, mit-, vor-, zu-, zurück-, fern-',
        detailDe: 'Ich stehe um 6 Uhr auf. · Der Zug fährt um 8:10 Uhr ab.',
        detailAr: 'أستيقظ الساعة 6. ينطلق القطار الساعة 8:10.',
      },
      {
        titleDe: 'Untrennbare Vorsilben (unbetont)',
        titleAr: 'البادئات غير المنفصلة',
        pattern: 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer-',
        detailDe: 'Ich verstehe die Aufgabe. (NICHT: *Ich stehe die Aufgabe ver.)',
        detailAr: 'لا تنفصل أبداً: Ich verstehe die Aufgabe.',
      },
    ],
    examples: [
      { de: 'Rufst du mich heute Abend an?', ar: 'هل ستتصل بي هذا المساء؟' },
      { de: 'Wir kaufen am Samstag im Supermarkt ein.', ar: 'نتسوق يوم السبت في السوبرماركت.' },
      { de: 'Sie erklärt dem Schüler die Grammatik.', ar: 'هي تشرح القواعد للطالب (erklären غير منفصل).' },
    ],
    everydayUseDe: 'In jeder Tagesablauf-Beschreibung (A1/A2 Schreiben & Sprechen) kommen 5–8 trennbare Verben vor.',
    everydayUseAr: 'تظهر الأفعال المنفصلة في كل وصف لروتينك اليومي في امتحانات A1 و A2.',
    commonMistakes: [
      {
        wrong: 'Ich aufstehe um sieben Uhr.',
        correct: 'Ich stehe um sieben Uhr auf.',
        explanationDe: '„auf-“ ist trennbar und muss ans Satzende.',
        explanationAr: 'البادئة «auf-» منفصلة ويجب وضعها في نهاية الجملة.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a1-tr-p1',
        promptDe: 'Ergänze korrekt: „Der Unterricht ___ um 9 Uhr ___.“ (anfangen)',
        promptAr: 'أكمل الجملة بالفعل anfangen: «يبدأ الدرس الساعة التاسعة.»',
        options: ['fängt … an', 'anfängt … —', 'fängt … auf'],
        correctAnswer: 'fängt … an',
        explanationDe: '„anfangen“ ist trennbar + Vokalwechsel a → ä: er fängt … an.',
        explanationAr: 'الفعل anfangen منفصل ويتغير فيه الحرف a إلى ä مع المفرد.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a1-tr-q1',
        promptDe: 'Welches Verb ist UNTRENNBAR?',
        promptAr: 'أي فعل غير منفصل؟',
        options: ['bezahlen', 'einkaufen', 'mitbringen', 'aufmachen'],
        correctAnswer: 'bezahlen',
        explanationDe: 'Die Vorsilbe „be-“ ist immer untrennbar.',
        explanationAr: 'البادئة be- غير منفصلة دائماً.',
      },
    ],
  },
  {
    id: 'gr-a1-perfekt',
    level: 'A1',
    titleDe: 'Perfekt: Vergangenheit mit haben und sein',
    titleAr: 'الماضي التام (Perfekt) مع haben و sein',
    difficulty: 'mittel',
    summaryDe: 'Die wichtigste Vergangenheitsform für Alltag, Gespräche und E-Mails.',
    summaryAr: 'أهم زمن للماضي في الحياة اليومية والمحادثات والرسائل.',
    explanationDe:
      'Das Perfekt besteht aus dem Hilfsverb „haben“ oder „sein“ auf Position 2 und dem Partizip II ganz am Satzende. „sein“ verwendet man bei Ortsveränderung (gehen, fahren, fliegen, kommen), Zustandsänderung (aufwachen, einschlafen, wachsen) sowie bei sein, werden, bleiben und passieren.',
    explanationAr:
      'يتكون زمن Perfekt من الفعل المساعد (haben أو sein) في الموقع الثاني واسم المفعول (Partizip II) في نهاية الجملة. نستخدم sein مع أفعال الحركة وتغيّر الحالة و sein/bleiben/werden.',
    rules: [
      {
        titleDe: 'Regelmäßiges Partizip II',
        titleAr: 'اسم المفعول القياسي',
        pattern: 'ge- + Stamm + -t (gemacht, gelernt, gekauft)',
        detailDe: 'Verben auf -ieren ohne ge-: studiert, telefoniert, repariert.',
        detailAr: 'الأفعال المنتهية بـ -ieren لا تأخذ ge- مثل studiert و telefoniert.',
      },
      {
        titleDe: 'Wann „sein“ statt „haben“?',
        titleAr: 'متى نستخدم sein بدل haben؟',
        pattern: 'Bewegung (A → B) & Zustandswechsel + bleiben/sein/werden',
        detailDe: 'Ich bin nach Berlin gefahren. · Sie ist gestern in München geblieben.',
        detailAr: 'سافرتُ إلى برلين (حركة) · بقيت في ميونخ (bleiben).',
      },
    ],
    examples: [
      { de: 'Gestern habe ich eine E-Mail an meine Lehrerin geschrieben.', ar: 'كتبتُ أمس رسالة بريد إلكتروني لمعلمتي.' },
      { de: 'Wir sind am Wochenende nach Hamburg gefahren.', ar: 'سافرنا في عطلة نهاية الأسبوع إلى هامبورغ.' },
      { de: 'Er hat in Rabat Deutsch studiert.', ar: 'درسَ اللغة الألمانية في الرباط.' },
    ],
    everydayUseDe: 'In 90 % aller gesprochenen Gespräche über gestern oder das Wochenende nutzt man das Perfekt.',
    everydayUseAr: 'في 90% من المحادثات الشفهية عن الأمس أو العطلة يُستخدم زمن Perfekt.',
    commonMistakes: [
      {
        wrong: 'Ich habe nach Deutschland geflogen.',
        correct: 'Ich bin nach Deutschland geflogen.',
        explanationDe: '„fliegen“ beschreibt eine Ortsveränderung → Hilfsverb „sein“.',
        explanationAr: 'الفعل fliegen يدل على انتقال من مكان لآخر لذا يأخذ sein.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a1-perf-p1',
        promptDe: 'Wähle das richtige Hilfsverb: „Wann ___ du in Deutschland angekommen?“',
        promptAr: 'اختر الفعل المساعد الصحيح: «متى وصلت إلى ألمانيا؟»',
        options: ['bist', 'hast', 'warst'],
        correctAnswer: 'bist',
        explanationDe: '„ankommen“ ist ein Bewegungsverb (Ortswechsel) → sein.',
        explanationAr: 'الفعل ankommen يدل على الوصول والانتقال، لذا يأخذ sein.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a1-perf-q1',
        promptDe: 'Wie lautet das Partizip II von „telefonieren“?',
        promptAr: 'ما هو Partizip II للفعل telefonieren؟',
        options: ['telefoniert', 'getelefoniert', 'telefonierten'],
        correctAnswer: 'telefoniert',
        explanationDe: 'Verben auf -ieren bilden das Partizip II ohne ge-.',
        explanationAr: 'الأفعال المنتهية بـ -ieren لا تأخذ البادئة ge-.',
      },
    ],
  },

  /* ============================== A2 ============================== */
  {
    id: 'gr-a2-wechselpraepositionen',
    level: 'A2',
    titleDe: 'Wechselpräpositionen (Wo? Dativ vs. Wohin? Akkusativ)',
    titleAr: 'حروف الجر المتغيرة (Wo? Dativ مقابل Wohin? Akkusativ)',
    difficulty: 'mittel',
    summaryDe: 'an, auf, hinter, in, neben, über, unter, vor, zwischen — Lage oder Richtung?',
    summaryAr: 'حروف الجر التسعة: مع الثبات (أين؟) تأخذ Dativ، ومع الحركة والاتجاه (إلى أين؟) تأخذ Akkusativ.',
    explanationDe:
      'Die 9 Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) stehen mit dem Dativ, wenn es um einen festen Ort oder Zustand geht (Frage: Wo?), und mit dem Akkusativ, wenn eine Bewegung in eine Richtung beschrieben wird (Frage: Wohin?).',
    explanationAr:
      'تأخذ حروف الجر التسعة حالة Dativ عند السؤال بـ «أين؟» (موقع ثابت: liegen, stehen, sitzen, hängen)، وتأخذ Akkusativ عند السؤال بـ «إلى أين؟» (حركة/وضع شيء: legen, stellen, setzen, hängen).',
    rules: [
      {
        titleDe: 'Wo? → Dativ (Position / Ruhe)',
        titleAr: 'أين؟ ← Dativ (ثبات)',
        pattern: 'stehen · liegen · sitzen · hängen + Dativ (dem / der / dem / den+n)',
        detailDe: 'Das Buch liegt auf dem Tisch. · Ich bin in der Schule.',
        detailAr: 'الكتاب موضوع على الطاولة. أنا في المدرسة.',
      },
      {
        titleDe: 'Wohin? → Akkusativ (Richtung / Bewegung)',
        titleAr: 'إلى أين؟ ← Akkusativ (اتجاه وحركة)',
        pattern: 'stellen · legen · setzen · hängen + Akkusativ (den / die / das / die)',
        detailDe: 'Ich lege das Buch auf den Tisch. · Ich gehe in die Schule.',
        detailAr: 'أضع الكتاب على الطاولة. أذهب إلى المدرسة.',
      },
    ],
    examples: [
      { de: 'Die Tasche steht neben dem Stuhl. (Wo?)', ar: 'الحقيبة واقفة بجانب الكرسي. (ثبات ← Dativ)' },
      { de: 'Stell bitte die Tasche neben den Stuhl. (Wohin?)', ar: 'ضع الحقيبة بجانب الكرسي من فضلك. (حركة ← Akkusativ)' },
      { de: 'Wir treffen uns vor dem Bahnhof.', ar: 'نلتقي أمام محطة القطار.' },
    ],
    everydayUseDe: 'Klassiker in A2- und B1-Prüfungen (Wohnung beschreiben, Wegbeschreibung, Sprachbausteine).',
    everydayUseAr: 'من أكثر المواضيع تكراراً في امتحانات A2 و B1 (وصف الشقة، الاتجاهات، و Sprachbausteine).',
    commonMistakes: [
      {
        wrong: 'Ich gehe in der Bibliothek.',
        correct: 'Ich gehe in die Bibliothek.',
        explanationDe: '„gehen“ fragt „Wohin?“ → Akkusativ feminin: in die Bibliothek.',
        explanationAr: 'الفعل gehen يسأل «إلى أين؟» لذا نستخدم Akkusativ: in die Bibliothek.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a2-wp-p1',
        promptDe: '„Der Laptop liegt auf ___ Schreibtisch.“ (der Schreibtisch)',
        promptAr: '«الحاسوب موضوع على المكتب.» (ثبات ← Wo?)',
        options: ['dem', 'den', 'der'],
        correctAnswer: 'dem',
        explanationDe: '„liegen“ beschreibt eine feste Position (Wo?) → Dativ maskulin: dem.',
        explanationAr: 'الفعل liegen يدل على الثبات ← Dativ للمذكر يصبح dem.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a2-wp-q1',
        promptDe: '„Er hängt das Bild an ___ Wand.“ (die Wand)',
        promptAr: '«هو يعلّق الصورة على الحائط.» (حركة ← Wohin?)',
        options: ['die', 'der', 'dem'],
        correctAnswer: 'die',
        explanationDe: 'Wohin hängt er das Bild? → Akkusativ feminin: an die Wand.',
        explanationAr: 'إلى أين يعلق الصورة؟ حركة ← Akkusativ للمؤنث: an die Wand.',
      },
    ],
  },
  {
    id: 'gr-a2-reflexive-verben',
    level: 'A2',
    titleDe: 'Reflexive Verben (Akkusativ & Dativ)',
    titleAr: 'الأفعال الانعكاسية (Reflexive Verben)',
    difficulty: 'mittel',
    summaryDe: 'sich freuen, sich bewerben, sich interessieren, sich die Hände waschen.',
    summaryAr: 'الأفعال التي تأخذ ضميراً انعكاسياً مثل sich freuen و sich bewerben و sich interessieren.',
    explanationDe:
      'Bei reflexiven Verben bezieht sich die Handlung auf das Subjekt zurück. Meist steht das Reflexivpronomen im Akkusativ (mich, dich, sich, uns, euch, sich). Gibt es ein zusätzliches Akkusativobjekt (z. B. die Zähne, einen Film), stehen ich und du im Dativ (mir, dir).',
    explanationAr:
      'يعود الفعل الانعكاسي على الفاعل نفسه. غالباً يكون الضمير الانعكاسي في حالة Akkusativ، لكن إذا وجد مفعول به آخر في الجملة يتحول الضمير مع ich و du إلى Dativ (mir / dir).',
    rules: [
      {
        titleDe: 'Reflexivpronomen Akkusativ',
        titleAr: 'الضمائر الانعكاسية في Akkusativ',
        pattern: 'ich mich · du dich · er/sie/es sich · wir uns · ihr euch · sie/Sie sich',
        detailDe: 'Ich bewerbe mich um eine Ausbildung. · Freust du dich auf den Urlaub?',
        detailAr: 'أتقدم بطلب لتدريب مهني. هل أنت متحمس للعطلة؟',
      },
      {
        titleDe: 'Dativ bei zweitem Objekt',
        titleAr: 'Dativ عند وجود مفعول ثانٍ',
        pattern: 'ich putze MIR die Zähne · du wäschst DIR die Hände',
        detailDe: 'Nur ich (mir) und du (dir) ändern sich im Dativ!',
        detailAr: 'فقط mir و dir تتغيران في Dativ، والباقي يبقى كما هو.',
      },
    ],
    examples: [
      { de: 'Ich interessiere mich sehr für Informatik.', ar: 'أنا مهتم جداً بالمعلوماتية.' },
      { de: 'Wir treffen uns um 18 Uhr am Bahnhof.', ar: 'نلتقي الساعة السادسة مساءً في المحطة.' },
      { de: 'Ich kaufe mir ein neues Wörterbuch.', ar: 'أشتري لنفسي قاموساً جديداً.' },
    ],
    everydayUseDe: 'Extrem häufig in Bewerbungen („Ich bewerbe mich…“) und E-Mails („Ich freue mich auf Ihre Antwort“).',
    everydayUseAr: 'أساسي جداً في طلبات التوظيف والرسائل الرسمية (Ich freue mich auf Ihre Rückmeldung).',
    commonMistakes: [
      {
        wrong: 'Ich freue mich sehr auf deine Antwort. → Fehler: *Ich freue auf deine Antwort.',
        correct: 'Ich freue mich auf deine Antwort.',
        explanationDe: 'Das Reflexivpronomen „mich“ darf bei „sich freuen“ niemals fehlen.',
        explanationAr: 'لا يجوز حذف الضمير الانعكاسي mich مع الفعل sich freuen.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a2-ref-p1',
        promptDe: '„Ich wasche ___ jeden Morgen das Gesicht.“',
        promptAr: '«أغسل وجهي كل صباح.» (يوجد مفعول ثانٍ: das Gesicht)',
        options: ['mir', 'mich', 'sich'],
        correctAnswer: 'mir',
        explanationDe: 'Weil „das Gesicht“ bereits Akkusativobjekt ist, steht das Reflexivpronomen im Dativ: mir.',
        explanationAr: 'لأن das Gesicht مفعول به في Akkusativ، نستخدم Dativ للضمير: mir.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a2-ref-q1',
        promptDe: '„Er bedankt ___ herzlich für die Einladung.“',
        promptAr: '«هو يشكر بحرارة على الدعوة.»',
        options: ['sich', 'ihn', 'ihm'],
        correctAnswer: 'sich',
        explanationDe: 'Bei er/sie/es lautet das Reflexivpronomen immer „sich“.',
        explanationAr: 'مع er/sie/es الضمير الانعكاسي دائماً sich.',
      },
    ],
  },
  {
    id: 'gr-a2-komparativ-superlativ',
    level: 'A2',
    titleDe: 'Komparativ, Superlativ und Vergleiche (wie / als)',
    titleAr: 'صيغ المقارنة والتفضيل (Komparativ & Superlativ)',
    difficulty: 'leicht',
    summaryDe: 'genauso … wie (Gleichheit) vs. Komparativ + als (Unterschied) sowie gut–besser–am besten.',
    summaryAr: 'المساواة بـ wie والمقارنة بـ als مع الصفات الشاذة المهمة مثل gut و viel و gern.',
    explanationDe:
      'Für Vergleiche bei Gleichheit nutzt man „so … wie“ mit dem Grundadjektiv. Bei Unterschieden nutzt man den Komparativ (-er) + „als“. Viele kurze Adjektive bekommen im Komparativ einen Umlaut (alt → älter, groß → größer).',
    explanationAr:
      'للتساوي نستخدم so ... wie مع الصفة الأصلية، وللتفاوت نستخدم صيغة المقارنة (-er) متبوعة بـ als. بعض الصفات القصيرة تأخذ Umlaut مثل alt → älter.',
    rules: [
      {
        titleDe: 'Unregelmäßige Prüfungs-Klassiker',
        titleAr: 'أهم الصفات الشاذة في الامتحانات',
        pattern: 'gut → besser → am besten · gern → lieber → am liebsten · viel → mehr → am meisten · hoch → höher → am höchsten',
        detailDe: 'Diese vier Reihen kommen in fast jedem A2/B1-Test vor.',
        detailAr: 'هذه الصفات الأربع تتكرر في أغلب اختبارات A2 و B1.',
      },
    ],
    examples: [
      { de: 'München ist teurer als Leipzig.', ar: 'ميونخ أغلى من لايبزيغ.' },
      { de: 'Mein Bruder spricht genauso gut Deutsch wie ich.', ar: 'أخي يتحدث الألمانية بنفس جودتي.' },
      { de: 'Am liebsten lerne ich morgens Vokabeln.', ar: 'أكثر ما أحبه هو حفظ المفردات صباحاً.' },
    ],
    everydayUseDe: 'Unverzichtbar beim Vergleichen von Angeboten, Wohnungen und Meinungen in B1/B2.',
    everydayUseAr: 'مهم جداً عند مقارنة العروض والشقق والآراء في امتحانات B1 و B2.',
    commonMistakes: [
      {
        wrong: 'Der Zug ist schneller wie der Bus.',
        correct: 'Der Zug ist schneller als der Bus.',
        explanationDe: 'Nach dem Komparativ steht im Standarddeutschen immer „als“, nicht „wie“.',
        explanationAr: 'بعد صيغة المقارنة (-er) نستخدم دائماً als وليس wie.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a2-komp-p1',
        promptDe: '„Diese Wohnung ist größer ___ unsere alte Wohnung.“',
        promptAr: '«هذه الشقة أكبر من شقتنا القديمة.»',
        options: ['als', 'wie', 'denn'],
        correctAnswer: 'als',
        explanationDe: 'Komparativ (größer) verlangt immer „als“.',
        explanationAr: 'صيغة المقارنة تتطلب دائماً als.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a2-komp-q1',
        promptDe: 'Wie lautet der Komparativ von „gern“?',
        promptAr: 'ما هي صيغة المقارنة من gern؟',
        options: ['lieber', 'gerner', 'mehr gern'],
        correctAnswer: 'lieber',
        explanationDe: 'gern – lieber – am liebsten (unregelmäßig).',
        explanationAr: 'التصريف الشاذ: gern – lieber – am liebsten.',
      },
    ],
  },

  /* ============================== B1 ============================== */
  {
    id: 'gr-b1-relativsaetze',
    level: 'B1',
    titleDe: 'Relativsätze (Nominativ, Akkusativ, Dativ & Präposition)',
    titleAr: 'جمل الوصل (Relativsätze) بجميع الحالات الإعرابية',
    difficulty: 'mittel',
    summaryDe: 'Genus & Numerus richten sich nach dem Bezugswort; der Kasus nach dem Verb im Relativsatz.',
    summaryAr: 'جنس وعدد ضمير الوصل يتبع الاسم السابق، أما حالته الإعرابية فتعتمد على الفعل داخل جملة الوصل.',
    explanationDe:
      'Relativsätze geben genauere Informationen über ein Nomen und stehen im Nebensatz (Verb am Ende!). Die Formen des Relativpronomens entsprechen fast exakt dem bestimmten Artikel – nur im Dativ Plural lautet es „denen“ und im Genitiv „dessen / deren“.',
    explanationAr:
      'تُضيف جملة الوصل معلومات دقيقة عن الاسم، وهي جملة فرعية يذهب فيها الفعل إلى النهاية. ضمائر الوصل تطابق أدوات التعريف باستثناء Dativ الجمع (denen) و Genitiv (dessen/deren).',
    rules: [
      {
        titleDe: 'Die 2-Schritte-Formel',
        titleAr: 'معادلة الخطوتين',
        pattern: '1. Genus/Numerus vom Bezugswort → 2. Kasus vom Verb/Präposition im Relativsatz',
        detailDe: 'Der Mann (mask.), dem (helfen + Dativ) ich geholfen habe, wohnt nebenan.',
        detailAr: 'الرجل (مذكر) الذي ساعدته (helfen + Dativ) يسكن بجوارنا.',
      },
      {
        titleDe: 'Besondere Formen (Dativ Plural & Genitiv)',
        titleAr: 'الصيغ الخاصة',
        pattern: 'Dativ Pl.: denen · Genitiv: dessen (m/n), deren (f/Pl.)',
        detailDe: 'Die Kollegen, mit denen ich arbeite, sind hilfsbereit.',
        detailAr: 'الزملاء الذين أعمل معهم متعاونون.',
      },
    ],
    examples: [
      { de: 'Das ist die Schule, in der ich Deutsch gelernt habe.', ar: 'هذه هي المدرسة التي تعلمتُ فيها الألمانية.' },
      { de: 'Die Freunde, denen ich geschrieben habe, kommen aus Marokko.', ar: 'الأصدقاء الذين كتبتُ لهم قادمون من المغرب.' },
      { de: 'Der Kurs, dessen Lehrer sehr geduldig ist, startet im Oktober.', ar: 'الدورة التي معلمها صبور جداً تبدأ في أكتوبر.' },
    ],
    everydayUseDe: 'Steigert sofort die Ausdrucks- und Grammatiknote in B1-, B2- und C1-Aufsätzen!',
    everydayUseAr: 'يرفع علامة القواعد والأسلوب فوراً في كتابة ومحادثة امتحانات B1 و B2 و C1.',
    commonMistakes: [
      {
        wrong: 'Die Freunde, mit den ich lerne, bestehen die Prüfung.',
        correct: 'Die Freunde, mit denen ich lerne, bestehen die Prüfung.',
        explanationDe: 'Im Dativ Plural lautet das Relativpronomen „denen“ (nicht „den“).',
        explanationAr: 'في حالة Dativ الجمع نستخدم denen وليس den.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b1-rel-p1',
        promptDe: '„Das ist die Firma, bei ___ ich meine Ausbildung mache.“',
        promptAr: '«هذه هي الشركة التي أقوم فيها بتدريبي المهني.» (die Firma + bei + Dativ)',
        options: ['der', 'die', 'denen'],
        correctAnswer: 'der',
        explanationDe: '„die Firma“ ist feminin; „bei“ verlangt den Dativ → bei der.',
        explanationAr: 'كلمة Firma مؤنثة وحرف الجر bei يأخذ Dativ ← der.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b1-rel-q1',
        promptDe: '„Die Studierenden, ___ das Stipendium hilft, freuen sich.“',
        promptAr: '«الطلاب الذين تساعدهم المنحة سعداء.» (helfen + Dativ Plural)',
        options: ['denen', 'den', 'die'],
        correctAnswer: 'denen',
        explanationDe: '„helfen“ regiert den Dativ; Dativ Plural des Relativpronomens ist „denen“.',
        explanationAr: 'الفعل helfen يأخذ Dativ، وصيغة الجمع في جملة الوصل هي denen.',
      },
    ],
  },
  {
    id: 'gr-b1-passiv',
    level: 'B1',
    titleDe: 'Vorgangspassiv & Zustandspassiv (Präsens, Präteritum, Modalverben)',
    titleAr: 'المبني للمجهول (Passiv) في الحاضر والماضي ومع الأفعال المساعدة',
    difficulty: 'mittel',
    summaryDe: 'werden + Partizip II stellt die Handlung in den Vordergrund – zentral für B1/B2/C1.',
    summaryAr: 'صيغة werden + Partizip II تركز على الحدث لا الفاعل، وهي ركن أساسي في B1 و B2 و C1.',
    explanationDe:
      'Im Vorgangspassiv steht der Prozess im Fokus (werden + Partizip II). Im Präteritum nutzt man „wurde + Partizip II“, mit Modalverb „muss/kann … + Partizip II + werden“. Personen als Urheber werden mit „von + Dativ“ genannt, Mittel/Instrumente mit „durch + Akkusativ“.',
    explanationAr:
      'في المبني للمجهول للحدث نستخدم werden + Partizip II (وفي الماضي wurde + Partizip II). لذكر الفاعل الشخصي نستخدم von + Dativ، وللأداة أو الوسيلة نستخدم durch + Akkusativ.',
    rules: [
      {
        titleDe: 'Passiv Präsens & Präteritum',
        titleAr: 'المبني للمجهول في الحاضر والماضي',
        pattern: 'Präsens: wird + Partizip II · Präteritum: wurde + Partizip II',
        detailDe: 'Der Antrag wird geprüft. · Das Gesetz wurde 2024 geändert.',
        detailAr: 'يُفحَص الطلب. عُدّل القانون عام 2024.',
      },
      {
        titleDe: 'Passiv mit Modalverb',
        titleAr: 'المبني للمجهول مع فعل مساعد',
        pattern: 'Modalverb (Pos. 2) … Partizip II + werden (Ende)',
        detailDe: 'Alle Unterlagen müssen rechtzeitig eingereicht werden.',
        detailAr: 'يجب تقديم جميع الوثائق في الوقت المناسب.',
      },
    ],
    examples: [
      { de: 'Die Prüfung wird von zwei Prüfern bewertet.', ar: 'يتم تقييم الامتحان من قِبل مُمتحِنين اثنين.' },
      { de: 'Der Termin musste leider verschoben werden.', ar: 'للأسف اضطررنا لتأجيل الموعد (وجب تأجيل الموعد).' },
      { de: 'Das Geschäft ist sonntags geschlossen. (Zustandspassiv)', ar: 'المتجر مغلق أيام الأحد (مبني للمجهول للحالة).' },
    ],
    everydayUseDe: 'Unverzichtbar in formellen E-Mails, Nachrichten, Behördentexten und C1-Sachtexten.',
    everydayUseAr: 'ضروري جداً في الرسائل الرسمية والأخبار ونصوص الدوائر الحكومية و C1.',
    commonMistakes: [
      {
        wrong: 'Der Brief muss heute geschickt sein.',
        correct: 'Der Brief muss heute geschickt werden.',
        explanationDe: 'Vorgangspassiv mit Modalverb endet immer auf „Partizip II + werden“.',
        explanationAr: 'المبني للمجهول للحدث مع الفعل المساعد ينتهي دائماً بـ Partizip II + werden.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b1-pas-p1',
        promptDe: '„Der Reisepass muss persönlich abgeholt ___.“',
        promptAr: '«يجب استلام جواز السفر شخصياً.»',
        options: ['werden', 'wird', 'worden'],
        correctAnswer: 'werden',
        explanationDe: 'Nach einem Modalverb steht „werden“ im Infinitiv am Ende.',
        explanationAr: 'بعد الفعل المساعد يأتي werden في صيغة المصدر في النهاية.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b1-pas-q1',
        promptDe: '„Das Dokument ___ gestern von der Botschaft gestempelt.“',
        promptAr: '«خُتمت الوثيقة أمس من قِبل السفارة.»',
        options: ['wurde', 'wird', 'ist'],
        correctAnswer: 'wurde',
        explanationDe: '„gestern“ signalisiert Vergangenheit → Passiv Präteritum: wurde … gestempelt.',
        explanationAr: 'كلمة gestern تدل على الماضي ← Passiv Präteritum: wurde.',
      },
    ],
  },
  {
    id: 'gr-b1-infinitiv-zu',
    level: 'B1',
    titleDe: 'Infinitiv mit „zu“, „um … zu“, „ohne … zu“ und „statt … zu“',
    titleAr: 'المصدر مع zu وصيغ um...zu و ohne...zu و statt...zu',
    difficulty: 'mittel',
    summaryDe: 'Elegante Nebensatz-Alternativen für Zwecke, Absichten und Bedingungen.',
    summaryAr: 'تراكيب أنيقة للتعبير عن الهدف (لكي) والبديل (بدلاً من) والنفي (دون أن).',
    explanationDe:
      'Wenn Haupt- und Nebensatz dasselbe Subjekt haben, ersetzt „um … zu“ oft „damit“. Bei trennbaren Verben steht „zu“ zwischen Vorsilbe und Verb (anzufangen, einzukaufen). Nach Modalverben, gehen, bleiben, sehen und hören steht KEIN „zu“!',
    explanationAr:
      'عندما يتطابق الفاعل في الجملتين نستخدم um...zu بمعنى «لكي». وفي الأفعال المنفصلة تأتي zu في الوسط (anzufangen). لكن لا نستخدم zu أبداً بعد الأفعال المساعدة أو gehen و hören و sehen.',
    rules: [
      {
        titleDe: 'um … zu vs. damit',
        titleAr: 'الفرق بين um...zu و damit',
        pattern: 'Gleiches Subjekt → um … zu | Verschiedene Subjekte → damit',
        detailDe: 'Ich lerne Deutsch, um in Deutschland zu studieren. / Ich spreche langsam, damit du alles verstehst.',
        detailAr: 'أتعلم الألمانية لكي أدرس في ألمانيا (نفس الفاعل) / أتحدث ببطء لكي تفهم كل شيء (فاعلان مختلفان).',
      },
      {
        titleDe: 'Trennbare Verben mit „zu“',
        titleAr: 'الأفعال المنفصلة مع zu',
        pattern: 'aufzustehen · anzurufen · teilzunehmen · abzuschließen',
        detailDe: 'Es ist wichtig, pünktlich anzukommen.',
        detailAr: 'من المهم الوصول في الوقت المحدد (anzukommen).',
      },
    ],
    examples: [
      { de: 'Ich habe vor, im Herbst das Goethe-Zertifikat B2 abzulegen.', ar: 'أنوي اجتياز شهادة غوته B2 في الخريف.' },
      { de: 'Er verließ den Raum, ohne sich zu verabschieden.', ar: 'غادر الغرفة دون أن يودّع أحداً.' },
      { de: 'Statt fernzusehen, wiederholt sie die Redemittel.', ar: 'بدلاً من مشاهدة التلفاز، تراجع العبارات المهمة.' },
    ],
    everydayUseDe: 'In B1- und B2-Schreibaufgaben sind „um … zu“ und „statt … zu“ direkte Pluspunkte für Satzkomplexität.',
    everydayUseAr: 'استخدام um...zu و statt...zu يمنحك نقاطاً إضافية مباشرة في معيار تنوع التراكيب في B1 و B2.',
    commonMistakes: [
      {
        wrong: 'Ich möchte in Deutschland zu arbeiten.',
        correct: 'Ich möchte in Deutschland arbeiten.',
        explanationDe: 'Nach Modalverben (möchte, kann, muss…) steht niemals „zu“.',
        explanationAr: 'بعد الأفعال المساعدة لا نضع zu أبداً.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b1-inf-p1',
        promptDe: '„Ich übe jeden Tag, ___ die B1-Prüfung sicher ___ bestehen.“',
        promptAr: '«أتدرب كل يوم لكي أنجح في امتحان B1 بثقة.»',
        options: ['um … zu', 'damit … zu', 'ohne … zu'],
        correctAnswer: 'um … zu',
        explanationDe: 'Gleiches Subjekt + Ziel/Absicht → um … zu + Infinitiv.',
        explanationAr: 'نفس الفاعل والهدف ← um ... zu.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b1-inf-q1',
        promptDe: 'Wie lautet die richtige Form für „teilnehmen“ mit „zu“?',
        promptAr: 'ما الصيغة الصحيحة للفعل المنفصل teilnehmen مع zu؟',
        options: ['teilzunehmen', 'zu teilnehmen', 'teilnehmen zu'],
        correctAnswer: 'teilzunehmen',
        explanationDe: 'Bei trennbaren Verben steht „zu“ zwischen Präfix und Stamm: teilzunehmen.',
        explanationAr: 'تأتي zu بين البادئة والفعل في الأفعال المنفصلة: teilzunehmen.',
      },
    ],
  },
  {
    id: 'gr-b1-plusquamperfekt-temporal',
    level: 'B1',
    titleDe: 'Plusquamperfekt & Temporalsätze (als, wenn, nachdem, bevor, seitdem)',
    titleAr: 'الماضي الأسبق (Plusquamperfekt) وجمل الزمن (als, wenn, nachdem, bevor)',
    difficulty: 'mittel',
    summaryDe: 'Zeitenfolge exakt beherrschen: Vorzeitigkeit mit „nachdem“ und einmalige Vergangenheit mit „als“.',
    summaryAr: 'ضبط تسلسل الأزمنة بدقة: الحدث الأسبق مع nachdem والماضي لمرة واحدة مع als.',
    explanationDe:
      'Das Plusquamperfekt (hatte/war + Partizip II) zeigt an, dass eine Handlung noch vor einer anderen Vergangenheit stattfand. Nach „nachdem“ gilt die strenge Zeitenfolge: Plusquamperfekt im Nebensatz → Präteritum/Perfekt im Hauptsatz.',
    explanationAr:
      'يُستخدم الماضي الأسبق (hatte/war + Partizip II) لحدث وقع قبل حدث آخر في الماضي. بعد nachdem يجب دائماً احترام فارق الزمن بين الجملتين.',
    rules: [
      {
        titleDe: 'als vs. wenn in der Vergangenheit',
        titleAr: 'الفرق بين als و wenn في الماضي',
        pattern: 'als = einmaliges Ereignis in der Vergangenheit | wenn = mehrmals (immer wenn)',
        detailDe: 'Als ich 2023 ankam… (einmalig) · Immer wenn ich Zeit hatte… (wiederholt).',
        detailAr: 'als لحدث وقع مرة واحدة في الماضي، و wenn لما يتكرر.',
      },
      {
        titleDe: 'Zeitenfolge bei „nachdem“',
        titleAr: 'تسلسل الأزمنة مع nachdem',
        pattern: 'Nachdem + Plusquamperfekt, + Präteritum/Perfekt',
        detailDe: 'Nachdem er das B2-Zertifikat erhalten hatte, bewarb er sich um die Stelle.',
        detailAr: 'بعد أن حصل على شهادة B2، تقدم للوظيفة.',
      },
    ],
    examples: [
      { de: 'Nachdem ich alle Unterlagen geprüft hatte, schickte ich die Bewerbung ab.', ar: 'بعد أن راجعتُ جميع الوثائق، أرسلتُ طلب التقديم.' },
      { de: 'Bevor wir die Prüfung beginnen, lesen wir die Aufgaben genau.', ar: 'قبل أن نبدأ الامتحان، نقرأ التعليمات بدقة.' },
      { de: 'Als ich zum ersten Mal in Berlin war, war ich beeindruckt.', ar: 'عندما زرتُ برلين لأول مرة، كنتُ منبهراً.' },
    ],
    everydayUseDe: 'Typische Prüfer-Falle in telc B1/B2 Sprachbausteine und bei biografischen Erzählungen.',
    everydayUseAr: 'فخ شهير جداً في قسم Sprachbausteine لامتحانات telc B1 و B2.',
    commonMistakes: [
      {
        wrong: 'Wenn ich ein Kind war, wohnte ich in Casablanca.',
        correct: 'Als ich ein Kind war, wohnte ich in Casablanca.',
        explanationDe: 'Kindheit ist ein einmaliger Lebensabschnitt in der Vergangenheit → „als“.',
        explanationAr: 'فترة الطفولة مرحلة واحدة غير متكررة في الماضي ← نستخدم als.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b1-pq-p1',
        promptDe: '„___ sie das Studium abgeschlossen hatte, zog sie nach Köln.“',
        promptAr: '«بعد أن أنهت دراستها، انتقلت إلى كولونيا.»',
        options: ['Nachdem', 'Bevor', 'Während'],
        correctAnswer: 'Nachdem',
        explanationDe: 'Plusquamperfekt (abgeschlossen hatte) + Präteritum (zog) → „Nachdem“.',
        explanationAr: 'الماضي الأسبق مع الماضي البسيط يدل على تعاقب زمني ← Nachdem.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b1-pq-q1',
        promptDe: '„___ ich 18 Jahre alt war, machte ich meinen Führerschein.“',
        promptAr: '«عندما كان عمري 18 عاماً، حصلتُ على رخصة القيادة.»',
        options: ['Als', 'Wenn', 'Wann'],
        correctAnswer: 'Als',
        explanationDe: 'Einmaliges Ereignis in der Vergangenheit → „Als“.',
        explanationAr: 'حدث مرة واحدة في الماضي ← Als.',
      },
    ],
  },

  /* ============================== B2 ============================== */
  {
    id: 'gr-b2-zweiteilige-konnektoren',
    level: 'B2',
    titleDe: 'Zweiteilige Konnektoren (sowohl…als auch, weder…noch, je…desto)',
    titleAr: 'أدوات الربط المزدوجة (sowohl...als auch, weder...noch, je...desto)',
    difficulty: 'mittel',
    summaryDe: 'Präzise Argumentationsstrukturen für B2/C1-Erörterungen, Vorträge und Sprachbausteine.',
    summaryAr: 'تراكيب ربط احترافية ترفع مستوى الحجاج والمقالات والعروض التقديمية في B2 و C1.',
    explanationDe:
      'Zweiteilige Konnektoren verbinden zwei Aussagen besonders klar und stilistisch hochwertig. Achte vor allem auf die Wortstellung bei „zwar … aber“, „einerseits … andererseits“ und die Komparativ-Regel bei „je … desto“.',
    explanationAr:
      'تربط أدوات الربط المزدوجة فكرتين بأسلوب راقٍ ومنظم. انتبه لقاعدة ترتيب الفعل في je...desto (الأولى جملة فرعية والفعل في الآخر، والثانية فعلها مباشرة بعد صيغة المقارنة).',
    rules: [
      {
        titleDe: 'je + Komparativ …, desto + Komparativ + Verb',
        titleAr: 'كلما ... كلما (je ... desto)',
        pattern: 'Je mehr man liest, desto größer wird der Wortschatz.',
        detailDe: 'Im je-Satz steht das Verb am Ende; im desto-Satz direkt nach dem Komparativ.',
        detailAr: 'في جملة je يذهب الفعل للنهاية، وفي جملة desto يأتي الفعل مباشرة بعد صيغة المقارنة.',
      },
      {
        titleDe: 'Die 5 wichtigsten Paare für Prüfungen',
        titleAr: 'أهم 5 أزواج ربط للامتحانات',
        pattern: 'sowohl…als auch | nicht nur…sondern auch | weder…noch | entweder…oder | zwar…aber',
        detailDe: '„weder … noch“ ist bereits negativ – kein zusätzliches „nicht“ benutzen!',
        detailAr: 'أداة weder...noch منفية أصلاً فلا تضف معها nicht أبداً!',
      },
    ],
    examples: [
      { de: 'Digitalisierung bringt sowohl Chancen als auch Risiken mit sich.', ar: 'تجلب الرقمنة فرصاً ومخاطر في آنٍ واحد.' },
      { de: 'Je früher man mit dem Training beginnt, desto sicherer besteht man die Prüfung.', ar: 'كلما بدأتَ التدريب مبكراً، اجتزتَ الامتحان بثقة أكبر.' },
      { de: 'Zwar sind die Mieten hoch, aber die Berufschancen sind hervorragend.', ar: 'صحيح أن الإيجارات مرتفعة، لكن الفرص المهنية ممتازة.' },
    ],
    everydayUseDe: 'In Goethe B2, telc B2 und ÖSD B2 gehören zweiteilige Konnektoren zu den wichtigsten Bewertungskriterien für „Kohärenz & Ausdruck“.',
    everydayUseAr: 'تُعد هذه الروابط من أبرز معايير الحصول على العلامة الكاملة في الكتابة والتحدث لمستوى B2 و C1.',
    commonMistakes: [
      {
        wrong: 'Er spricht weder Englisch noch nicht Französisch.',
        correct: 'Er spricht weder Englisch noch Französisch.',
        explanationDe: 'Keine doppelte Verneinung nach „weder … noch“.',
        explanationAr: 'لا نستخدم نفياً مزدوجاً مع weder ... noch.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b2-zk-p1',
        promptDe: '„___ regelmäßiger du übst, ___ besser werden deine Ergebnisse.“',
        promptAr: '«كلما تدربتَ بانتظام أكبر، أصبحت نتائجك أفضل.»',
        options: ['Je … desto', 'Sowohl … als auch', 'Weder … noch'],
        correctAnswer: 'Je … desto',
        explanationDe: 'Steigernder Zusammenhang mit zwei Komparativen → je … desto.',
        explanationAr: 'علاقة طردية مع صيغتي مقارنة ← je ... desto.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b2-zk-q1',
        promptDe: '„Das Projekt ist nicht nur nachhaltig, ___ auch wirtschaftlich sinnvoll.“',
        promptAr: '«المشروع ليس مستداماً فحسب، بل مجدٍ اقتصادياً أيضاً.»',
        options: ['sondern', 'aber', 'oder'],
        correctAnswer: 'sondern',
        explanationDe: 'Feste Kombination: nicht nur … sondern auch.',
        explanationAr: 'التركيب الثابت: nicht nur ... sondern auch.',
      },
    ],
  },
  {
    id: 'gr-b2-adjektivdeklination',
    level: 'B2',
    titleDe: 'Adjektivdeklination komplett (bestimmt, unbestimmt, Nullartikel)',
    titleAr: 'تصريف الصفات كاملاً (مع المعرفة والنكرة وبدون أداة)',
    difficulty: 'anspruchsvoll',
    summaryDe: 'Das 3-Typen-System sicher verstehen statt blind raten – für fehlerfreie B2/C1-Texte.',
    summaryAr: 'فهم نظام تصريف الصفات الثلاثي بوضوح تام لكتابة نصوص خالية من الأخطاء في B2 و C1.',
    explanationDe:
      'Merke das Grundprinzip der deutschen Adjektivdeklination: Wenn der Artikel schon klar das Geschlecht und den Kasus zeigt (bestimmter Artikel), trägt das Adjektiv nur eine „schwache“ Endung (-e oder -en). Fehlt der Artikel (Nullartikel), übernimmt das Adjektiv die Artikelendung!',
    explanationAr:
      'القاعدة الذهبية: إذا كانت الأداة تُظهر الجنس والحالة بوضوح، تأخذ الصفة نهاية ضعيفة (-e أو -en فقط). وإذا غابت الأداة تماماً، تحمل الصفة نهاية أداة التعريف بنفسها.',
    rules: [
      {
        titleDe: 'Nach bestimmtem Artikel (der/die/das)',
        titleAr: 'بعد أداة التعريف',
        pattern: 'Nur -e (Nom. Sg. + Akk. f/n) oder -en (alle anderen Fälle, inkl. Plural!)',
        detailDe: 'der gute Plan · den guten Plan · mit dem guten Plan · die guten Pläne.',
        detailAr: 'في الجمع و Dativ و Genitiv دائماً -en.',
      },
      {
        titleDe: 'Nach Nullartikel (ohne Artikel)',
        titleAr: 'بدون أداة (Nullartikel)',
        pattern: 'Adjektiv übernimmt Artikelendung: kaltes Wasser · frischer Kaffee · mit großem Interesse',
        detailDe: 'Ausnahme: Genitiv m/n → -en (trotz starken Regens).',
        detailAr: 'تحمل الصفة علامة الأداة مباشرة: mit großem Interesse (Dativ m/n → -em).',
      },
    ],
    examples: [
      { de: 'Mit großem Interesse habe ich Ihre Stellenanzeige gelesen.', ar: 'قرأتُ إعلان الوظيفة باهتمام كبير.' },
      { de: 'Wir suchen engagierte Mitarbeiter für ein internationales Team.', ar: 'نبحث عن موظفين ملتزمين لفريق دولي.' },
      { de: 'Nach langem Überlegen entschied sie sich für das Studium in Aachen.', ar: 'بعد تفكير طويل قررت الدراسة في آخن.' },
    ],
    everydayUseDe: 'In Bewerbungen, formellen Briefen und telc-Sprachbausteinen sofort entscheidend für das B2-Niveau.',
    everydayUseAr: 'أساسي جداً في طلبات التوظيف والرسائل الرسمية و Sprachbausteine لمستوى B2.',
    commonMistakes: [
      {
        wrong: 'Mit großen Interesse habe ich Ihren Brief gelesen.',
        correct: 'Mit großem Interesse habe ich Ihren Brief gelesen.',
        explanationDe: 'Nullartikel + Dativ neutral (das Interesse) → Endung -em: großem Interesse.',
        explanationAr: 'بدون أداة مع Dativ محايد نستخدم النهاية -em: mit großem Interesse.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b2-adj-p1',
        promptDe: '„Ich bedanke mich für Ihre schnell___ Antwort.“ (die Antwort, Akk.)',
        promptAr: '«أشكركم على ردّكم السريع.»',
        options: ['schnelle', 'schnellen', 'schneller'],
        correctAnswer: 'schnelle',
        explanationDe: 'Nach Possessivartikel „Ihre“ im Akkusativ feminin → Endung -e.',
        explanationAr: 'بعد أداة الملكية للمؤنث في Akkusativ نضع -e: Ihre schnelle Antwort.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b2-adj-q1',
        promptDe: '„Bei schön___ Wetter machen wir einen Ausflug.“ (das Wetter, Nullartikel + Dativ)',
        promptAr: '«في الطقس الجميل نقوم برحلة.»',
        options: ['schönem', 'schönen', 'schönes'],
        correctAnswer: 'schönem',
        explanationDe: '„bei“ verlangt Dativ; Nullartikel neutral → -em (schönem Wetter).',
        explanationAr: 'حرف الجر bei يأخذ Dativ، وبدون أداة للمحايد نضع -em.',
      },
    ],
  },
  {
    id: 'gr-b2-nomen-verb',
    level: 'B2',
    titleDe: 'Nomen-Verb-Verbindungen (Funktionsverbgefüge)',
    titleAr: 'التراكيب الاسمية-الفعلية الرسمية (Nomen-Verb-Verbindungen)',
    difficulty: 'anspruchsvoll',
    summaryDe: 'eine Entscheidung treffen, in Frage kommen, zur Verfügung stehen – Pflichtwissen für B2/C1.',
    summaryAr: 'تراكيب ثابتة تمنح نصوصك طابعاً أكاديمياً ومهنياً أصيلاً في B2 و C1 و C2.',
    explanationDe:
      'In der gehobenen Alltags-, Berufs- und Wissenschaftssprache verbindet man oft ein abstraktes Nomen mit einem festen Verb. Die Bedeutung steckt im Nomen, nicht im Verb (z. B. „Kritik üben“ = kritisieren, „Einfluss nehmen“ = beeinflussen).',
    explanationAr:
      'في اللغة المهنية والأكاديمية والصحفية، تُستخدم تراكيب ثابتة من اسم وفعل حيث يكمن المعنى في الاسم مثل: eine Entscheidung treffen (يتخذ قراراً) و zur Verfügung stehen (يكون متاحاً).',
    rules: [
      {
        titleDe: 'Top-Verbindungen für Prüfungen',
        titleAr: 'أهم التراكيب المتكررة في الامتحانات',
        pattern: 'eine Entscheidung treffen · zur Verfügung stehen · in Betracht ziehen · Rücksicht nehmen auf · Kritik üben an',
        detailDe: 'Lerne immer Präposition + Kasus gleich mit (z. B. Rücksicht nehmen auf + Akk.).',
        detailAr: 'احفظ كل تركيب مع حرف الجر والحالة الإعرابية الخاصة به.',
      },
    ],
    examples: [
      { de: 'Bei Rückfragen stehe ich Ihnen gerne zur Verfügung.', ar: 'لأي استفسارات أنا رهن إشارتكم بكل سرور.' },
      { de: 'Die Kommission hat eine wichtige Entscheidung getroffen.', ar: 'اتخذت اللجنة قراراً مهماً.' },
      { de: 'Man sollte alle Argumente in Betracht ziehen.', ar: 'ينبغي أخذ جميع الحجج بعين الاعتبار.' },
    ],
    everydayUseDe: 'In Goethe B2/C1, telc B2/C1 Hochschule und ÖSD C1 sofortiges Qualitätsmerkmal.',
    everydayUseAr: 'علامة فارقة للحصول على تقييم ممتاز في B2 و C1 Hochschule و ÖSD.',
    commonMistakes: [
      {
        wrong: 'Wir müssen eine Entscheidung machen.',
        correct: 'Wir müssen eine Entscheidung treffen.',
        explanationDe: 'Im Deutschen „trifft“ man eine Entscheidung (nicht „machen“).',
        explanationAr: 'في الألمانية نقول eine Entscheidung treffen وليس machen.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b2-nvv-p1',
        promptDe: 'Welches Verb passt? „Die neue Regelung tritt ab Januar in ___.“',
        promptAr: 'أي كلمة تكمل التعبير «يدخل حيز التنفيذ»؟',
        options: ['Kraft', 'Geltung', 'Wirkung'],
        correctAnswer: 'Kraft',
        explanationDe: 'Feste Nomen-Verb-Verbindung: „in Kraft treten“ (= gültig werden).',
        explanationAr: 'التركيب الثابت هو in Kraft treten بمعنى يدخل حيز التنفيذ.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b2-nvv-q1',
        promptDe: '„Er nimmt immer Rücksicht ___ seine Nachbarn.“',
        promptAr: '«هو يراعي جيرانه دائماً.»',
        options: ['auf', 'an', 'für'],
        correctAnswer: 'auf',
        explanationDe: 'Rücksicht nehmen auf + Akkusativ.',
        explanationAr: 'التركيب الثابت: Rücksicht nehmen auf + Akk.',
      },
    ],
  },
  {
    id: 'gr-b2-partizipialattribute',
    level: 'B2',
    titleDe: 'Partizip I und Partizip II als Adjektiv (Partizipialattribute)',
    titleAr: 'استخدام اسم الفاعل (Partizip I) واسم المفعول (Partizip II) كصفات',
    difficulty: 'anspruchsvoll',
    summaryDe: 'Partizip I = aktiv & gleichzeitig (der lachende Junge); Partizip II = passiv & abgeschlossen (das gelesene Buch).',
    summaryAr: 'Partizip I للمبني للمعلوم والمستمر، و Partizip II للمبني للمجهول والمكتمل.',
    explanationDe:
      'Im Deutschen kann man Relativsätze sehr kompakt durch Partizipien vor dem Nomen ersetzen. Partizip I (Infinitiv + -d + Adjektivendung) drückt aktive Gleichzeitigkeit aus. Partizip II drückt bei transitiven Verben etwas Passives/Abgeschlossenes aus.',
    explanationAr:
      'يمكن اختصار جملة الوصل بوضع اسم الفاعل (Infinitiv + d) أو اسم المفعول كصفة قبل الاسم، مع تطبيق قواعد تصريف الصفات عليه.',
    rules: [
      {
        titleDe: 'Partizip I (aktiv / gleichzeitig)',
        titleAr: 'Partizip I (معلوم ومستمر)',
        pattern: 'Infinitiv + d + Endung → der ankommende Zug (= der Zug, der ankommt)',
        detailDe: 'die steigenden Preise · die arbeitende Bevölkerung.',
        detailAr: 'الأسعار المرتفعة · السكان العاملون.',
      },
      {
        titleDe: 'Partizip II (passiv / abgeschlossen)',
        titleAr: 'Partizip II (مجهول ومنتهٍ)',
        pattern: 'Partizip II + Endung → die bestandene Prüfung (= die Prüfung, die bestanden wurde)',
        detailDe: 'das unterschriebene Dokument · die geplante Reform.',
        detailAr: 'الوثيقة الموقّعة · الإصلاح المُخطَّط له.',
      },
    ],
    examples: [
      { de: 'Die steigenden Lebenshaltungskosten belasten viele Familien.', ar: 'تكاليف المعيشة المتزايدة تثقل كاهل كثير من الأسر.' },
      { de: 'Die eingereichten Unterlagen werden innerhalb von vier Wochen geprüft.', ar: 'تُفحص الوثائق المُقدَّمة خلال أربعة أسابيع.' },
    ],
    everydayUseDe: 'In Zeitungstexten, Sachtexten und telc/Goethe B2–C1-Lesetexten extrem verbreitet.',
    everydayUseAr: 'منتشر جداً في المقالات الصحفية ونصوص القراءة لامتحانات B2 و C1.',
    commonMistakes: [
      {
        wrong: 'Das geschreibende Dokument liegt auf dem Tisch.',
        correct: 'Das geschriebene Dokument liegt auf dem Tisch.',
        explanationDe: 'Ein Dokument schreibt nicht selbst (passiv/abgeschlossen) → Partizip II: geschriebene.',
        explanationAr: 'الوثيقة مفعول بها (مكتوبة) وليست فاعلاً ← نستخدم Partizip II: geschriebene.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b2-part-p1',
        promptDe: '„Der Zug, der gleich abfährt“ = „der gleich ___ Zug“',
        promptAr: '«القطار المغادر حالاً» (مبني للمعلوم ومتزامن)',
        options: ['abfahrende', 'abgefahrene', 'abfahren'],
        correctAnswer: 'abfahrende',
        explanationDe: 'Aktiv und gleichzeitig → Partizip I: abfahrende.',
        explanationAr: 'فعل معلوم ومتزامن ← Partizip I: abfahrende.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b2-part-q1',
        promptDe: '„Die Prüfung, die bestanden wurde“ = „die ___ Prüfung“',
        promptAr: '«الامتحان الذي تم اجتيازه»',
        options: ['bestandene', 'bestehende', 'bestehenden'],
        correctAnswer: 'bestandene',
        explanationDe: 'Passiv & abgeschlossen → Partizip II + Endung -e: bestandene.',
        explanationAr: 'مبني للمجهول ومكتمل ← Partizip II: bestandene.',
      },
    ],
  },
  {
    id: 'gr-b2-indirekte-rede',
    level: 'B2',
    titleDe: 'Indirekte Rede und Konjunktiv I',
    titleAr: 'الكلام غير المباشر وصيغة Konjunktiv I',
    difficulty: 'anspruchsvoll',
    summaryDe: 'Aussagen, Studien und Interviews neutral wiedergeben – unverzichtbar für Presse, C1 & ÖSD.',
    summaryAr: 'نقل الآراء والدراسات والأخبار بموضوعية دون تبنّيها — أساسي للصحافة و B2/C1.',
    explanationDe:
      'In Nachrichten, wissenschaftlichen Zusammenfassungen und Prüfungsaufsätzen gibt man fremde Aussagen mit dem Konjunktiv I wieder (Verbstamm + -e, z. B. er sage, sie habe, es sei). Ist der Konjunktiv I identisch mit dem Indikativ (meist im Plural), weicht man auf den Konjunktiv II (sie sagten / würden sagen) aus.',
    explanationAr:
      'في الأخبار والتقارير الأكاديمية نستخدم Konjunktiv I لنقل كلام الآخرين بحيادية (مثل er sei, sie habe, es gebe). وإذا تطابقت الصيغة مع الحاضر العادي نستبدلها بـ Konjunktiv II.',
    rules: [
      {
        titleDe: 'Wichtigste Konjunktiv-I-Formen (3. Person Sg.)',
        titleAr: 'أهم صيغ Konjunktiv I للمفرد الغائب',
        pattern: 'sein → sei · haben → habe · werden → werde · können → könne · müssen → müsse · geben → gebe',
        detailDe: 'Der Experte betont, die Reform sei notwendig und könne den Fachkräftemangel lindern.',
        detailAr: 'يؤكد الخبير أن الإصلاح ضروري ويمكنه تخفيف نقص الكفاءات.',
      },
    ],
    examples: [
      { de: 'Die Ministerin erklärte, das neue Verfahren sei deutlich schneller.', ar: 'صرّحت الوزيرة أن الإجراء الجديد أسرع بكثير.' },
      { de: 'Laut Studie hätten viele Betriebe noch freie Ausbildungsplätze.', ar: 'بحسب الدراسة، لا يزال لدى العديد من الشركات مقاعد تدريب شاغرة.' },
    ],
    everydayUseDe: 'In Goethe C1, telc C1 Hochschule und ÖSD C1 beim Zusammenfassen von Texten & Grafiken unverzichtbar.',
    everydayUseAr: 'ضروري جداً عند تلخيص النصوص والرسوم البيانية في امتحانات C1 و C2.',
    commonMistakes: [
      {
        wrong: 'Er sagte, dass er ist krank.',
        correct: 'Er sagte, er sei krank. / Er sagte, dass er krank sei.',
        explanationDe: 'Im Nebensatz mit „dass“ steht das Verb am Ende; ohne „dass“ steht der Konjunktiv I auf Position 2.',
        explanationAr: 'مع dass يذهب الفعل للنهاية، وبدون dass يأتي فعل Konjunktiv I في الموقع الثاني.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b2-k1-p1',
        promptDe: '„Die Forscherin betont, diese Methode ___ sehr zuverlässig.“ (sein, Konj. I)',
        promptAr: '«تؤكد الباحثة أن هذه الطريقة موثوقة جداً.» (Konjunktiv I من sein)',
        options: ['sei', 'ist', 'wäre'],
        correctAnswer: 'sei',
        explanationDe: 'Konjunktiv I von „sein“ in der 3. Person Singular lautet „sei“.',
        explanationAr: 'صيغة Konjunktiv I للفعل sein مع المفرد الغائب هي sei.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b2-k1-q1',
        promptDe: 'Wann ersetzt man Konjunktiv I durch Konjunktiv II?',
        promptAr: 'متى نستبدل Konjunktiv I بـ Konjunktiv II في الكلام غير المباشر؟',
        options: [
          'Wenn Konjunktiv I genauso aussieht wie der Indikativ',
          'Immer in der 3. Person Singular',
          'Nur bei „sein“',
        ],
        correctAnswer: 'Wenn Konjunktiv I genauso aussieht wie der Indikativ',
        explanationDe: 'Ersatzregel: „sie haben“ (Indikativ = Konj. I) → „sie hätten“ (Konj. II).',
        explanationAr: 'عندما تتطابق صيغة Konjunktiv I مع الحاضر العادي (مثل sie haben ← sie hätten).',
      },
    ],
  },

  /* ============================== C1 ============================== */
  {
    id: 'gr-c1-nominalisierung',
    level: 'C1',
    titleDe: 'Nominalisierung & Verbalisierung (Wissenschafts- und Behördensprache)',
    titleAr: 'الاسميّة والفعلية (Nominalisierung & Verbalisierung) في لغة الجامعة والإدارة',
    difficulty: 'anspruchsvoll',
    summaryDe: 'Nebensätze mit weil/obwohl/während in kompakte Genitiv-Präpositionalgruppen umwandeln.',
    summaryAr: 'تحويل الجمل الفرعية إلى تراكيب اسمية مكثفة بحروف الجر ذات المضاف إليه (Genitiv).',
    explanationDe:
      'Akademische Texte und C1-Hochschulprüfungen zeichnen sich durch Nominalstil aus: Statt eines ganzen Nebensatzes nutzt man Präposition + Nomen (z. B. „Obwohl es stark regnete“ → „Trotz des starken Regens“). Umgekehrt hilft Verbalisierung, komplexe Sachtexte beim Lesen sofort zu verstehen.',
    explanationAr:
      'تتميز نصوص الجامعة وامتحانات C1 بالأسلوب الاسمي المكثف: نختصر الجملة الفرعية إلى حرف جر + اسم (مثل obwohl → trotz + Genitiv، و weil → wegen/aufgrund + Genitiv).',
    rules: [
      {
        titleDe: 'Wichtigste Umformungen (Verbal ↔ Nominal)',
        titleAr: 'أهم التحويلات في امتحانات C1',
        pattern: 'weil → wegen/aufgrund + Gen. · obwohl → trotz/ungeachtet + Gen. · wenn → bei + Dat. · um…zu → zur/zum + Nomen',
        detailDe: 'Weil die Kosten steigen → Aufgrund der steigenden Kosten.',
        detailAr: 'بسبب ارتفاع التكاليف: Aufgrund der steigenden Kosten.',
      },
    ],
    examples: [
      { de: 'Infolge des demografischen Wandels fehlen in vielen Branchen Fachkräfte.', ar: 'نتيجةً للتحول الديموغرافي تنقص الكفاءات في عدة قطاعات.' },
      { de: 'Bei rechtzeitiger Antragstellung verkürzt sich die Bearbeitungszeit.', ar: 'عند تقديم الطلب في الوقت المناسب تقصر مدة المعالجة.' },
      { de: 'Zur Förderung der Integration werden zusätzliche Sprachkurse angeboten.', ar: 'لتعزيز الاندماج تُقدَّم دورات لغة إضافية.' },
    ],
    everydayUseDe: 'Kernthema in telc C1 Hochschule, Goethe C1 und DSH/TestDaF.',
    everydayUseAr: 'موضوع جوهري في امتحانات telc C1 Hochschule و Goethe C1 و DSH.',
    commonMistakes: [
      {
        wrong: 'Trotz die hohen Kosten bauen wir das Labor aus.',
        correct: 'Trotz der hohen Kosten bauen wir das Labor aus.',
        explanationDe: '„trotz“ regiert im Standarddeutschen den Genitiv (Plural: der hohen Kosten).',
        explanationAr: 'حرف الجر trotz يتطلب حالة Genitiv في الألمانية الفصحى (der hohen Kosten).',
      },
    ],
    practiceItems: [
      {
        id: 'gr-c1-nom-p1',
        promptDe: 'Nominalisiere: „Weil die Nachfrage stark wächst“ → „Aufgrund ___ stark wachsenden Nachfrage“',
        promptAr: 'حوّل إلى الأسلوب الاسمي: «بسبب نمو الطلب القوي»',
        options: ['der', 'die', 'den'],
        correctAnswer: 'der',
        explanationDe: '„aufgrund“ verlangt den Genitiv; feminin Genitiv = „der“.',
        explanationAr: 'حرف الجر aufgrund يأخذ Genitiv، وللمؤنث يصبح der.',
      },
    ],
    quizItems: [
      {
        id: 'gr-c1-nom-q1',
        promptDe: 'Welche Präposition entspricht einem Konzessivsatz mit „obwohl“?',
        promptAr: 'أي حرف جر يعادل الجملة الاستدراكية بـ obwohl؟',
        options: ['ungeachtet / trotz', 'infolge', 'zwecks'],
        correctAnswer: 'ungeachtet / trotz',
        explanationDe: '„trotz“ und gehoben „ungeachtet“ (+ Genitiv) drücken einen Gegengrund aus.',
        explanationAr: 'trotz و ungeachtet (+ Genitiv) تعبّران عن الاستدراك مثل obwohl.',
      },
    ],
  },
  {
    id: 'gr-c1-subjektive-modalverben',
    level: 'C1',
    titleDe: 'Subjektive Modalverben (Vermutung & fremde Behauptung)',
    titleAr: 'الاستخدام الذاتي للأفعال المساعدة (التخمين ونقل الادعاءات)',
    difficulty: 'anspruchsvoll',
    summaryDe: 'muss (fast sicher), dürfte (wahrscheinlich), könnte (möglich), soll (Gerücht), will (Eigenbehauptung).',
    summaryAr: 'التفريق الدقيق بين درجات اليقين (muss/dürfte/könnte) وبين نقل قول الآخرين (soll) وادعاء الشخص عن نفسه (will).',
    explanationDe:
      'Modalverben können nicht nur Pflicht oder Fähigkeit ausdrücken, sondern auch die persönliche Einschätzung des Sprechers (epistemisch) oder die Distanzierung von einer fremden Aussage: „Er soll sehr reich sein“ (= Man sagt, er ist reich) vs. „Er will das Dokument abgeschickt haben“ (= Er behauptet es selbst, aber ich zweifle).',
    explanationAr:
      'تُستخدم الأفعال المساعدة في مستوى C1 للتعبير عن درجة التأكد أو الشك، وللتفريق الدقيق بين «يُقال عنه» (soll) و«يدّعي عن نفسه» (will).',
    rules: [
      {
        titleDe: 'Wahrscheinlichkeitsskala (sicher → unsicher)',
        titleAr: 'سُلّم درجات الاحتمال',
        pattern: 'muss (~95 %) > dürfte (~75 %) > mag/kann/könnte (~50 %) > kann nicht (~0 %)',
        detailDe: 'Vergangenheit immer mit Infinitiv Perfekt: Er dürfte den Zug verpasst haben.',
        detailAr: 'في الماضي نستخدم Infinitiv Perfekt مثل: Er dürfte den Zug verpasst haben.',
      },
      {
        titleDe: 'sollen vs. wollen (Quellenangabe)',
        titleAr: 'الفرق الجوهري بين sollen و wollen',
        pattern: 'sollen = andere behaupten es | wollen = das Subjekt behauptet es über sich selbst',
        detailDe: 'Der Zeuge will den Täter gesehen haben (eigene Behauptung mit Zweifel).',
        detailAr: 'يدّعي الشاهد أنه رأى الجاني (مع تشكيك المتحدث).',
      },
    ],
    examples: [
      { de: 'Die neue Klinik soll über modernste Geräte verfügen.', ar: 'يُقال إن العيادة الجديدة تمتلك أحدث الأجهزة.' },
      { de: 'Sie dürfte die Prüfung mit sehr gutem Ergebnis bestanden haben.', ar: 'من المرجح أنها اجتازت الامتحان بنتيجة ممتازة.' },
      { de: 'Er will von der Frist nichts gewusst haben.', ar: 'يدّعي أنه لم يكن يعلم شيئاً عن الموعد النهائي.' },
    ],
    everydayUseDe: 'Typisches C1/C2-Differenzierungsmerkmal in Hörtexten, Artikeln und Sprachbausteinen.',
    everydayUseAr: 'موضوع مميز جداً يظهر بكثرة في نصوص القراءة والاستماع والـ Sprachbausteine في C1 و C2.',
    commonMistakes: [
      {
        wrong: 'Der Politiker will laut Presse zurücktreten. (falsch, wenn die Presse es behauptet)',
        correct: 'Der Politiker soll laut Presse zurücktreten.',
        explanationDe: 'Wenn Dritte (die Presse) etwas berichten → „sollen“, nicht „wollen“.',
        explanationAr: 'عندما ينقل الآخرون (الصحافة) خبراً نستخدم sollen وليس wollen.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-c1-smod-p1',
        promptDe: '„Man sagt, das neue Gesetz werde bald beschlossen.“ = „Das neue Gesetz ___ bald beschlossen werden.“',
        promptAr: '«يُقال إن القانون الجديد سيُقَرّ قريباً.»',
        options: ['soll', 'will', 'darf'],
        correctAnswer: 'soll',
        explanationDe: '„Man sagt …“ (fremde Quelle) entspricht dem subjektiven Modalverb „sollen“.',
        explanationAr: '«يُقال» تعادل الفعل المساعد sollen في الاستخدام الذاتي.',
      },
    ],
    quizItems: [
      {
        id: 'gr-c1-smod-q1',
        promptDe: 'Welche Form drückt eine wahrscheinliche Vermutung über die Vergangenheit aus?',
        promptAr: 'أي جملة تعبر عن تخمين مرجح حول الماضي؟',
        options: [
          'Sie dürfte den Brief bereits erhalten haben.',
          'Sie darf den Brief erhalten.',
          'Sie musste den Brief erhalten.',
        ],
        correctAnswer: 'Sie dürfte den Brief bereits erhalten haben.',
        explanationDe: 'Konjunktiv II „dürfte“ + Infinitiv Perfekt (erhalten haben).',
        explanationAr: 'dürfte + Infinitiv Perfekt للتخمين المرجح في الماضي.',
      },
    ],
  },
];

/**
 * 72 prüfungsrelevante Vokabeln (A1–C2) über alle 18 Themenfelder mit Artikel, Plural,
 * Arabisch, Darija, Beispielsatz, Synonymen & Antonymen.
 */
export const PRO_VOCAB_ENTRIES: VocabEntry[] = [
  // A1 (12 neue Einträge)
  { id: 'vc-pro-a1-1', level: 'A1', theme: 'alltag-deutschland', word: 'Termin', article: 'der', plural: 'die Termine', partOfSpeech: 'Nomen', arTranslation: 'الموعد الرسمي', darijaTranslation: 'رونديفو / موعد', exampleDe: 'Ich habe am Dienstag um 10 Uhr einen Termin beim Arzt.', exampleAr: 'لديّ موعد عند الطبيب يوم الثلاثاء الساعة العاشرة.', synonyms: ['Verabredung'] },
  { id: 'vc-pro-a1-2', level: 'A1', theme: 'alltag-deutschland', word: 'Ausweis', article: 'der', plural: 'die Ausweise', partOfSpeech: 'Nomen', arTranslation: 'بطاقة الهوية', darijaTranslation: 'لاكارط ناسيونال', exampleDe: 'Bitte zeigen Sie Ihren Ausweis oder Reisepass.', exampleAr: 'يرجى إظهار بطاقة الهوية أو جواز السفر.', synonyms: ['Personalausweis'] },
  { id: 'vc-pro-a1-3', level: 'A1', theme: 'gesundheit', word: 'Apotheke', article: 'die', plural: 'die Apotheken', partOfSpeech: 'Nomen', arTranslation: 'الصيدلية', darijaTranslation: 'فارماسيان', exampleDe: 'Das Medikament bekommen Sie in der Apotheke gegenüber.', exampleAr: 'تحصل على الدواء من الصيدلية المقابلة.' },
  { id: 'vc-pro-a1-4', level: 'A1', theme: 'reisen-verkehr', word: 'Fahrkarte', article: 'die', plural: 'die Fahrkarten', partOfSpeech: 'Nomen', arTranslation: 'تذكرة السفر/القطار', darijaTranslation: 'ورقة الطران / البيي', exampleDe: 'Vergiss nicht, vor der Fahrt eine Fahrkarte zu kaufen.', exampleAr: 'لا تنسَ شراء تذكرة قبل الرحلة.', synonyms: ['Ticket', 'Fahrschein'] },
  { id: 'vc-pro-a1-5', level: 'A1', theme: 'wohnen-haushalt', word: 'Miete', article: 'die', plural: 'die Mieten', partOfSpeech: 'Nomen', arTranslation: 'الإيجار الشهري', darijaTranslation: 'لكرا', exampleDe: 'Die monatliche Miete beträgt 550 Euro warm.', exampleAr: 'الإيجار الشهري يبلغ 550 يورو شاملاً المصاريف.' },
  { id: 'vc-pro-a1-6', level: 'A1', theme: 'arbeit-beruf', word: 'Pause', article: 'die', plural: 'die Pausen', partOfSpeech: 'Nomen', arTranslation: 'الاستراحة', darijaTranslation: 'بوز / استراحة', exampleDe: 'Um 12:30 Uhr machen alle Kollegen eine halbe Stunde Pause.', exampleAr: 'في الساعة 12:30 يأخذ جميع الزملاء استراحة نصف ساعة.' },
  { id: 'vc-pro-a1-7', level: 'A1', theme: 'einkaufen', word: 'Angebot', article: 'das', plural: 'die Angebote', partOfSpeech: 'Nomen', arTranslation: 'العرض التجاري / التخفيض', darijaTranslation: 'بروموسيون / عرض', exampleDe: 'Heute sind Äpfel und Tomaten im Sonderangebot.', exampleAr: 'اليوم التفاح والطماطم في عرض خاص.' },
  { id: 'vc-pro-a1-8', level: 'A1', theme: 'bildung', word: 'Wörterbuch', article: 'das', plural: 'die Wörterbücher', partOfSpeech: 'Nomen', arTranslation: 'القاموس', darijaTranslation: 'ديكسيونير', exampleDe: 'Im Unterricht darf man das Wörterbuch benutzen.', exampleAr: 'في الحصة يُسمح باستخدام القاموس.' },
  { id: 'vc-pro-a1-9', level: 'A1', theme: 'kommunikation', word: 'Nachricht', article: 'die', plural: 'die Nachrichten', partOfSpeech: 'Nomen', arTranslation: 'الرسالة / الخبر', darijaTranslation: 'ميساج / خبر', exampleDe: 'Schick mir bitte eine kurze Nachricht, wenn du da bist.', exampleAr: 'أرسل لي رسالة قصيرة عندما تصل من فضلك.' },
  { id: 'vc-pro-a1-10', level: 'A1', theme: 'freizeit-hobbys', word: 'Ausflug', article: 'der', plural: 'die Ausflüge', partOfSpeech: 'Nomen', arTranslation: 'النزهة / الرحلة القصيرة', darijaTranslation: 'خرجة / رحلة', exampleDe: 'Am Sonntag machen wir einen Ausflug an den See.', exampleAr: 'يوم الأحد نقوم برحلة إلى البحيرة.' },
  { id: 'vc-pro-a1-11', level: 'A1', theme: 'ernaehrung', word: 'Rechnung', article: 'die', plural: 'die Rechnungen', partOfSpeech: 'Nomen', arTranslation: 'الفاتورة', darijaTranslation: 'لافاكتور / الحساب', exampleDe: 'Entschuldigung, können wir bitte die Rechnung haben?', exampleAr: 'عذراً، هل يمكننا الحصول على الفاتورة من فضلك؟' },
  { id: 'vc-pro-a1-12', level: 'A1', theme: 'gefuehle-charakter', word: 'pünktlich', partOfSpeech: 'Adjektiv', arTranslation: 'دقيق في المواعيد', darijaTranslation: 'مضبوط فالوقت', exampleDe: 'In Deutschland ist es sehr wichtig, pünktlich zu sein.', exampleAr: 'في ألمانيا من المهم جداً الالتزام بالوقت.', antonyms: ['unpünktlich', 'verspätet'] },

  // A2 (12 neue Einträge)
  { id: 'vc-pro-a2-1', level: 'A2', theme: 'reisen-verkehr', word: 'Verspätung', article: 'die', plural: 'die Verspätungen', partOfSpeech: 'Nomen', arTranslation: 'التأخير (في القطار/الموعد)', darijaTranslation: 'روطار', exampleDe: 'Der ICE nach Frankfurt hat heute 15 Minuten Verspätung.', exampleAr: 'قطار ICE إلى فرانكفورت متأخر اليوم 15 دقيقة.', antonyms: ['Pünktlichkeit'] },
  { id: 'vc-pro-a2-2', level: 'A2', theme: 'arbeit-beruf', word: 'Lebenslauf', article: 'der', plural: 'die Lebensläufe', partOfSpeech: 'Nomen', arTranslation: 'السيرة الذاتية', darijaTranslation: 'سيفي (CV)', exampleDe: 'Für die Bewerbung brauchen Sie einen tabellarischen Lebenslauf.', exampleAr: 'لتقديم الطلب تحتاج إلى سيرة ذاتية مرتبة في جدول.' },
  { id: 'vc-pro-a2-3', level: 'A2', theme: 'gesundheit', word: 'Krankenkasse', article: 'die', plural: 'die Krankenkassen', partOfSpeech: 'Nomen', arTranslation: 'صندوق التأمين الصحي', darijaTranslation: 'تأمين المرض', exampleDe: 'Nach der Ankunft meldet man sich bei einer Krankenkasse an.', exampleAr: 'بعد الوصول يسجّل الشخص في صندوق التأمين الصحي.' },
  { id: 'vc-pro-a2-4', level: 'A2', theme: 'wohnen-haushalt', word: 'Nebenkosten', article: 'die', plural: 'die Nebenkosten (Pl.)', partOfSpeech: 'Nomen', arTranslation: 'المصاريف الجانبية للسكن (ماء/تدفئة)', darijaTranslation: 'مصاريف الماء والتسخين', exampleDe: 'Sind Heizung und Wasser in den Nebenkosten enthalten?', exampleAr: 'هل التدفئة والماء مشمولان في المصاريف الجانبية؟' },
  { id: 'vc-pro-a2-5', level: 'A2', theme: 'alltag-deutschland', word: 'Anmeldung', article: 'die', plural: 'die Anmeldungen', partOfSpeech: 'Nomen', arTranslation: 'تسجيل العنوان / التسجيل الرسمي', darijaTranslation: 'التسجيل فالبلدية', exampleDe: 'Die Anmeldung im Bürgeramt muss innerhalb von zwei Wochen erfolgen.', exampleAr: 'يجب تسجيل السكن في مكتب المواطنين خلال أسبوعين.', antonyms: ['Abmeldung'] },
  { id: 'vc-pro-a2-6', level: 'A2', theme: 'ausbildung-studium', word: 'Zeugnis', article: 'das', plural: 'die Zeugnisse', partOfSpeech: 'Nomen', arTranslation: 'الشهادة الدراسية / كشف النقط', darijaTranslation: 'الشهادة / بيان النقط', exampleDe: 'Bitte legen Sie eine Kopie Ihres letzten Zeugnisses bei.', exampleAr: 'يرجى إرفاق نسخة من آخر شهادة دراسية.' },
  { id: 'vc-pro-a2-7', level: 'A2', theme: 'einkaufen', word: 'umtauschen', partOfSpeech: 'Verb', arTranslation: 'يستبدل سلعة', darijaTranslation: 'يبدّل حاجة شراتها', exampleDe: 'Die Jacke ist zu klein – kann ich sie umtauschen?', exampleAr: 'السترة صغيرة جداً، هل يمكنني استبدالها؟' },
  { id: 'vc-pro-a2-8', level: 'A2', theme: 'medien-technologie', word: 'herunterladen', partOfSpeech: 'Verb', arTranslation: 'يُحمِّل ملفاً من الإنترنت', darijaTranslation: 'يتيليشارجي', exampleDe: 'Du kannst das Übungsblatt als PDF herunterladen.', exampleAr: 'يمكنك تحميل ورقة التمارين بصيغة PDF.', antonyms: ['hochladen'] },
  { id: 'vc-pro-a2-9', level: 'A2', theme: 'kommunikation', word: 'Rückmeldung', article: 'die', plural: 'die Rückmeldungen', partOfSpeech: 'Nomen', arTranslation: 'الرد / التغذية الراجعة', darijaTranslation: 'الرد / الجواب', exampleDe: 'Vielen Dank im Voraus für Ihre schnelle Rückmeldung.', exampleAr: 'شكراً جزيلاً مسبقاً على ردّكم السريع.', synonyms: ['Antwort', 'Feedback'] },
  { id: 'vc-pro-a2-10', level: 'A2', theme: 'gesundheit', word: 'Rezept', article: 'das', plural: 'die Rezepte', partOfSpeech: 'Nomen', arTranslation: 'الوصفة الطبية / وصفة الطبخ', darijaTranslation: 'أوردونونس / وصفة', exampleDe: 'Die Ärztin hat mir ein Rezept gegen Husten verschrieben.', exampleAr: 'كتبت لي الطبيبة وصفة طبية ضد السعال.' },
  { id: 'vc-pro-a2-11', level: 'A2', theme: 'gefuehle-charakter', word: 'zuverlässig', partOfSpeech: 'Adjektiv', arTranslation: 'موثوق / يُعتمد عليه', darijaTranslation: 'معقول وكيتعوّل عليه', exampleDe: 'Unsere Auszubildende arbeitet sehr selbstständig und zuverlässig.', exampleAr: 'متدربتنا تعمل باستقلالية كبيرة ويمكن الاعتماد عليها.', antonyms: ['unzuverlässig'] },
  { id: 'vc-pro-a2-12', level: 'A2', theme: 'umwelt-klima', word: 'Mülltrennung', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'فرز النفايات', darijaTranslation: 'فرز الأزبال', exampleDe: 'Mülltrennung in Papier, Bio, Plastik und Restmüll ist in Deutschland Alltag.', exampleAr: 'فرز النفايات إلى ورق وعضوي وبلاستيك عادة يومية في ألمانيا.' },

  // B1 (12 neue Einträge)
  { id: 'vc-pro-b1-1', level: 'B1', theme: 'ausbildung-studium', word: 'Voraussetzung', article: 'die', plural: 'die Voraussetzungen', partOfSpeech: 'Nomen', arTranslation: 'الشرط الأساسي / المتطلب', darijaTranslation: 'شرط أساسي', exampleDe: 'Gute Deutschkenntnisse sind eine wichtige Voraussetzung für die Ausbildung.', exampleAr: 'إجادة اللغة الألمانية شرط أساسي مهم للتدريب المهني.', synonyms: ['Bedingung'] },
  { id: 'vc-pro-b1-2', level: 'B1', theme: 'arbeit-beruf', word: 'Vorstellungsgespräch', article: 'das', plural: 'die Vorstellungsgespräche', partOfSpeech: 'Nomen', arTranslation: 'مقابلة العمل', darijaTranslation: 'أونترتيان ديال الخدمة', exampleDe: 'Vor dem Vorstellungsgespräch informiere ich mich über den Betrieb.', exampleAr: 'قبل مقابلة العمل أجمع معلومات عن الشركة.' },
  { id: 'vc-pro-b1-3', level: 'B1', theme: 'kommunikation', word: 'Kompromiss', article: 'der', plural: 'die Kompromisse', partOfSpeech: 'Nomen', arTranslation: 'الحل الوسط', darijaTranslation: 'حل وسط', exampleDe: 'In der mündlichen Prüfung sollten wir einen guten Kompromiss finden.', exampleAr: 'في الامتحان الشفوي ينبغي أن نجد حلاً وسطاً مناسباً.' },
  { id: 'vc-pro-b1-4', level: 'B1', theme: 'gesellschaft-politik', word: 'Ehrenamt', article: 'das', plural: 'die Ehrenämter', partOfSpeech: 'Nomen', arTranslation: 'العمل التطوعي', darijaTranslation: 'العمل التطوعي', exampleDe: 'Viele Menschen engagieren sich im Ehrenamt für ihre Nachbarschaft.', exampleAr: 'يشارك كثير من الناس في العمل التطوعي لخدمة حيّهم.' },
  { id: 'vc-pro-b1-5', level: 'B1', theme: 'umwelt-klima', word: 'Nachhaltigkeit', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'الاستدامة البيئية', darijaTranslation: 'الاستدامة', exampleDe: 'Nachhaltigkeit spielt beim Einkaufen und Reisen eine immer größere Rolle.', exampleAr: 'تلعب الاستدامة دوراً متزايداً في التسوق والسفر.' },
  { id: 'vc-pro-b1-6', level: 'B1', theme: 'arbeit-beruf', word: 'Überstunde', article: 'die', plural: 'die Überstunden', partOfSpeech: 'Nomen', arTranslation: 'ساعة العمل الإضافي', darijaTranslation: 'السوايع الإضافية', exampleDe: 'Werden Überstunden bezahlt oder als Freizeit ausgeglichen?', exampleAr: 'هل تُدفع ساعات العمل الإضافي أم تُعوَّض بأوقات راحة؟' },
  { id: 'vc-pro-b1-7', level: 'B1', theme: 'alltag-deutschland', word: 'Kündigungsfrist', article: 'die', plural: 'die Kündigungsfristen', partOfSpeech: 'Nomen', arTranslation: 'مهلة إلغاء العقد', darijaTranslation: 'أجل فسخ العقد', exampleDe: 'Die gesetzliche Kündigungsfrist für Mietverträge beträgt meist drei Monate.', exampleAr: 'مهلة فسخ عقد الإيجار القانونية تبلغ غالباً ثلاثة أشهر.' },
  { id: 'vc-pro-b1-8', level: 'B1', theme: 'bildung', word: 'Weiterbildung', article: 'die', plural: 'die Weiterbildungen', partOfSpeech: 'Nomen', arTranslation: 'التكوين المستمر / التطوير المهني', darijaTranslation: 'تكوين مستمر', exampleDe: 'Durch eine Weiterbildung verbessern sich meine Aufstiegschancen.', exampleAr: 'من خلال التكوين المستمر تتحسن فرص ترقيتي.' },
  { id: 'vc-pro-b1-9', level: 'B1', theme: 'medien-technologie', word: 'Datenschutz', article: 'der', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'حماية البيانات الشخصية', darijaTranslation: 'حماية المعطيات', exampleDe: 'In Deutschland und der EU hat der Datenschutz einen sehr hohen Stellenwert.', exampleAr: 'في ألمانيا والاتحاد الأوروبي تحظى حماية البيانات بمكانة عالية جداً.' },
  { id: 'vc-pro-b1-10', level: 'B1', theme: 'kommunikation', word: 'überzeugen', partOfSpeech: 'Verb', arTranslation: 'يُقنع', darijaTranslation: 'يقنع', exampleDe: 'Mit konkreten Beispielen kannst du die Prüfer schnell überzeugen.', exampleAr: 'بأمثلة ملموسة يمكنك إقناع الممتحنين بسرعة.' },
  { id: 'vc-pro-b1-11', level: 'B1', theme: 'wirtschaft', word: 'Ausgabe', article: 'die', plural: 'die Ausgaben', partOfSpeech: 'Nomen', arTranslation: 'النفقة / المصروف', darijaTranslation: 'المصاريف', exampleDe: 'Man sollte Einnahmen und monatliche Ausgaben gut planen.', exampleAr: 'ينبغي التخطيط الجيد للمداخيل والمصاريف الشهرية.', antonyms: ['Einnahme'] },
  { id: 'vc-pro-b1-12', level: 'B1', theme: 'gesundheit', word: 'Ernährung', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'التغذية الصحية', darijaTranslation: 'التغذية', exampleDe: 'Eine ausgewogene Ernährung und Sport beugen vielen Krankheiten vor.', exampleAr: 'التغذية المتوازنة والرياضة تقيان من أمراض كثيرة.' },

  // B2 (12 neue Einträge)
  { id: 'vc-pro-b2-1', level: 'B2', theme: 'arbeit-beruf', word: 'Fachkräftemangel', article: 'der', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'نقص العمالة الماهرة والكفاءات', darijaTranslation: 'نقص الكفاءات المهنية', exampleDe: 'Wegen des Fachkräftemangels suchen Kliniken und IT-Firmen weltweit Personal.', exampleAr: 'بسبب نقص الكفاءات تبحث المستشفيات وشركات التقنية عن موظفين حول العالم.' },
  { id: 'vc-pro-b2-2', level: 'B2', theme: 'ausbildung-studium', word: 'Anerkennung', article: 'die', plural: 'die Anerkennungen', partOfSpeech: 'Nomen', arTranslation: 'الاعتراف الرسمي بالشهادات', darijaTranslation: 'معادلة الديبلوم', exampleDe: 'Für reglementierte Berufe wie Pflege ist die Anerkennung des Abschlusses Pflicht.', exampleAr: 'في المهن المنظمة كالتمريض يُعد الاعتراف بالشهادة إلزامياً.' },
  { id: 'vc-pro-b2-3', level: 'B2', theme: 'kommunikation', word: 'Stellungnahme', article: 'die', plural: 'die Stellungnahmen', partOfSpeech: 'Nomen', arTranslation: 'إبداء الرأي / الموقف الرسمي', darijaTranslation: 'تقديم رأي مفصل', exampleDe: 'In der B2-Schreibprüfung verfassen Sie eine differenzierte Stellungnahme.', exampleAr: 'في امتحان الكتابة B2 تكتب موقفاً مفصلاً ومتوازناً.' },
  { id: 'vc-pro-b2-4', level: 'B2', theme: 'arbeit-beruf', word: 'Vereinbarkeit', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'التوفيق بين مجالين (العمل والأسرة)', darijaTranslation: 'التوازن بين الخدمة والدار', exampleDe: 'Flexible Arbeitszeiten fördern die Vereinbarkeit von Beruf und Familie.', exampleAr: 'ساعات العمل المرنة تدعم التوفيق بين المهنة والأسرة.' },
  { id: 'vc-pro-b2-5', level: 'B2', theme: 'gesellschaft-politik', word: 'Chancengleichheit', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'تكافؤ الفرص', darijaTranslation: 'تكافؤ الفرص', exampleDe: 'Kostenfreie Bildung ist ein zentraler Baustein für Chancengleichheit.', exampleAr: 'التعليم المجاني ركيزة أساسية لتكافؤ الفرص.' },
  { id: 'vc-pro-b2-6', level: 'B2', theme: 'umwelt-klima', word: 'Energiewende', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'التحول الطاقي نحو الطاقات المتجددة', darijaTranslation: 'التحول للطاقات المتجددة', exampleDe: 'Für die Energiewende werden tausende Elektriker und Ingenieure gebraucht.', exampleAr: 'لتحقيق التحول الطاقي هناك حاجة لآلاف الكهربائيين والمهندسين.' },
  { id: 'vc-pro-b2-7', level: 'B2', theme: 'kommunikation', word: 'einwenden', partOfSpeech: 'Verb', arTranslation: 'يعترض بحجة / يطرح تحفظاً', darijaTranslation: 'يعارض بحجة', exampleDe: 'Kritiker wenden ein, dass die Umsetzung zu kostspielig sei.', exampleAr: 'يعترض المنتقدون بأن التنفيذ مكلف للغاية.', synonyms: ['entgegnen'] },
  { id: 'vc-pro-b2-8', level: 'B2', theme: 'medien-technologie', word: 'Automatisierung', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'الأتمتة والمكننة الرقمية', darijaTranslation: 'الأتمتة', exampleDe: 'Durch Automatisierung verändern sich viele Berufsbilder grundlegend.', exampleAr: 'بفعل الأتمتة تتغير العديد من المهن جذرياً.' },
  { id: 'vc-pro-b2-9', level: 'B2', theme: 'wirtschaft', word: 'Wettbewerbsfähigkeit', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'القدرة التنافسية', darijaTranslation: 'القدرة التنافسية', exampleDe: 'Forschung und Ausbildung sichern die Wettbewerbsfähigkeit eines Landes.', exampleAr: 'البحث والتدريب يضمنان القدرة التنافسية لأي بلد.' },
  { id: 'vc-pro-b2-10', level: 'B2', theme: 'alltag-deutschland', word: 'Aufenthaltserlaubnis', article: 'die', plural: 'die Aufenthaltserlaubnisse', partOfSpeech: 'Nomen', arTranslation: 'تصريح الإقامة في ألمانيا', darijaTranslation: 'بطاقة الإقامة', exampleDe: 'Nach der Einreise beantragt man bei der Ausländerbehörde die Aufenthaltserlaubnis.', exampleAr: 'بعد الدخول يتقدم المرء بطلب تصريح الإقامة لدى مكتب الأجانب.' },
  { id: 'vc-pro-b2-11', level: 'B2', theme: 'kommunikation', word: 'abwägen', partOfSpeech: 'Verb', arTranslation: 'يوازن بين الإيجابيات والسلبيات', darijaTranslation: 'يوازن بين الحسنات والسيئات', exampleDe: 'Vor einer wichtigen Entscheidung sollte man Vor- und Nachteile sorgfältig abwägen.', exampleAr: 'قبل اتخاذ قرار مهم ينبغي الموازنة بدقة بين المزايا والعيوب.' },
  { id: 'vc-pro-b2-12', level: 'B2', theme: 'bildung', word: 'Eigeninitiative', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'المبادرة الذاتية', darijaTranslation: 'روح المبادرة', exampleDe: 'Arbeitgeber schätzen Teamfähigkeit und hohe Eigeninitiative.', exampleAr: 'يُقدّر أصحاب العمل روح الفريق والمبادرة الذاتية العالية.' },

  // C1 (12 neue Einträge)
  { id: 'vc-pro-c1-1', level: 'C1', theme: 'wissenschaft', word: 'Erkenntnisgewinn', article: 'der', plural: 'die Erkenntnisgewinne', partOfSpeech: 'Nomen', arTranslation: 'المكسب المعرفي / الإضافة العلمية', exampleDe: 'Die Langzeitstudie liefert einen bedeutenden Erkenntnisgewinn für die Bildungsforschung.', exampleAr: 'تقدم الدراسة طويلة الأمد إضافة معرفية مهمة لأبحاث التعليم.' },
  { id: 'vc-pro-c1-2', level: 'C1', theme: 'gesellschaft-politik', word: 'Strukturwandel', article: 'der', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'التحول البنيوي والاقتصادي', exampleDe: 'Der Strukturwandel erfordert neue Konzepte für Weiterbildung und Mobilität.', exampleAr: 'يتطلب التحول البنيوي تصورات جديدة للتكوين المستمر والتنقل.' },
  { id: 'vc-pro-c1-3', level: 'C1', theme: 'kommunikation', word: 'differenziert', partOfSpeech: 'Adjektiv', arTranslation: 'دقيق ومتوازن (غير سطحي)', exampleDe: 'In der C1-Erörterung wird eine differenzierte Betrachtung erwartet.', exampleAr: 'في مقال C1 يُتوقع طرح نظرة دقيقة ومتوازنة.', antonyms: ['pauschal', 'einseitig'] },
  { id: 'vc-pro-c1-4', level: 'C1', theme: 'wissenschaft', word: 'Aussagekraft', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'القوة الدلالية / المصداقية الإحصائية', exampleDe: 'Ohne repräsentative Stichprobe ist die Aussagekraft einer Umfrage begrenzt.', exampleAr: 'دون عينة تمثيلية تكون القوة الدلالية للاستطلاع محدودة.' },
  { id: 'vc-pro-c1-5', level: 'C1', theme: 'wirtschaft', word: 'Subvention', article: 'die', plural: 'die Subventionen', partOfSpeech: 'Nomen', arTranslation: 'الدعم المالي الحكومي', exampleDe: 'Staatliche Subventionen sollen Investitionen in grüne Technologien beschleunigen.', exampleAr: 'يهدف الدعم الحكومي إلى تسريع الاستثمار في التقنيات الخضراء.' },
  { id: 'vc-pro-c1-6', level: 'C1', theme: 'gesellschaft-politik', word: 'Partizipation', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'المشاركة المجتمعية والسياسية', exampleDe: 'Sprachkompetenz ist der Schlüssel zu gesellschaftlicher Partizipation.', exampleAr: 'الكفاءة اللغوية هي مفتاح المشاركة المجتمعية.', synonyms: ['Teilhabe'] },
  { id: 'vc-pro-c1-7', level: 'C1', theme: 'kommunikation', word: 'relativieren', partOfSpeech: 'Verb', arTranslation: 'يضع أمراً في حجمه النسبي / يخفف من إطلاقه', exampleDe: 'Die Autorin relativiert diese These durch aktuelle Vergleichsdaten.', exampleAr: 'تضع المؤلفة هذه الأطروحة في إطارها النسبي عبر بيانات مقارنة حديثة.' },
  { id: 'vc-pro-c1-8', level: 'C1', theme: 'wissenschaft', word: 'Kausalität', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'العلاقة السببية (وليس مجرد التزامن)', exampleDe: 'Eine statistische Korrelation beweist noch keine eindeutige Kausalität.', exampleAr: 'الارتباط الإحصائي لا يثبت وحده علاقة سببية قاطعة.' },
  { id: 'vc-pro-c1-9', level: 'C1', theme: 'bildung', word: 'Zulassungsvoraussetzung', article: 'die', plural: 'die Zulassungsvoraussetzungen', partOfSpeech: 'Nomen', arTranslation: 'شرط القبول الجامعي', exampleDe: 'Für deutschsprachige Studiengänge ist C1 Hochschule eine gängige Zulassungsvoraussetzung.', exampleAr: 'للبرامج الجامعية بالألمانية يُعد C1 Hochschule شرط قبول شائعاً.' },
  { id: 'vc-pro-c1-10', level: 'C1', theme: 'medien-technologie', word: 'Transparenz', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'الشفافية والوضوح', exampleDe: 'Beim Einsatz von KI in der Medizin fordern Fachleute höchste Transparenz.', exampleAr: 'عند استخدام الذكاء الاصطناعي في الطب يطالب المختصون بأعلى درجات الشفافية.' },
  { id: 'vc-pro-c1-11', level: 'C1', theme: 'kommunikation', word: 'untermauern', partOfSpeech: 'Verb', arTranslation: 'يدعم حجة بالأدلة والأرقام', exampleDe: 'Sie untermauert ihre Position mit zwei aktuellen Studien.', exampleAr: 'تدعم موقفها بدراستين حديثتين.', synonyms: ['belegen', 'stützen'] },
  { id: 'vc-pro-c1-12', level: 'C1', theme: 'umwelt-klima', word: 'Ressourcenschonung', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'الحفاظ على الموارد الطبيعية', exampleDe: 'Kreislaufwirtschaft leistet einen messbaren Beitrag zur Ressourcenschonung.', exampleAr: 'يسهم الاقتصاد الدائري إسهاماً ملموساً في الحفاظ على الموارد.' },

  // C2 (12 neue Einträge)
  { id: 'vc-pro-c2-1', level: 'C2', theme: 'wissenschaft', word: 'Paradigmenwechsel', article: 'der', plural: 'die Paradigmenwechsel', partOfSpeech: 'Nomen', arTranslation: 'تحوّل جذري في النموذج الفكري والعلمي', exampleDe: 'Die generative KI markiert einen historischen Paradigmenwechsel in der Wissensarbeit.', exampleAr: 'يمثل الذكاء الاصطناعي التوليدي تحولاً جذرياً في العمل المعرفي.' },
  { id: 'vc-pro-c2-2', level: 'C2', theme: 'kommunikation', word: 'Ambivalenz', article: 'die', plural: 'die Ambivalenzen', partOfSpeech: 'Nomen', arTranslation: 'الازدواجية والتناقض الداخلي في التقييم', exampleDe: 'Der Essay beleuchtet die Ambivalenz technischer Fortschrittsversprechen.', exampleAr: 'يسلط المقال الضوء على ازدواجية وعود التقدم التقني.' },
  { id: 'vc-pro-c2-3', level: 'C2', theme: 'gesellschaft-politik', word: 'Diskursfähigkeit', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'القدرة على خوض النقاش العام الحضاري', exampleDe: 'Eine demokratische Öffentlichkeit lebt von konstruktiver Diskursfähigkeit.', exampleAr: 'تعتمد الحياة العامة الديمقراطية على القدرة على الحوار البنّاء.' },
  { id: 'vc-pro-c2-4', level: 'C2', theme: 'kommunikation', word: 'prägnant', partOfSpeech: 'Adjektiv', arTranslation: 'موجز ودقيق ومعبّر بقوة', exampleDe: 'Eine prägnante Schlussfolgerung hinterlässt bei Prüfern einen bleibenden Eindruck.', exampleAr: 'الخاتمة الموجزة والدقيقة تترك انطباعاً قوياً لدى الممتحنين.', synonyms: ['treffend', 'pointiert'] },
  { id: 'vc-pro-c2-5', level: 'C2', theme: 'wissenschaft', word: 'Interdisziplinarität', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'تداخل وتكامل التخصصات العلمية', exampleDe: 'Komplexe Klimaprobleme lassen sich nur durch echte Interdisziplinarität lösen.', exampleAr: 'لا يمكن حل مشكلات المناخ المعقدة إلا بتكامل التخصصات.' },
  { id: 'vc-pro-c2-6', level: 'C2', theme: 'wirtschaft', word: 'Resilienz', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'المرونة والقدرة على الصمود أمام الأزمات', exampleDe: 'Lieferketten sollen künftig eine deutlich höhere Resilienz aufweisen.', exampleAr: 'ينبغي أن تتمتع سلاسل الإمداد مستقبلاً بمرونة وقدرة صمود أعلى.' },
  { id: 'vc-pro-c2-7', level: 'C2', theme: 'kommunikation', word: 'konterkarieren', partOfSpeech: 'Verb', arTranslation: 'يُقوّض أو يعاكس هدفاً مقصوداً', exampleDe: 'Kurzfristige Sparmaßnahmen können langfristige Bildungsziele konterkarieren.', exampleAr: 'قد تقوّض إجراءات التقشف قصيرة الأمد أهداف التعليم بعيدة الأمد.' },
  { id: 'vc-pro-c2-8', level: 'C2', theme: 'gesellschaft-politik', word: 'Tragweite', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'المدى والأثر بعيد النطاق لقرار ما', exampleDe: 'Die gesellschaftliche Tragweite dieser Reform wird erst in Jahren sichtbar sein.', exampleAr: 'لن يظهر الأثر المجتمعي العميق لهذا الإصلاح إلا بعد سنوات.' },
  { id: 'vc-pro-c2-9', level: 'C2', theme: 'kommunikation', word: 'nuanciert', partOfSpeech: 'Adjektiv', arTranslation: 'دقيق الفروق ومراعي التفاصيل الدقيقة', exampleDe: 'Auf C2-Niveau argumentiert man nuanciert statt schwarz-weiß.', exampleAr: 'في مستوى C2 تكون الحجج دقيقة ومراعية للفروق لا سطحية.' },
  { id: 'vc-pro-c2-10', level: 'C2', theme: 'wissenschaft', word: 'Plausibilität', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'المعقولية والوجاهة المنطقية', exampleDe: 'Jede Hypothese muss auf ihre empirische Plausibilität hin überprüft werden.', exampleAr: 'يجب فحص كل فرضية من حيث وجاهتها ومعقوليتها التجريبية.' },
  { id: 'vc-pro-c2-11', level: 'C2', theme: 'kommunikation', word: 'hervorstechen', partOfSpeech: 'Verb', arTranslation: 'يبرز بوضوح ويتفوق على غيره', exampleDe: 'Sein Vortrag stach durch sprachliche Eleganz und klare Struktur hervor.', exampleAr: 'برز عرضه التقديمي بأناقة اللغة ووضوح البنية.' },
  { id: 'vc-pro-c2-12', level: 'C2', theme: 'gesellschaft-politik', word: 'Konsensfähigkeit', article: 'die', plural: '—', partOfSpeech: 'Nomen', arTranslation: 'القدرة على بناء التوافق والإجماع', exampleDe: 'In kontroversen Debatten zeigt sich echte Führung in hoher Konsensfähigkeit.', exampleAr: 'في النقاشات الجدلية تتجلى القيادة الحقيقية في القدرة على بناء التوافق.' },
];

/**
 * 24 zusätzliche Quiz-Fragen (A1–C2) für Artikel, Konjugation, Satzbau & Prüfungsgrammatik.
 */
export const PRO_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'pq-a1-1',
    level: 'A1',
    category: 'grammatik',
    topicId: 'gr-a1-modalverben',
    topicLabelDe: 'Modalverben',
    topicLabelAr: 'الأفعال المساعدة',
    format: 'multiple-choice',
    difficulty: 'leicht',
    promptDe: '„Am Samstag ___ ich leider arbeiten.“',
    promptAr: '«يوم السبت يجب أن أعمل للأسف.»',
    options: ['muss', 'musst', 'müssen', 'müsst'],
    correctAnswer: 'muss',
    explanationDe: '1. Person Singular von müssen lautet „ich muss“.',
    explanationAr: 'تصريف müssen مع ich هو muss.',
  },
  {
    id: 'pq-a1-2',
    level: 'A1',
    category: 'grammatik',
    topicId: 'gr-a1-perfekt',
    topicLabelDe: 'Perfekt',
    topicLabelAr: 'الماضي التام',
    format: 'fill-blank',
    difficulty: 'leicht',
    promptDe: '„Gestern ___ wir mit dem Zug nach Bonn gefahren.“',
    promptAr: '«أمس سافرنا بالقطار إلى بون.»',
    options: ['sind', 'haben', 'waren', 'werden'],
    correctAnswer: 'sind',
    explanationDe: '„fahren“ (Ortswechsel) bildet das Perfekt mit „sein“: wir sind gefahren.',
    explanationAr: 'الفعل fahren يدل على حركة فيأخذ sein: wir sind gefahren.',
  },
  {
    id: 'pq-a2-1',
    level: 'A2',
    category: 'grammatik',
    topicId: 'gr-a2-wechselpraepositionen',
    topicLabelDe: 'Wechselpräpositionen',
    topicLabelAr: 'حروف الجر المتغيرة',
    format: 'multiple-choice',
    difficulty: 'mittel',
    promptDe: '„Ich stelle die Flasche auf ___ Tisch.“ (der Tisch)',
    promptAr: '«أضع القنينة على الطاولة.» (حركة ← Wohin?)',
    options: ['den', 'dem', 'der', 'das'],
    correctAnswer: 'den',
    explanationDe: '„stellen“ drückt eine Richtung aus (Wohin?) → Akkusativ maskulin: den Tisch.',
    explanationAr: 'stellen يدل على الحركة والوضع ← Akkusativ للمذكر: den.',
  },
  {
    id: 'pq-a2-2',
    level: 'A2',
    category: 'grammatik',
    topicId: 'gr-a2-komparativ-superlativ',
    topicLabelDe: 'Komparativ & Vergleiche',
    topicLabelAr: 'المقارنة',
    format: 'fill-blank',
    difficulty: 'leicht',
    promptDe: '„Der Deutschkurs am Morgen ist besser ___ der Kurs am Abend.“',
    promptAr: '«دورة الألمانية الصباحية أفضل من الدورة المسائية.»',
    options: ['als', 'wie', 'so', 'ob'],
    correctAnswer: 'als',
    explanationDe: 'Nach dem Komparativ (besser) folgt immer „als“.',
    explanationAr: 'بعد صيغة المقارنة (besser) نستخدم دائماً als.',
  },
  {
    id: 'pq-b1-1',
    level: 'B1',
    category: 'grammatik',
    topicId: 'gr-b1-relativsaetze',
    topicLabelDe: 'Relativsätze',
    topicLabelAr: 'جمل الوصل',
    format: 'multiple-choice',
    difficulty: 'mittel',
    promptDe: '„Die Nachbarn, ___ ich beim Umzug geholfen habe, haben mich eingeladen.“',
    promptAr: '«الجيران الذين ساعدتهم في الانتقال دعوني.»',
    options: ['denen', 'den', 'die', 'der'],
    correctAnswer: 'denen',
    explanationDe: '„helfen“ + Dativ; Relativpronomen Dativ Plural = „denen“.',
    explanationAr: 'الفعل helfen يأخذ Dativ، وفي الجمع نستخدم denen.',
  },
  {
    id: 'pq-b1-2',
    level: 'B1',
    category: 'grammatik',
    topicId: 'gr-b1-passiv',
    topicLabelDe: 'Passiv mit Modalverb',
    topicLabelAr: 'المبني للمجهول',
    format: 'multiple-choice',
    difficulty: 'mittel',
    promptDe: '„Der Antrag muss bis zum 30. Mai online eingereicht ___.“',
    promptAr: '«يجب تقديم الطلب عبر الإنترنت حتى 30 مايو.»',
    options: ['werden', 'wird', 'wurde', 'worden'],
    correctAnswer: 'werden',
    explanationDe: 'Passiv mit Modalverb: Modalverb + Partizip II + werden.',
    explanationAr: 'المبني للمجهول مع فعل مساعد ينتهي بـ Partizip II + werden.',
  },
  {
    id: 'pq-b2-1',
    level: 'B2',
    category: 'grammatik',
    topicId: 'gr-b2-zweiteilige-konnektoren',
    topicLabelDe: 'Zweiteilige Konnektoren',
    topicLabelAr: 'الروابط المزدوجة',
    format: 'multiple-choice',
    difficulty: 'mittel',
    promptDe: '„___ besser man sich vorbereitet, ___ entspannter geht man in die Prüfung.“',
    promptAr: '«كلما استعددت بشكل أفضل، دخلت الامتحان بهدوء أكبر.»',
    options: ['Je … desto', 'Zwar … aber', 'Weder … noch', 'Entweder … oder'],
    correctAnswer: 'Je … desto',
    explanationDe: 'Proportionaler Vergleich mit zwei Komparativen → Je … desto.',
    explanationAr: 'علاقة تناسب طردي مع صيغتي مقارنة ← Je ... desto.',
  },
  {
    id: 'pq-b2-2',
    level: 'B2',
    category: 'grammatik',
    topicId: 'gr-b2-nomen-verb',
    topicLabelDe: 'Nomen-Verb-Verbindungen',
    topicLabelAr: 'التراكيب الاسمية-الفعلية',
    format: 'multiple-choice',
    difficulty: 'schwer',
    promptDe: '„Für weitere Rückfragen ___ ich Ihnen jederzeit gerne zur Verfügung.“',
    promptAr: '«لأي استفسارات إضافية أنا رهن إشارتكم في أي وقت.»',
    options: ['stehe', 'bin', 'stelle', 'bleibe'],
    correctAnswer: 'stehe',
    explanationDe: 'Feste Nomen-Verb-Verbindung: „jemandem zur Verfügung stehen“.',
    explanationAr: 'التركيب الثابت: zur Verfügung stehen.',
  },
  {
    id: 'pq-c1-1',
    level: 'C1',
    category: 'grammatik',
    topicId: 'gr-c1-nominalisierung',
    topicLabelDe: 'Nominalisierung',
    topicLabelAr: 'الأسلوب الاسمي',
    format: 'multiple-choice',
    difficulty: 'schwer',
    promptDe: '„___ des starken Fachkräftemangels vereinfacht Deutschland die Einwanderung.“',
    promptAr: '«بسبب النقص الحاد في الكفاءات تُسهّل ألمانيا الهجرة.»',
    options: ['Angesichts', 'Trotz', 'Ungeachtet', 'Entgegen'],
    correctAnswer: 'Angesichts',
    explanationDe: '„angesichts + Genitiv“ bezeichnet den konkreten Grund/Ausgangspunkt.',
    explanationAr: 'angesichts (+ Genitiv) تعني «نظراً لـ / في ظل» وتعبر عن السبب.',
  },
  {
    id: 'pq-c1-2',
    level: 'C1',
    category: 'grammatik',
    topicId: 'gr-c1-subjektive-modalverben',
    topicLabelDe: 'Subjektive Modalverben',
    topicLabelAr: 'الأفعال المساعدة الذاتية',
    format: 'multiple-choice',
    difficulty: 'schwer',
    promptDe: '„Laut Medienberichten ___ das neue Programm schon im Herbst starten.“',
    promptAr: '«بحسب تقارير إعلامية، يُقال إن البرنامج الجديد سيبدأ في الخريف.»',
    options: ['soll', 'will', 'darf', 'mag'],
    correctAnswer: 'soll',
    explanationDe: 'Bei fremder Quelle („Laut Medienberichten“) verwendet man „sollen“.',
    explanationAr: 'لنقل خبر عن مصدر خارجي نستخدم sollen.',
  },
  {
    id: 'pq-c2-1',
    level: 'C2',
    category: 'wortschatz',
    topicId: 'vc-pro-c2-1',
    topicLabelDe: 'Wissenschaftssprache C2',
    topicLabelAr: 'اللغة الأكاديمية C2',
    format: 'multiple-choice',
    difficulty: 'schwer',
    promptDe: 'Welches Verb bedeutet „ein Ziel untergraben / zunichtemachen“?',
    promptAr: 'أي فعل يعني «يقوّض أو يعاكس هدفاً»؟',
    options: ['konterkarieren', 'untermauern', 'konstatieren', 'legitimieren'],
    correctAnswer: 'konterkarieren',
    explanationDe: '„konterkarieren“ = etwas entgegenwirken oder zunichtemachen.',
    explanationAr: 'الفعل konterkarieren يعني تقويض أو إفشال هدف معين.',
  },
  {
    id: 'pq-c2-2',
    level: 'C2',
    category: 'grammatik',
    topicId: 'gr-b2-indirekte-rede',
    topicLabelDe: 'Konjunktiv I & II',
    topicLabelAr: 'الكلام غير المباشر',
    format: 'multiple-choice',
    difficulty: 'schwer',
    promptDe: '„Die Gutachterin betonte, die Ergebnisse ___ noch vorläufig.“ (sein, Plural)',
    promptAr: '«أكدت الخبيرة أن النتائج ما زالت مؤقتة.» (صيغة Konjunktiv I للجمع)',
    options: ['seien', 'sind', 'wären gewesen', 'sei'],
    correctAnswer: 'seien',
    explanationDe: 'Konjunktiv I Plural von „sein“ lautet eindeutig „seien“.',
    explanationAr: 'صيغة Konjunktiv I لـ sein مع الجمع هي seien.',
  },
];

/**
 * 18-Fragen-Einstufungstest A1 → C2 (3 kalibrierte Fragen je GER-Stufe).
 */
export const PLACEMENT_TEST_QUESTIONS: PlacementQuestion[] = [
  // A1
  { id: 'pl-a1-1', level: 'A1', skill: 'Grammatik', promptDe: '„Ich ___ aus Marokko und wohne jetzt in Köln.“', promptAr: '«أنا قادم من المغرب وأسكن الآن في كولونيا.»', options: ['komme', 'kommst', 'kommt', 'kommen'], correctAnswer: 'komme', explanationDe: '1. Person Singular (ich) endet im Präsens auf -e: ich komme.', explanationAr: 'مع ich ينتهي الفعل بـ -e: ich komme.' },
  { id: 'pl-a1-2', level: 'A1', skill: 'Wortschatz', promptDe: '„Ich habe leider ___ Zeit.“', promptAr: '«للأسف ليس لديّ وقت.»', options: ['keine', 'nicht', 'kein', 'keinen'], correctAnswer: 'keine', explanationDe: '„die Zeit“ ist feminin → Negation von Nomen ohne Artikel: keine Zeit.', explanationAr: 'كلمة Zeit مؤنثة ونفيها بدون أداة هو keine.' },
  { id: 'pl-a1-3', level: 'A1', skill: 'Satzbau', promptDe: '„Morgen ___ wir um acht Uhr nach Berlin.“', promptAr: '«غداً نسافر الساعة الثامنة إلى برلين.»', options: ['fahren', 'fährt', 'fährst', 'gefahren'], correctAnswer: 'fahren', explanationDe: 'V2-Regel: Wenn „Morgen“ auf Position 1 steht, folgt das konjugierte Verb auf Position 2 (wir fahren).', explanationAr: 'قاعدة الموقع الثاني: بعد Morgen يأتي الفعل مباشرة مصرفاً مع wir.' },
  // A2
  { id: 'pl-a2-1', level: 'A2', skill: 'Grammatik', promptDe: '„Ich bleibe heute zu Hause, ___ ich Fieber habe.“', promptAr: '«أبقى اليوم في المنزل لأنني مصاب بالحمى.»', options: ['weil', 'denn', 'aber', 'oder'], correctAnswer: 'weil', explanationDe: 'Das Verb „habe“ steht am Satzende → Nebensatzkonjunktion „weil“ (nicht „denn“).', explanationAr: 'الفعل habe في نهاية الجملة ← نستخدم أداة الجملة الفرعية weil.' },
  { id: 'pl-a2-2', level: 'A2', skill: 'Grammatik', promptDe: '„Das Handy liegt auf ___ Tisch.“ (der Tisch)', promptAr: '«الهاتف موضوع على الطاولة.»', options: ['dem', 'den', 'der', 'das'], correctAnswer: 'dem', explanationDe: 'Wo liegt es? (Ruhe) → Dativ maskulin: auf dem Tisch.', explanationAr: 'سؤال «أين؟» (ثبات) ← Dativ للمذكر: dem.' },
  { id: 'pl-a2-3', level: 'A2', skill: 'Wortschatz', promptDe: '„Ich freue ___ sehr auf Ihren Besuch.“', promptAr: '«أنا سعيد جداً بزيارتكم.»', options: ['mich', 'mir', 'sich', 'dich'], correctAnswer: 'mich', explanationDe: '„sich freuen auf“ steht mit Akkusativ-Reflexivpronomen: ich freue mich.', explanationAr: 'الفعل sich freuen يأخذ الضمير mich مع ich.' },
  // B1
  { id: 'pl-b1-1', level: 'B1', skill: 'Grammatik', promptDe: '„Wenn ich mehr Zeit ___, würde ich einen Intensivkurs besuchen.“', promptAr: '«لو كان لديّ وقت أكثر، لالتحقتُ بدورة مكثفة.»', options: ['hätte', 'habe', 'hatte', 'haben'], correctAnswer: 'hätte', explanationDe: 'Irrealer Wunsch/Bedingung → Konjunktiv II: hätte.', explanationAr: 'شرط غير حقيقي ← Konjunktiv II: hätte.' },
  { id: 'pl-b1-2', level: 'B1', skill: 'Grammatik', promptDe: '„Die Bewerbung muss bis Freitag abgeschickt ___.“', promptAr: '«يجب إرسال طلب التقديم حتى يوم الجمعة.»', options: ['werden', 'wird', 'sein', 'worden'], correctAnswer: 'werden', explanationDe: 'Passiv mit Modalverb endet auf „Partizip II + werden“.', explanationAr: 'المبني للمجهول مع الفعل المساعد ينتهي بـ werden.' },
  { id: 'pl-b1-3', level: 'B1', skill: 'Satzbau', promptDe: '„Das ist die Kollegin, mit ___ ich das Projekt plane.“', promptAr: '«هذه هي الزميلة التي أخطط معها للمشروع.»', options: ['der', 'die', 'dem', 'denen'], correctAnswer: 'der', explanationDe: '„die Kollegin“ (fem.) + „mit“ (Dativ) → mit der.', explanationAr: 'Kollegin مؤنث و mit يأخذ Dativ ← der.' },
  // B2
  { id: 'pl-b2-1', level: 'B2', skill: 'Prüfungsdeutsch', promptDe: '„___ mehr man auf Deutsch liest, ___ schneller wächst der aktive Wortschatz.“', promptAr: '«كلما قرأتَ بالألمانية أكثر، نما رصيدك اللغوي أسرع.»', options: ['Je … desto', 'Sowohl … als auch', 'Zwar … aber', 'Weder … noch'], correctAnswer: 'Je … desto', explanationDe: 'Proportionale Steigerung mit zwei Komparativen → Je … desto.', explanationAr: 'علاقة طردية مع صيغتي مقارنة ← Je ... desto.' },
  { id: 'pl-b2-2', level: 'B2', skill: 'Wortschatz', promptDe: '„Bei Fragen stehe ich Ihnen gerne zur ___.“', promptAr: '«لأي أسئلة أنا رهن إشارتكم بكل سرور.»', options: ['Verfügung', 'Entscheidung', 'Stellung', 'Lösung'], correctAnswer: 'Verfügung', explanationDe: 'Feste Nomen-Verb-Verbindung: jemandem zur Verfügung stehen.', explanationAr: 'التعبير الرسمي الثابت: zur Verfügung stehen.' },
  { id: 'pl-b2-3', level: 'B2', skill: 'Grammatik', promptDe: '„Trotz ___ schlechten Wetters fand die Veranstaltung im Freien statt.“', promptAr: '«رغم الطقس السيئ أُقيمت الفعالية في الهواء الطلق.»', options: ['des', 'dem', 'das', 'der'], correctAnswer: 'des', explanationDe: '„trotz“ + Genitiv neutral (das Wetter → des schlechten Wetters).', explanationAr: 'حرف الجر trotz يأخذ Genitiv للمحايد: des.' },
  // C1
  { id: 'pl-c1-1', level: 'C1', skill: 'Grammatik', promptDe: '„Die Studie ___ laut Experten erst Ende des Jahres veröffentlicht werden.“ (fremde Quelle)', promptAr: '«بحسب الخبراء، يُقال إن الدراسة لن تُنشر إلا نهاية العام.»', options: ['soll', 'will', 'darf', 'mag'], correctAnswer: 'soll', explanationDe: 'Subjektives „sollen“ kennzeichnet eine fremde Aussage („laut Experten“).', explanationAr: 'نقل قول مصدر خارجي يُعبَّر عنه بالفعل sollen.' },
  { id: 'pl-c1-2', level: 'C1', skill: 'Satzbau', promptDe: '„Der erst kürzlich ___ Bericht zeigt deutliche Fortschritte.“', promptAr: '«التقرير الذي نُشر مؤخراً يُظهر تقدماً واضحاً.»', options: ['veröffentlichte', 'veröffentlichende', 'veröffentlichen', 'veröffentlichten'], correctAnswer: 'veröffentlichte', explanationDe: 'Erweitertes Partizipialattribut (passiv & abgeschlossen) → Partizip II + -e.', explanationAr: 'صفة اسم مفعول (مجهول ومكتمل) ← veröffentlichte.' },
  { id: 'pl-c1-3', level: 'C1', skill: 'Prüfungsdeutsch', promptDe: '„___ der knappen Ressourcen gelang es dem Team, das Ziel zu erreichen.“', promptAr: '«رغم شح الموارد تمكن الفريق من تحقيق الهدف.»', options: ['Ungeachtet', 'Infolge', 'Zwecks', 'Anhand'], correctAnswer: 'Ungeachtet', explanationDe: '„ungeachtet + Genitiv“ = trotz (gehobene C1-Schriftsprache).', explanationAr: 'ungeachtet (+ Genitiv) تعادل trotz في اللغة الأكاديمية.' },
  // C2
  { id: 'pl-c2-1', level: 'C2', skill: 'Wortschatz', promptDe: '„Kurzfristige Kürzungen könnten die langfristige Innovationskraft ___.“ (untergraben)', promptAr: '«قد تُقوّض التخفيضات قصيرة الأمد القدرة الابتكارية طويلة الأمد.»', options: ['konterkarieren', 'untermauern', 'beipflichten', 'anberaumen'], correctAnswer: 'konterkarieren', explanationDe: '„konterkarieren“ = etwas entgegenwirken / zunichtemachen.', explanationAr: 'konterkarieren تعني تقويض أو إفشال هدف.' },
  { id: 'pl-c2-2', level: 'C2', skill: 'Grammatik', promptDe: '„Es bleibt abzuwarten, inwieweit diese Maßnahme nachhaltige Wirkung ___.“', promptAr: '«يبقى أن ننتظر إلى أي مدى سيُحدث هذا الإجراء أثراً مستداماً.»', options: ['entfaltet', 'entfalten wird zu', 'entfaltete hätte', 'entfaltend'], correctAnswer: 'entfaltet', explanationDe: 'Feste gehobene Kollokation: „Wirkung entfalten“ (Nebensatz-Verbendstellung).', explanationAr: 'التلازم اللفظي الرفيع: Wirkung entfalten.' },
  { id: 'pl-c2-3', level: 'C2', skill: 'Prüfungsdeutsch', promptDe: '„Die Sachverständige betonte, es ___ dringend eine Reform erforderlich.“ (Konj. I)', promptAr: '«شددت الخبيرة على أن ثمة حاجة ماسة لإصلاح.»', options: ['sei', 'wäre sein', 'ist gewesen', 'würde'], correctAnswer: 'sei', explanationDe: 'Indirekte Rede im Konjunktiv I von „sein“ (3. Pers. Sg.) → „sei“.', explanationAr: 'صيغة Konjunktiv I القياسية لـ sein هي sei.' },
];

/**
 * 12 interaktive Satzbau-Übungen (A1–C2) für V2-Regel, Satzklammer, TeKaMoLo & Nebensätze.
 */
export const SENTENCE_BUILDER_DRILLS: SentenceBuilderDrill[] = [
  { id: 'sb-a1-1', level: 'A1', grammarFocusDe: 'V2-Regel (Zeitangabe auf Position 1)', grammarFocusAr: 'قاعدة الفعل في الموقع الثاني', hintDe: 'Beginne mit „Morgen“.', hintAr: 'ابدأ بكلمة Morgen ثم الفعل مباشرة.', tokens: ['Morgen', 'fahre', 'ich', 'mit', 'dem', 'Zug', 'nach', 'Hamburg.'], translationAr: 'غداً أسافر بالقطار إلى هامبورغ.', explanationDe: 'Steht eine Zeitangabe auf Position 1, rückt das Subjekt („ich“) direkt hinter das Verb auf Position 3.', explanationAr: 'عندما تأتي كلمة الزمن أولاً، يأتي الفعل ثانياً ثم الفاعل ثالثاً.' },
  { id: 'sb-a1-2', level: 'A1', grammarFocusDe: 'Modalverb-Satzklammer', grammarFocusAr: 'القوس الجملي مع الفعل المساعد', hintDe: 'Modalverb auf Position 2, Infinitiv am Ende.', hintAr: 'الفعل المساعد ثانياً والمصدر في النهاية.', tokens: ['Ich', 'muss', 'heute', 'meine', 'Hausaufgaben', 'machen.'], translationAr: 'يجب عليّ اليوم إنجاز واجباتي المنزلية.', explanationDe: '„muss“ (Pos. 2) und „machen“ (Satzende) bilden die Satzklammer.', explanationAr: 'muss في الموقع 2 و machen في آخر الجملة.' },
  { id: 'sb-a2-1', level: 'A2', grammarFocusDe: 'Nebensatz mit „weil“ (Verb am Ende)', grammarFocusAr: 'الجملة الفرعية مع weil', hintDe: 'Im weil-Satz wandert das konjugierte Verb ganz ans Ende.', hintAr: 'في جملة weil يذهب الفعل المصرف إلى آخر الجملة.', tokens: ['Ich', 'lerne', 'Deutsch,', 'weil', 'ich', 'in', 'Deutschland', 'arbeiten', 'möchte.'], translationAr: 'أتعلم الألمانية لأنني أرغب في العمل بألمانيا.', explanationDe: 'Im Nebensatz mit Modalverb steht das konjugierte Modalverb („möchte“) ganz am Ende hinter dem Infinitiv.', explanationAr: 'في الجملة الفرعية يأتي الفعل المساعد المصرف في النهاية تماماً بعد المصدر.' },
  { id: 'sb-a2-2', level: 'A2', grammarFocusDe: 'Perfekt mit „sein“', grammarFocusAr: 'الماضي التام مع sein', hintDe: 'Hilfsverb auf Position 2, Partizip II am Ende.', hintAr: 'الفعل المساعد ثانياً و Partizip II في النهاية.', tokens: ['Gestern', 'sind', 'wir', 'sehr', 'spät', 'nach', 'Hause', 'gekommen.'], translationAr: 'أمس عدنا إلى المنزل متأخرين جداً.', explanationDe: '„kommen“ bildet das Perfekt mit „sein“; „gekommen“ schließt den Satz ab.', explanationAr: 'الفعل kommen يأخذ sein و Partizip II يأتي في الآخر.' },
  { id: 'sb-b1-1', level: 'B1', grammarFocusDe: 'TeKaMoLo (Temporal–Kausal–Modal–Lokal)', grammarFocusAr: 'ترتيب الظروف TeKaMoLo', hintDe: 'Reihenfolge: Wann? → Warum? → Wie? → Wohin?', hintAr: 'الترتيب: متى؟ ← لماذا؟ ← كيف؟ ← أين؟', tokens: ['Er', 'fährt', 'heute', 'wegen', 'des', 'Termins', 'schnell', 'ins', 'Büro.'], translationAr: 'يذهب اليوم بسرعة إلى المكتب بسبب الموعد.', explanationDe: 'Te (heute) → Ka (wegen des Termins) → Mo (schnell) → Lo (ins Büro).', explanationAr: 'الترتيب الألماني الطبيعي للظروف: زمان ← سبب ← كيفية ← مكان.' },
  { id: 'sb-b1-2', level: 'B1', grammarFocusDe: 'Infinitiv mit „um … zu“', grammarFocusAr: 'جملة الغاية um ... zu', hintDe: '„um“ leitet den Nebensatz ein, „zu + Infinitiv“ schließt ihn ab.', hintAr: 'ابدأ الجزء الثاني بـ um وأنهِه بـ zu + المصدر.', tokens: ['Sie', 'übt', 'täglich,', 'um', 'die', 'Prüfung', 'sicher', 'zu', 'bestehen.'], translationAr: 'تتدرب يومياً لكي تجتاز الامتحان بثقة.', explanationDe: 'Gleiches Subjekt + Absicht → um … zu + Infinitiv am Ende.', explanationAr: 'نفس الفاعل والغاية ← um ... zu.' },
  { id: 'sb-b2-1', level: 'B2', grammarFocusDe: 'Zweiteiliger Konnektor „Je … desto“', grammarFocusAr: 'الرابط المزدوج je ... desto', hintDe: 'Im je-Satz Verb am Ende; im desto-Satz Verb direkt nach dem Komparativ!', hintAr: 'في جملة je الفعل في الآخر، وفي desto الفعل مباشرة بعد صيغة المقارنة.', tokens: ['Je', 'mehr', 'man', 'spricht,', 'desto', 'sicherer', 'wird', 'die', 'Aussprache.'], translationAr: 'كلما تحدثت أكثر، أصبحت مخارج الحروف أكثر ثقة.', explanationDe: 'Klassische B2-Prüfungsstruktur: „desto sicherer“ = Position 1, „wird“ = Position 2.', explanationAr: 'قاعدة أساسية في B2: الفعل يأتي مباشرة بعد desto + الصفة.' },
  { id: 'sb-b2-2', level: 'B2', grammarFocusDe: 'Passiv mit Modalverb', grammarFocusAr: 'المبني للمجهول مع فعل مساعد', hintDe: 'Subjekt → Modalverb → Zeit/Art → Partizip II + werden.', hintAr: 'الفاعل ← الفعل المساعد ← الظرف ← اسم المفعول + werden.', tokens: ['Alle', 'Unterlagen', 'müssen', 'fristgerecht', 'eingereicht', 'werden.'], translationAr: 'يجب تقديم جميع الوثائق ضمن المهلة المحددة.', explanationDe: '„müssen … eingereicht werden“ bildet die B2-Passiv-Satzklammer.', explanationAr: 'ترتيب المبني للمجهول مع فعل مساعد: müssen ... eingereicht werden.' },
  { id: 'sb-c1-1', level: 'C1', grammarFocusDe: 'Nominalstil im Vorfeld (Genitiv)', grammarFocusAr: 'الأسلوب الاسمي في بداية الجملة', hintDe: 'Beginne mit der Präpositionalgruppe „Angesichts…“.', hintAr: 'ابدأ بالعبارة الاسمية Angesichts متبوعة بالفعل مباشرة.', tokens: ['Angesichts', 'des', 'Fachkräftemangels', 'steigen', 'die', 'Ausbildungsangebote', 'deutlich.'], translationAr: 'في ظل نقص الكفاءات ترتفع عروض التدريب المهني بوضوح.', explanationDe: 'Die gesamte Nominalphrase besetzt Position 1; das Verb „steigen“ steht direkt auf Position 2.', explanationAr: 'العبارة الاسمية كلها تحتل الموقع 1، والفعل steigen يأتي في الموقع 2.' },
  { id: 'sb-c2-1', level: 'C2', grammarFocusDe: 'Indirekte Rede ohne „dass“ (Konjunktiv I)', grammarFocusAr: 'الكلام غير المباشر بصيغة Konjunktiv I', hintDe: 'Hauptsatz + Komma + indirekte Rede mit Verb auf Position 2.', hintAr: 'بدون dass يأتي فعل Konjunktiv I في الموقع الثاني.', tokens: ['Die', 'Studie', 'belegt,', 'diese', 'Reform', 'sei', 'langfristig', 'wirksam.'], translationAr: 'تثبت الدراسة أن هذا الإصلاح فعّال على المدى البعيد.', explanationDe: 'Ohne „dass“ bleibt der Konjunktiv I („sei“) auf Position 2 – eleganter C1/C2-Stil.', explanationAr: 'بدون dass يبقى الفعل sei في الموقع الثاني بأسلوب صحفي وأكاديمي رفيع.' },
];

/**
 * 12 gezielte Verb-Konjugations- & Präpositions-Drills (A1–C2).
 */
export const VERB_TRAINER_DRILLS: VerbDrillItem[] = [
  { id: 'vt-a1-1', level: 'A1', infinitive: 'sprechen', meaningAr: 'يتحدث', tenseLabelDe: 'Präsens (Vokalwechsel e → i)', pronoun: 'er / sie', promptSentence: 'Er ___ drei Sprachen fließend.', options: ['spricht', 'sprecht', 'spreche', 'sprichst'], correctAnswer: 'spricht', explanationDe: 'Starke Verben mit e → i: ich spreche, du sprichst, er/sie spricht.', explanationAr: 'يتغير حرف e إلى i مع du و er/sie/es: spricht.' },
  { id: 'vt-a1-2', level: 'A1', infinitive: 'fahren', meaningAr: 'يسافر / يقود', tenseLabelDe: 'Präsens (Vokalwechsel a → ä)', pronoun: 'du', promptSentence: 'Wann ___ du morgen nach München?', options: ['fährst', 'fahrst', 'fährt', 'fahre'], correctAnswer: 'fährst', explanationDe: '„fahren“ bekommt bei du und er/sie/es einen Umlaut: du fährst.', explanationAr: 'يأخذ الفعل fahren نقطتين (ä) مع du و er/sie: fährst.' },
  { id: 'vt-a2-1', level: 'A2', infinitive: 'warten', meaningAr: 'ينتظر', tenseLabelDe: 'Verb mit fester Präposition', pronoun: 'wir', promptSentence: 'Wir warten schon seit 20 Minuten ___ den Bus.', options: ['auf', 'für', 'an', 'über'], correctAnswer: 'auf', prepositionNote: 'warten auf + Akkusativ', explanationDe: 'Feste Verbindung: warten auf + Akkusativ (auf den Bus).', explanationAr: 'الفعل warten يأخذ دائماً حرف الجر auf + Akkusativ.' },
  { id: 'vt-a2-2', level: 'A2', infinitive: 'sich bewerben', meaningAr: 'يتقدم بطلب وظيفة/تدريب', tenseLabelDe: 'Reflexiv + feste Präposition', pronoun: 'ich', promptSentence: 'Ich bewerbe mich ___ einen Ausbildungsplatz.', options: ['um', 'für', 'auf', 'an'], correctAnswer: 'um', prepositionNote: 'sich bewerben um + Akkusativ (bei + Dativ)', explanationDe: 'Man bewirbt sich „um eine Stelle“ und „bei einer Firma“.', explanationAr: 'للتقدم لوظيفة نستخدم um، ولذكر الشركة نستخدم bei.' },
  { id: 'vt-b1-1', level: 'B1', infinitive: 'teilnehmen', meaningAr: 'يشارك في', tenseLabelDe: 'Trennbares Verb + Dativ', pronoun: 'sie (Sg.)', promptSentence: 'Sie nimmt nächsten Monat ___ dem B1-Kurs teil.', options: ['an', 'in', 'bei', 'auf'], correctAnswer: 'an', prepositionNote: 'teilnehmen an + Dativ', explanationDe: 'teilnehmen an + Dativ (an dem = am B1-Kurs).', explanationAr: 'الفعل المنفصل teilnehmen يأخذ an + Dativ.' },
  { id: 'vt-b1-2', level: 'B1', infinitive: 'sein / haben (Konjunktiv II)', meaningAr: 'لو كان (تمنّي)', tenseLabelDe: 'Konjunktiv II', pronoun: 'wir', promptSentence: 'Wenn wir schon in Berlin ___, würden wir das Museum besuchen.', options: ['wären', 'waren', 'sind', 'seien'], correctAnswer: 'wären', explanationDe: 'Irrealer Bedingungssatz: Konjunktiv II Plural von „sein“ = wären.', explanationAr: 'صيغة Konjunktiv II لـ sein مع الجمع هي wären.' },
  { id: 'vt-b2-1', level: 'B2', infinitive: 'abhängen', meaningAr: 'يعتمد على', tenseLabelDe: 'Verb mit Präposition + Dativ', pronoun: 'es', promptSentence: 'Der Erfolg hängt stark ___ regelmäßiger Übung ab.', options: ['von', 'auf', 'an', 'mit'], correctAnswer: 'von', prepositionNote: 'abhängen von + Dativ', explanationDe: 'Feste Rektion: abhängen von + Dativ.', explanationAr: 'يعتمد على: abhängen von + Dativ.' },
  { id: 'vt-b2-2', level: 'B2', infinitive: 'beitragen', meaningAr: 'يسهم في', tenseLabelDe: 'Prüfungsverb B2/C1', pronoun: 'das', promptSentence: 'Sprachpraxis trägt entscheidend ___ Integration bei.', options: ['zur', 'für die', 'auf die', 'an die'], correctAnswer: 'zur', prepositionNote: 'beitragen zu + Dativ', explanationDe: 'beitragen zu + Dativ (zu der = zur Integration).', explanationAr: 'الفعل beitragen يأخذ zu + Dativ.' },
  { id: 'vt-c1-1', level: 'C1', infinitive: 'zurückführen', meaningAr: 'يُرجِع السبب إلى', tenseLabelDe: 'Wissenschaftsverb C1', pronoun: 'Forscher', promptSentence: 'Die Experten führen diesen Trend ___ den demografischen Wandel zurück.', options: ['auf', 'an', 'zu', 'über'], correctAnswer: 'auf', prepositionNote: 'etwas zurückführen auf + Akkusativ', explanationDe: 'Feste akademische Verbindung: etwas auf eine Ursache zurückführen (Akk.).', explanationAr: 'تعبير أكاديمي مهم: zurückführen auf + Akkusativ.' },
  { id: 'vt-c2-1', level: 'C2', infinitive: 'einhergehen', meaningAr: 'يترافق / يتلازم مع', tenseLabelDe: 'Gehobenes C2-Verb', pronoun: 'der Wandel', promptSentence: 'Technischer Fortschritt geht häufig ___ neuen ethischen Fragen einher.', options: ['mit', 'bei', 'durch', 'unter'], correctAnswer: 'mit', prepositionNote: 'einhergehen mit + Dativ', explanationDe: 'einhergehen mit + Dativ = gleichzeitig auftreten / verbunden sein mit.', explanationAr: 'الفعل einhergehen يأخذ دائماً mit + Dativ.' },
];
