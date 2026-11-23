import type {
  PrepositionEntry,
  SkillLesson,
  VerbEntry,
} from '../../types/learningCenter';

/* ============================================================================
 * VERBEN (A1–C1)
 * ============================================================================ */
export const VERB_ENTRIES: VerbEntry[] = [
  {
    id: 'vb-a1-sein',
    level: 'A1',
    infinitive: 'sein',
    arTranslation: 'يكون',
    verbType: 'unregelmäßig',
    conjugation: {
      ich: 'bin',
      du: 'bist',
      erSieEs: 'ist',
      wir: 'sind',
      ihr: 'seid',
      sieSie: 'sind',
    },
    praeteritum: 'war',
    perfekt: 'ist gewesen',
    exampleDe: 'Ich bin neu in Deutschland und sehr motiviert.',
    exampleAr: 'أنا جديد في ألمانيا ولديّ حماس كبير.',
    commonMistake: {
      wrong: 'Ihr seit sehr nett.',
      correct: 'Ihr seid sehr nett.',
      explanationDe: 'Verb „seid“ mit -d; „seit“ mit -t ist die Zeitpräposition.',
      explanationAr: 'الفعل seid يُكتب بحرف d، أما seit بحرف t فتعني «منذ».',
    },
  },
  {
    id: 'vb-a1-fahren',
    level: 'A1',
    infinitive: 'fahren',
    arTranslation: 'يسافر بالمركبة / يقود',
    verbType: 'unregelmäßig',
    conjugation: {
      ich: 'fahre',
      du: 'fährst',
      erSieEs: 'fährt',
      wir: 'fahren',
      ihr: 'fahrt',
      sieSie: 'fahren',
    },
    praeteritum: 'fuhr',
    perfekt: 'ist gefahren',
    exampleDe: 'Er fährt jeden Morgen mit der U-Bahn zur Arbeit.',
    exampleAr: 'هو يذهب كل صباح بمترو الأنفاق إلى العمل.',
    commonMistake: {
      wrong: 'Er fahrt nach Berlin.',
      correct: 'Er fährt nach Berlin.',
      explanationDe: 'Vokalwechsel a → ä bei du (fährst) und er/sie/es (fährt).',
      explanationAr: 'يتحول حرف a إلى ä مع الضميرين du و er/sie/es.',
    },
  },
  {
    id: 'vb-a1-aufstehen',
    level: 'A1',
    infinitive: 'aufstehen',
    arTranslation: 'يستيقظ / ينهض',
    verbType: 'trennbar',
    conjugation: {
      ich: 'stehe ... auf',
      du: 'stehst ... auf',
      erSieEs: 'steht ... auf',
      wir: 'stehen ... auf',
      ihr: 'steht ... auf',
      sieSie: 'stehen ... auf',
    },
    praeteritum: 'stand ... auf',
    perfekt: 'ist aufgestanden',
    exampleDe: 'Wann stehst du unter der Woche auf?',
    exampleAr: 'متى تستيقظ خلال أيام الأسبوع؟',
  },
  {
    id: 'vb-a2-treffen',
    level: 'A2',
    infinitive: 'sich treffen (mit)',
    arTranslation: 'يلتقي بـ',
    verbType: 'reflexiv',
    prepositionCase: 'mit + Dativ',
    conjugation: {
      ich: 'treffe mich',
      du: 'triffst dich',
      erSieEs: 'trifft sich',
      wir: 'treffen uns',
      ihr: 'trefft euch',
      sieSie: 'treffen sich',
    },
    praeteritum: 'traf sich',
    perfekt: 'hat sich getroffen',
    exampleDe: 'Heute Nachmittag treffe ich mich mit meiner Lernpartnerin.',
    exampleAr: 'بعد ظهر اليوم سألتقي بزميلتي في الدراسة.',
  },
  {
    id: 'vb-a2-verstehen',
    level: 'A2',
    infinitive: 'verstehen',
    arTranslation: 'يفهم',
    verbType: 'untrennbar',
    conjugation: {
      ich: 'verstehe',
      du: 'verstehst',
      erSieEs: 'versteht',
      wir: 'verstehen',
      ihr: 'versteht',
      sieSie: 'verstehen',
    },
    praeteritum: 'verstand',
    perfekt: 'hat verstanden',
    exampleDe: 'Entschuldigung, ich habe die Frage nicht ganz verstanden.',
    exampleAr: 'عذراً، لم أفهم السؤال بالكامل.',
    commonMistake: {
      wrong: 'Ich habe nicht geverstanden.',
      correct: 'Ich habe nicht verstanden.',
      explanationDe: 'Untrennbare Vorsilben (ver-, be-, er-, ent-) bilden das Partizip II ohne „ge-“.',
      explanationAr: 'الأفعال غير المنفصلة لا تأخذ البادئة ge- في التصريف الثالث.',
    },
  },
  {
    id: 'vb-b1-bewerben',
    level: 'B1',
    infinitive: 'sich bewerben (um / bei)',
    arTranslation: 'يتقدم بطلب وظيفة',
    verbType: 'mit Präposition',
    prepositionCase: 'um + Akkusativ / bei + Dativ',
    conjugation: {
      ich: 'bewerbe mich',
      du: 'bewirbst dich',
      erSieEs: 'bewirbt sich',
      wir: 'bewerben uns',
      ihr: 'bewerbt euch',
      sieSie: 'bewerben sich',
    },
    praeteritum: 'bewarb sich',
    perfekt: 'hat sich beworben',
    exampleDe: 'Sie bewirbt sich bei einer Klinik um eine Stelle als Ärztin.',
    exampleAr: 'هي تتقدم بطلب لدى عيادة للحصول على وظيفة طبيبة.',
  },
  {
    id: 'vb-b1-teilnehmen',
    level: 'B1',
    infinitive: 'teilnehmen (an)',
    arTranslation: 'يشارك في',
    verbType: 'mit Präposition',
    prepositionCase: 'an + Dativ',
    conjugation: {
      ich: 'nehme ... teil',
      du: 'nimmst ... teil',
      erSieEs: 'nimmt ... teil',
      wir: 'nehmen ... teil',
      ihr: 'nehmt ... teil',
      sieSie: 'nehmen ... teil',
    },
    praeteritum: 'nahm ... teil',
    perfekt: 'hat teilgenommen',
    exampleDe: 'Nächsten Monat nehme ich an einem B1-Intensivkurs teil.',
    exampleAr: 'في الشهر القادم سأشارك في دورة مكثفة لمستوى B1.',
  },
  {
    id: 'vb-b2-auseinandersetzen',
    level: 'B2',
    infinitive: 'sich auseinandersetzen (mit)',
    arTranslation: 'يناقش بعمق / يتناول قضية بجدية',
    verbType: 'mit Präposition',
    prepositionCase: 'mit + Dativ',
    conjugation: {
      ich: 'setze mich ... auseinander',
      du: 'setzt dich ... auseinander',
      erSieEs: 'setzt sich ... auseinander',
      wir: 'setzen uns ... auseinander',
      ihr: 'setzt euch ... auseinander',
      sieSie: 'setzen sich ... auseinander',
    },
    praeteritum: 'setzte sich ... auseinander',
    perfekt: 'hat sich auseinandergesetzt',
    exampleDe: 'In diesem Aufsatz setze ich mich kritisch mit dem Thema Homeoffice auseinander.',
    exampleAr: 'في هذا المقال أتناول موضوع العمل من المنزل تناولاً نقدياً.',
  },
  {
    id: 'vb-b2-beitragen',
    level: 'B2',
    infinitive: 'beitragen (zu)',
    arTranslation: 'يساهم في',
    verbType: 'mit Präposition',
    prepositionCase: 'zu + Dativ',
    conjugation: {
      ich: 'trage ... bei',
      du: 'trägst ... bei',
      erSieEs: 'trägt ... bei',
      wir: 'tragen ... bei',
      ihr: 'tragt ... bei',
      sieSie: 'tragen ... bei',
    },
    praeteritum: 'trug ... bei',
    perfekt: 'hat beigetragen',
    exampleDe: 'Gegenseitiger Respekt trägt wesentlich zu einem guten Arbeitsklima bei.',
    exampleAr: 'يساهم الاحترام المتبادل بشكل جوهري في خلق مناخ عمل جيد.',
  },
  {
    id: 'vb-c1-beruhen',
    level: 'C1',
    infinitive: 'beruhen (auf)',
    arTranslation: 'يستند إلى / يقوم على',
    verbType: 'mit Präposition',
    prepositionCase: 'auf + Dativ',
    conjugation: {
      ich: 'beruhe',
      du: 'beruhst',
      erSieEs: 'beruht',
      wir: 'beruhen',
      ihr: 'beruht',
      sieSie: 'beruhen',
    },
    praeteritum: 'beruhte',
    perfekt: 'hat beruht',
    exampleDe: 'Die Schlussfolgerung beruht auf einer repräsentativen Langzeitstudie.',
    exampleAr: 'يستند الاستنتاج إلى دراسة طويلة المدى ممثِّلة للواقع.',
  },
  {
    id: 'vb-c1-hinterfragen',
    level: 'C1',
    infinitive: 'hinterfragen',
    arTranslation: 'يتساءل نقدياً / يخضع للتمحيص',
    verbType: 'untrennbar',
    conjugation: {
      ich: 'hinterfrage',
      du: 'hinterfragst',
      erSieEs: 'hinterfragt',
      wir: 'hinterfragen',
      ihr: 'hinterfragt',
      sieSie: 'hinterfragen',
    },
    praeteritum: 'hinterfragte',
    perfekt: 'hat hinterfragt',
    exampleDe: 'Medienkompetenz bedeutet, Nachrichtenquellen stets kritisch zu hinterfragen.',
    exampleAr: 'تعني الكفاءة الإعلامية إخضاع مصادر الأخبار دائماً للتمحيص النقدي.',
  },
];

/* ============================================================================
 * PRÄPOSITIONEN (A1–C1)
 * ============================================================================ */
export const PREPOSITION_ENTRIES: PrepositionEntry[] = [
  {
    id: 'pr-a1-fuer-mit',
    level: 'A1',
    preposition: 'für, durch, gegen, ohne, um',
    governedCase: 'Akkusativ',
    meaningDe: 'Die 5 klassischen Akkusativ-Präpositionen (Eselsbrücke: FUDGO).',
    meaningAr: 'حروف الجر الخمسة التي تتبع دائماً بحالة النصب (Akkusativ).',
    ruleDe: 'Nach für, um, durch, gegen, ohne steht immer der Akkusativ (der → den, ein → einen).',
    ruleAr: 'بعد هذه الحروف الخمسة نستخدم دائماً حالة النصب Akkusativ (فيتحول المذكر der إلى den).',
    examples: [
      { de: 'Das Geschenk ist für meinen Vater.', ar: 'الهدية لوالدي.' },
      { de: 'Ich gehe nie ohne meinen Schlüssel aus dem Haus.', ar: 'لا أخرج من المنزل أبداً بدون مفتاحي.' },
    ],
    commonMistake: {
      wrong: 'Ich kaufe Blumen für meinem Freund.',
      correct: 'Ich kaufe Blumen für meinen Freund.',
      explanationDe: '„für“ verlangt immer den Akkusativ (meinen), niemals den Dativ.',
      explanationAr: 'حرف الجر für يطلب دائماً Akkusativ (meinen) وليس Dativ.',
    },
  },
  {
    id: 'pr-a1-aus-bei-mit',
    level: 'A1',
    preposition: 'aus, bei, mit, nach, seit, von, zu',
    governedCase: 'Dativ',
    meaningDe: 'Die 7 wichtigsten Dativ-Präpositionen für Herkunft, Zeit, Personen und Verkehrsmittel.',
    meaningAr: 'أهم سبعة حروف جر تتبع دائماً بحالة الجر (Dativ).',
    ruleDe: 'Kurzformen beachten: bei dem → beim, von dem → vom, zu dem → zum, zu der → zur.',
    ruleAr: 'انتبه للاختصارات الشائعة: beim و vom و zum و zur.',
    examples: [
      { de: 'Ich fahre mit dem Bus zur Arbeit.', ar: 'أذهب بالحافلة إلى العمل.' },
      { de: 'Seit einem Jahr wohne ich bei meiner Tante.', ar: 'منذ سنة وأنا أسكن عند خالتي.' },
    ],
    commonMistake: {
      wrong: 'Ich gehe zu den Arzt.',
      correct: 'Ich gehe zum Arzt (zu dem Arzt).',
      explanationDe: '„zu“ steht immer mit Dativ → zu dem = zum.',
      explanationAr: 'حرف الجر zu يأخذ Dativ دائماً فتصبح zu dem = zum.',
    },
  },
  {
    id: 'pr-a2-wechsel',
    level: 'A2',
    preposition: 'in, an, auf, neben, hinter, über, unter, vor, zwischen',
    governedCase: 'Wechselpräposition (Dativ/Akkusativ)',
    meaningDe: 'Orts- und Richtungspräpositionen: Wo? (Dativ) vs. Wohin? (Akkusativ).',
    meaningAr: 'حروف الجر المتغيرة التسعة: مكان ثابت (Dativ) مقابل حركة واتجاه (Akkusativ).',
    ruleDe: 'Frage „Wo?“ (Zustand/Position) → Dativ. Frage „Wohin?“ (Bewegung/Ziel) → Akkusativ.',
    ruleAr: 'إذا سألت «أين؟» (ثبات) استخدم Dativ، وإذا سألت «إلى أين؟» (حركة) استخدم Akkusativ.',
    examples: [
      { de: 'Das Bild hängt an der Wand. (Wo?)', ar: 'اللوحة معلّقة على الحائط (مكان ثابت).' },
      { de: 'Ich hänge das Bild an die Wand. (Wohin?)', ar: 'أعلّق اللوحة على الحائط (حركة).' },
    ],
    commonMistake: {
      wrong: 'Ich setze mich auf dem Stuhl.',
      correct: 'Ich setze mich auf den Stuhl.',
      explanationDe: '„sich setzen“ beschreibt eine Bewegung (Wohin?) → Akkusativ: auf den Stuhl.',
      explanationAr: 'الفعل sich setzen يصف حركة الجلوس (Wohin?) لذا يأخذ Akkusativ.',
    },
  },
  {
    id: 'pr-b1-genitiv',
    level: 'B1',
    preposition: 'wegen, trotz, während, (an)statt',
    governedCase: 'Genitiv',
    meaningDe: 'Präpositionen für Grund, Gegensatz, Zeitraum und Alternative.',
    meaningAr: 'حروف جر الإضافة (بسبب، رغم، أثناء، بدلاً من).',
    ruleDe: 'Maskulin/Neutral: des (+ s/es am Nomen); Feminin/Plural: der.',
    ruleAr: 'مع المذكر والمحايد نستخدم des (+ s/es في نهاية الاسم)، ومع المؤنث والجمع نستخدم der.',
    examples: [
      { de: 'Während des Kurses sprechen wir ausschließlich Deutsch.', ar: 'أثناء الدورة نتحدث الألمانية حصراً.' },
      { de: 'Trotz der Müdigkeit lernte sie weiter.', ar: 'رغم التعب واصلت الدراسة.' },
    ],
    commonMistake: {
      wrong: 'Wegen dem schlechten Wetter blieben wir zu Hause.',
      correct: 'Wegen des schlechten Wetters blieben wir zu Hause.',
      explanationDe: 'In der Standardsprache und in Prüfungen verlangt „wegen“ den Genitiv.',
      explanationAr: 'في اللغة الفصحى والامتحانات الرسمية يتبع حرف الجر wegen بحالة Genitiv.',
    },
  },
  {
    id: 'pr-b2-innerhalb',
    level: 'B2',
    preposition: 'innerhalb, außerhalb, aufgrund, anhand',
    governedCase: 'Genitiv',
    meaningDe: 'Formelle Präpositionen für Zeitrahmen, Ursachen und Methoden.',
    meaningAr: 'حروف جر رسمية للإطار الزمني والأسباب والأدلة (خلال، خارج، بناءً على، استناداً إلى).',
    ruleDe: 'Ideal zur Nominalisierung von Nebensätzen in B2-Schreibaufgaben.',
    ruleAr: 'مثالية لتحويل الجمل إلى أسلوب اسمي رسمي في كتابة B2.',
    examples: [
      { de: 'Aufgrund der hohen Teilnehmerzahl findet der Kurs im großen Saal statt.', ar: 'نظراً للعدد الكبير من المشاركين تُعقد الدورة في القاعة الكبرى.' },
      { de: 'Anhand dieser Grafik lässt sich der Trend klar erkennen.', ar: 'بناءً على هذا الرسم البياني يمكن تمييز الاتجاه بوضوح.' },
    ],
    commonMistake: {
      wrong: 'Aufgrund von dem Gesetz...',
      correct: 'Aufgrund des Gesetzes...',
      explanationDe: '„aufgrund“ steht direkt mit Genitiv ohne zusätzliches „von“.',
      explanationAr: 'حرف الجر aufgrund يتبع مباشرة بـ Genitiv دون الحاجة إلى von.',
    },
  },
  {
    id: 'pr-c1-infolge',
    level: 'C1',
    preposition: 'infolge, angesichts, hinsichtlich, ungeachtet',
    governedCase: 'Genitiv',
    meaningDe: 'Gehobene akademische und journalistische Genitivpräpositionen.',
    meaningAr: 'حروف جر أكاديمية رفيعة (نتيجةً لـ، في ضوء/إزاء، فيما يتعلق بـ، بغض النظر عن).',
    ruleDe: 'Sie ersetzen lange Kausal-, Konzessiv- oder Themensätze auf C1-Niveau.',
    ruleAr: 'تختصر الجمل الطويلة السببية والتنازلية في الكتابة الأكاديمية C1.',
    examples: [
      { de: 'Angesichts des demografischen Wandels müssen Rentensysteme reformiert werden.', ar: 'في ضوء التحول الديموغرافي يجب إصلاح أنظمة التقاعد.' },
      { de: 'Hinsichtlich der Finanzierung bestehen noch offene Fragen.', ar: 'فيما يتعلق بالتمويل لا تزال هناك أسئلة مفتوحة.' },
    ],
    commonMistake: {
      wrong: 'Hinsichtlich dem Thema gibt es Kritik.',
      correct: 'Hinsichtlich des Themas gibt es Kritik.',
      explanationDe: '„hinsichtlich“ regiert strikt den Genitiv (des Themas).',
      explanationAr: 'حرف الجر hinsichtlich يطلب حالة Genitiv بشكل صارم.',
    },
  },
];

/* ============================================================================
 * SKILL LESSONS: Satzbau, Aussprache, Schreiben, Sprechen, Hören, Lesen, Prüfungstipps
 * Every category has dedicated lessons across A1, A2, B1, B2, C1!
 * ============================================================================ */
export const SKILL_LESSONS: SkillLesson[] = [
  /* -------------------- 1. SATZBAU (A1–C1) -------------------- */
  {
    id: 'sk-satzbau-a1',
    category: 'satzbau',
    level: 'A1',
    titleDe: 'Verb auf Position 2 & Ja/Nein-Fragen',
    titleAr: 'الفعل في المركز الثاني وأسئلة نعم/لا',
    explanationDe:
      'Die wichtigste Regel im deutschen Satzbau: Im Aussagesatz und in der W-Frage steht das konjugierte Verb immer auf Position 2. Beginnt der Satz mit einer Zeit- oder Ortsangabe, rückt das Subjekt direkt hinter das Verb (Inversion). In der Ja/Nein-Frage steht das Verb auf Position 1.',
    explanationAr:
      'القاعدة الذهبية في تركيب الجملة الألمانية: الفعل المصرّف يأتي دائماً في المركز الثاني في الجملة الخبرية وسؤال الاستفهام (W-Frage). إذا بدأت الجملة بزمان أو مكان يتأخر الفاعل ليأتي بعد الفعل مباشرة. وفي سؤال نعم/لا يأتي الفعل في المركز الأول.',
    keyPoints: [
      { de: 'Aussagesatz: Subjekt (1) + Verb (2) + Rest → „Ich lerne Deutsch.“', ar: 'الجملة العادية: الفاعل (1) + الفعل (2) + البقية.' },
      { de: 'Inversion: Zeit (1) + Verb (2) + Subjekt (3) → „Heute lerne ich Deutsch.“', ar: 'القلب عند البدء بالزمان: الزمان (1) + الفعل (2) + الفاعل (3).' },
      { de: 'Ja/Nein-Frage: Verb (1) + Subjekt (2) → „Lernst du Deutsch?“', ar: 'سؤال نعم/لا: الفعل (1) + الفاعل (2).' },
    ],
    contentBlockTitleDe: 'Satzbau-Muster im Überblick',
    contentBlockTitleAr: 'نماذج تركيب الجملة',
    contentDe: '1) Ich gehe heute ins Kino.\n2) Heute gehe ich ins Kino.\n3) Gehst du heute ins Kino?\n4) Wann gehst du ins Kino?',
    contentAr: '1) أذهب اليوم إلى السينما.\n2) اليوم أذهب إلى السينما.\n3) هل تذهب اليوم إلى السينما؟\n4) متى تذهب إلى السينما؟',
    everydayUseDe: 'Damit bildest du ab dem ersten Tag korrekte deutsche Sätze ohne Wortstellungsfehler.',
    everydayUseAr: 'تمكّنك هذه القاعدة من بناء جمل ألمانية صحيحة منذ اليوم الأول دون أخطاء في الترتيب.',
    commonMistakes: [
      {
        wrong: 'Morgen ich fahre nach Berlin.',
        correct: 'Morgen fahre ich nach Berlin.',
        explanationDe: '„Morgen“ besetzt Position 1; das Verb „fahre“ muss sofort auf Position 2 folgen.',
        explanationAr: 'كلمة Morgen تشغل المركز الأول لذا يجب أن يأتي الفعل fahre مباشرة في المركز الثاني.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sb-a1-p1',
        promptDe: 'Welcher Satz ist richtig gestellt?',
        promptAr: 'أي جملة مرتبة ترتيباً صحيحاً؟',
        options: [
          'Am Montag ich habe einen Kurs.',
          'Am Montag habe ich einen Kurs.',
          'Habe am Montag ich einen Kurs.',
        ],
        correctAnswer: 'Am Montag habe ich einen Kurs.',
        explanationDe: 'Position 1 = Am Montag, Position 2 = habe (Verb), Position 3 = ich.',
        explanationAr: 'المركز الأول Am Montag، والمركز الثاني الفعل habe، ثم الفاعل ich.',
      },
    ],
  },
  {
    id: 'sk-satzbau-a2',
    category: 'satzbau',
    level: 'A2',
    titleDe: 'Satzklammer und TeKaMoLo',
    titleAr: 'قوس الجملة (Satzklammer) وترتيب الظروف (TeKaMoLo)',
    explanationDe:
      'Im Deutschen bilden Modalverben, Perfekt und trennbare Verben eine Satzklammer: Verb 1 steht auf Position 2, der zweite Verbteil ganz am Ende. Mehrere Angaben in der Satzmitte folgen meist der Reihenfolge TeKaMoLo: Temporal (Wann?) → Kausal (Warum?) → Modal (Wie?) → Lokal (Wo/Wohin?).',
    explanationAr:
      'في الألمانية يشكّل الفعل المساعد أو Perfekt قوساً يحيط بالجملة: الجزء الأول في المركز الثاني والجزء الثاني في نهاية الجملة تماماً. أما الظروف وسط الجملة فتترتب غالباً وفق قاعدة TeKaMoLo: الزمان ← السبب ← الكيفية ← المكان.',
    keyPoints: [
      { de: 'Te = Temporal (gestern, um 8 Uhr) · Ka = Kausal (wegen des Regens)', ar: 'الزمان (متى؟) ثم السبب (لماذا؟).' },
      { de: 'Mo = Modal (mit dem Zug, schnell) · Lo = Lokal (nach Hamburg)', ar: 'الوسيلة/الكيفية (كيف؟) ثم المكان (أين/إلى أين؟).' },
    ],
    contentDe: 'Ich bin gestern (Te) wegen der Prüfung (Ka) mit dem Zug (Mo) nach München (Lo) gefahren.',
    contentAr: 'سافرتُ أمسِ (زمان) بسبب الامتحان (سبب) بالقطار (وسيلة) إلى ميونخ (مكان).',
    everydayUseDe: 'Sorgt dafür, dass deine längeren Sätze natürlich und geordnet klingen.',
    everydayUseAr: 'يجعل جملك الطويلة تبدو طبيعية ومرتبة بأسلوب ألماني أصيل.',
    commonMistakes: [
      {
        wrong: 'Ich bin gefahren gestern nach München.',
        correct: 'Ich bin gestern nach München gefahren.',
        explanationDe: 'Das Partizip II (gefahren) steht am absoluten Satzende.',
        explanationAr: 'التصريف الثالث (gefahren) يوضع دائماً في نهاية الجملة.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sb-a2-p1',
        promptDe: 'Welche Reihenfolge entspricht TeKaMoLo?',
        promptAr: 'أي ترتيب يطابق قاعدة TeKaMoLo؟',
        options: [
          'Er fährt heute mit dem Bus zur Schule.',
          'Er fährt zur Schule mit dem Bus heute.',
          'Er fährt mit dem Bus heute zur Schule.',
        ],
        correctAnswer: 'Er fährt heute mit dem Bus zur Schule.',
        explanationDe: 'Temporal (heute) → Modal (mit dem Bus) → Lokal (zur Schule).',
        explanationAr: 'الزمان (heute) ثم الوسيلة (mit dem Bus) ثم المكان (zur Schule).',
      },
    ],
  },
  {
    id: 'sk-satzbau-b1',
    category: 'satzbau',
    level: 'B1',
    titleDe: 'Nebensatz am Satzanfang (Verb-Komma-Verb)',
    titleAr: 'الجملة الفرعية في بداية الجملة (قاعدة فعل – فاصلة – فعل)',
    explanationDe:
      'Ein Nebensatz (mit weil, obwohl, wenn, bevor, nachdem) kann auch ganz am Anfang stehen. Er besetzt dann gemeinsam Position 1 des Hauptsatzes! Deshalb steht direkt nach dem Komma sofort das Verb des Hauptsatzes (Verb–Komma–Verb).',
    explanationAr:
      'يمكن أن تبدأ الجملة بجملة فرعية (مع weil أو obwohl أو wenn). في هذه الحالة تحتل الجملة الفرعية كاملة المركز الأول، لذلك يأتي فعل الجملة الرئيسية مباشرة بعد الفاصلة (فعل – فاصلة – فعل).',
    keyPoints: [
      { de: 'Muster: Obwohl es regnet, gehen wir spazieren.', ar: 'النموذج: رغم أنها تمطر (فعل)، نذهب (فعل) للتنزه.' },
      { de: 'Das Komma trennt immer Haupt- und Nebensatz.', ar: 'الفاصلة تفصل دائماً بين الجملة الفرعية والرئيسية.' },
    ],
    contentDe: 'Wenn ich die B1-Prüfung bestehe, möchte ich eine Ausbildung beginnen.',
    contentAr: 'إذا نجحتُ في امتحان B1، أود أن أبدأ تدريباً مهنياً.',
    everydayUseDe: 'Verleiht deinen B1-Texten und Präsentationen Abwechslung und Struktur.',
    everydayUseAr: 'يمنح نصوصك وعروضك الشفوية في B1 تنوعاً وأسلوباً متماسكاً.',
    commonMistakes: [
      {
        wrong: 'Weil ich müde bin, ich gehe schlafen.',
        correct: 'Weil ich müde bin, gehe ich schlafen.',
        explanationDe: 'Direkt nach dem Komma folgt das Verb „gehe“, erst dann das Subjekt „ich“.',
        explanationAr: 'مباشرة بعد الفاصلة نضع الفعل gehe ثم الفاعل ich.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sb-b1-p1',
        promptDe: 'Ergänze korrekt: „Obwohl er wenig Zeit hatte, ___ er mir sofort.“',
        promptAr: 'أكمل الجملة بعد الفاصلة:',
        options: ['er half', 'half er', 'hat er geholfen nicht'],
        correctAnswer: 'half er',
        explanationDe: 'Verb–Komma–Verb: Nach „hatte,“ steht sofort das Hauptsatzverb „half“.',
        explanationAr: 'وفق قاعدة فعل-فاصلة-فعل يأتي الفعل half مباشرة بعد الفاصلة.',
      },
    ],
  },
  {
    id: 'sk-satzbau-b2',
    category: 'satzbau',
    level: 'B2',
    titleDe: 'Zweiteilige Konnektoren & Fokus im Vorfeld',
    titleAr: 'الروابط الثنائية وتوجيه التركيز في صدر الجملة',
    explanationDe:
      'Mit zweiteiligen Konnektoren (nicht nur ... sondern auch, einerseits ... andererseits, weder ... noch, zwar ... aber) strukturierst du komplexe Argumente logisch. Beachte genau, welche Konnektoren Position 0 und welche Position 1 (mit Inversion) einnehmen.',
    explanationAr:
      'باستخدام الروابط الثنائية (ليس فقط ... بل أيضاً، من جهة ... ومن جهة أخرى، لا ... ولا) تنظّم حججك بدقة منطقية. انتبه إلى الروابط التي تسبب قلب الفاعل والفعل (مثل einerseits / andererseits).',
    keyPoints: [
      { de: 'einerseits + Verb, andererseits + Verb', ar: 'einerseits + فعل، andererseits + فعل.' },
      { de: 'nicht nur ..., sondern auch ... (flexibel im Satz)', ar: 'ليس فقط ... بل أيضاً (مرنة داخل الجملة).' },
    ],
    contentDe: 'Einerseits bietet das Homeoffice mehr Flexibilität, andererseits erschwert es den persönlichen Austausch im Team.',
    contentAr: 'من جهة يوفر العمل من المنزل مرونة أكبر، ومن جهة أخرى يصعّب التواصل الشخصي داخل الفريق.',
    everydayUseDe: 'Unverzichtbar für B2-Erörterungen, Leserbriefe und Pro-Kontra-Debatten.',
    everydayUseAr: 'ضرورية جداً لمقالات B2 ومناقشات المزايا والعيوب.',
    commonMistakes: [
      {
        wrong: 'Einerseits es spart Zeit, andererseits man ist allein.',
        correct: 'Einerseits spart es Zeit, andererseits ist man allein.',
        explanationDe: 'Nach „einerseits“ und „andererseits“ steht sofort das Verb.',
        explanationAr: 'بعد einerseits و andererseits يأتي الفعل مباشرة قبل الفاعل.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sb-b2-p1',
        promptDe: '„Er spricht ___ Deutsch ___ Arabisch fließend.“',
        promptAr: 'أكمل الرابط الثنائي بمعنى «كل من ... و ...»:',
        options: ['weder ... noch', 'sowohl ... als auch', 'entweder ... oder'],
        correctAnswer: 'sowohl ... als auch',
        explanationDe: '„sowohl ... als auch“ verbindet zwei positive Aussagen gleichwertig.',
        explanationAr: 'الرابط sowohl ... als auch يجمع بين أمرين إيجابيين معاً.',
      },
    ],
  },
  {
    id: 'sk-satzbau-c1',
    category: 'satzbau',
    level: 'C1',
    titleDe: 'Feldermodell, Nachfeld & uneingeleitete Konditionalsätze',
    titleAr: 'نموذج حقول الجملة (Feldermodell) والجمل الشرطية بدون wenn',
    explanationDe:
      'Auf C1-Niveau nutzt man das Nachfeld hinter der rechten Satzklammer für Vergleiche und schwere Ergänzungen (Er hat schneller reagiert als alle anderen). Außerdem können Konditionalsätze ohne „wenn“ gebildet werden, indem das konjugierte Verb an Position 1 rückt (Hätte ich das gewusst, ...).',
    explanationAr:
      'في مستوى C1 يُستخدم «الحقل اللاحق» بعد قوس الجملة للمقارنات والتكملات الطويلة، كما يمكن صياغة الجملة الشرطية بأسلوب راقٍ بحذف wenn وتقديم الفعل المصرّف إلى المركز الأول.',
    keyPoints: [
      { de: 'Uneingeleiteter Konditionalsatz: „Sollte sich die Lage verschärfen, ergreifen wir Maßnahmen.“', ar: 'جملة شرطية راقية بدون wenn بتقديم الفعل Sollte في البداية.' },
      { de: 'Nachfeld für Vergleiche: „Die Studie war aussagekräftiger als zunächst angenommen.“', ar: 'وضع المقارنة في الحقل اللاحق لوضوح الجملة وسلاستها.' },
    ],
    contentDe: 'Wäre diese Maßnahme früher umgesetzt worden, hätten sich die Kosten deutlich reduzieren lassen.',
    contentAr: 'لو نُفّذ هذا الإجراء في وقت أبكر، لأمكن تقليل التكاليف بشكل ملحوظ.',
    everydayUseDe: 'Kennzeichen stilsicherer akademischer und beruflicher C1-Texte.',
    everydayUseAr: 'علامة مميزة على الرقي اللغوي في النصوص الأكاديمية والمهنية بمستوى C1.',
    commonMistakes: [
      {
        wrong: 'Sollte es Probleme gibt, melden Sie sich.',
        correct: 'Sollte es Probleme geben, melden Sie sich.',
        explanationDe: 'Nach dem Modalverb „Sollte“ steht am Ende des Nebensatzes der Infinitiv (geben).',
        explanationAr: 'بعد الفعل المساعد Sollte يأتي الفعل في نهاية الجملة الفرعية بصيغة المصدر (geben).',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sb-c1-p1',
        promptDe: 'Welche Form ersetzt „Wenn Sie noch Fragen haben, ...“ auf C1-Niveau?',
        promptAr: 'أي صيغة تحل محل «إذا كانت لديكم أسئلة» بأسلوب C1 راقٍ؟',
        options: [
          'Sollten Sie noch Fragen haben, ...',
          'Wenn sollten Sie Fragen haben, ...',
          'Fragen haben Sie noch, ...',
        ],
        correctAnswer: 'Sollten Sie noch Fragen haben, ...',
        explanationDe: 'Verb-Erst-Stellung mit „Sollten“ ersetzt höflich den wenn-Satz.',
        explanationAr: 'تقديم الفعل Sollten في البداية يحل محل wenn بأسلوب رسمي أنيق.',
      },
    ],
  },

  /* -------------------- 2. AUSSPRACHE (A1–C1) -------------------- */
  {
    id: 'sk-aus-a1',
    category: 'aussprache',
    level: 'A1',
    titleDe: 'Umlaute (ä, ö, ü), ei/ie und sch/sp/st',
    titleAr: 'الحروف الممالة (ä, ö, ü) والفرق بين ei و ie ونطق sch/sp/st',
    explanationDe:
      'Im Deutschen verändern Umlaute die Bedeutung eines Wortes (schon ≠ schön, Bruder ≠ Brüder). „ie“ spricht man wie ein langes „i“ (wie, lieben), „ei“ dagegen wie „ai“ (mein, klein). Am Wortanfang werden „sp“ und „st“ als „schp“ und „scht“ ausgesprochen (Sport, Stadt).',
    explanationAr:
      'في الألمانية يغيّر النطق بالحروف الممالة (ä, ö, ü) معنى الكلمة تماماً. يُنطق المقطع ie كـ ياء طويلة (wie)، بينما يُنطق ei مثل «آي» (mein). وفي بداية الكلمة يُنطق الحرفان sp و st بصوت «شب» و «شت» (Sport, Stadt).',
    keyPoints: [
      { de: 'ü = Mund wie bei „u“ runden, aber „i“ sprechen (Tür, grün, Übung).', ar: 'لنطق ü: ضمّ الشفتين كحرف u وانطق حرف i في الوقت نفسه.' },
      { de: 'ö = Mund wie bei „o“ runden, aber „e“ sprechen (schön, hören, öffnen).', ar: 'لنطق ö: ضمّ الشفتين كحرف o وانطق حرف e.' },
      { de: 'sp-/st- am Wortanfang → Sprache (Schprache), Stunde (Schtunde).', ar: 'في أول الكلمة تُنطق sp/st بصوت شين قبل p و t.' },
    ],
    contentDe: 'Übungssatz: „Viele Schüler hören schöne deutsche Lieder und sprechen schon sehr gut.“',
    contentAr: 'جملة للتدريب على النطق: «يستمع كثير من الطلاب إلى أغانٍ ألمانية جميلة ويتحدثون جيداً بالفعل.»',
    audioScript: 'Viele Schüler hören schöne deutsche Lieder und sprechen schon sehr gut. Mein Bruder kauft vier Brötchen in der Stadt.',
    everydayUseDe: 'Klare Aussprache der Umlaute verhindert Missverständnisse (z. B. zahlen vs. zählen).',
    everydayUseAr: 'النطق الصحيح يمنع اللبس بين الكلمات المتشابهة في المحادثة اليومية.',
    commonMistakes: [
      {
        wrong: '„ie“ als „ai“ sprechen (z. B. „Bier“ wie „Bair“).',
        correct: '„ie“ = langes i (Bier, liegen, spielen) · „ei“ = ai (mein, Eis, reisen).',
        explanationDe: 'Merksatz: Der zweite Buchstabe verrät meist die Richtung – bei „ie“ hörst du das „i“!',
        explanationAr: 'قاعدة سهلة: في ie نسمع الياء الطويلة، وفي ei نسمع «آي».',
      },
    ],
    practiceItems: [
      {
        id: 'sk-au-a1-p1',
        promptDe: 'Wie wird „Stunde“ am Anfang ausgesprochen?',
        promptAr: 'كيف يُنطق بداية كلمة Stunde؟',
        options: ['S-tunde', 'Schtunde', 'Z-tunde'],
        correctAnswer: 'Schtunde',
        explanationDe: '„st“ am Wort- oder Silbenanfang wird immer wie „scht“ gesprochen.',
        explanationAr: 'المقطع st في بداية الكلمة يُنطق دائماً «شت».',
      },
    ],
  },
  {
    id: 'sk-aus-a2',
    category: 'aussprache',
    level: 'A2',
    titleDe: 'Der „ich“-Laut vs. der „ach“-Laut & Auslautverhärtung',
    titleAr: 'الفرق بين نطق ch اللين (ich) والخشن (ach) وتشديد الحرف الأخير',
    explanationDe:
      'Nach a, o, u, au spricht man „ch“ tief im Rachen als „ach“-Laut (Buch, Nacht, auch – ähnlich wie arabisches خ). Nach e, i, ä, ö, ü, ei, eu, l, n, r spricht man es weich vorn am Gaumen als „ich“-Laut (ich, Milch, sprechen). Am Wortende klingen b, d, g hart wie p, t, k (Tag → Tak, Abend → Abent).',
    explanationAr:
      'بعد الحروف a, o, u, au يُنطق المقطع ch من الحلق مثل حرف «خ» العربي (Buch, Nacht). أما بعد الحروف الأخرى (e, i, ä, ö, ü, l, n, r) فيُنطق رقيقاً من مقدمة الفم (ich, Milch). وفي نهاية الكلمة تُنطق الحروف b, d, g مهموسة مثل p, t, k (مثل Tag تُنطق Tak).',
    keyPoints: [
      { de: 'ach-Laut (nach a, o, u, au): machen, kochen, Buch, Bauch.', ar: 'صوت الخاء الخشن بعد a, o, u, au: machen, kochen, Buch.' },
      { de: 'ich-Laut (sonst): ich, richtig, Küche, Bücher, sprechen.', ar: 'صوت ch الرقيق في باقي الحالات: ich, richtig, Bücher.' },
    ],
    contentDe: 'Vergleich: das Buch (ach-Laut) → die Bücher (ich-Laut)! Die Nacht (ach) → die Nächte (ich)!',
    contentAr: 'مقارنة رائعة: das Buch (تُنطق خ) ← الجمع die Bücher (تُنطق ch رقيقة لأن u تحولت إلى ü)!',
    audioScript: 'Ich mache heute einen Kuchen in der Küche. Das Buch liegt auf dem Tisch, aber die Bücher stehen im Regal.',
    everydayUseDe: 'Besonders für arabischsprachige Lernende ist die Unterscheidung von „ich“- und „ach“-Laut der größte Schlüssel zu natürlichem Deutsch.',
    everydayUseAr: 'التمييز بين صوتي ch يُعد أهم مفتاح للمتعلمين العرب لاكتساب نطق ألماني طبيعي.',
    commonMistakes: [
      {
        wrong: '„ich“ wie „isch“ oder hart wie „ikh“ aussprechen.',
        correct: 'Zungenspitze an die unteren Zähne, Luft sanft über den Zungenrücken streichen lassen.',
        explanationDe: 'Zwischen „sch“ und „ach“: leichtes Lächeln beim Sprechen von „ich“ hilft sofort!',
        explanationAr: 'ضع طرف اللسان خلف الأسنان السفلية مع ابتسامة خفيفة لتخرج ch الرقيقة بسلاسة.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-au-a2-p1',
        promptDe: 'In welchem Wort hört man den „ach“-Laut (wie خ)?',
        promptAr: 'في أي كلمة يُنطق المقطع ch بصوت الخاء الخشن (ach-Laut)؟',
        options: ['Milch', 'sprachen', 'Bücher'],
        correctAnswer: 'sprachen',
        explanationDe: 'Vor „ch“ steht der Vokal „a“ → ach-Laut (sprachen).',
        explanationAr: 'يسبق المقطع ch حرف a لذلك يُنطق بصوت الخاء الخشن.',
      },
    ],
  },
  {
    id: 'sk-aus-b1',
    category: 'aussprache',
    level: 'B1',
    titleDe: 'Lange vs. kurze Vokale & Wortakzent bei trennbaren/untrennbaren Verben',
    titleAr: 'الحروف الصوتية الطويلة والقصيرة ونبرة التشديد في الأفعال المنفصلة وغير المنفصلة',
    explanationDe:
      'Vokallänge ändert die Bedeutung (Staat ≠ Stadt, bieten ≠ bitten). Doppelkonsonanten machen den Vokal davor kurz (kommen, Sonne), Dehnungs-h und Doppelvokale machen ihn lang (fahren, Boot). Trennbare Vorsilben sind immer betont (AUFstehen), untrennbare immer unbetont (verSTEHen).',
    explanationAr:
      'طول الحرف الصوتي يغيّر المعنى في الألمانية (مثل Staat دولة ≠ Stadt مدينة). الحرف الساكن المضعّف يُقصّر الصوت قبله، بينما حرف h الصامت أو تكرار الحرف الصوتي يُطيله. وفي الأفعال المنفصلة تقع النبرة على البادئة (AUFstehen) وفي غير المنفصلة تقع على الجذر (verSTEHen).',
    keyPoints: [
      { de: 'Langer Vokal: wohnen, fahren, nehmen, Saat, Miete.', ar: 'صوت طويل مع h الصامتة أو ie أو تكرار الصوت.' },
      { de: 'Kurzer Vokal: können, Mitte, offen, stellen.', ar: 'صوت قصير قبل الحرف الساكن المزدوج.' },
    ],
    contentDe: 'Hörvergleich: „umfahren“ (UMfahren = gegen etwas fahren, trennbar) vs. „umFAHren“ (drumherum fahren, untrennbar).',
    contentAr: 'مثال مذهل: إذا شدّدت البادئة UMfahren فالمعنى يصدم شيئاً، وإذا شدّدت الجذر umFAHren فالمعنى يلتفّ حوله!',
    audioScript: 'Wir wohnen in einer großen Stadt. Ich stehe früh auf und verstehe den Text sehr gut.',
    everydayUseDe: 'Richtige Betonung macht dich in B1-Prüfungen sofort klar und verständlich.',
    everydayUseAr: 'النبرة الصحيحة تجعل حديثك واضحاً ومفهوماً فوراً لدى الممتحنين.',
    commonMistakes: [
      {
        wrong: 'Den Vokal in „bitten“ lang wie in „bieten“ sprechen.',
        correct: 'bitten = kurzes i (wegen tt) · bieten = langes i (wegen ie).',
        explanationDe: 'Achte immer auf Doppelkonsonanten wie tt, nn, mm, ss.',
        explanationAr: 'انتبه دائماً للحروف الساكنة المزدوجة لأنها تجعل الصوت قبلها قصيراً.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-au-b1-p1',
        promptDe: 'Wo liegt die Betonung beim untrennbaren Verb „bezahlen“?',
        promptAr: 'أين تقع النبرة الصوتية في الفعل غير المنفصل bezahlen؟',
        options: ['BE-zahlen', 'be-ZAH-len', 'be-zah-LEN'],
        correctAnswer: 'be-ZAH-len',
        explanationDe: 'Untrennbare Vorsilben (be-, ver-, er-) sind niemals betont.',
        explanationAr: 'البادئات غير المنفصلة مثل be- لا تأخذ التشديد أبداً؛ النبرة على الجذر.',
      },
    ],
  },
  {
    id: 'sk-aus-b2',
    category: 'aussprache',
    level: 'B2',
    titleDe: 'Satzmelodie (Intonation), Pausen und das vokalische „-er“',
    titleAr: 'تنغيم الجملة والوقفات ونطق النهاية -er في الألمانية القياسية',
    explanationDe:
      'In Aussagesätzen und W-Fragen sinkt die Stimme am Ende. In Ja/Nein-Fragen steigt sie deutlich an. Die Endung „-er“ am Wortende (Lehrer, Mutter, aber) wird im Standarddeutschen nicht gerollt, sondern wie ein entspanntes, kurzes „a“ gesprochen (Lehra, Mutta).',
    explanationAr:
      'في الجمل الخبرية وأسئلة الاستفهام تنخفض نبرة الصوت في النهاية، بينما ترتفع بوضوح في أسئلة نعم/لا. أما النهاية -er في آخر الكلمة (مثل Lehrer و Mutter) فتُنطق في الألمانية الفصحى المعاصرة كفتحة قصيرة خفيفة تشبه a دون تشديد الراء.',
    keyPoints: [
      { de: 'Aussagesatz ↘ · W-Frage ↘ · Ja/Nein-Frage ↗ · Weiterführung nach Komma →', ar: 'انخفاض الصوت في الجملة العادية وارتفاعه في سؤال نعم/لا.' },
      { de: 'Sinnpausen vor Nebensätzen verbessern die Verständlichkeit bei Vorträgen massiv.', ar: 'الوقفات القصيرة قبل الجمل الفرعية تجعل عرضك التقديمي مقنعاً وواضحاً.' },
    ],
    contentDe: 'Vorleseübung: „Obwohl das Thema komplex ist, [Pause] lassen sich die Hauptpunkte klar strukturieren.“',
    contentAr: 'تدريب قراءة: توقّف وقفة قصيرة بعد الفاصلة ثم أكمل الجملة الرئيسية بنبرة واثقة هادئة.',
    audioScript: 'Obwohl das Thema komplex ist, lassen sich die Hauptpunkte klar strukturieren. Haben Sie dazu noch Fragen?',
    everydayUseDe: 'Lässt dich in B2-Präsentationen und Vorstellungsgesprächen souverän und kompetent wirken.',
    everydayUseAr: 'يجعل إلقاءك في مقابلات العمل وعروض B2 يبدو واثقاً واحترافياً.',
    commonMistakes: [
      {
        wrong: 'Einen ganzen Absatz ohne Pause und mit steigender Stimme am Satzende lesen.',
        correct: 'An jedem Punkt die Stimme ruhig senken und kurz atmen.',
        explanationDe: 'Sinkende Satzmelodie signalisiert Sicherheit und Abschluss eines Gedankens.',
        explanationAr: 'خفض الصوت عند النقطة يوحي بالثقة واكتمال الفكرة.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-au-b2-p1',
        promptDe: 'Wie bewegt sich die Satzmelodie am Ende einer Ja/Nein-Frage?',
        promptAr: 'كيف تكون نغمة الصوت في نهاية سؤال نعم/لا؟',
        options: ['Sie steigt an.', 'Sie fällt stark ab.', 'Sie bleibt völlig flach.'],
        correctAnswer: 'Sie steigt an.',
        explanationDe: 'Bei Ja/Nein-Fragen steigt die Intonation am Satzende deutlich an.',
        explanationAr: 'ترتفع نغمة الصوت بوضوح في نهاية سؤال نعم/لا.',
      },
    ],
  },
  {
    id: 'sk-aus-c1',
    category: 'aussprache',
    level: 'C1',
    titleDe: 'Kontrastbetonung, Fremdwörter & akademische Sprechflüssigkeit',
    titleAr: 'التشديد الدلالي ونطق الكلمات الأكاديمية وطلاقة الإلقاء في C1',
    explanationDe:
      'Auf C1-Niveau steuerst du Bedeutung durch gezielte Kontrastbetonung („NICHT die Theorie, sondern die PRAXIS ist entscheidend“). Achte zudem auf die korrekte Endbetonung vieler akademischer Fremdwörter (-tion, -tät, -ie, -ieren: DiskussiON, UniversiTÄT, analysIERen).',
    explanationAr:
      'في مستوى C1 تتحكم في المعنى عبر تشديد الكلمة المحورية للمقارنة والتأكيد. كما ينبغي إتقان موضع النبرة في المصطلحات الأكاديمية المنتهية بـ -tion و -tät و -ieren حيث تقع النبرة على المقطع الأخير أو قبل الأخير.',
    keyPoints: [
      { de: 'Akademische Endbetonung: Argumen-ta-TION, Ob-jek-ti-vi-TÄT, Theo-RIE, dif-fe-ren-ZIE-ren.', ar: 'نبرة الكلمات الأكاديمية تقع على المقاطع -tion و -tät و -ie و -zie-.' },
      { de: 'Kontrastakzent macht mündliche Argumentationen lebendig und überzeugend.', ar: 'تشديد المقابلة يمنح الحجة الشفوية قوة إقناع واضحة.' },
    ],
    contentDe: 'Sprechen Sie laut: „Nicht die MENGE der Informationen, sondern deren QUALITÄT entscheidet über eine fundierte Analyse.“',
    contentAr: 'انطق بصوت مرتفع مع التشديد على الكلمات الكبرى لإبراز التباين بين الكم والكيف.',
    audioScript: 'Nicht die Menge der Informationen, sondern deren Qualität entscheidet über eine fundierte wissenschaftliche Analyse.',
    everydayUseDe: 'Ideal für mündliche C1-Prüfungen, Hochschulseminare und Fachvorträge.',
    everydayUseAr: 'مثالية للامتحانات الشفوية C1 والندوات الجامعية والعروض المتخصصة.',
    commonMistakes: [
      {
        wrong: '„AN-a-ly-sie-ren“ auf der ersten Silbe betonen.',
        correct: '„a-na-ly-SIE-ren“ – Verben auf -ieren tragen den Akzent immer auf „-ie-“.',
        explanationDe: 'Regel ohne Ausnahme: Alle Verben auf -ieren werden auf „-ie-“ betont.',
        explanationAr: 'قاعدة بلا استثناء: جميع الأفعال المنتهية بـ -ieren تقع نبرتها على المقطع -ie-.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-au-c1-p1',
        promptDe: 'Welche Silbe ist im Wort „differenzieren“ betont?',
        promptAr: 'أي مقطع يحمل النبرة في الفعل differenzieren؟',
        options: ['DIF-ferenzieren', 'diffe-REN-zieren', 'differen-ZIE-ren'],
        correctAnswer: 'differen-ZIE-ren',
        explanationDe: 'Alle Verben auf -ieren tragen die Hauptbetonung auf -ie-.',
        explanationAr: 'جميع الأفعال المنتهية بـ -ieren تُشدّد دائماً على المقطع -ie-.',
      },
    ],
  },

  /* -------------------- 3. SCHREIBEN (A1–C1) -------------------- */
  {
    id: 'sk-schr-a1',
    category: 'schreiben',
    level: 'A1',
    titleDe: 'Kurze Einladung & persönliche Nachricht (30–40 Wörter)',
    titleAr: 'كتابة دعوة قصيرة ورسالة شخصية (30–40 كلمة)',
    explanationDe:
      'Auf A1-Niveau schreibst du kurze, klare Sätze zu drei vorgegebenen Leitpunkten (z. B. Grund der Nachricht, Zeit/Ort, Frage am Schluss). Vergiss Anrede („Liebe/Lieber ...“), Komma + Kleinschreibung am Satzanfang und Grußformel („Viele Grüße“) nicht.',
    explanationAr:
      'في مستوى A1 تكتب جملاً قصيرة وواضحة تغطي ثلاث نقاط محددة (السبب، الزمان والمكان، سؤال ختامي). لا تنسَ التحية في البداية والفاصلة والبدء بحرف صغير في السطر الأول والخاتمة.',
    keyPoints: [
      { de: 'Struktur: Anrede → 3 Leitpunkte (je 1–2 Sätze) → Gruß + Name.', ar: 'الهيكل: التحية ← تغطية النقاط الثلاث ← الوداع والاسم.' },
      { de: 'Nach dem Komma der Anrede schreibt man klein weiter (außer „Sie“ oder Nomen).', ar: 'بعد الفاصلة في التحية نبدأ السطر الأول بحرف صغير (ما عدا الأسماء و Sie).' },
    ],
    contentBlockTitleDe: 'Mustertext A1 (Einladung)',
    contentBlockTitleAr: 'نموذج كتابة A1 (دعوة)',
    contentDe: 'Liebe Nadia,\nam Samstag habe ich Geburtstag und mache eine kleine Feier zu Hause. Die Party beginnt um 18 Uhr. Kannst du bitte kommen und einen Salat mitbringen?\nViele Grüße\nOmar',
    contentAr: 'عزيزتي نادية،\nيوم السبت عيد ميلادي وسأقيم حفلة صغيرة في المنزل. تبدأ الحفلة الساعة السادسة مساءً. هل يمكنكِ الحضور وإحضار سلطة من فضلكِ؟\nأطيب التحيات\nعمر',
    everydayUseDe: 'Direkt anwendbar für WhatsApp-Nachrichten, Einladungen und Start Deutsch 1.',
    everydayUseAr: 'قابلة للتطبيق فوراً في الرسائل اليومية وامتحان Start Deutsch 1.',
    commonMistakes: [
      {
        wrong: 'Hallo Nadia, Ich habe Geburtstag.',
        correct: 'Hallo Nadia, ich habe Geburtstag.',
        explanationDe: 'Nach dem Komma beginnt der Satz mit kleinem „ich“.',
        explanationAr: 'بعد الفاصلة يُكتب الضمير ich بحرف صغير.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sc-a1-p1',
        promptDe: 'Welche Grußformel passt zu einer E-Mail an einen guten Freund?',
        promptAr: 'ما الخاتمة المناسبة لرسالة موجهة إلى صديق مقرب؟',
        options: ['Viele Grüße', 'Hochachtungsvoll', 'Sehr geehrter Herr'],
        correctAnswer: 'Viele Grüße',
        explanationDe: '„Viele Grüße“ oder „Liebe Grüße“ nutzt man für Freunde und Bekannte.',
        explanationAr: 'تُستخدم Viele Grüße أو Liebe Grüße مع الأصدقاء والمعارف.',
      },
    ],
  },
  {
    id: 'sk-schr-a2',
    category: 'schreiben',
    level: 'A2',
    titleDe: 'Termin verschieben & höfliche Absage (halbformell)',
    titleAr: 'تأجيل موعد واعتذار مهذب (رسالة شبه رسمية)',
    explanationDe:
      'Auf A2 schreibst du halbformelle und formelle E-Mails an Lehrer, Ärzte oder Vermieter. Nenne klar den Anlass, begründe kurz mit „weil“ oder „deshalb“ und mache einen konkreten Ersatzvorschlag.',
    explanationAr:
      'في مستوى A2 تكتب رسائل مهذبة إلى المعلم أو الطبيب أو المؤجّر. اذكر السبب بوضوح مستخدماً weil أو deshalb ثم قدّم اقتراحاً بديلاً محدداً.',
    keyPoints: [
      { de: 'Anrede: „Sehr geehrte Frau Weber,“ oder „Liebe Frau Weber,“', ar: 'التحية: Sehr geehrte Frau ... للرسمي.' },
      { de: 'Höfliche Bitte mit „Könnten wir ...?“ und „Vielen Dank im Voraus“.', ar: 'طلب مهذب مع Könnten wir وشكراً مقدماً.' },
    ],
    contentBlockTitleDe: 'Mustertext A2 (Terminverschiebung)',
    contentBlockTitleAr: 'نموذج كتابة A2 (تأجيل موعد)',
    contentDe: 'Sehr geehrte Frau Weber,\nleider kann ich am Dienstag nicht zum Deutschkurs kommen, weil ich einen wichtigen Arzttermin habe. Könnten Sie mir bitte die Hausaufgaben per E-Mail schicken? Am Donnerstag bin ich wieder da.\nMit freundlichen Grüßen\nSamira Haddad',
    contentAr: 'السيدة فيبر المحترمة،\nللأسف لن أتمكن من حضور درس الألمانية يوم الثلاثاء لأن لديّ موعداً مهماً عند الطبيب. هل يمكنكِ إرسال الواجبات المنزلية عبر البريد الإلكتروني من فضلكِ؟ يوم الخميس سأحضر مجدداً.\nمع خالص التحية\nسميرة حداد',
    everydayUseDe: 'Eine der häufigsten Alltagssituationen in Schule, Kurs und Beruf in Deutschland.',
    everydayUseAr: 'من أكثر المواقف اليومية تكراراً في الدورات والعمل في ألمانيا.',
    commonMistakes: [
      {
        wrong: 'Mit freundlichen Grüßen, (mit Komma)',
        correct: 'Mit freundlichen Grüßen (OHNE Komma und OHNE Punkt!)',
        explanationDe: 'Nach deutschen Grußformeln steht kein Satzzeichen.',
        explanationAr: 'بعد عبارة الوداع في الرسائل الألمانية لا نضع فاصلة ولا نقطة.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sc-a2-p1',
        promptDe: 'Was steht nach „Mit freundlichen Grüßen“?',
        promptAr: 'ما علامة الترقيم التي توضع بعد Mit freundlichen Grüßen؟',
        options: ['Kein Satzzeichen', 'Immer ein Komma', 'Immer ein Ausrufezeichen'],
        correctAnswer: 'Kein Satzzeichen',
        explanationDe: 'Im Deutschen folgt nach der Grußformel kein Komma und kein Punkt.',
        explanationAr: 'في الألمانية لا توضع أي علامة ترقيم بعد عبارة الوداع.',
      },
    ],
  },
  {
    id: 'sk-schr-b1',
    category: 'schreiben',
    level: 'B1',
    titleDe: 'Meinungsbeitrag & strukturierter Brief (B1)',
    titleAr: 'كتابة مقال رأي ورسالة منظمة (B1)',
    explanationDe:
      'In B1-Schreibaufgaben verbindest du deine Meinung mit Beispielen, Erfahrungen und Konnektoren (erstens, außerdem, jedoch, zusammenfassend). Achte auf klare Absätze: Einleitung, Hauptteil mit Begründung und Schluss.',
    explanationAr:
      'في كتابة B1 تجمع بين رأيك الشخصي والأمثلة والتجارب باستخدام الروابط المنظمة (أولاً، علاوة على ذلك، غير أن، وخلاصة القول). قسّم نصك إلى فقرات واضحة: مقدمة وصلب موضوع وخاتمة.',
    keyPoints: [
      { de: 'Absatzgliederung + Konnektoren bringen hohe Punkte bei „Kohärenz“.', ar: 'تنظيم الفقرات واستخدام الروابط يرفع الدرجة في معيار الترابط النصي.' },
      { de: 'Alle geforderten Inhaltspunkte vollständig abdecken.', ar: 'تغطية جميع النقاط المطلوبة في السؤال دون إغفال أي منها.' },
    ],
    contentBlockTitleDe: 'Mustertext B1 (Diskussionsforum)',
    contentBlockTitleAr: 'نموذج كتابة B1 (مشاركة رأي)',
    contentDe: 'Ich halte das Thema „Lernen mit digitalen Medien“ für sehr aktuell. Meiner Meinung nach bieten Apps und Online-Kurse große Vorteile, weil man flexibel und im eigenen Tempo üben kann. Allerdings darf man nicht vergessen, dass der persönliche Austausch im Unterricht ebenfalls sehr wichtig ist. Zusammenfassend finde ich eine Mischung aus beiden Methoden am sinnvollsten.',
    contentAr: 'أرى أن موضوع «التعلم بالوسائط الرقمية» راهنيّ جداً. في رأيي توفر التطبيقات والدورات عبر الإنترنت مزايا كبيرة لأنه يمكن التدرب بمرونة وبالسرعة المناسبة. غير أنه لا ينبغي نسيان أن التواصل الشخصي في الصف مهم جداً أيضاً. وخلاصة القول أرى أن المزج بين الطريقتين هو الأنسب.',
    everydayUseDe: 'Genau dieses Format wird in Goethe B1, telc B1 und ÖSD B1 geprüft.',
    everydayUseAr: 'هذا بالضبط النموذج المطلوب في امتحانات Goethe و telc و ÖSD لمستوى B1.',
    commonMistakes: [
      {
        wrong: 'Alle Sätze nur mit „und“ verbinden.',
        correct: 'Abwechseln mit weil, obwohl, außerdem, deshalb, jedoch, einerseits...andererseits.',
        explanationDe: 'Konnektorenvielfalt ist ein zentrales Bewertungskriterium ab B1.',
        explanationAr: 'تنويع أدوات الربط معيار أساسي للتقييم بدءاً من مستوى B1.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sc-b1-p1',
        promptDe: 'Welcher Konnektor leitet einen Gegensatz ein?',
        promptAr: 'أي رابط يُستخدم لتقديم فكرة معارضة أو استدراك؟',
        options: ['deshalb', 'allerdings', 'außerdem'],
        correctAnswer: 'allerdings',
        explanationDe: '„allerdings“ (jedoch / aber) drückt eine Einschränkung oder einen Gegensatz aus.',
        explanationAr: 'كلمة allerdings تعبّر عن الاستدراك أو المقابلة.',
      },
    ],
  },
  {
    id: 'sk-schr-b2',
    category: 'schreiben',
    level: 'B2',
    titleDe: 'Formelle Beschwerde & Stellungnahme (B2)',
    titleAr: 'الشكوى الرسمية وكتابة الموقف التحليلي (B2)',
    explanationDe:
      'Auf B2 schreibst du sachlich, präzise und höflich-bestimmt. Bei Beschwerden: Betreffzeile, sachliche Schilderung der Mängel (mit Vergleich zur Werbung/Zusage), konkrete Forderung (Frist, Rückerstattung) und professioneller Schluss.',
    explanationAr:
      'في مستوى B2 تكتب بموضوعية ودقة وحزم مهذب. في الشكوى الرسمية احرص على: سطر موضوع واضح، عرض موضوعي للعيوب مقارنة بالوعد، مطالبة محددة بمهلة زمنية أو تعويض، وخاتمة مهنية.',
    keyPoints: [
      { de: 'Betreff: „Beschwerde über den Sprachkurs (Buchungsnummer 4821)“', ar: 'سطر موضوع محدد يتضمن رقم الحجز أو المرجع.' },
      { de: 'Sachlicher Ton statt emotionaler Vorwürfe.', ar: 'نبرة موضوعية رسمية بعيداً عن الانفعال.' },
    ],
    contentBlockTitleDe: 'Mustertext B2 (Auszug Beschwerdebrief)',
    contentBlockTitleAr: 'مقتطف نموذج شكوى B2',
    contentDe: 'Sehr geehrte Damen und Herren,\nmit großem Bedauern muss ich Ihnen mitteilen, dass der gebuchte Intensivkurs nicht Ihren Angaben entsprach. Statt der versprochenen Kleingruppe mit maximal zehn Teilnehmenden saßen 24 Personen im Raum. Ich bitte Sie daher um eine anteilige Rückerstattung bis zum 30. des Monats.\nMit freundlichen Grüßen',
    contentAr: 'السيدات والسادة المحترمون،\nببالغ الأسف أضطر لإبلاغكم أن الدورة المكثفة المحجوزة لم تطابق المواصفات المعلنة؛ فبدلاً من المجموعة الصغيرة الموعودة بعشرة مشاركين كحد أقصى جلس 24 شخصاً في القاعة. لذا أرجو منكم استرداداً جزئياً للمبلغ حتى الثلاثين من هذا الشهر.\nمع خالص التحية',
    everydayUseDe: 'Direkt nützlich bei Verträgen, Vermietern, Kundenservice und B2-Prüfungen.',
    everydayUseAr: 'مفيدة مباشرة في التعامل مع العقود والشركات وخدمة العملاء وامتحان B2.',
    commonMistakes: [
      {
        wrong: '„Ich bin sehr wütend, Ihr Service ist schrecklich!“',
        correct: '„Mit Bedauern musste ich feststellen, dass die vereinbarte Leistung nicht erbracht wurde.“',
        explanationDe: 'Formelle Schreiben in Deutschland bleiben stets sachlich und konkret.',
        explanationAr: 'الرسائل الرسمية في ألمانيا تحافظ دائماً على الموضوعية والهدوء.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sc-b2-p1',
        promptDe: 'Welche Formulierung passt in eine formelle B2-Beschwerde?',
        promptAr: 'أي صياغة تناسب شكوى رسمية في مستوى B2؟',
        options: [
          'Ich erwarte eine zeitnahe Stellungnahme bis zum 15. Juni.',
          'Gib mir sofort mein Geld zurück!',
          'Hallo Chef, alles war total blöd.',
        ],
        correctAnswer: 'Ich erwarte eine zeitnahe Stellungnahme bis zum 15. Juni.',
        explanationDe: 'Höflich, konkret, mit klarer Frist – typischer B2-Standard.',
        explanationAr: 'مهذبة ومحددة بمهلة زمنية واضحة وفق معيار B2.',
      },
    ],
  },
  {
    id: 'sk-schr-c1',
    category: 'schreiben',
    level: 'C1',
    titleDe: 'Wissenschaftliche Erörterung & Grafikbeschreibung (C1)',
    titleAr: 'المقال الجدلي الأكاديمي ووصف الرسوم البيانية (C1)',
    explanationDe:
      'C1-Texte verlangen Nominalstil, objektive Distanz, präzise Grafikauswertung (Anstieg, Rückgang, Anteil) und eine ausgewogene Pro-Kontra-Synthese mit eigenem Fazit.',
    explanationAr:
      'تتطلب نصوص C1 استخدام الأسلوب الاسمي والموضوعية الأكاديمية وتحليل البيانات بدقة (ارتفاع، تراجع، نسبة) مع موازنة عميقة بين الحجج المؤيدة والمعارضة وخاتمة شخصية مركّزة.',
    keyPoints: [
      { de: 'Grafik-Redemittel: „Aus dem Schaubild geht hervor, dass der Anteil von ... auf ... gestiegen ist.“', ar: 'عبارات تحليل البيانات: يتضح من الرسم البياني أن النسبة ارتفعت من ... إلى ...' },
      { de: 'Dialektische Struktur: These → Antithese → Abwägung → Fazit.', ar: 'بنية جدلية متكاملة: أطروحة ← نقيضها ← موازنة ← خلاصة.' },
    ],
    contentBlockTitleDe: 'Musterabsatz C1 (Erörterung)',
    contentBlockTitleAr: 'فقرة نموذجية لمقال C1',
    contentDe: 'Die fortschreitende Automatisierung wirft die grundlegende Frage auf, wie Arbeit künftig gesellschaftlich verteilt werden kann. Während Befürworter eine deutliche Produktivitätssteigerung hervorheben, warnen Kritiker vor einer zunehmenden Polarisierung des Arbeitsmarktes. Entscheidend dürfte daher sein, Weiterbildungsprogramme frühzeitig auszubauen.',
    contentAr: 'يطرح التسارع المستمر للأتمتة سؤالاً جوهرياً حول كيفية توزيع العمل مجتمعياً في المستقبل. ففي حين يبرز المؤيدون زيادة ملحوظة في الإنتاجية، يحذّر المنتقدون من تزايد الاستقطاب في سوق العمل. وبالتالي يبدو أن العامل الحاسم يكمن في توسيع برامج التأهيل المستمر مبكراً.',
    everydayUseDe: 'Unverzichtbar für TestDaF, DSH, Goethe C1 und Studium an deutschen Hochschulen.',
    everydayUseAr: 'ضرورية جداً لامتحانات TestDaF و DSH و Goethe C1 والدراسة الجامعية بألمانيا.',
    commonMistakes: [
      {
        wrong: 'Persönliche Anekdoten statt sachlicher Belege im gesamten C1-Aufsatz verwenden.',
        correct: 'Sachliche Argumente, Passiversatzformen und präzise Fachterminologie kombinieren.',
        explanationDe: 'Wissenschaftliche Texte argumentieren primär übergeordnet und evidenzbasiert.',
        explanationAr: 'النصوص الأكاديمية تعتمد أساساً على الحجج الموضوعية والأدلة لا القصص الشخصية فقط.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sc-c1-p1',
        promptDe: 'Welche Formulierung leitet eine Grafikbeschreibung auf C1-Niveau ein?',
        promptAr: 'أي عبارة تفتتح وصف رسم بياني بمستوى C1؟',
        options: [
          'Das vorliegende Schaubild veranschaulicht die Entwicklung von ...',
          'Das Bild ist sehr bunt und schön.',
          'Ich mag diese Zahlen nicht.',
        ],
        correctAnswer: 'Das vorliegende Schaubild veranschaulicht die Entwicklung von ...',
        explanationDe: 'Präziser akademischer Stil mit „veranschaulicht“.',
        explanationAr: 'أسلوب أكاديمي دقيق باستخدام الفعل veranschaulichen.',
      },
    ],
  },

  /* -------------------- 4. SPRECHEN (A1–C1) -------------------- */
  {
    id: 'sk-spr-a1',
    category: 'sprechen',
    level: 'A1',
    titleDe: 'Sich vorstellen & im Alltag nachfragen',
    titleAr: 'التعريف بالنفس والاستفسار في المواقف اليومية',
    explanationDe:
      'Lerne eine sichere 6-Satz-Vorstellung (Name, Herkunft, Wohnort, Sprachen, Beruf/Studium, Hobbys) sowie höfliche Rückfragen, wenn du etwas nicht verstanden hast.',
    explanationAr:
      'أتقن تقديم نفسك في ست جمل واضحة (الاسم، البلد، السكن، اللغات، المهنة/الدراسة، الهوايات) مع عبارات مهذبة لطلب الإعادة عند عدم الفهم.',
    keyPoints: [
      { de: '„Könnten Sie das bitte wiederholen?“ / „Sprechen Sie bitte etwas langsamer?“', ar: 'هل يمكنك تكرار ذلك من فضلك؟ / هل يمكنك التحدث ببطء أكثر؟' },
    ],
    contentDe: 'Guten Tag! Ich heiße Youssef. Ich komme aus Marokko und wohne seit sechs Monaten in Köln. Ich spreche Arabisch, Französisch und lerne jetzt Deutsch. Von Beruf bin ich Techniker. In meiner Freizeit spiele ich gern Fußball.',
    contentAr: 'نهارك سعيد! اسمي يوسف. أنا من المغرب وأسكن منذ ستة أشهر في كولونيا. أتحدث العربية والفرنسية وأتعلم الآن الألمانية. مهنتي فني، وفي وقت فراغي أحب لعب كرة القدم.',
    audioScript: 'Guten Tag! Ich heiße Youssef. Ich komme aus Marokko und wohne seit sechs Monaten in Köln. Ich spreche Arabisch, Französisch und lerne jetzt Deutsch.',
    everydayUseDe: 'Dein erster Eindruck im Deutschkurs, bei Behörden und in der A1-Prüfung.',
    everydayUseAr: 'انطباعك الأول في دورة اللغة والدوائر الرسمية وامتحان A1.',
    commonMistakes: [
      {
        wrong: 'Ich bin 25 Jahre. (ohne „alt“)',
        correct: 'Ich bin 25 Jahre alt.',
        explanationDe: 'Im Deutschen gehört „alt“ oder nur die Zahl („Ich bin 25“) dazu.',
        explanationAr: 'في الألمانية نقول Ich bin 25 Jahre alt أو نكتفي بالرقم فقط.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sp-a1-p1',
        promptDe: 'Wie fragst du höflich nach dem Beruf einer fremden Person?',
        promptAr: 'كيف تسأل شخصاً لا تعرفه بأدب عن مهنته؟',
        options: ['Was sind Sie von Beruf?', 'Was arbeitest du?', 'Deine Arbeit?'],
        correctAnswer: 'Was sind Sie von Beruf?',
        explanationDe: 'Höfliche Sie-Form für unbekannte Erwachsene.',
        explanationAr: 'صيغة الاحترام Sie هي المناسبة مع الأشخاص الغرباء.',
      },
    ],
  },
  {
    id: 'sk-spr-a2',
    category: 'sprechen',
    level: 'A2',
    titleDe: 'Gemeinsam etwas planen (Dialogtraining)',
    titleAr: 'التخطيط المشترك لنشاط (تدريب على الحوار)',
    explanationDe:
      'In A2-Dialogen geht es um echtes Miteinander: Vorschläge machen, nachfragen, auf den Partner reagieren und sich am Ende auf Zeit, Ort und Aufgaben einigen.',
    explanationAr:
      'في حوارات A2 الأهم هو التفاعل الحقيقي مع الشريك: تقديم اقتراح، طرح سؤال، التفاعل مع رد الشريك، ثم الاتفاق النهائي على الوقت والمكان والمهام.',
    keyPoints: [
      { de: 'Reagieren: „Super Idee!“, „Da kann ich leider nicht, aber wie wäre es am Sonntag?“', ar: 'التفاعل: فكرة رائعة! / لا أستطيع حينها للأسف، ما رأيك بيوم الأحد؟' },
    ],
    contentDe: 'A: Wollen wir am Wochenende einen Ausflug machen?\nB: Gern! Wohin könnten wir fahren?\nA: Wie wäre es mit dem See? Ich kann Getränke mitbringen.\nB: Prima, dann kümmere ich mich um das Essen. Treffen wir uns um 10 Uhr?',
    contentAr: 'أ: هل نخرج في رحلة في عطلة نهاية الأسبوع؟\nب: بكل سرور! إلى أين يمكننا الذهاب؟\nأ: ما رأيك بالبحيرة؟ يمكنني إحضار المشروبات.\nب: ممتاز، إذاً سأتولى أنا الطعام. هل نلتقي الساعة العاشرة؟',
    audioScript: 'Wollen wir am Wochenende einen Ausflug machen? Gern! Wie wäre es mit dem See? Ich kann Getränke mitbringen. Prima, dann treffen wir uns um zehn Uhr.',
    everydayUseDe: 'Typische Prüfungsaufgabe in Goethe/telc A2 und alltäglicher Treffpunkt-Dialog.',
    everydayUseAr: 'مهمة أساسية في الامتحان الشفوي A2 وفي الترتيبات اليومية مع الأصدقاء.',
    commonMistakes: [
      {
        wrong: 'Einen Monolog halten, ohne dem Gesprächspartner Fragen zu stellen.',
        correct: 'Nach jedem eigenen Vorschlag fragen: „Was meinst du dazu?“ / „Passt dir das?“',
        explanationDe: 'Interaktion wird in Sprechprüfungen gesondert bewertet.',
        explanationAr: 'التفاعل الحواري يُقيَّم بدرجة مستقلة في الامتحانات الشفوية.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sp-a2-p1',
        promptDe: 'Welche Frage bindet deinen Gesprächspartner aktiv ein?',
        promptAr: 'أي سؤال يُشرك شريكك بفاعلية في الحوار؟',
        options: ['Passt dir 14 Uhr oder wäre 16 Uhr besser?', 'Ich komme um 14 Uhr. Tschüss.', 'Ich weiß es nicht.'],
        correctAnswer: 'Passt dir 14 Uhr oder wäre 16 Uhr besser?',
        explanationDe: 'Bietet eine konkrete Wahlmöglichkeit und hält das Gespräch im Fluss.',
        explanationAr: 'يقدّم خياراً محدداً ويحافظ على استمرار الحوار بتفاعل طبيعي.',
      },
    ],
  },
  {
    id: 'sk-spr-b1',
    category: 'sprechen',
    level: 'B1',
    titleDe: 'Kurzvortrag halten (5-Schritte-Formel)',
    titleAr: 'تقديم عرض شفوي قصير (معادلة الخطوات الخمس)',
    explanationDe:
      'Für jede B1-Präsentation gilt eine zuverlässige Struktur: 1) Begrüßung & Thema, 2) Persönliche Erfahrung, 3) Situation im Heimatland, 4) Vor- und Nachteile + eigene Meinung, 5) Abschluss & Dank.',
    explanationAr:
      'لأي عرض شفوي ناجح في B1 اتّبع الهيكل المضمون: 1) الترحيب والموضوع، 2) التجربة الشخصية، 3) الوضع في وطنك، 4) المزايا والعيوب مع رأيك، 5) الخاتمة والشكر.',
    keyPoints: [
      { de: 'Übergänge klar ansagen: „Jetzt komme ich zu den Vorteilen...“', ar: 'الإعلان عن الانتقال بين الفقرات: والآن أنتقل إلى المزايا...' },
      { de: 'Frei anhand kurzer Stichpunkte sprechen, nicht ablesen.', ar: 'التحدث بطلاقة من رؤوس أقلام قصيرة دون قراءة حرفية.' },
    ],
    contentDe: 'Guten Tag zusammen! Heute präsentiere ich das Thema „Sport im Alltag“. Ich selbst gehe dreimal pro Woche joggen. In meinem Heimatland spielen viele Jugendliche Fußball. Ein großer Vorteil von Sport ist die Gesundheit, ein Nachteil kann jedoch Zeitmangel sein. Abschließend finde ich, dass Bewegung für jeden wichtig ist. Vielen Dank für Ihre Aufmerksamkeit!',
    contentAr: 'نهاركم سعيد جميعاً! أقدم اليوم موضوع «الرياضة في الحياة اليومية». أنا شخصياً أمارس الجري ثلاث مرات أسبوعياً. في وطني يلعب كثير من الشباب كرة القدم. من المزايا الكبيرة للرياضة الصحة، لكن من العيوب أحياناً ضيق الوقت. وفي الختام أرى أن الحركة مهمة للجميع. شكراً جزيلاً لانتباهكم!',
    audioScript: 'Guten Tag zusammen! Heute präsentiere ich das Thema Sport im Alltag. Ein großer Vorteil von Sport ist die Gesundheit. Vielen Dank für Ihre Aufmerksamkeit!',
    everydayUseDe: 'Das exakte Erfolgsrezept für den B1-Vortrag bei Goethe, telc und ÖSD.',
    everydayUseAr: 'الوصفة الدقيقة للنجاح في العرض الشفوي بمستوى B1.',
    commonMistakes: [
      {
        wrong: 'Plötzlich aufhören ohne Schlusssatz.',
        correct: 'Immer klar abschließen: „Damit bin ich am Ende. Haben Sie noch Fragen?“',
        explanationDe: 'Ein runder Abschluss hinterlässt einen professionellen Eindruck.',
        explanationAr: 'الخاتمة الواضحة تترك انطباعاً مهنياً قوياً لدى لجنة الامتحان.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sp-b1-p1',
        promptDe: 'Welche Überleitung passt zwischen Erfahrungen und Situation im Heimatland?',
        promptAr: 'أي عبارة انتقال مناسبة للانتقال إلى الوضع في الوطن؟',
        options: [
          'Nun möchte ich kurz schildern, wie die Situation in meinem Heimatland ist.',
          'Fertig mit mir, jetzt Land.',
          'Ich habe keine Lust mehr.',
        ],
        correctAnswer: 'Nun möchte ich kurz schildern, wie die Situation in meinem Heimatland ist.',
        explanationDe: 'Klarer, strukturierter Übergang auf B1-Niveau.',
        explanationAr: 'انتقال واضح ومنظم بمستوى B1.',
      },
    ],
  },
  {
    id: 'sk-spr-b2',
    category: 'sprechen',
    level: 'B2',
    titleDe: 'Überzeugend diskutieren & Kompromisse aushandeln',
    titleAr: 'النقاش المقنع والتوصل إلى حلول وسط (B2)',
    explanationDe:
      'Auf B2 verteidigst du deinen Standpunkt mit differenzierten Argumenten, reagierst diplomatisch auf Gegenargumente und führst die Diskussion gezielt zu einem tragfähigen Kompromiss.',
    explanationAr:
      'في مستوى B2 تدافع عن وجهة نظرك بحجج متعمقة، وترد بدبلوماسية على الحجج المضادة، وتقود النقاش نحو حل وسط مقبول للطرفين.',
    keyPoints: [
      { de: 'Diplomatisch widersprechen: „Da hast du zwar einen wichtigen Punkt, aber ...“', ar: 'الاعتراض الدبلوماسي: هذه نقطة مهمة بالفعل، غير أن ...' },
      { de: 'Kompromiss: „Wir könnten uns in der Mitte treffen, indem wir ...“', ar: 'الحل الوسط: يمكننا الالتقاء في منتصف الطريق عبر ...' },
    ],
    contentDe: 'Ich verstehe dein Argument bezüglich der Kosten sehr gut. Gleichzeitig sollten wir die langfristige Qualität nicht aus den Augen verlieren. Wie wäre es mit folgendem Kompromiss: Wir testen das Modell zunächst drei Monate lang und werten die Ergebnisse gemeinsam aus?',
    contentAr: 'أتفهم حجتك بشأن التكاليف تماماً. وفي الوقت نفسه ينبغي ألا نغفل الجودة على المدى الطويل. ما رأيك بالحل الوسط التالي: نختبر النموذج أولاً لمدة ثلاثة أشهر ثم نقيّم النتائج معاً؟',
    audioScript: 'Ich verstehe dein Argument bezüglich der Kosten sehr gut. Wie wäre es mit folgendem Kompromiss: Wir testen das Modell zunächst drei Monate lang?',
    everydayUseDe: 'Gold wert in Teammeetings, Verhandlungen und der B2-Partnerdiskussion.',
    everydayUseAr: 'قيمة كبيرة في اجتماعات العمل والمفاوضات والنقاش الثنائي في امتحان B2.',
    commonMistakes: [
      {
        wrong: '„Nein, du hast unrecht!“',
        correct: '„Das sehe ich etwas anders, weil ...“',
        explanationDe: 'Abgeschwächter Widerspruch wirkt im Deutschen höflicher und souveräner.',
        explanationAr: 'الاعتراض اللطيف أكثر تهذيباً وإقناعاً في الثقافة الألمانية.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sp-b2-p1',
        promptDe: 'Welche Aussage leitet einen fairen Kompromiss ein?',
        promptAr: 'أي عبارة تمهّد لحل وسط منصف؟',
        options: [
          'Könnten wir beide Ansätze verbinden, indem wir zunächst eine Pilotphase starten?',
          'Meine Lösung ist die einzig richtige.',
          'Mir ist es egal.',
        ],
        correctAnswer: 'Könnten wir beide Ansätze verbinden, indem wir zunächst eine Pilotphase starten?',
        explanationDe: 'Konstruktive Integration beider Perspektiven.',
        explanationAr: 'دمج بنّاء لوجهتي النظر بطريقة احترافية.',
      },
    ],
  },
  {
    id: 'sk-spr-c1',
    category: 'sprechen',
    level: 'C1',
    titleDe: 'Akademischer Fachvortrag & kritische Rückfragen meistern',
    titleAr: 'العرض الأكاديمي المتخصص والرد الواثق على الأسئلة النقدية (C1)',
    explanationDe:
      'Auf C1 strukturierst du einen mehrminütigen Vortrag frei, nutzt abstrakten Fachwortschatz, benennst Ursachen sowie Folgen und beantwortest spontane kritische Rückfragen souverän.',
    explanationAr:
      'في مستوى C1 تقدم عرضاً متكاملاً بطلاقة، مستخدماً مفردات أكاديمية دقيقة، وتحلل الأسباب والنتائج وتجيب عن الأسئلة النقدية المفاجئة بثقة واتزان.',
    keyPoints: [
      { de: 'Zeit zum Nachdenken gewinnen: „Das ist eine sehr berechtigte Frage, die einen zentralen Aspekt berührt ...“', ar: 'كسب ثوانٍ للتفكير بلباقة: هذا سؤال وجيه جداً يمس جانباً محورياً...' },
    ],
    contentDe: 'Vielen Dank für diesen kritischen Einwand. In der Tat zeigt sich hier ein Spannungsfeld zwischen wirtschaftlicher Effizienz und sozialer Verantwortung. Genau deshalb plädiere ich für klare gesetzliche Leitplanken.',
    contentAr: 'شكراً جزيلاً على هذا الاعتراض النقدي. في الواقع يظهر هنا توتر حقيقي بين الكفاءة الاقتصادية والمسؤولية الاجتماعية، ولذلك تحديداً أدعو إلى وضع ضوابط قانونية واضحة.',
    audioScript: 'Vielen Dank für diesen kritischen Einwand. In der Tat zeigt sich hier ein Spannungsfeld zwischen wirtschaftlicher Effizienz und sozialer Verantwortung.',
    everydayUseDe: 'Sichert Bestnoten bei C1-Prüfungen, Kolloquien und Konferenzen.',
    everydayUseAr: 'يضمن أعلى التقديرات في امتحانات C1 والمناقشات الجامعية والمؤتمرات.',
    commonMistakes: [
      {
        wrong: 'Bei einer schwierigen Rückfrage verstummen oder ablenken.',
        correct: 'Die Frage kurz aufgreifen, einordnen und mit einem klaren Beispiel beantworten.',
        explanationDe: 'Strukturiertes Reagieren zeigt kommunikative Reife auf C1-Niveau.',
        explanationAr: 'الرد المنظم يُظهر نضجاً تواصلياً متقدماً بمستوى C1.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-sp-c1-p1',
        promptDe: 'Wie reagierst du souverän auf eine kritische Publikumsfrage?',
        promptAr: 'كيف ترد بثقة ولباقة على سؤال نقدي من الجمهور؟',
        options: [
          'Das ist ein wichtiger Einwand; erlauben Sie mir, diesen Punkt näher zu beleuchten.',
          'Diese Frage passt nicht zu meinem Vortrag.',
          'Keine Ahnung.',
        ],
        correctAnswer: 'Das ist ein wichtiger Einwand; erlauben Sie mir, diesen Punkt näher zu beleuchten.',
        explanationDe: 'Wertschätzend, präzise und rhetorisch sicher.',
        explanationAr: 'صياغة محترمة ودقيقة وواثقة بلاغياً.',
      },
    ],
  },

  /* -------------------- 5. HÖREN (A1–C1) -------------------- */
  {
    id: 'sk-hoe-a1',
    category: 'hoeren',
    level: 'A1',
    titleDe: 'Ansage am Bahnhof & im Supermarkt',
    titleAr: 'إعلان في محطة القطار والسوبرماركت (A1)',
    explanationDe:
      'Höre gezielt auf Schlüsselwörter: Zahlen, Uhrzeiten, Gleisnummern und Preise. Du musst nicht jedes einzelne Wort verstehen!',
    explanationAr:
      'ركّز أثناء الاستماع على الكلمات المفتاحية: الأرقام، الساعات، رقم الرصيف والأسعار. لست بحاجة لفهم كل كلمة منفردة!',
    keyPoints: [
      { de: 'Achte auf Signalwörter: „Achtung“, „Gleis“, „Verspätung“, „heute im Angebot“.', ar: 'انتبه للكلمات الإشارية مثل انتباه، رصيف، تأخير، عرض اليوم.' },
    ],
    contentBlockTitleDe: 'Hörtext (Transkript A1)',
    contentBlockTitleAr: 'نص الاستماع مع الترجمة (A1)',
    contentDe: '„Achtung an Gleis 4: Der Regionalexpress nach Hannover, Abfahrt ursprünglich 14:20 Uhr, fährt heute erst um 14:35 Uhr ab. Außerdem ändert sich der Bahnsteig: Der Zug fährt heute von Gleis 7 ab. Wir bitten um Entschuldigung.“',
    contentAr: '«انتباه على الرصيف 4: القطار الإقليمي المتجه إلى هانوفر، الذي كان مقرراً انطلاقه الساعة 14:20، سينطلق اليوم الساعة 14:35. كما تغيّر الرصيف: سينطلق القطار اليوم من الرصيف 7. نعتذر عن ذلك.»',
    audioScript: 'Achtung an Gleis vier: Der Regionalexpress nach Hannover, Abfahrt ursprünglich vierzehn Uhr zwanzig, fährt heute erst um vierzehn Uhr fünfunddreißig ab. Der Zug fährt heute von Gleis sieben ab. Wir bitten um Entschuldigung.',
    everydayUseDe: 'Hilft dir sofort beim Bahnfahren in Deutschland und in Hören Teil 1–3.',
    everydayUseAr: 'يساعدك فوراً في التنقل بالقطارات في ألمانيا وفي قسم الاستماع بالامتحان.',
    commonMistakes: [
      {
        wrong: 'Sich nur die erste Zahl (Gleis 4 / 14:20) merken und die Korrektur überhören.',
        correct: 'Bis zum Ende zuhören – die echte Lösung folgt oft nach „aber“, „erst“ oder „ändert sich“!',
        explanationDe: 'Prüfungsansagen enthalten fast immer eine Änderung im zweiten Satz.',
        explanationAr: 'إعلانات الامتحان تتضمن غالباً تعديلاً مهماً في الجملة الثانية.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-ho-a1-p1',
        promptDe: 'Von welchem Gleis fährt der Zug heute ab?',
        promptAr: 'من أي رصيف ينطلق القطار اليوم؟',
        options: ['Gleis 4', 'Gleis 7', 'Gleis 14'],
        correctAnswer: 'Gleis 7',
        explanationDe: 'Im zweiten Satz heißt es: „Der Zug fährt heute von Gleis 7 ab.“',
        explanationAr: 'في الجملة الثانية ذُكر أن الرصيف تغيّر إلى الرصيف 7.',
      },
    ],
  },
  {
    id: 'sk-hoe-a2',
    category: 'hoeren',
    level: 'A2',
    titleDe: 'Nachricht auf der Mailbox (Arztpraxis)',
    titleAr: 'رسالة صوتية على البريد الصوتي (عيادة طبيب A2)',
    explanationDe:
      'Bei Telefonansagen und Mailbox-Nachrichten notiere sofort Datum, Uhrzeit, Telefonnummer und was du mitbringen sollst.',
    explanationAr:
      'في الرسائل الهاتفية المسجّلة دوّن فوراً التاريخ والوقت ورقم الهاتف وما يُطلب منك إحضاره.',
    keyPoints: [
      { de: 'Typische Wörter: „Versichertenkarte“, „zurückrufen“, „verschieben“.', ar: 'كلمات شائعة: بطاقة التأمين الصحي، معاودة الاتصال، تأجيل الموعد.' },
    ],
    contentBlockTitleDe: 'Hörtext (Mailbox A2)',
    contentBlockTitleAr: 'نص الرسالة الصوتية (A2)',
    contentDe: '„Guten Tag, hier spricht die Praxis Dr. Klein. Ihr Termin am Mittwoch um 10 Uhr muss leider verschoben werden. Wir können Ihnen stattdessen Donnerstag um 15:30 Uhr anbieten. Bitte bringen Sie Ihre Krankenkassenkarte mit und rufen Sie uns kurz zurück.“',
    contentAr: '«نهارك سعيد، هنا عيادة الدكتور كلاين. موعدك يوم الأربعاء الساعة العاشرة يجب تأجيله للأسف. يمكننا أن نعرض عليك بدلاً من ذلك يوم الخميس الساعة 15:30. يرجى إحضار بطاقة التأمين الصحي ومعاودة الاتصال بنا سريعاً.»',
    audioScript: 'Guten Tag, hier spricht die Praxis Doktor Klein. Ihr Termin am Mittwoch um zehn Uhr muss leider verschoben werden. Wir können Ihnen stattdessen Donnerstag um fünfzehn Uhr dreißig anbieten. Bitte bringen Sie Ihre Krankenkassenkarte mit.',
    everydayUseDe: 'Typische Alltagssituation in Deutschland bei Arztpraxen und Ämtern.',
    everydayUseAr: 'موقف يومي متكرر في ألمانيا مع العيادات والمكاتب الرسمية.',
    commonMistakes: [
      {
        wrong: 'Alten und neuen Termin verwechseln.',
        correct: 'Auf „stattdessen“ (بدلاً من ذلك) achten!',
        explanationDe: 'Nach „stattdessen“ folgt die tatsächlich gültige Zeit.',
        explanationAr: 'بعد كلمة stattdessen يأتي الموعد الجديد الصحيح.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-ho-a2-p1',
        promptDe: 'Wann ist der neue Terminvorschlag?',
        promptAr: 'متى الموعد الجديد المقترح؟',
        options: ['Mittwoch, 10:00 Uhr', 'Donnerstag, 15:30 Uhr', 'Freitag, 15:30 Uhr'],
        correctAnswer: 'Donnerstag, 15:30 Uhr',
        explanationDe: 'Die Praxis bietet „stattdessen Donnerstag um 15:30 Uhr“ an.',
        explanationAr: 'عرضت العيادة يوم الخميس الساعة 15:30 بدلاً من الأربعاء.',
      },
    ],
  },
  {
    id: 'sk-hoe-b1',
    category: 'hoeren',
    level: 'B1',
    titleDe: 'Radiointerview: Flexibles Arbeiten im Alltag',
    titleAr: 'مقابلة إذاعية: العمل المرن في الحياة اليومية (B1)',
    explanationDe:
      'In B1-Hörtexten tauchen oft Synonyme statt wörtlicher Wiederholungen auf. Achte auf die Haltung des Sprechers (positiv, kritisch oder gemischt).',
    explanationAr:
      'في نصوص الاستماع B1 تُستخدم مرادفات بدلاً من تكرار الكلمات حرفياً. ركّز على موقف المتحدث هل هو مؤيد أم ناقد أم متوازن.',
    keyPoints: [
      { de: 'Synonyme erkennen: „weniger Stress“ ↔ „entspannter“, „spart Zeit“ ↔ „kürzerer Arbeitsweg“.', ar: 'التعرف على المرادفات مهم جداً لاختيار الإجابة الصحيحة.' },
    ],
    contentBlockTitleDe: 'Hörtext (Radiointerview B1)',
    contentBlockTitleAr: 'نص المقابلة الإذاعية (B1)',
    contentDe: '„Seit zwei Jahren arbeite ich dreimal pro Woche von zu Hause. Am Anfang fiel es mir schwer, Feierabend zu machen. Inzwischen schätze ich es aber sehr, dass ich täglich fast zwei Stunden Fahrtzeit spare und mehr Zeit für meine Familie habe.“',
    contentAr: '«منذ عامين أعمل ثلاث مرات أسبوعياً من المنزل. في البداية كان يصعب عليّ إنهاء العمل في وقته، لكنني الآن أقدّر كثيراً أنني أوفر قرابة ساعتين يومياً من وقت التنقل وأقضي وقتاً أطول مع عائلتي.»',
    audioScript: 'Seit zwei Jahren arbeite ich dreimal pro Woche von zu Hause. Am Anfang fiel es mir schwer, Feierabend zu machen. Inzwischen schätze ich es aber sehr, dass ich täglich fast zwei Stunden Fahrtzeit spare.',
    everydayUseDe: 'Trainiert genau das Global- und Detailverstehen für B1-Radio- und Alltagsgespräche.',
    everydayUseAr: 'يدرّبك مباشرة على فهم الفكرة العامة والتفاصيل في المقابلات الإذاعية B1.',
    commonMistakes: [
      {
        wrong: 'Sich von der Aussage „Am Anfang fiel es mir schwer“ täuschen lassen.',
        correct: 'Auf den Zeitwechsel „Inzwischen ... aber“ achten!',
        explanationDe: 'Die aktuelle Meinung steht nach „inzwischen / heute“.',
        explanationAr: 'الرأي الحالي للمتحدث يأتي بعد كلمة inzwischen (في الوقت الحاضر).',
      },
    ],
    practiceItems: [
      {
        id: 'sk-ho-b1-p1',
        promptDe: 'Wie bewertet die Sprecherin das Homeoffice heute?',
        promptAr: 'كيف تقيّم المتحدثة العمل من المنزل اليوم؟',
        options: [
          'Überwiegend positiv, weil sie viel Fahrtzeit spart.',
          'Komplett negativ, weil sie keinen Feierabend hat.',
          'Sie arbeitet gar nicht mehr von zu Hause.',
        ],
        correctAnswer: 'Überwiegend positiv, weil sie viel Fahrtzeit spart.',
        explanationDe: 'Mit „Inzwischen schätze ich es sehr“ drückt sie klare Zufriedenheit aus.',
        explanationAr: 'عبارة inzwischen schätze ich es sehr تعبّر عن رضاها الواضح حالياً.',
      },
    ],
  },
  {
    id: 'sk-hoe-b2',
    category: 'hoeren',
    level: 'B2',
    titleDe: 'Podcast-Beitrag: Nachhaltige Mobilität in Großstädten',
    titleAr: 'مقطع بودكاست: التنقل المستدام في المدن الكبرى (B2)',
    explanationDe:
      'Auf B2-Niveau hörst du längere Expertenbeiträge mit Zahlen, Einschränkungen und gegensätzlichen Positionen. Unterscheide Fakten von Meinungen.',
    explanationAr:
      'في مستوى B2 تستمع إلى مداخلات خبراء تتضمن إحصائيات واستدراكات ومواقف متباينة. ميّز جيداً بين الحقيقة العلمية والرأي.',
    keyPoints: [
      { de: 'Achte auf Einschränkungen: „allerdings“, „vorausgesetzt, dass“, „reicht allein nicht aus“.', ar: 'انتبه لكلمات التقييد والشرط لأنها غالباً مفتاح الإجابة.' },
    ],
    contentBlockTitleDe: 'Hörtext (Expertenbeitrag B2)',
    contentBlockTitleAr: 'نص المداخلة الصوتية (B2)',
    contentDe: '„Ein günstiges ÖPNV-Ticket ist ein wichtiger erster Schritt, um mehr Menschen zum Umstieg zu bewegen. Allerdings reicht der Preis allein nicht aus: Nur wenn Busse und Bahnen zuverlässig und im dichten Takt fahren, lassen Pendler tatsächlich ihr Auto stehen.“',
    contentAr: '«إن التذكرة المخفّضة للنقل العام خطوة أولى مهمة لتشجيع مزيد من الناس على التحول إليه. غير أن السعر وحده لا يكفي: فقط عندما تعمل الحافلات والقطارات بموثوقية وتواتر سريع يترك المتنقلون سياراتهم فعلاً.»',
    audioScript: 'Ein günstiges Ticket für den Nahverkehr ist ein wichtiger erster Schritt. Allerdings reicht der Preis allein nicht aus: Nur wenn Busse und Bahnen zuverlässig fahren, lassen Pendler ihr Auto stehen.',
    everydayUseDe: 'Bereitet optimal auf Podcasts, Nachrichten und B2-Hörprüfungen vor.',
    everydayUseAr: 'يعدّك بكفاءة عالية لفهم البودكاست والأخبار وامتحانات الاستماع B2.',
    commonMistakes: [
      {
        wrong: 'Antwort wählen, die sagt „Der Preis allein löst das Problem“.',
        correct: 'Die zentrale Bedingung erfassen: Zuverlässigkeit und dichter Takt sind ebenso entscheidend.',
        explanationDe: 'Die Kernaussage steckt im „Allerdings“-Satz.',
        explanationAr: 'الفكرة المحورية وردت بعد أداة الاستدراك allerdings.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-ho-b2-p1',
        promptDe: 'Was ist laut dem Experten entscheidend für den Umstieg auf Bus und Bahn?',
        promptAr: 'ما العامل الحاسم وفقاً للخبير للتحول إلى الحافلات والقطارات؟',
        options: [
          'Nicht nur günstige Preise, sondern auch Zuverlässigkeit und dichter Takt.',
          'Ausschließlich ein kostenloses Ticket.',
          'Ein vollständiges Fahrverbot in Dörfern.',
        ],
        correctAnswer: 'Nicht nur günstige Preise, sondern auch Zuverlässigkeit und dichter Takt.',
        explanationDe: 'Der Sprecher betont ausdrücklich, dass der Preis allein nicht ausreicht.',
        explanationAr: 'أكد المتحدث صراحة أن السعر وحده لا يكفي دون الموثوقية وتواتر الرحلات.',
      },
    ],
  },
  {
    id: 'sk-hoe-c1',
    category: 'hoeren',
    level: 'C1',
    titleDe: 'Hochschulvorlesung: Mehrsprachigkeit und Kognition',
    titleAr: 'محاضرة جامعية: التعدد اللغوي والإدراك المعرفي (C1)',
    explanationDe:
      'In Vorlesungen auf C1-Niveau musst du Hauptthesen, differenzierte Einwände und methodische Grenzen parallel erfassen und stichwortartig mitschreiben.',
    explanationAr:
      'في المحاضرات الجامعية بمستوى C1 ينبغي التقاط الأطروحة الرئيسية والاعتراضات المنهجية وتدوين ملاحظات مختصرة أثناء الاستماع.',
    keyPoints: [
      { de: 'Abkürzungen beim Mitschreiben nutzen: „Bsp.“, „→“ (Folge), „≠“ (Gegensatz), „+ / -“.', ar: 'استخدم الرموز والاختصارات أثناء التدوين لعدم فقدان تسلسل المحاضرة.' },
    ],
    contentBlockTitleDe: 'Hörtext (Vorlesungsausschnitt C1)',
    contentBlockTitleAr: 'مقتطف من محاضرة جامعية (C1)',
    contentDe: '„Frühere Studien schrieben der Mehrsprachigkeit pauschal einen generellen Intelligenzvorteil zu. Neuere Metaanalysen zeichnen jedoch ein differenzierteres Bild: Zwar trainiert das ständige Wechseln zwischen Sprachsystemen gezielt die kognitive Flexibilität, doch spielen sozioökonomische Faktoren eine mindestens ebenso große Rolle.“',
    contentAr: '«نسبت دراسات سابقة إلى التعدد اللغوي بشكل عام أفضلية شاملة في الذكاء. غير أن التحليلات الشمولية الأحدث ترسم صورة أكثر دقة: فرغم أن التبديل المستمر بين الأنظمة اللغوية يدرّب المرونة المعرفية بوضوح، فإن العوامل الاجتماعية والاقتصادية تلعب دوراً لا يقل أهمية.»',
    audioScript: 'Frühere Studien schrieben der Mehrsprachigkeit einen generellen Vorteil zu. Neuere Metaanalysen zeigen jedoch, dass neben der kognitiven Flexibilität auch sozioökonomische Faktoren eine große Rolle spielen.',
    everydayUseDe: 'Essentiell für Vorlesungen an deutschen Universitäten, DSH und TestDaF.',
    everydayUseAr: 'أساسي لمتابعة المحاضرات الجامعية في ألمانيا واجتياز DSH و TestDaF.',
    commonMistakes: [
      {
        wrong: 'Die ältere Studie als Ergebnis der neueren Metaanalyse notieren.',
        correct: 'Immer zwischen „Frühere Studien ...“ und „Neuere Analysen jedoch ...“ trennen.',
        explanationDe: 'Wissenschaftliche Vorträge kontrastieren fast immer Alt- und Neu-Stand.',
        explanationAr: 'المحاضرات العلمية تقارن دائماً بين نتائج قديمة وأخرى أحدث أكثر دقة.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-ho-c1-p1',
        promptDe: 'Was betonen die neueren Metaanalysen?',
        promptAr: 'على ماذا تؤكد التحليلات العلمية الأحدث؟',
        options: [
          'Kognitive Flexibilität wird trainiert, aber sozioökonomische Faktoren sind ebenso wichtig.',
          'Mehrsprachigkeit hat keinerlei Einfluss auf das Gehirn.',
          'Frühere Studien waren vollständig falsch in allen Punkten.',
        ],
        correctAnswer:
          'Kognitive Flexibilität wird trainiert, aber sozioökonomische Faktoren sind ebenso wichtig.',
        explanationDe: 'Die Zwar-doch-Struktur balanciert beide Faktoren differenziert aus.',
        explanationAr: 'تركيب zwar ... doch يوازن بدقة بين العاملين معاً.',
      },
    ],
  },

  /* -------------------- 6. LESEN (A1–C1) -------------------- */
  {
    id: 'sk-les-a1',
    category: 'lesen',
    level: 'A1',
    titleDe: 'Hinweisschild & Öffnungszeiten verstehen',
    titleAr: 'فهم اللافتات ومواعيد العمل (A1)',
    explanationDe:
      'Lies zuerst die Frage, suche dann gezielt nach Wochentagen, Uhrzeiten und Verneinungen („geschlossen“, „außer“, „nur“).',
    explanationAr:
      'اقرأ السؤال أولاً ثم ابحث مباشرة في النص عن أيام الأسبوع والأوقات وكلمات النفي والاستثناء (مغلق، ما عدا، فقط).',
    keyPoints: [
      { de: 'Wichtige Wörter: Mo–Fr, Sa, So, Feiertag, Pause, geöffnet, geschlossen.', ar: 'كلمات أساسية: أيام الأسبوع، العطلات، الاستراحة، مفتوح، مغلق.' },
    ],
    contentBlockTitleDe: 'Lesetext A1 (Stadtbibliothek)',
    contentBlockTitleAr: 'نص القراءة مع الترجمة (A1)',
    contentDe: 'Stadtbibliothek Mitte – Öffnungszeiten:\nMontag: geschlossen\nDienstag bis Freitag: 10:00 – 18:00 Uhr\nSamstag: 10:00 – 14:00 Uhr\nDie Ausleihe mit Bibliotheksausweis ist kostenlos. Bitte geben Sie Bücher nach vier Wochen zurück.',
    contentAr: 'مكتبة المدينة المركزية – أوقات الدوام:\nالاثنين: مغلق\nمن الثلاثاء إلى الجمعة: 10:00 – 18:00\nالسبت: 10:00 – 14:00\nالاستعارة ببطاقة المكتبة مجانية. يرجى إعادة الكتب بعد أربعة أسابيع.',
    everydayUseDe: 'Alltags-Lesen auf Ämtern, in Arztpraxen, Geschäften und in A1-Prüfungen.',
    everydayUseAr: 'قراءة يومية ضرورية في الدوائر والمحلات وامتحان A1.',
    commonMistakes: [
      {
        wrong: 'Übersehen, dass Montag geschlossen ist.',
        correct: 'Jeden Wochentag einzeln prüfen.',
        explanationDe: 'Viele Bibliotheken und Museen in Deutschland sind montags geschlossen.',
        explanationAr: 'كثير من المكتبات والمتاحف في ألمانيا تغلق أبوابها يوم الاثنين.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-le-a1-p1',
        promptDe: 'Kann man am Samstag um 15:00 Uhr ein Buch ausleihen?',
        promptAr: 'هل يمكن استعارة كتاب يوم السبت الساعة 15:00؟',
        options: ['Nein, die Bibliothek schließt samstags um 14:00 Uhr.', 'Ja, bis 18:00 Uhr.', 'Nein, sie ist samstags ganz geschlossen.'],
        correctAnswer: 'Nein, die Bibliothek schließt samstags um 14:00 Uhr.',
        explanationDe: 'Samstag ist nur von 10:00 bis 14:00 Uhr geöffnet.',
        explanationAr: 'يوم السبت تفتح المكتبة فقط من العاشرة حتى الثانية بعد الظهر.',
      },
    ],
  },
  {
    id: 'sk-les-a2',
    category: 'lesen',
    level: 'A2',
    titleDe: 'Wohnungsanzeige genau auswerten',
    titleAr: 'قراءة إعلان شقة سكنية وتحليله بدقة (A2)',
    explanationDe:
      'In deutschen Wohnungsanzeigen findest du viele Abkürzungen: KM (Kaltmiete), NK (Nebenkosten), WM (Warmmiete), EBK (Einbauküche), Zi. (Zimmer).',
    explanationAr:
      'في إعلانات السكن الألمانية تكثر الاختصارات المهمة: KM الإيجار الصافي، NK التكاليف الإضافية، WM الإيجار الشامل، EBK مطبخ مجهّز، Zi عدد الغرف.',
    keyPoints: [
      { de: 'Warmmiete = Kaltmiete + Nebenkosten (Heizung, Wasser, Müll).', ar: 'الإيجار الدافئ = الإيجار الصافي + التكاليف الإضافية (التدفئة والماء والقمامة).' },
    ],
    contentBlockTitleDe: 'Lesetext A2 (Wohnungsanzeige)',
    contentBlockTitleAr: 'إعلان سكن مع الترجمة (A2)',
    contentDe: 'Helle 2-Zimmer-Wohnung (54 m²) im 3. OG (ohne Aufzug), ruhige Lage nahe S-Bahn. Kaltmiete: 650 €, Nebenkosten: 160 €. Einbauküche vorhanden. Haustiere sind leider nicht erlaubt. Frei ab 1. Oktober.',
    contentAr: 'شقة مضيئة من غرفتين (54 م²) في الطابق الثالث (بدون مصعد)، موقع هادئ قرب القطار السريع. الإيجار الصافي: 650 يورو، التكاليف الإضافية: 160 يورو. المطبخ المجهز متوفر. الحيوانات الأليفة غير مسموحة للأسف. متاحة ابتداءً من 1 أكتوبر.',
    everydayUseDe: 'Extrem praktisch für die Wohnungssuche in Deutschland und A2-Lesen.',
    everydayUseAr: 'عملية جداً عند البحث عن سكن في ألمانيا وفي قسم القراءة A2.',
    commonMistakes: [
      {
        wrong: 'Denken, die Gesamtmiete beträgt nur 650 €.',
        correct: '650 € + 160 € = 810 € Warmmiete pro Monat.',
        explanationDe: 'Kaltmiete enthält noch keine Heiz- und Betriebskosten.',
        explanationAr: 'الإيجار الصافي لا يشمل مصاريف التدفئة والخدمات.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-le-a2-p1',
        promptDe: 'Wie hoch ist die monatliche Warmmiete insgesamt?',
        promptAr: 'كم يبلغ إجمالي الإيجار الشهري الشامل (Warmmiete)؟',
        options: ['650 €', '810 €', '490 €'],
        correctAnswer: '810 €',
        explanationDe: 'Kaltmiete (650 €) + Nebenkosten (160 €) = 810 €.',
        explanationAr: 'الإيجار الصافي 650 + التكاليف الإضافية 160 = 810 يورو.',
      },
    ],
  },
  {
    id: 'sk-les-b1',
    category: 'lesen',
    level: 'B1',
    titleDe: 'Zeitungsartikel & Schlüsselideen erkennen (B1)',
    titleAr: 'قراءة مقال صحفي واستخلاص الأفكار المحورية (B1)',
    explanationDe:
      'Nutze die 2-Schritte-Lesetechnik: erst überfliegen (Skimming) für das Hauptthema, dann gezielt nach Belegen für jede Frage suchen (Scanning) – achte besonders auf Umschreibungen.',
    explanationAr:
      'استخدم تقنية القراءة على مرحلتين: تصفّح سريع أولاً لفهم الفكرة العامة، ثم بحث دقيق عن الدليل لكل سؤال مع الانتباه لإعادة الصياغة.',
    keyPoints: [
      { de: 'Überschrift + erster und letzter Absatz liefern oft 70 % der Kernbotschaft.', ar: 'العنوان والفقرة الأولى والأخيرة تمنحك غالباً جوهر المقال.' },
    ],
    contentBlockTitleDe: 'Lesetext B1 (Repair-Cafés)',
    contentBlockTitleAr: 'مقال B1 (مقاهي الإصلاح)',
    contentDe: 'In immer mehr deutschen Städten entstehen sogenannte Repair-Cafés. Dort treffen sich Nachbarn einmal im Monat, um kaputte Toaster, Fahrräder oder Kleidung gemeinsam zu reparieren – völlig kostenlos. Ehrenamtliche Helfer stellen Werkzeug und Fachwissen bereit. Ziel ist es, weniger Elektroschrott zu produzieren und gleichzeitig Menschen im Viertel miteinander ins Gespräch zu bringen.',
    contentAr: 'تنتشر في مزيد من المدن الألمانية ما يُعرف بـ «مقاهي الإصلاح». يلتقي هناك الجيران مرة شهرياً لإصلاح الأجهزة المعطلة أو الدراجات أو الملابس معاً مجاناً بالكامل. ويوفّر متطوعون الأدوات والخبرة. والهدف هو تقليل النفايات الإلكترونية وتشجيع التواصل بين سكان الحي في الوقت نفسه.',
    everydayUseDe: 'Typisches Gesellschaftsthema aus Goethe/telc B1.',
    everydayUseAr: 'موضوع مجتمعي نموذجي يتكرر في امتحانات B1.',
    commonMistakes: [
      {
        wrong: 'Unbekannte Einzelwörter sofort nachschlagen und Zeit verlieren.',
        correct: 'Bedeutung aus dem Zusammenhang erschließen (z. B. „Elektroschrott“ = Elektro + Müll).',
        explanationDe: 'Zusammengesetzte Nomen (Komposita) lassen sich von rechts nach links leicht entschlüsseln.',
        explanationAr: 'الأسماء المركبة في الألمانية يمكن تفكيكها بسهولة من اليمين إلى اليسار لفهم معناها.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-le-b1-p1',
        promptDe: 'Was bezahlen Besucher für eine Reparatur im Repair-Café?',
        promptAr: 'كم يدفع الزوار مقابل الإصلاح في مقهى الإصلاح؟',
        options: ['Nichts, das Angebot ist kostenlos.', 'Einen festen Stundenlohn.', 'Nur die Hälfte des Neupreises.'],
        correctAnswer: 'Nichts, das Angebot ist kostenlos.',
        explanationDe: 'Im Text steht ausdrücklich: „völlig kostenlos“.',
        explanationAr: 'ذُكر في النص صراحة أن الخدمة مجانية بالكامل.',
      },
    ],
  },
  {
    id: 'sk-les-b2',
    category: 'lesen',
    level: 'B2',
    titleDe: 'Kommentar vs. Bericht & implizite Aussagen verstehen (B2)',
    titleAr: 'التمييز بين التقرير الموضوعي ومقال الرأي وفهم المعاني الضمنية (B2)',
    explanationDe:
      'Auf B2 musst du erkennen, ob der Autor eine neutrale Tatsache nennt oder wertend argumentiert (Modalpartikeln, Konjunktiv I, wertende Adjektive wie „fragwürdig“, „begrüßenswert“).',
    explanationAr:
      'في مستوى B2 يجب أن تميّز بين الحقيقة المحايدة ورأي الكاتب التقييمي من خلال المؤشرات اللغوية مثل Konjunktiv I والصفات التقييمية.',
    keyPoints: [
      { de: 'Distanzsignale: „angeblich“, „laut Kritikern“, „soll ... haben“.', ar: 'مؤشرات المسافة والشك: يُزعم، بحسب المنتقدين، يُقال إن...' },
    ],
    contentBlockTitleDe: 'Lesetext B2 (Vier-Tage-Woche)',
    contentBlockTitleAr: 'نص قراءة B2 (أسبوع العمل من أربعة أيام)',
    contentDe: 'Pilotprojekte zur Vier-Tage-Woche bei vollem Lohnausgleich wecken große Hoffnungen. Während Beschäftigte von höherer Motivation und weniger Krankheitstagen berichten, warnen mittelständische Handwerksbetriebe davor, das Modell unreflektiert auf alle Branchen zu übertragen. Auf einer Baustelle oder in der Pflege lasse sich Anwesenheitszeit schließlich kaum durch Effizienztools ersetzen.',
    contentAr: 'تثير المشاريع التجريبية لأسبوع العمل المكون من أربعة أيام بأجر كامل آمالاً كبيرة. فبينما يشير الموظفون إلى دافعية أعلى وأيام مرض أقل، تحذّر الشركات الحرفية المتوسطة من تعميم النموذج دون تمحيص على جميع القطاعات؛ إذ يصعب في مواقع البناء أو التمريض استبدال وقت الحضور الفعلي بأدوات الكفاءة.',
    everydayUseDe: 'Schärft dein kritisches Textverständnis für B2-Lesen und Berufsalltag.',
    everydayUseAr: 'يصقل مهارتك في الفهم النقدي للنصوص في امتحانات B2 والعمل.',
    commonMistakes: [
      {
        wrong: 'Annehmen, der Autor sei komplett gegen die Vier-Tage-Woche.',
        correct: 'Beide Perspektiven unterscheiden: Chancen in Büroberufen vs. Grenzen in Präsenzberufen.',
        explanationDe: 'B2-Texte sind fast immer multiperspektivisch aufgebaut.',
        explanationAr: 'نصوص B2 تُبنى غالباً على عرض أكثر من وجهة نظر بشكل متوازن.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-le-b2-p1',
        promptDe: 'Warum warnen Handwerksbetriebe vor einer pauschalen Einführung?',
        promptAr: 'لماذا تحذر الشركات الحرفية من التطبيق الشامل للنموذج؟',
        options: [
          'Weil Präsenzzeit in Branchen wie Bau oder Pflege schwer zu ersetzen ist.',
          'Weil die Mitarbeiter weniger motiviert sind.',
          'Weil Löhne halbiert werden sollen.',
        ],
        correctAnswer: 'Weil Präsenzzeit in Branchen wie Bau oder Pflege schwer zu ersetzen ist.',
        explanationDe: 'Der letzte Satz nennt Bau und Pflege als konkrete Gegenbeispiele.',
        explanationAr: 'ذكرت الجملة الأخيرة قطاعي البناء والتمريض كمثالين يصعب فيهما تقليص الحضور.',
      },
    ],
  },
  {
    id: 'sk-les-c1',
    category: 'lesen',
    level: 'C1',
    titleDe: 'Fachtexte mit Nominalstil & komplexen Verweisen entschlüsseln (C1)',
    titleAr: 'تفكيك النصوص الأكاديمية ذات الأسلوب الاسمي والإحالات المعقدة (C1)',
    explanationDe:
      'Um dichte C1-Fachtexte schnell zu durchdringen, markiere Verweiswörter (dieser, jener, deren, dadurch) und löse lange Nominalgruppen mental in einfache Nebensätze auf.',
    explanationAr:
      'لفهم نصوص C1 الأكاديمية بسرعة، حدّد كلمات الإحالة (dieser, deren, dadurch) وحوّل التراكيب الاسمية الطويلة ذهنياً إلى جمل فعلية بسيطة.',
    keyPoints: [
      { de: 'Textkohäsion prüfen: Worauf bezieht sich „dieser Ansatz“ oder „dessen Folgen“ genau?', ar: 'تحقق دائماً من المرجع الدقيق لكل ضمير إشارة في النص.' },
    ],
    contentBlockTitleDe: 'Lesetext C1 (Wissenschaftskommunikation)',
    contentBlockTitleAr: 'نص أكاديمي C1 (التواصل العلمي)',
    contentDe: 'Die zunehmende Geschwindigkeit digitaler Informationsverbreitung stellt die Wissenschaftskommunikation vor ein Dilemma: Einerseits verlangt die Öffentlichkeit rasche, eindeutige Antworten; andererseits lebt seriöse Forschung gerade von Vorläufigkeit, methodischer Skepsis und der Bereitschaft, bisherige Annahmen angesichts neuer Befunde zu revidieren.',
    contentAr: 'تضع السرعة المتزايدة لانتشار المعلومات الرقمية التواصل العلمي أمام معضلة حقيقية: فمن جهة يطالب الجمهور بإجابات سريعة وقاطعة، ومن جهة أخرى يقوم البحث العلمي الرصين تحديداً على الطابع المرحلي والشك المنهجي والاستعداد لمراجعة الافتراضات السابقة في ضوء الأدلة الجديدة.',
    everydayUseDe: 'Trainiert genau das Textniveau von TestDaF, DSH und Goethe/telc C1.',
    everydayUseAr: 'يدرّبك على مستوى النصوص الفعلي في امتحانات C1 الجامعية.',
    commonMistakes: [
      {
        wrong: 'Sich von Fremdwörtern wie „revidieren“ oder „Vorläufigkeit“ blockieren lassen.',
        correct: 'Aus dem Gegensatz zu „eindeutige Antworten“ ergibt sich sofort die Bedeutung.',
        explanationDe: 'Kontextuelle Kontraste („Einerseits ... andererseits“) sind der beste Bedeutungshelfer.',
        explanationAr: 'المقابلة السياقية بين «من جهة ... ومن جهة أخرى» تكشف معنى الكلمات الصعبة فوراً.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-le-c1-p1',
        promptDe: 'Worin besteht das beschriebene Dilemma der Wissenschaftskommunikation?',
        promptAr: 'ما المعضلة التي يصفها النص في التواصل العلمي؟',
        options: [
          'Zwischen dem Wunsch nach schnellen, endgültigen Antworten und der vorläufigen Natur seriöser Forschung.',
          'Zwischen fehlendem Internetzugang und hohen Buchpreisen.',
          'Zwischen zu wenigen Forschern und zu vielen Zeitschriften.',
        ],
        correctAnswer:
          'Zwischen dem Wunsch nach schnellen, endgültigen Antworten und der vorläufigen Natur seriöser Forschung.',
        explanationDe: 'Der Text stellt exakt diesen Gegensatz mit „Einerseits ... andererseits“ heraus.',
        explanationAr: 'يبرز النص هذه المقابلة تحديداً عبر تركيب einerseits ... andererseits.',
      },
    ],
  },

  /* -------------------- 7. PRÜFUNGSTIPPS (A1–C1) -------------------- */
  {
    id: 'sk-tip-a1',
    category: 'pruefungstipps',
    level: 'A1',
    titleDe: 'Erfolgsstrategie für A1 (Start Deutsch 1 / telc / ÖSD)',
    titleAr: 'استراتيجية النجاح المضمون في امتحان A1',
    explanationDe:
      'Für A1 gilt: Einfach, klar und vollständig! 60 von 100 Punkten reichen zum Bestehen. Übe das Ausfüllen von Formularen (Name, Geburtsdatum, Postleitzahl, Zahlungsart) und deine 6-Satz-Vorstellung bis sie völlig sicher sitzt.',
    explanationAr:
      'في مستوى A1 القاعدة هي البساطة والوضوح والاكتمال! 60 نقطة من 100 تكفي للنجاح. تدرّب جيداً على تعبئة الاستمارات وتقديم نفسك في ست جمل بثقة تامة.',
    keyPoints: [
      { de: 'Kein Feld auf dem Antwortbogen leer lassen – im Zweifel logisch raten!', ar: 'لا تترك أي خانة فارغة في ورقة الإجابة – خمّن بذكاء عند الشك.' },
      { de: 'Im Schreiben immer alle 3 Leitpunkte abhaken (Anrede + 3 Punkte + Gruß).', ar: 'في الكتابة تحقق من تغطية النقاط الثلاث مع التحية والوداع.' },
      { de: 'Beim Sprechen freundlich bleiben und bei Bedarf um Wiederholung bitten.', ar: 'في المحادثة حافظ على ابتسامتك ولا تتردد في طلب إعادة السؤال بلطف.' },
    ],
    contentDe: 'Zeitplan-Tipp A1: Lesen (25 Min.) → 8 Min. pro Teil · Hören (20 Min.) → Fragen schon vor dem Audio lesen · Schreiben (20 Min.) → 5 Min. Formular, 12 Min. Brief, 3 Min. Kontrolle.',
    contentAr: 'خطة الوقت في A1: القراءة 25 دقيقة (8 دقائق لكل جزء) · الاستماع 20 دقيقة (اقرأ الأسئلة قبل تشغيل الصوت) · الكتابة 20 دقيقة (5 استمارة + 12 رسالة + 3 مراجعة).',
    everydayUseDe: 'Nimmt Prüfungsangst und sichert wertvolle Punkte schon bei der ersten Prüfung.',
    everydayUseAr: 'يزيل رهبة الامتحان ويضمن لك نقاطاً سهلة وثمينة.',
    commonMistakes: [
      {
        wrong: 'Zu lange, komplizierte Sätze schreiben und dabei viele Grammatikfehler machen.',
        correct: 'Kurze, fehlerfreie Hauptsätze mit sicherem Verb auf Position 2 schreiben.',
        explanationDe: 'Klarheit und Korrektheit schlagen auf A1 jede unnötige Komplexität.',
        explanationAr: 'الوضوح والسلامة اللغوية أهم بكثير من التعقيد في مستوى A1.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-tp-a1-p1',
        promptDe: 'Ab wie viel Prozent besteht man in der Regel telc / Goethe A1?',
        promptAr: 'ما النسبة المطلوبة عادةً للنجاح في امتحان A1؟',
        options: ['60 %', '85 %', '40 %'],
        correctAnswer: '60 %',
        explanationDe: 'Ab 60 von 100 Punkten ist die A1-Prüfung bestanden.',
        explanationAr: 'تُجتاز امتحانات A1 غالباً ابتداءً من 60 نقطة من أصل 100.',
      },
    ],
  },
  {
    id: 'sk-tip-a2',
    category: 'pruefungstipps',
    level: 'A2',
    titleDe: 'Zeitmanagement & Punkte-Strategie für A2',
    titleAr: 'إدارة الوقت واستراتيجية جمع النقاط في امتحان A2',
    explanationDe:
      'Auf A2 werden besonders Perfekt, Modalverben, Wechselpräpositionen und Nebensätze mit „weil/wenn/dass“ erwartet. Nutze im Schreiben und Sprechen mindestens zwei Nebensätze für volle Punktzahl.',
    explanationAr:
      'في مستوى A2 يبحث الممتحنون عن استخدام Perfekt والأفعال المساعدة والجمل الفرعية مع weil و wenn و dass. احرص على توظيف جملتين فرعيتين على الأقل في الكتابة والمحادثة.',
    keyPoints: [
      { de: 'Im Hören auf Korrekturen achten („eigentlich ..., aber jetzt ...“).', ar: 'في الاستماع انتبه للتعديلات التي ترد بعد aber أو eigentlich.' },
      { de: 'Im Dialog aktiv Rückfragen stellen („Was meinst du?“).', ar: 'في الحوار الشفوي اطرح أسئلة تفاعلية على شريكك.' },
    ],
    contentDe: 'Checkliste vor der Abgabe: 1) Verbstellung geprüft? 2) Großschreibung aller Nomen geprüft? 3) Alle Leitpunkte beantwortet?',
    contentAr: 'قائمة المراجعة قبل التسليم: 1) هل موقع الفعل صحيح؟ 2) هل كل الأسماء تبدأ بحرف كبير؟ 3) هل أجبت عن جميع النقاط؟',
    everydayUseDe: 'Verhindert Flüchtigkeitsfehler unter Zeitdruck.',
    everydayUseAr: 'يمنع أخطاء التسرع تحت ضغط وقت الامتحان.',
    commonMistakes: [
      {
        wrong: 'Nomen kleinschreiben oder den Antwortbogen zu spät ausfüllen.',
        correct: 'Mindestens 3 Minuten am Ende fest für Kontrolle und Übertragung einplanen.',
        explanationDe: 'Nur was auf dem offiziellen Antwortbogen steht, wird gezählt.',
        explanationAr: 'لا تُحتسب إلا الإجابات المنقولة إلى ورقة الإجابة الرسمية.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-tp-a2-p1',
        promptDe: 'Was solltest du vor dem Start einer Hördatei immer tun?',
        promptAr: 'ما الذي ينبغي فعله دائماً قبل بدء التسجيل الصوتي؟',
        options: [
          'Die Fragen und Schlüsselwörter rasch vorlesen/überfliegen.',
          'Die Augen schließen und nichts lesen.',
          'Sofort alle Antworten ankreuzen.',
        ],
        correctAnswer: 'Die Fragen und Schlüsselwörter rasch vorlesen/überfliegen.',
        explanationDe: 'So weiß dein Gehirn genau, auf welche Information es achten muss.',
        explanationAr: 'بذلك يركّز ذهنك مسبقاً على المعلومة المطلوبة بالضبط.',
      },
    ],
  },
  {
    id: 'sk-tip-b1',
    category: 'pruefungstipps',
    level: 'B1',
    titleDe: 'B1-Prüfung meistern: Goethe, telc & ÖSD im Vergleich',
    titleAr: 'كيف تجتاز امتحان B1 بنجاح (مقارنة Goethe و telc و ÖSD)',
    explanationDe:
      'Kenne dein Prüfungsformat genau: Goethe B1 ist modular (4 Einzelmodule ab je 60 %). telc B1 besteht aus Schriftlich (Lesen, Sprachbausteine, Hören, Schreiben) + Mündlich (je mindestens 60 %). Plane Sprachbausteine mit max. 15–20 Minuten ein!',
    explanationAr:
      'اعرف نظام امتحانك بدقة: امتحان Goethe B1 يتكون من 4 وحدات مستقلة (النجاح من 60% لكل وحدة). أما telc B1 فينقسم إلى تحريري (يشمل Sprachbausteine) وشفوي ويجب تحقيق 60% في كل منهما.',
    keyPoints: [
      { de: 'Sprachbausteine (telc): Immer den ganzen Satz vor und nach der Lücke lesen!', ar: 'في Sprachbausteine اقرأ الجملة كاملة قبل الفراغ وبعده لمعرفة الحالة الإعرابية والربط.' },
      { de: 'Sprechen: Redemittel für Vortrag & Planung fest automatisieren.', ar: 'في المحادثة احفظ قوالب العرض والتخطيط عن ظهر قلب.' },
    ],
    contentDe: 'Goldene B1-Regel: Lieber 3 Minuten für eine Endkontrolle (Verb-Endstellung in Nebensätzen, Artikel, Endungen) reservieren als 5 Zeilen mehr mit Fehlern schreiben.',
    contentAr: 'القاعدة الذهبية في B1: خصص 3 دقائق للمراجعة النهائية (نهاية الجمل الفرعية والأدوات) بدلاً من كتابة أسطر إضافية مليئة بالأخطاء.',
    everydayUseDe: 'Gibt dir Klarheit über Bestehensgrenzen und Zeitbudgets in B1.',
    everydayUseAr: 'يمنحك وضوحاً تاماً حول درجات النجاح وتوزيع الوقت في B1.',
    commonMistakes: [
      {
        wrong: 'Sich in Lesen Teil 1 festbeißen und keine Zeit mehr für Sprachbausteine haben.',
        correct: 'Strikte Zeitmarker pro Prüfungsteil einhalten.',
        explanationDe: 'Bei telc B1 teilen sich Lesen und Sprachbausteine 90 Minuten.',
        explanationAr: 'في telc B1 يتقاسم القراءة و Sprachbausteine مدة 90 دقيقة، فلا تضيع الوقت في سؤال واحد.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-tp-b1-p1',
        promptDe: 'Welche Prüfung hat einen eigenen Prüfungsteil „Sprachbausteine“?',
        promptAr: 'أي امتحان يحتوي على قسم مستقل باسم Sprachbausteine؟',
        options: ['telc B1', 'Goethe-Zertifikat B1', 'Beide gleich'],
        correctAnswer: 'telc B1',
        explanationDe: 'Sprachbausteine (Teil 1 & 2) sind charakteristisch für telc-Prüfungen.',
        explanationAr: 'قسم Sprachbausteine هو ميزة خاصة بامتحانات telc.',
      },
    ],
  },
  {
    id: 'sk-tip-b2',
    category: 'pruefungstipps',
    level: 'B2',
    titleDe: 'B2-Strategie: Wortschatzbreite, Konnektoren & Fehlervermeidung',
    titleAr: 'استراتيجية B2: ثراء المفردات والروابط وتجنب الأخطاء المكلفة',
    explanationDe:
      'In B2 trennen drei Dinge „knapp bestanden“ von „sehr gut“: 1) Synonym-Sicherheit statt Wortwiederholungen, 2) Passiv, Konjunktiv II und zweiteilige Konnektoren sicher anwenden, 3) gezielte Vorbereitung auf formelle Schreiben (Beschwerde / Bitte um Information / Forumsbeitrag).',
    explanationAr:
      'في مستوى B2 تصنع ثلاثة أمور الفارق نحو التميز: تنويع المرادفات بدل التكرار، التوظيف السليم للمبني للمجهول وKonjunktiv II والروابط الثنائية، والتدريب المنهجي على الرسائل الرسمية ومقالات الرأي.',
    keyPoints: [
      { de: 'Im Schreiben immer erst 4 Minuten Gliederung (Stichpunkte) erstellen.', ar: 'في الكتابة خصص أول 4 دقائق لوضع مخطط سريع للأفكار.' },
      { de: 'Bei Lesen & Hören auf „Fallen-Wörter“ achten (fast, kaum, ausschließlich, erst).', ar: 'في القراءة والاستماع انتبه لكلمات الفخاخ مثل kaum (بالكاد) و ausschließlich (حصراً).' },
    ],
    contentDe: 'B2-Kontroll-Fokus: 1) Verben mit Präpositionen korrekt? 2) Adjektivendungen im Dativ/Genitiv auf -en? 3) Register (Sie vs. du) durchgehend einheitlich?',
    contentAr: 'مراجعة B2 الذكية: 1) هل حروف الجر مع الأفعال صحيحة؟ 2) هل نهايات الصفات في Dativ/Genitiv سليمة؟ 3) هل حافظت على الأسلوب الرسمي (Sie) طوال الرسالة؟',
    everydayUseDe: 'Steigert dein Ergebnis in telc B2, Goethe B2 und ÖSD B2 spürbar.',
    everydayUseAr: 'يرفع نتيجتك بشكل ملموس في جميع امتحانات B2 المعتمدة.',
    commonMistakes: [
      {
        wrong: 'In derselben E-Mail zwischen „Sie“ und „du“ wechseln.',
        correct: 'Register von der Anrede bis zur Grußformel konsequent durchhalten.',
        explanationDe: 'Registerbrüche kosten direkt Punkte bei „Kommunikative Gestaltung“.',
        explanationAr: 'الخلط بين الرسمي وغير الرسمي يخصم درجات مباشرة في معيار التواصل.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-tp-b2-p1',
        promptDe: 'Was bedeutet das Signalwort „kaum“ in einer Prüfungsaufgabe?',
        promptAr: 'ماذا تعني كلمة الفخ kaum في أسئلة الامتحانات؟',
        options: ['fast nicht / sehr wenig', 'sehr viel / immer', 'sofort'],
        correctAnswer: 'fast nicht / sehr wenig',
        explanationDe: '„kaum“ hat eine fast negative Bedeutung und dreht Aussagen oft um!',
        explanationAr: 'كلمة kaum تحمل معنى شبه منفي (بالكاد) وغالباً ما تقلب معنى العبارة!',
      },
    ],
  },
  {
    id: 'sk-tip-c1',
    category: 'pruefungstipps',
    level: 'C1',
    titleDe: 'C1-Hochschul- und Berufsprüfungen (telc C1, Goethe C1, TestDaF, DSH)',
    titleAr: 'استراتيجية النجاح في امتحانات C1 الجامعية والمهنية',
    explanationDe:
      'Auf C1-Niveau prüft man akademische Reife: abstrakte Texte rasch strukturieren, präzise paraphrasieren (nicht aus der Aufgabenstellung abschreiben!), Nominal- und Verbalstil gezielt kombinieren und eine differenzierte eigene Position vertreten.',
    explanationAr:
      'في مستوى C1 يُقاس النضج اللغوي والأكاديمي: تنظيم النصوص المجردة بسرعة، وإعادة الصياغة بأسلوبك الخاص دون نسخ من نص السؤال، والجمع المتقن بين الأسلوب الاسمي والفعلي وتقديم موقف نقدي متزن.',
    keyPoints: [
      { de: 'Aufgabenstellung niemals wörtlich kopieren – immer mit eigenen Worten paraphrasieren!', ar: 'لا تنسخ جمل السؤال حرفياً أبداً – أعد صياغتها بمفرداتك الخاصة.' },
      { de: 'Komplexe Strukturen gezielt einsetzen: Konjunktiv I, Passiversatz, Partizipialattribute, je...desto.', ar: 'وظّف التراكيب المتقدمة بوعي: الكلام المنقول وبدائل المجهول والصفات الممتدة.' },
    ],
    contentDe: 'C1-Schreibformel (ca. 350 Wörter): Einleitung mit Relevanz (50 W.) → Pro-Argumente mit Belegen (110 W.) → Kontra & Abwägung (110 W.) → Differenziertes Fazit + Ausblick (80 W.).',
    contentAr: 'معادلة مقال C1 (نحو 350 كلمة): مقدمة تبرز الأهمية (50 كلمة) ← حجج مؤيدة بأدلة (110) ← حجج معارضة وموازنة (110) ← خاتمة ورؤية مستقبلية (80).',
    everydayUseDe: 'Optimal für die Zulassung an deutschen Universitäten und gehobene Fachberufe.',
    everydayUseAr: 'مثالية للقبول في الجامعات الألمانية والوظائف التخصصية الرفيعة.',
    commonMistakes: [
      {
        wrong: 'Sich in endlosen Schachtelsätzen verheddern, bis das Verb verloren geht.',
        correct: 'Abwechseln zwischen präzisen komplexen Sätzen und klaren kurzen Kernaussagen.',
        explanationDe: 'Guter C1-Stil ist anspruchsvoll UND leicht lesbar zugleich.',
        explanationAr: 'الأسلوب الممتاز في C1 يجمع بين الرصانة الفكرية وسلاسة القراءة.',
      },
    ],
    practiceItems: [
      {
        id: 'sk-tp-c1-p1',
        promptDe: 'Was ist bei der Einleitung eines C1-Aufsatzes besonders wichtig?',
        promptAr: 'ما الأمر الأكثر أهمية في مقدمة مقال C1؟',
        options: [
          'Das Thema in eigenen Worten paraphrasieren und seine Relevanz zeigen.',
          'Die gesamte Aufgabenstellung Wort für Wort abschreiben.',
          'Sofort ohne Einleitung mit „Erstens...“ beginnen.',
        ],
        correctAnswer: 'Das Thema in eigenen Worten paraphrasieren und seine Relevanz zeigen.',
        explanationDe: 'Eigenständige Paraphrase beweist sprachliche Flexibilität auf C1-Niveau.',
        explanationAr: 'إعادة الصياغة الذاتية تثبت المرونة اللغوية المطلوبة في مستوى C1.',
      },
    ],
  },
];
