import type { GrammarCourseLesson, PrepLevel } from '../types/exam';

/**
 * Systematic 10-step Grammar Course for B1 and B2 ordered by difficulty.
 * Each lesson covers:
 * 1. Thema  2. Einfache Erklärung DE  3. Erklärung AR/Darija  4. Regeln
 * 5. Beispiele  6. Typische Fehler  7. Übungen  8. Lösungen (inline)
 * 9. Prüfungstypische Aufgaben  10. Abschlusstest
 */
export const GRAMMAR_COURSE_LESSONS: GrammarCourseLesson[] = [
  /* ============================== B1 KURS ============================== */
  {
    id: 'gc-b1-1-nebensaetze',
    level: 'B1',
    order: 1,
    difficulty: 'grundlage',
    topic: 'Nebensätze mit weil, obwohl, dass & wenn',
    topicAr: 'الجمل الفرعية مع weil و obwohl و dass و wenn',
    explanationDe:
      'Nebensätze geben einen Grund (weil), einen Gegensatz (obwohl), eine Bedingung (wenn) oder eine Aussage (dass) an. Das konjugierte Verb wandert im Nebensatz immer ganz ans Ende.',
    explanationArDarija:
      'بالعربية والدارجة: فالجملة الفرعية (Nebensatz) اللي كتبدا بـ weil (حيت/لأن)، obwohl (وخّا/رغم أن)، dass (أن)، wenn (إلى/عندما)، الفعل المصرف (konjugiertes Verb) ديما كيمشي لآخر الجملة! وإذا بدينا الجملة بالـ Nebensatz، كيكون عندنا Verb-Verb فالوسط بيناتهم فاصلة.',
    rules: [
      'Nach weil, obwohl, dass, wenn steht das konjugierte Verb am Satzende.',
      'Bei Modalverben steht der Infinitiv vor dem konjugierten Modalverb: „…, weil ich Deutsch lernen muss.“',
      'Steht der Nebensatz auf Position 1, folgt nach dem Komma sofort das Verb des Hauptsatzes (Verb-Komma-Verb).',
      'Vor jeder Nebensatz-Konjunktion steht ein Komma.',
    ],
    examples: [
      {
        de: 'Ich lerne jeden Tag Deutsch, weil ich eine Ausbildung in Deutschland machen möchte.',
        ar: 'أتعلم الألمانية كل يوم لأنني أرغب في القيام بتكوين مهني في ألمانيا.',
        highlight: 'weil … machen möchte',
      },
      {
        de: 'Obwohl der Text schwierig war, habe ich alle Fragen verstanden.',
        ar: 'رغم أن النص كان صعباً، فقد فهمت جميع الأسئلة.',
        highlight: 'Obwohl … war, habe ich',
      },
      {
        de: 'Prof. Khalid sagt, dass regelmäßiges Hören sehr wichtig ist.',
        ar: 'يقول الأستاذ خالد إن الاستماع المنتظم مهم جداً.',
        highlight: 'dass … wichtig ist',
      },
    ],
    typicalMistakes: [
      {
        wrong: 'Ich bleibe zu Hause, weil ich bin krank.',
        right: 'Ich bleibe zu Hause, weil ich krank bin.',
        noteDe: 'Nach „weil“ (im geschriebenen Prüfungsdeutsch!) muss das Verb ans Ende.',
        noteAr: 'بعد weil في الامتحان المكتوب يجب وضع الفعل في آخر الجملة (وليس في الموقع 2).',
      },
      {
        wrong: 'Obwohl es regnet, ich gehe spazieren.',
        right: 'Obwohl es regnet, gehe ich spazieren.',
        noteDe: 'Nach einem vorangestellten Nebensatz steht sofort das Verb auf Position 2.',
        noteAr: 'عندما تبدأ الجملة بـ Nebensatz، نضع الفعل مباشرة بعد الفاصلة قبل الفاعل.',
      },
    ],
    practiceQuestions: [
      {
        number: 1,
        prompt: 'Amine besucht den B1-Kurs, ___ er im Herbst eine Ausbildung beginnt.',
        options: [
          { key: 'a', text: 'weil' },
          { key: 'b', text: 'aber' },
          { key: 'c', text: 'deshalb' },
          { key: 'd', text: 'trotzdem' },
        ],
        correct: 'a',
        explanationDe: '„weil“ leitet einen kausalen Nebensatz mit Verb am Ende („beginnt“) ein.',
        explanationAr: 'weil تربط السبب وتُرسل الفعل (beginnt) إلى آخر الجملة.',
      },
      {
        number: 2,
        prompt: '___ das Wetter sehr kalt war, sind wir durch die Altstadt spaziert.',
        options: [
          { key: 'a', text: 'Weil' },
          { key: 'b', text: 'Obwohl' },
          { key: 'c', text: 'Dass' },
          { key: 'd', text: 'Denn' },
        ],
        correct: 'b',
        explanationDe: 'Zwischen Kälte und Spaziergang besteht ein Gegensatz → „Obwohl“.',
        explanationAr: 'هناك تضاد بين البرد والتنزه، لذلك نستخدم obwohl (رغم أن).',
      },
      {
        number: 3,
        prompt: 'Wenn du Hilfe bei der Bewerbung brauchst, ___ du mich jederzeit anrufen.',
        options: [
          { key: 'a', text: 'du kannst' },
          { key: 'b', text: 'kannst' },
          { key: 'c', text: 'können' },
          { key: 'd', text: 'hast' },
        ],
        correct: 'b',
        explanationDe: 'Der wenn-Satz steht auf Position 1, daher folgt nach dem Komma das Verb „kannst“.',
        explanationAr: 'لأن جملة wenn جاءت أولاً، يجب أن يأتي الفعل kannst مباشرة بعد الفاصلة.',
      },
    ],
    examTasks: [
      {
        number: 1,
        contextLabel: 'Sprachbausteine / E-Mail',
        sentenceWithGap: 'Ich schreibe Ihnen heute, {{1}} ich meinen Termin leider verschieben muss.',
        options: [
          { key: 'a', text: 'weil' },
          { key: 'b', text: 'denn' },
          { key: 'c', text: 'trotzdem' },
        ],
        correct: 'a',
        explanationDe: '„muss“ steht am Ende → Nebensatzkonjunktion „weil“ (nach „denn“ bliebe das Verb auf Pos. 2).',
      },
      {
        number: 2,
        contextLabel: 'Goethe / telc B1 Schreiben',
        sentenceWithGap: 'Ich finde es wichtig, {{2}} Jugendliche früh praktische Erfahrungen sammeln.',
        options: [
          { key: 'a', text: 'ob' },
          { key: 'b', text: 'dass' },
          { key: 'c', text: 'damit' },
        ],
        correct: 'b',
        explanationDe: 'Nach „Ich finde es wichtig, …“ folgt ein Aussagesatz mit „dass“.',
      },
    ],
    finalTest: [
      {
        number: 1,
        prompt: 'Sie hat die B1-Prüfung bestanden, obwohl sie sehr nervös ___.',
        options: [
          { key: 'a', text: 'ist gewesen' },
          { key: 'b', text: 'war' },
          { key: 'c', text: 'waren' },
          { key: 'd', text: 'wird' },
        ],
        correct: 'b',
        explanationDe: 'Präteritum von „sein“ für 3. Person Singular am Nebensatzende: „war“.',
        explanationAr: 'الفعل المناسب في الماضي لـ sie في نهاية الجملة الفرعية هو war.',
      },
      {
        number: 2,
        prompt: 'Weil mein Zug Verspätung hatte, ___ ich erst um 18 Uhr angekommen.',
        options: [
          { key: 'a', text: 'bin' },
          { key: 'b', text: 'habe' },
          { key: 'c', text: 'ich bin' },
          { key: 'd', text: 'war' },
        ],
        correct: 'a',
        explanationDe: '„ankommen“ bildet das Perfekt mit „sein“; Verb steht direkt nach dem Komma.',
        explanationAr: 'فعل ankommen يُصرّف مع sein ويأتي مباشرة بعد الفاصلة: bin.',
      },
    ],
  },
  {
    id: 'gc-b1-2-relativsaetze',
    level: 'B1',
    order: 2,
    difficulty: 'mittel',
    topic: 'Relativsätze im Nominativ, Akkusativ & Dativ',
    topicAr: 'جمل الوصل في الرفع والنصب والجر (Nominativ, Akkusativ, Dativ)',
    explanationDe:
      'Relativsätze beschreiben ein Nomen genauer. Genus (Maskulin/Feminin/Neutrum) und Numerus richten sich nach dem Bezugswort im Hauptsatz; der Kasus richtet sich nach dem Verb oder der Präposition im Relativsatz.',
    explanationArDarija:
      'بالدارجة: باش تختار الضمير الصحيح (der/die/das/den/dem/denen)، شوف جوج حوايج: 1) الجنس والعدد من الكلمة اللي قبل الفاصلة، 2) الإعراب (Kasus) من الفعل اللي داخل جملة الوصل (واش كياخد Akkusativ ولا Dativ).',
    rules: [
      'Genus & Numerus kommen vom Bezugswort im Hauptsatz.',
      'Der Kasus (Nom./Akk./Dat.) hängt vom Verb/der Präposition im Relativsatz ab.',
      'Im Dativ Plural lautet das Relativpronomen „denen“ (nicht „den“!).',
      'Das Relativpronomen steht direkt nach dem Komma, das Verb am Ende des Relativsatzes.',
    ],
    examples: [
      {
        de: 'Das ist der Kurs, der mich auf telc B1 vorbereitet.',
        ar: 'هذه هي الدورة التي تحضّرني لامتحان telc B1.',
        highlight: 'der Kurs, der (Nom.)',
      },
      {
        de: 'Der Text, den wir gestern gelesen haben, war sehr interessant.',
        ar: 'النص الذي قرأناه أمس كان ممتعاً جداً.',
        highlight: 'Der Text, den (Akk.)',
      },
      {
        de: 'Die Kolleginnen, denen ich geholfen habe, arbeiten im Krankenhaus.',
        ar: 'الزميلات اللواتي ساعدتهن يعملن في المستشفى.',
        highlight: 'Die Kolleginnen, denen (Dat. Pl.)',
      },
    ],
    typicalMistakes: [
      {
        wrong: 'Die Freunde, mit den ich lerne, kommen aus Fès.',
        right: 'Die Freunde, mit denen ich lerne, kommen aus Fès.',
        noteDe: 'Im Dativ Plural heißt das Relativpronomen immer „denen“.',
        noteAr: 'في Dativ الجمع دائماً نكتب denen وليس den.',
      },
      {
        wrong: 'Das ist die Stadt, wo ich lebe darin.',
        right: 'Das ist die Stadt, in der ich lebe.',
        noteDe: 'Bei konkreten Nomen wie „die Stadt“ nutzt man im Prüfungsdeutsch „in der“.',
        noteAr: 'في الألمانية الأكاديمية نستخدم Präposition + Relativpronomen (in der) بدل wo.',
      },
    ],
    practiceQuestions: [
      {
        number: 1,
        prompt: 'Kennst du den Arzt, ___ in der neuen Klinik arbeitet?',
        options: [
          { key: 'a', text: 'der' },
          { key: 'b', text: 'den' },
          { key: 'c', text: 'dem' },
          { key: 'd', text: 'dessen' },
        ],
        correct: 'a',
        explanationDe: '„der Arzt“ (maskulin) ist Subjekt (Nominativ) im Relativsatz → „der“.',
        explanationAr: 'الطبيب مذكر وهو الفاعل داخل جملة الوصل (Nominativ) ← der.',
      },
      {
        number: 2,
        prompt: 'Das ist das Buch, ___ ich dir empfohlen habe.',
        options: [
          { key: 'a', text: 'der' },
          { key: 'b', text: 'dem' },
          { key: 'c', text: 'das' },
          { key: 'd', text: 'den' },
        ],
        correct: 'c',
        explanationDe: '„empfehlen“ verlangt den Akkusativ; Neutrum Akkusativ = „das“.',
        explanationAr: 'das Buch محايد ومفعول به منصوب (Akkusativ) ← das.',
      },
    ],
    examTasks: [
      {
        number: 1,
        contextLabel: 'telc B1 Sprachbausteine',
        sentenceWithGap: 'Die Kollegen, mit {{1}} ich im Team arbeite, sind sehr hilfsbereit.',
        options: [
          { key: 'a', text: 'den' },
          { key: 'b', text: 'denen' },
          { key: 'c', text: 'die' },
        ],
        correct: 'b',
        explanationDe: '„mit“ verlangt den Dativ; Dativ Plural des Relativpronomens ist „denen“.',
      },
    ],
    finalTest: [
      {
        number: 1,
        prompt: 'Der Betrieb, ___ ich meine Bewerbung geschickt habe, hat heute geantwortet.',
        options: [
          { key: 'a', text: 'den' },
          { key: 'b', text: 'dem' },
          { key: 'c', text: 'der' },
          { key: 'd', text: 'dessen' },
        ],
        correct: 'b',
        explanationDe: '„jemandem etwas schicken“ verlangt Dativ (der Betrieb → dem).',
        explanationAr: 'فعل schicken يأخذ Dativ للمُرسَل إليه (der Betrieb ← dem).',
      },
    ],
  },
  {
    id: 'gc-b1-3-passiv-konjunktiv',
    level: 'B1',
    order: 3,
    difficulty: 'fortgeschritten',
    topic: 'Passiv Präsens/Präteritum & Konjunktiv II (Höflichkeit & Wünsche)',
    topicAr: 'المبني للمجهول (Passiv) وصيغة التهذيب والتمني (Konjunktiv II)',
    explanationDe:
      'Das Vorgangspassiv (werden + Partizip II) stellt die Handlung statt der handelnden Person in den Mittelpunkt. Konjunktiv II (würde + Infinitiv, könnte, hätte, wäre) drückt höfliche Bitten, Ratschläge und Wünsche aus.',
    explanationArDarija:
      'بالدارجة: الـ Passiv كنستعملوه ملي كيكون الحدث أهم من الفاعل (مثلاً: Der Brief wird geschickt = الرسالة كتتصيفط). أما Konjunktiv II (könnte, hätte, wäre, würde) مهم بزاف فالإيميلات الرسمية والشفوي باش تهضر بأدب!',
    rules: [
      'Passiv Präsens: werden (konjugiert) + Partizip II am Satzende.',
      'Passiv Präteritum: wurden/wurde + Partizip II am Satzende.',
      'Höfliche Bitten im Schreiben & Sprechen: „Könnten Sie mir bitte mitteilen, …?“',
      'Ratschläge mit „sollte“: „An deiner Stelle würde ich mehr Hörtexte üben.“',
    ],
    examples: [
      {
        de: 'Die Prüfungsunterlagen werden nächste Woche verschickt.',
        ar: 'سيتم إرسال وثائق الامتحان الأسبوع المقبل.',
        highlight: 'werden … verschickt',
      },
      {
        de: 'Könnten Sie mir bitte weitere Informationen zum Kurs zusenden?',
        ar: 'هل يمكنكم من فضلكم إرسال معلومات إضافية عن الدورة؟',
        highlight: 'Könnten Sie … zusenden?',
      },
    ],
    typicalMistakes: [
      {
        wrong: 'Der Vertrag ist gestern unterschrieben geworden.',
        right: 'Der Vertrag wurde gestern unterschrieben.',
        noteDe: 'Im Präteritum Passiv nutzt man einfach „wurde + Partizip II“.',
        noteAr: 'في الماضي البسيط للمبني للمجهول نستخدم wurde + Partizip II مباشرة.',
      },
    ],
    practiceQuestions: [
      {
        number: 1,
        prompt: 'In diesem Kurs ___ jeden Tag neue Redemittel geübt.',
        options: [
          { key: 'a', text: 'wird' },
          { key: 'b', text: 'werden' },
          { key: 'c', text: 'sind' },
          { key: 'd', text: 'haben' },
        ],
        correct: 'b',
        explanationDe: '„neue Redemittel“ ist Plural → Passiv Präsens Plural „werden“.',
        explanationAr: 'neue Redemittel جمع، لذلك نستخدم werden في المبني للمجهول.',
      },
      {
        number: 2,
        prompt: '___ Sie mir bitte sagen, wann der nächste Zug nach Köln abfährt?',
        options: [
          { key: 'a', text: 'Könnten' },
          { key: 'b', text: 'Konnten' },
          { key: 'c', text: 'Würden' },
          { key: 'd', text: 'Hätten' },
        ],
        correct: 'a',
        explanationDe: 'Für eine höfliche Frage im Konjunktiv II nutzt man „Könnten Sie …?“.',
        explanationAr: 'للسؤال المهذب بصيغة Konjunktiv II نستخدم Könnten Sie.',
      },
    ],
    examTasks: [
      {
        number: 1,
        contextLabel: 'Formelle E-Mail B1',
        sentenceWithGap: 'Ich {{1}} mich sehr freuen, wenn Sie mir bald antworten könnten.',
        options: [
          { key: 'a', text: 'werde' },
          { key: 'b', text: 'würde' },
          { key: 'c', text: 'wurde' },
        ],
        correct: 'b',
        explanationDe: 'Höfliche Schlussformel im Konjunktiv II: „Ich würde mich sehr freuen, …“.',
      },
    ],
    finalTest: [
      {
        number: 1,
        prompt: 'Das alte Krankenhaus ___ im letzten Jahr komplett modernisiert.',
        options: [
          { key: 'a', text: 'wurde' },
          { key: 'b', text: 'wird' },
          { key: 'c', text: 'hat' },
          { key: 'd', text: 'würde' },
        ],
        correct: 'a',
        explanationDe: '„im letzten Jahr“ signalisiert Vergangenheit → Passiv Präteritum „wurde“.',
        explanationAr: 'im letzten Jahr تدل على الماضي ← Passiv Präteritum: wurde.',
      },
    ],
  },

  /* ============================== B2 KURS ============================== */
  {
    id: 'gc-b2-1-zweiteilige-konnektoren',
    level: 'B2',
    order: 1,
    difficulty: 'grundlage',
    topic: 'Zweiteilige Konnektoren & gehobene Satzverbindungen',
    topicAr: 'الروابط المزدوجة والربط المتقدم بين الجمل (B2)',
    explanationDe:
      'Auf Niveau B2 erwarten Goethe, telc und ÖSD abwechslungsreiche Argumentationsstrukturen mit zweiteiligen Konnektoren wie „sowohl … als auch“, „entweder … oder“, „weder … noch“, „zwar … aber“ und „einerseits … andererseits“.',
    explanationArDarija:
      'فمستوى B2، باش تجيب نقطة مزيانة فالكتابة والشفوي، خاصك تربط الأفكار بروابط مزدوجة: sowohl... als auch (كلاهما)، weder... noch (لا هذا ولا ذاك)، einerseits... andererseits (من جهة... ومن جهة أخرى)، je... desto (كلما... كلما).',
    rules: [
      '„einerseits … andererseits“ stellt zwei Seiten eines Arguments gegenüber; nach „andererseits“ folgt das Verb (Position 2).',
      '„je + Komparativ (Nebensatz), desto/umso + Komparativ + Verb (Hauptsatz)“.',
      '„nicht nur …, sondern auch …“ steigert eine Aussage.',
      '„weder … noch“ drückt eine doppelte Verneinung aus (kein zusätzliches „nicht“!).',
    ],
    examples: [
      {
        de: 'Einerseits spart Homeoffice viel Pendelzeit, andererseits fehlt manchen der persönliche Austausch.',
        ar: 'من جهة يوفر العمل عن بُعد وقت التنقل، ومن جهة أخرى يفتقد البعض التواصل المباشر.',
        highlight: 'Einerseits … andererseits',
      },
      {
        de: 'Je häufiger man aktiv spricht, desto sicherer wird man in der mündlichen Prüfung.',
        ar: 'كلما تحدثت بشكل أكثر فاعلية، أصبحت أكثر ثقة في الامتحان الشفوي.',
        highlight: 'Je häufiger …, desto sicherer wird',
      },
    ],
    typicalMistakes: [
      {
        wrong: 'Ich habe weder keine Zeit noch kein Geld.',
        right: 'Ich habe weder Zeit noch Geld.',
        noteDe: '„weder … noch“ ist bereits eine Verneinung — kein zusätzliches „kein/nicht“ verwenden.',
        noteAr: 'weder... noch تفيد النفي بذاتها، فلا نضيف kein أو nicht.',
      },
      {
        wrong: 'Je mehr ich übe, desto ich verstehe besser.',
        right: 'Je mehr ich übe, desto besser verstehe ich.',
        noteDe: 'Direkt nach „desto“ steht der Komparativ, danach sofort das konjugierte Verb.',
        noteAr: 'بعد desto تأتي صفة المقارنة مباشرة ثم الفعل المصرف.',
      },
    ],
    practiceQuestions: [
      {
        number: 1,
        prompt: 'Das Seminar richtet sich ___ an Auszubildende ___ an Studierende.',
        options: [
          { key: 'a', text: 'sowohl … als auch' },
          { key: 'b', text: 'weder … oder' },
          { key: 'c', text: 'zwar … noch' },
          { key: 'd', text: 'je … sondern' },
        ],
        correct: 'a',
        explanationDe: 'Beide Zielgruppen sind eingeschlossen → „sowohl … als auch“.',
        explanationAr: 'لشمول الفئتين معاً نستخدم sowohl... als auch.',
      },
      {
        number: 2,
        prompt: 'Je früher du mit der Prüfungsvorbereitung beginnst, ___ entspannter bleibst du.',
        options: [
          { key: 'a', text: 'als' },
          { key: 'b', text: 'desto' },
          { key: 'c', text: 'obwohl' },
          { key: 'd', text: 'sondern' },
        ],
        correct: 'b',
        explanationDe: 'Korrelat zu „je + Komparativ“ ist immer „desto“ oder „umso“.',
        explanationAr: 'تأتي desto (أو umso) دائماً مع je للمقارنة المتناسبة.',
      },
    ],
    examTasks: [
      {
        number: 1,
        contextLabel: 'Goethe / telc B2 Forumsbeitrag',
        sentenceWithGap: 'Die Digitalisierung bringt {{1}} neue Berufschancen, andererseits erfordert sie ständige Weiterbildung.',
        options: [
          { key: 'a', text: 'einerseits' },
          { key: 'b', text: 'weder' },
          { key: 'c', text: 'dennoch' },
        ],
        correct: 'a',
        explanationDe: 'Im zweiten Teilsatz steht „andererseits“ → passender Partner ist „einerseits“.',
      },
    ],
    finalTest: [
      {
        number: 1,
        prompt: 'Das Hotel entsprach ___ der Beschreibung ___ unseren berechtigten Erwartungen.',
        options: [
          { key: 'a', text: 'weder … noch' },
          { key: 'b', text: 'nicht nur … oder' },
          { key: 'c', text: 'entweder … noch' },
          { key: 'd', text: 'je … desto' },
        ],
        correct: 'a',
        explanationDe: 'Doppelte Verneinung im Beschwerdebrief: „weder … noch“.',
        explanationAr: 'النفي المزدوج في رسالة الشكوى يكون بـ weder... noch.',
      },
    ],
  },
  {
    id: 'gc-b2-2-nominalisierung-genitiv',
    level: 'B2',
    order: 2,
    difficulty: 'mittel',
    topic: 'Präpositionen mit Genitiv & Nominalisierung',
    topicAr: 'حروف الجر مع المضاف إليه (Genitiv) والتحويل الاسمي (Nominalisierung)',
    explanationDe:
      'In B2-Sachtexten, formellen Beschwerden und Stellungnahmen werden Nebensätze oft kompakt durch Präpositionen mit Genitiv (wegen, trotz, aufgrund, während, innerhalb, statt) und Nomen ersetzt.',
    explanationArDarija:
      'فمستوى B2، النصوص الرسمية ورسائل الشكوى كتستعمل Genitiv بكثرة: بسبب (wegen / aufgrund)، رغم (trotz)، خلال (während). مثال: بدل ما تقول Obwohl es regnet كتقول Trotz des Regens — هادي كترفع المستوى اللغوي ديالك بزاف!',
    rules: [
      'Maskulin/Neutrum im Genitiv Singular: des + Nomen mit -(e)s (z. B. trotz des schlechten Wetters).',
      'Feminin & Plural im Genitiv: der (z. B. aufgrund der hohen Nachfrage).',
      '„wegen“ / „aufgrund“ ersetzen „weil“; „trotz“ ersetzt „obwohl“; „während“ ersetzt „als/während (Nebensatz)“.',
      'Nominalisierte Verben haben immer den Artikel „das“ (z. B. das Lesen, das regelmäßige Üben).',
    ],
    examples: [
      {
        de: 'Aufgrund der starken Verspätung verpasste ich meinen Anschlusszug.',
        ar: 'بسبب التأخير الكبير فاتني القطار المواصل.',
        highlight: 'Aufgrund der starken Verspätung',
      },
      {
        de: 'Trotz des intensiven Trainings war die Aufgabe anspruchsvoll.',
        ar: 'رغم التدريب المكثف كانت المهمة متطلبة.',
        highlight: 'Trotz des intensiven Trainings',
      },
    ],
    typicalMistakes: [
      {
        wrong: 'Trotz dem schlechten Service haben wir bezahlt.',
        right: 'Trotz des schlechten Services haben wir bezahlt.',
        noteDe: 'Im schriftlichen B2-Standard steht nach „trotz“ der Genitiv, nicht der Dativ.',
        noteAr: 'في الكتابة الرسمية B2 نستخدم Genitiv بعد trotz وليس Dativ.',
      },
    ],
    practiceQuestions: [
      {
        number: 1,
        prompt: '___ des Fachkräftemangels bieten viele Kliniken kostenlose Sprachkurse an.',
        options: [
          { key: 'a', text: 'Trotz' },
          { key: 'b', text: 'Aufgrund' },
          { key: 'c', text: 'Während' },
          { key: 'd', text: 'Statt' },
        ],
        correct: 'b',
        explanationDe: 'Kausaler Grund mit Genitiv: „Aufgrund des Fachkräftemangels“.',
        explanationAr: 'للدلالة على السبب مع Genitiv نستخدم Aufgrund.',
      },
      {
        number: 2,
        prompt: '___ einer schriftlichen Reklamation erhielten wir bislang keine Antwort.',
        options: [
          { key: 'a', text: 'Trotz' },
          { key: 'b', text: 'Wegen' },
          { key: 'c', text: 'Innerhalb' },
          { key: 'd', text: 'Außerhalb' },
        ],
        correct: 'a',
        explanationDe: 'Gegensatz (Reklamation geschickt, aber keine Antwort) → „Trotz“.',
        explanationAr: 'هناك تعارض بين إرسال الشكوى وعدم تلقي رد ← Trotz.',
      },
    ],
    examTasks: [
      {
        number: 1,
        contextLabel: 'telc / ÖSD B2 Beschwerdebrief',
        sentenceWithGap: 'Ich bitte Sie um eine schriftliche Rückmeldung {{1}} der nächsten zehn Tage.',
        options: [
          { key: 'a', text: 'innerhalb' },
          { key: 'b', text: 'trotz' },
          { key: 'c', text: 'statt' },
        ],
        correct: 'a',
        explanationDe: 'Zeitspanne mit Genitiv: „innerhalb der nächsten zehn Tage“.',
      },
    ],
    finalTest: [
      {
        number: 1,
        prompt: 'Während ___ Kurses lernten die Teilnehmenden effektive Prüfungsstrategien.',
        options: [
          { key: 'a', text: 'des' },
          { key: 'b', text: 'dem' },
          { key: 'c', text: 'den' },
          { key: 'd', text: 'der' },
        ],
        correct: 'a',
        explanationDe: '„der Kurs“ (maskulin) steht nach „während“ im Genitiv: „des Kurses“.',
        explanationAr: 'der Kurs مذكر ويأخذ des في حالة Genitiv بعد während.',
      },
    ],
  },
  {
    id: 'gc-b2-3-passiversatz-konjunktiv-vergangenheit',
    level: 'B2',
    order: 3,
    difficulty: 'fortgeschritten',
    topic: 'Passiversatzformen & Konjunktiv II der Vergangenheit',
    topicAr: 'بدائل المبني للمجهول وصيغة التمني في الماضي (B2)',
    explanationDe:
      'Passiversatzformen (sich lassen + Infinitiv, sein + zu + Infinitiv, Adjektive auf -bar) machen B2-Texte elegant und präzise. Der Konjunktiv II der Vergangenheit (hätte/wäre + Partizip II) drückt irreale Bedingungen oder Bedauern in der Vergangenheit aus.',
    explanationArDarija:
      'فـ B2 كتبدّل جمل الـ Passiv الطويلة بصيغ أنيقة بحال: Das Problem lässt sich lösen (= يمكن حل المشكلة) أو Die Regeln sind zu beachten (= يجب احترام القواعد). وبالنسبة للماضي غير الواقعي: Hätte ich mehr geübt, hätte ich bestanden (لو تدربت أكثر لنجحت).',
    rules: [
      'sich lassen + Infinitiv = können + Passiv („Das lässt sich leicht lösen“ = kann leicht gelöst werden).',
      'sein + zu + Infinitiv = müssen/können + Passiv („Die Frist ist einzuhalten“ = muss eingehalten werden).',
      'Konjunktiv II der Vergangenheit: hätte/wäre + Partizip II („Wenn ich früher gekommen wäre, hätte ich …“).',
      'Ohne „wenn“ steht das konjugierte Verb auf Position 1: „Hätte ich das gewusst, hätte ich sofort angerufen.“',
    ],
    examples: [
      {
        de: 'Viele Fehler lassen sich durch genaues Korrekturlesen vermeiden.',
        ar: 'يمكن تجنب الكثير من الأخطاء عبر المراجعة الدقيقة.',
        highlight: 'lassen sich … vermeiden',
      },
      {
        de: 'Hätte das Reisebüro uns rechtzeitig informiert, hätten wir eine andere Lösung gefunden.',
        ar: 'لو أخبرتنا وكالة السفر في الوقت المناسب لوجدنا حلاً آخر.',
        highlight: 'Hätte … informiert, hätten … gefunden',
      },
    ],
    typicalMistakes: [
      {
        wrong: 'Diese Aufgabe ist sehr einfach zu lösen werden.',
        right: 'Diese Aufgabe ist sehr einfach zu lösen.',
        noteDe: 'Nach „sein + zu + Infinitiv“ folgt niemals ein zusätzliches „werden“.',
        noteAr: 'في صيغة sein + zu + Infinitiv لا نضيف werden أبداً.',
      },
    ],
    practiceQuestions: [
      {
        number: 1,
        prompt: 'Alle Bewerbungsunterlagen ___ fristgerecht einzureichen.',
        options: [
          { key: 'a', text: 'sind' },
          { key: 'b', text: 'werden' },
          { key: 'c', text: 'haben' },
          { key: 'd', text: 'lassen' },
        ],
        correct: 'a',
        explanationDe: 'Passiversatzform für „müssen eingereicht werden“: „sind + zu + Infinitiv“.',
        explanationAr: 'للتعبير عن الوجوب بصيغة بديلة للمجهول: sind + einzureichen.',
      },
      {
        number: 2,
        prompt: 'Wenn wir früher gebucht ___, ___ das Ticket günstiger gewesen.',
        options: [
          { key: 'a', text: 'hätten … wäre' },
          { key: 'b', text: 'wären … hätte' },
          { key: 'c', text: 'haben … ist' },
          { key: 'd', text: 'würden … wäre' },
        ],
        correct: 'a',
        explanationDe: '„buchen“ mit „haben“ (hätten gebucht), „sein“ mit „sein“ (wäre gewesen).',
        explanationAr: 'buchen يأخذ hätten و sein يأخذ wäre في Konjunktiv II الماضي.',
      },
    ],
    examTasks: [
      {
        number: 1,
        contextLabel: 'Goethe / telc B2 Sprachbausteine',
        sentenceWithGap: 'Dieses Missverständnis {{1}} sich in einem kurzen Gespräch sicher klären.',
        options: [
          { key: 'a', text: 'lässt' },
          { key: 'b', text: 'ist' },
          { key: 'c', text: 'wird' },
        ],
        correct: 'a',
        explanationDe: 'Reflexives „sich“ + Infinitiv „klären“ → Passiversatz „lässt sich klären“.',
      },
    ],
    finalTest: [
      {
        number: 1,
        prompt: '___ die Klimaanlage funktioniert, wäre unser Aufenthalt angenehm gewesen.',
        options: [
          { key: 'a', text: 'Hätte' },
          { key: 'b', text: 'Wäre' },
          { key: 'c', text: 'Würde' },
          { key: 'd', text: 'Hat' },
        ],
        correct: 'a',
        explanationDe: 'Irrealer Bedingungssatz ohne „wenn“ im Konjunktiv II Vergangenheit: „Hätte … funktioniert“.',
        explanationAr: 'جملة شرطية غير واقعية بدون wenn تبدأ بالفعل: Hätte.',
      },
    ],
  },
];

export function getGrammarCourseByLevel(level: PrepLevel): GrammarCourseLesson[] {
  return GRAMMAR_COURSE_LESSONS.filter((l) => l.level === level).sort(
    (a, b) => a.order - b.order
  );
}
