import type { GrammarTopic } from '../../types/learningCenter';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  /* ============================== A1 ============================== */
  {
    id: 'gr-a1-artikel-genus',
    level: 'A1',
    titleDe: 'Artikel und Genus (der, die, das)',
    titleAr: 'أدوات التعريف والتنكير والجنس النحوي (der, die, das)',
    summaryDe: 'Bestimmte, unbestimmte und negative Artikel sowie verlässliche Endungsregeln.',
    summaryAr: 'أدوات التعريف والتنكير والنفي مع أهم قواعد تحديد جنس الأسماء في الألمانية.',
    explanationDe:
      'Im Deutschen hat jedes Nomen ein grammatisches Geschlecht (Genus): maskulin (der), feminin (die) oder neutral (das). Im Plural lautet der bestimmte Artikel immer „die“. Lerne neue Nomen immer zusammen mit ihrem Artikel und der Pluralform.',
    explanationAr:
      'في اللغة الألمانية لكل اسم جنس نحوي ثابت: مذكر (der)، مؤنث (die)، أو محايد (das). أما في الجمع فأداة التعريف دائماً (die). القاعدة الذهبية هي حفظ كل اسم مع أداته وصيغة جمعه منذ البداية.',
    rules: [
      {
        titleDe: 'Maskulin (der / ein / kein)',
        titleAr: 'المذكر (der / ein / kein)',
        pattern: 'der Tisch · ein Tisch · kein Tisch',
        detailDe: 'Männliche Personen, Tage, Monate, Jahreszeiten; Endungen -er, -ig, -ling, -ismus.',
        detailAr: 'الأشخاص الذكور، الأيام، الأشهر، الفصول؛ والنهايات -er و -ig و -ling و -ismus.',
      },
      {
        titleDe: 'Feminin (die / eine / keine)',
        titleAr: 'المؤنث (die / eine / keine)',
        pattern: 'die Lampe · eine Lampe · keine Lampe',
        detailDe: 'Weibliche Personen; Endungen -ung, -heit, -keit, -schaft, -tion, -tät, oft -e.',
        detailAr: 'الأشخاص الإناث؛ والنهايات -ung و -heit و -keit و -schaft و -tion و -tät وغالباً -e.',
      },
      {
        titleDe: 'Neutral (das / ein / kein)',
        titleAr: 'المحايد (das / ein / kein)',
        pattern: 'das Buch · ein Buch · kein Buch',
        detailDe: 'Endungen -chen, -lein, -ment, -um, -ma sowie substantivierte Infinitive (das Lesen).',
        detailAr: 'النهايات -chen و -lein و -ment و -um و -ma وكذلك المصادر المستخدمة كأسماء (das Lesen).',
      },
      {
        titleDe: 'Plural (die / — / keine)',
        titleAr: 'الجمع (die / بدون أداة تنكير / keine)',
        pattern: 'die Bücher · Bücher · keine Bücher',
        detailDe: 'Im Plural gibt es keinen unbestimmten Artikel (nicht „eine Bücher“).',
        detailAr: 'لا توجد أداة تنكير في صيغة الجمع في الألمانية، وتُستخدم keine للنفي.',
      },
    ],
    examples: [
      {
        de: 'Das ist ein Apfel. Der Apfel ist sehr süß.',
        ar: 'هذه تفاحة. التفاحة حلوة جداً.',
      },
      {
        de: 'Die Wohnung hat eine Küche, aber keinen Balkon.',
        ar: 'الشقة فيها مطبخ، ولكن ليس فيها شرفة.',
      },
      {
        de: 'Das Mädchen liest ein interessantes Buch.',
        ar: 'الفتاة تقرأ كتاباً ممتعاً.',
        noteDe: 'Endung -chen → immer neutral (das)!',
        noteAr: 'النهاية -chen تعني دائماً الجنس المحايد (das)!',
      },
    ],
    everydayUseDe:
      'Beim Einkaufen, in der Wohnungssuche und beim Vorstellen von Gegenständen brauchst du Artikel in fast jedem Satz.',
    everydayUseAr:
      'عند التسوق أو البحث عن شقة أو وصف الأشياء اليومية ستحتاج إلى استخدام الأدوات الصحيحة في كل جملة تقريباً.',
    commonMistakes: [
      {
        wrong: 'Die Mädchen kommt aus Syrien.',
        correct: 'Das Mädchen kommt aus Syrien.',
        explanationDe: 'Alle Nomen auf -chen sind grammatisch neutral (das), auch wenn sie weibliche Personen bezeichnen.',
        explanationAr: 'جميع الأسماء المنتهية بـ -chen تكون محايدة نحوياً (das) حتى لو دلّت على أنثى.',
      },
      {
        wrong: 'Ich habe eine Kinder.',
        correct: 'Ich habe Kinder. / Ich habe keine Kinder.',
        explanationDe: 'Im Plural steht kein unbestimmter Artikel.',
        explanationAr: 'في الجمع لا نستخدم أداة تنكير (ein/eine).',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a1-art-p1',
        promptDe: 'Welcher Artikel passt? „___ Zeitung liegt auf dem Tisch.“',
        promptAr: 'ما الأداة المناسبة؟ „___ Zeitung liegt auf dem Tisch.“',
        options: ['Der', 'Die', 'Das'],
        correctAnswer: 'Die',
        explanationDe: 'Nomen mit der Endung -ung sind immer feminin (die Zeitung).',
        explanationAr: 'الأسماء المنتهية بـ -ung تكون دائماً مؤنثة (die Zeitung).',
      },
      {
        id: 'gr-a1-art-p2',
        promptDe: 'Welcher Artikel passt? „___ Brötchen ist noch warm.“',
        promptAr: 'ما الأداة المناسبة؟ „___ Brötchen ist noch warm.“',
        options: ['Der', 'Die', 'Das'],
        correctAnswer: 'Das',
        explanationDe: 'Nomen auf -chen sind immer neutral (das Brötchen).',
        explanationAr: 'الأسماء المنتهية بـ -chen دائماً محايدة (das Brötchen).',
      },
    ],
    quizItems: [
      {
        id: 'gr-a1-art-q1',
        promptDe: 'Ergänze den negativen Artikel: „Ich trinke ___ Kaffee.“ (der Kaffee)',
        promptAr: 'أكمل أداة النفي: „Ich trinke ___ Kaffee.“',
        options: ['kein', 'keine', 'keinen'],
        correctAnswer: 'keinen',
        explanationDe: '„trinken“ verlangt den Akkusativ; maskulin Akkusativ lautet „keinen“.',
        explanationAr: 'الفعل trinken يطلب حالة النصب Akkusativ، والمذكر المنصوب يأخذ keinen.',
      },
      {
        id: 'gr-a1-art-q2',
        promptDe: 'Welches Wort ist maskulin?',
        promptAr: 'أي كلمة من الكلمات التالية مذكرة؟',
        options: ['die Freiheit', 'der Frühling', 'das Zentrum'],
        correctAnswer: 'der Frühling',
        explanationDe: 'Jahreszeiten und Nomen auf -ling sind maskulin.',
        explanationAr: 'فصول السنة والأسماء المنتهية بـ -ling تكون مذكرة.',
      },
    ],
  },
  {
    id: 'gr-a1-nominativ-akkusativ',
    level: 'A1',
    titleDe: 'Nominativ und Akkusativ',
    titleAr: 'حالتا الرفع (Nominativ) والنصب (Akkusativ)',
    summaryDe: 'Subjekt (Wer/Was?) vs. direktes Objekt (Wen/Was?) sicher unterscheiden.',
    summaryAr: 'التمييز الدقيق بين الفاعل (Nominativ) والمفعول به المباشر (Akkusativ).',
    explanationDe:
      'Der Nominativ markiert das Subjekt des Satzes (Wer oder was handelt?). Der Akkusativ markiert das direkte Objekt (Wen oder was betrifft die Handlung?). Wichtig: Im Akkusativ ändert sich nur der maskuline Artikel: der → den, ein → einen, kein → keinen.',
    explanationAr:
      'تحدد حالة الرفع Nominativ الفاعل في الجملة (من قام بالفعل؟). أما حالة النصب Akkusativ فتحدد المفعول به المباشر (من أو ماذا وقع عليه الفعل؟). الملاحظة الأهم: في حالة النصب يتغير المذكر فقط: der تصبح den، و ein تصبح einen، و kein تصبح keinen.',
    rules: [
      {
        titleDe: 'Nominativ (Subjekt)',
        titleAr: 'حالة الرفع (الفاعل)',
        pattern: 'der / die / das / die',
        detailDe: 'Nach sein, werden, bleiben steht immer der Nominativ.',
        detailAr: 'بعد الأفعال sein و werden و bleiben نستخدم دائماً حالة الرفع Nominativ.',
      },
      {
        titleDe: 'Akkusativ (Direktes Objekt)',
        titleAr: 'حالة النصب (المفعول به المباشر)',
        pattern: 'den / die / das / die',
        detailDe: 'Typische Akkusativverben: haben, brauchen, kaufen, suchen, essen, trinken, sehen, lesen, finden, besuchen.',
        detailAr: 'أشهر أفعال النصب: haben, brauchen, kaufen, suchen, essen, trinken, sehen, lesen, finden.',
      },
    ],
    examples: [
      {
        de: 'Der Lehrer erklärt den Text.',
        ar: 'يشرح المعلم النص.',
        noteDe: 'Der Lehrer (Nom.) · den Text (Akk., maskulin)',
        noteAr: 'Der Lehrer (فاعل مرفوع) · den Text (مفعول به منصوب مذكر)',
      },
      {
        de: 'Ich brauche einen neuen Pass und eine Kopie.',
        ar: 'أحتاج إلى جواز سفر جديد ونسخة.',
      },
      {
        de: 'Sie hat keinen Termin am Montag.',
        ar: 'ليس لديها موعد يوم الاثنين.',
      },
    ],
    everydayUseDe:
      'Im Restaurant („Ich nehme den Salat“), beim Einkaufen („Ich suche einen Mantel“) oder im Gespräch über Pläne.',
    everydayUseAr:
      'في المطعم (أطلب السلطة)، عند التسوق (أبحث عن معطف)، وعند التحدث عن الاحتياجات اليومية.',
    commonMistakes: [
      {
        wrong: 'Ich habe ein Bruder.',
        correct: 'Ich habe einen Bruder.',
        explanationDe: '„haben“ verlangt immer den Akkusativ; „der Bruder“ wird zu „einen Bruder“.',
        explanationAr: 'الفعل haben يأخذ دائماً Akkusativ، وكلمة Bruder مذكرة فتصبح einen Bruder.',
      },
      {
        wrong: 'Das ist einen guten Arzt.',
        correct: 'Das ist ein guter Arzt.',
        explanationDe: 'Nach „sein“ (ist) steht immer der Nominativ, niemals der Akkusativ.',
        explanationAr: 'بعد فعل الكينونة sein نستخدم دائماً Nominativ ولا نستخدم Akkusativ أبداً.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a1-akk-p1',
        promptDe: 'Wähle die richtige Form: „Wir besuchen heute ___ Onkel.“ (der Onkel)',
        promptAr: 'اختر الصيغة الصحيحة: „Wir besuchen heute ___ Onkel.“',
        options: ['unser', 'unseren', 'unserem'],
        correctAnswer: 'unseren',
        explanationDe: '„besuchen“ steht mit Akkusativ; maskulin Akkusativ = unseren.',
        explanationAr: 'الفعل besuchen يطلب Akkusativ، والمذكر في حالة النصب يصبح unseren.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a1-akk-q1',
        promptDe: '„Mein Vater kauft ___ Tisch.“ (der Tisch)',
        promptAr: 'أكمل الجملة: „Mein Vater kauft ___ Tisch.“',
        options: ['ein', 'einen', 'eine'],
        correctAnswer: 'einen',
        explanationDe: '„kaufen“ verlangt den Akkusativ, „der Tisch“ ist maskulin → einen.',
        explanationAr: 'الفعل kaufen يطلب حالة النصب وكلمة Tisch مذكرة فتأخذ einen.',
      },
    ],
  },
  {
    id: 'gr-a1-pronomen-possessiv',
    level: 'A1',
    titleDe: 'Personalpronomen und Possessivartikel',
    titleAr: 'الضمائر الشخصية وأدوات الملكية',
    summaryDe: 'ich/du/er/sie/es sowie mein/dein/sein/ihr/unser/euer/ihr/Ihr korrekt anpassen.',
    summaryAr: 'استخدام الضمائر الشخصية وأدوات الملكية ومطابقة نهاياتها مع الاسم الذي يليها.',
    explanationDe:
      'Possessivartikel zeigen Besitz oder Zugehörigkeit (mein, dein, sein, ihr, unser, euer, ihr, Ihr). Der Stamm richtet sich nach dem Besitzer (er → sein, sie → ihr), die Endung richtet sich nach dem folgenden Nomen (feminin/Plural bekommt -e, maskulin Akkusativ bekommt -en).',
    explanationAr:
      'تُظهر أدوات الملكية لمن يعود الشيء (mein, dein, sein, ihr...). جذر الكلمة يعتمد على المالك (هو ← sein، هي ← ihr)، بينما النهاية تعتمد على جنس الاسم الذي يأتي بعدها وحالته الإعرابية (المؤنث والجمع يأخذان -e، والمذكر المنصوب يأخذ -en).',
    rules: [
      {
        titleDe: 'Besitzer → Stamm',
        titleAr: 'المالك ← جذر أداة الملكية',
        pattern: 'ich→mein · du→dein · er/es→sein · sie→ihr · wir→unser · ihr→euer · sie/Sie→ihr/Ihr',
        detailDe: 'Bei „euer“ entfällt das zweite „e“ vor einer Endung: eure Mutter, euren Lehrer.',
        detailAr: 'في أداة الملكية euer يُحذف حرف e الثاني عند إضافة نهاية: eure Mutter، euren Lehrer.',
      },
      {
        titleDe: 'Personalpronomen im Akkusativ',
        titleAr: 'الضمائر الشخصية في حالة النصب',
        pattern: 'mich · dich · ihn · sie · es · uns · euch · sie/Sie',
        detailDe: 'Beispiel: „Kennst du ihn?“ – „Ja, ich kenne ihn gut.“',
        detailAr: 'مثال: „Kennst du ihn?“ (هل تعرفه؟) – „Ja, ich kenne ihn gut.“',
      },
    ],
    examples: [
      {
        de: 'Das ist meine Schwester. Ihr Mann arbeitet in Berlin.',
        ar: 'هذه أختي. زوجها يعمل في برلين.',
      },
      {
        de: 'Wir suchen unseren Schlüssel. Hast du ihn gesehen?',
        ar: 'نحن نبحث عن مفتاحنا. هل رأيته؟',
      },
    ],
    everydayUseDe:
      'Unverzichtbar beim Vorstellen deiner Familie, im Arztgespräch und bei persönlichen Angaben.',
    everydayUseAr:
      'أساسية عند التعريف بعائلتك، وعند الطبيب، وفي المحادثات اليومية عن حياتك الشخصية.',
    commonMistakes: [
      {
        wrong: 'Das ist Sara. Sein Bruder wohnt in Köln.',
        correct: 'Das ist Sara. Ihr Bruder wohnt in Köln.',
        explanationDe: 'Die Besitzerin ist weiblich (Sara → sie), daher heißt es „ihr Bruder“.',
        explanationAr: 'المالكة مؤنثة (سارة ← sie)، لذلك نستخدم ihr وليس sein حتى لو كان الأخ مذكراً.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a1-poss-p1',
        promptDe: '„Herr Müller, ist das ___ Tasche?“ (die Tasche, höflich)',
        promptAr: 'اختر أداة الملكية بصيغة الاحترام: „Herr Müller, ist das ___ Tasche?“',
        options: ['Ihr', 'Ihre', 'Ihren'],
        correctAnswer: 'Ihre',
        explanationDe: 'Höflichkeitsform „Sie“ → „Ihr“, und „die Tasche“ ist feminin Nominativ → „Ihre“.',
        explanationAr: 'صيغة الاحترام تأخذ Ihr، وكلمة Tasche مؤنثة مرفوعة فتأخذ النهاية -e لتصبح Ihre.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a1-poss-q1',
        promptDe: '„Ich liebe ___ Stadt sehr.“ (die Stadt)',
        promptAr: 'أكمل الجملة: „Ich liebe ___ Stadt sehr.“',
        options: ['mein', 'meine', 'meinen'],
        correctAnswer: 'meine',
        explanationDe: '„die Stadt“ ist feminin; im Akkusativ lautet die Endung -e (meine).',
        explanationAr: 'كلمة Stadt مؤنثة وتأخذ النهاية -e في حالتي الرفع والنصب.',
      },
    ],
  },
  {
    id: 'gr-a1-praesens-modal-trennbar',
    level: 'A1',
    titleDe: 'Präsens, Modalverben und trennbare Verben',
    titleAr: 'المضارع والأفعال المساعدة (Modalverben) والأفعال المنفصلة',
    summaryDe: 'Konjugation im Präsens, Satzklammer mit Modalverben und trennbaren Vorsilben.',
    summaryAr: 'تصريف الأفعال في المضارع، وقوس الجملة مع الأفعال المساعدة والبادئات المنفصلة.',
    explanationDe:
      'Im Präsens steht das konjugierte Verb im Aussagesatz immer auf Position 2. Bei Modalverben (können, müssen, wollen, dürfen, sollen, möchten) steht das Modalverb auf Position 2 und der Infinitiv ganz am Ende. Bei trennbaren Verben (aufstehen, einkaufen, anrufen) wandert die Vorsilbe ans Satzende.',
    explanationAr:
      'في الجملة الخبرية بالمضارع يأتي الفعل المصرّف دائماً في المركز الثاني. مع الأفعال المساعدة (können, müssen, wollen...) يأتي الفعل المساعد في المركز الثاني والمصدر في آخر الجملة. ومع الأفعال المنفصلة (مثل aufstehen و einkaufen) تنتقل البادئة إلى نهاية الجملة.',
    rules: [
      {
        titleDe: 'Präsens-Endungen',
        titleAr: 'نهايات المضارع',
        pattern: 'ich -e · du -st · er/sie/es -t · wir -en · ihr -t · sie/Sie -en',
        detailDe: 'Einige starke Verben ändern den Vokal bei du und er/sie/es: fahren → fährst, sprechen → sprichst.',
        detailAr: 'بعض الأفعال القوية تغيّر الحرف الصوتي مع du و er/sie/es مثل fahren → fährst و sprechen → sprichst.',
      },
      {
        titleDe: 'Modalverb-Klammer',
        titleAr: 'قوس الفعل المساعد',
        pattern: 'Subjekt + Modalverb (Pos. 2) + ... + Infinitiv (Ende)',
        detailDe: 'Beispiel: „Ich muss heute früh aufstehen.“ (Modalverb + trennbares Verb bleibt zusammen!)',
        detailAr: 'عند وجود فعل مساعد يبقى الفعل المنفصل متصلاً في صيغة المصدر في نهاية الجملة.',
      },
      {
        titleDe: 'Trennbare Vorsilben',
        titleAr: 'البادئات المنفصلة',
        pattern: 'ab-, an-, auf-, aus-, ein-, fern-, mit-, vor-, zu-, zurück-',
        detailDe: 'Beispiel: „Der Zug kommt um 18 Uhr an.“',
        detailAr: 'مثال: „Der Zug kommt um 18 Uhr an.“ (يصل القطار الساعة السادسة مساءً).',
      },
    ],
    examples: [
      {
        de: 'Ich stehe jeden Tag um 7 Uhr auf.',
        ar: 'أستيقظ كل يوم الساعة السابعة.',
      },
      {
        de: 'Kannst du mir bitte kurz helfen?',
        ar: 'هل يمكنك مساعدتي قليلاً من فضلك؟',
      },
      {
        de: 'Am Samstag kaufen wir im Supermarkt ein.',
        ar: 'يوم السبت نتسوق في السوبرماركت.',
      },
    ],
    everydayUseDe:
      'Damit beschreibst du deinen Tagesablauf, machst höfliche Bitten und organisierst Termine.',
    everydayUseAr:
      'تُستخدم لوصف الروتين اليومي وتقديم الطلبات المهذبة وتنظيم المواعيد.',
    commonMistakes: [
      {
        wrong: 'Ich aufstehe um 6 Uhr.',
        correct: 'Ich stehe um 6 Uhr auf.',
        explanationDe: 'Die trennbare Vorsilbe „auf-“ steht im Hauptsatz immer ganz am Ende.',
        explanationAr: 'البادئة المنفصلة auf- تنتقل في الجملة الرئيسية دائماً إلى نهاية الجملة.',
      },
      {
        wrong: 'Er kann gut Deutsch spricht.',
        correct: 'Er kann gut Deutsch sprechen.',
        explanationDe: 'Nach einem Modalverb steht das zweite Verb immer im Infinitiv am Ende.',
        explanationAr: 'بعد الفعل المساعد يأتي الفعل الثاني دائماً في صيغة المصدر في نهاية الجملة.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a1-mod-p1',
        promptDe: 'Setze richtig ein: „Wir ___ morgen einen Termin vereinbaren.“',
        promptAr: 'اختر الفعل الصحيح: „Wir ___ morgen einen Termin vereinbaren.“',
        options: ['muss', 'müssen', 'müsst'],
        correctAnswer: 'müssen',
        explanationDe: 'Bei „wir“ lautet die Form immer wie der Infinitiv: müssen.',
        explanationAr: 'مع الضمير wir تكون صيغة الفعل دائماً مطابقة للمصدر: müssen.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a1-mod-q1',
        promptDe: 'Welcher Satz mit trennbarem Verb (anrufen) ist richtig?',
        promptAr: 'أي جملة صحيحة مع الفعل المنفصل anrufen؟',
        options: [
          'Ich anrufe dich heute Abend.',
          'Ich rufe dich heute Abend an.',
          'Ich rufe an dich heute Abend.',
        ],
        correctAnswer: 'Ich rufe dich heute Abend an.',
        explanationDe: 'Die Vorsilbe „an“ schließt die Satzklammer am Ende.',
        explanationAr: 'البادئة an تغلق قوس الجملة في النهاية تماماً.',
      },
    ],
  },

  /* ============================== A2 ============================== */
  {
    id: 'gr-a2-dativ-wechselpraepositionen',
    level: 'A2',
    titleDe: 'Dativ und Wechselpräpositionen',
    titleAr: 'حالة الجر (Dativ) وحروف الجر المتغيرة (Wechselpräpositionen)',
    summaryDe: 'Indirektes Objekt (Wem?), Dativverben und der Unterschied zwischen Wo? (Dativ) und Wohin? (Akkusativ).',
    summaryAr: 'المفعول غير المباشر وأفعال الجر والفرق الدقيق بين المكان الثابت (Wo? + Dativ) والاتجاه والحركة (Wohin? + Akkusativ).',
    explanationDe:
      'Der Dativ antwortet auf „Wem?“ oder „Wo?“. Die Artikel ändern sich zu: dem (maskulin/neutral), der (feminin), den + -n am Nomen (Plural). Die neun Wechselpräpositionen (in, an, auf, neben, hinter, über, unter, vor, zwischen) stehen mit Dativ bei einem Ort/Zustand (Wo?) und mit Akkusativ bei einer Bewegung/Richtung (Wohin?).',
    explanationAr:
      'تجيب حالة الجر Dativ على السؤال (لمن؟ Wem?) أو (أين؟ Wo?). تتغير الأدوات إلى: dem للمذكر والمحايد، و der للمؤنث، و den مع إضافة حرف -n للاسم في الجمع. أما حروف الجر التسعة المتغيرة فتأخذ Dativ عند وصف مكان ثابت (Wo?) وتأخذ Akkusativ عند وجود حركة أو اتجاه نحو مكان (Wohin?).',
    rules: [
      {
        titleDe: 'Artikel im Dativ',
        titleAr: 'الأدوات في حالة Dativ',
        pattern: 'der→dem · die→der · das→dem · die(Pl.)→den (+n)',
        detailDe: 'Beispiel Plural: mit den Kindern, bei den Freunden.',
        detailAr: 'مثال في الجمع: mit den Kindern (مع الأطفال) — نضيف -n في آخر اسم الجمع.',
      },
      {
        titleDe: 'Wo? (Dativ) vs. Wohin? (Akkusativ)',
        titleAr: 'أين (ثبات = Dativ) مقابل إلى أين (حركة = Akkusativ)',
        pattern: 'liegen/stehen/sitzen/hängen → Dativ | legen/stellen/setzen/hängen → Akkusativ',
        detailDe: '„Das Buch liegt auf dem Tisch.“ (Wo?) vs. „Ich lege das Buch auf den Tisch.“ (Wohin?)',
        detailAr: 'الكتاب موضوع على الطاولة (ثبات ← dem Tisch) مقابل أضع الكتاب على الطاولة (حركة ← den Tisch).',
      },
    ],
    examples: [
      {
        de: 'Ich helfe meinem Freund bei den Hausaufgaben.',
        ar: 'أساعد صديقي في الواجبات المنزلية.',
      },
      {
        de: 'Die Lampe hängt über dem Tisch.',
        ar: 'المصباح معلّق فوق الطاولة (مكان ثابت).',
      },
      {
        de: 'Wir hängen die Lampe über den Tisch.',
        ar: 'نعلّق المصباح فوق الطاولة (حركة واتجاه).',
      },
    ],
    everydayUseDe:
      'Beim Wegbeschreiben, Wohnungseinrichten und bei höflichen Verben wie helfen, danken, gehören und gefallen.',
    everydayUseAr:
      'عند وصف الطريق أو ترتيب المنزل ومع الأفعال اليومية مثل helfen (يساعد) و danken (يشكر) و gefallen (يعجب).',
    commonMistakes: [
      {
        wrong: 'Ich danke dich für deine Hilfe.',
        correct: 'Ich danke dir für deine Hilfe.',
        explanationDe: '„danken“ ist ein reines Dativverb (dir, ihm, ihr, ihnen).',
        explanationAr: 'الفعل danken يأخذ Dativ دائماً (dir وليس dich).',
      },
      {
        wrong: 'Ich gehe heute in dem Park.',
        correct: 'Ich gehe heute in den Park.',
        explanationDe: '„gehen“ drückt eine Richtung aus (Wohin?) → Akkusativ: in den Park.',
        explanationAr: 'الفعل gehen يعبر عن حركة واتجاه (Wohin?) لذا نستخدم Akkusativ: in den Park.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a2-dat-p1',
        promptDe: 'Wo? „Der Schlüssel liegt auf ___ Schrank.“ (der Schrank)',
        promptAr: 'مكان ثابت (Wo?): „Der Schlüssel liegt auf ___ Schrank.“',
        options: ['den', 'dem', 'der'],
        correctAnswer: 'dem',
        explanationDe: '„liegen“ beschreibt eine feste Position (Wo?) → Dativ maskulin: dem.',
        explanationAr: 'الفعل liegen يصف موقعاً ثابتاً (Wo?) فيأخذ Dativ مذكر: dem.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a2-dat-q1',
        promptDe: 'Wohin? „Sie stellt die Vase auf ___ Tisch.“ (der Tisch)',
        promptAr: 'اتجاه وحركة (Wohin?): „Sie stellt die Vase auf ___ Tisch.“',
        options: ['dem', 'den', 'der'],
        correctAnswer: 'den',
        explanationDe: '„stellen“ drückt eine Bewegung (Wohin?) aus → Akkusativ maskulin: den.',
        explanationAr: 'الفعل stellen يعبر عن حركة (Wohin?) لذا يأخذ Akkusativ مذكر: den.',
      },
    ],
  },
  {
    id: 'gr-a2-perfekt-praeteritum',
    level: 'A2',
    titleDe: 'Perfekt und Präteritum (Vergangenheit)',
    titleAr: 'الماضي التام (Perfekt) والماضي البسيط (Präteritum)',
    summaryDe: 'Gesprochene Vergangenheit mit haben/sein + Partizip II sowie Präteritum bei Modalverben, sein und haben.',
    summaryAr: 'التعبير عن الماضي في المحادثة باستخدام haben/sein + التصريف الثالث، واستخدام Präteritum مع sein و haben والأفعال المساعدة.',
    explanationDe:
      'Im gesprochenen Deutsch erzählen wir fast immer im Perfekt (haben/sein + Partizip II am Satzende). „sein“ verwendet man bei Ortswechsel (gehen, fahren, fliegen), Zustandsänderung (aufwachen, einschlafen) sowie bei sein, werden, bleiben und passieren. Für sein, haben und Modalverben nutzt man auch mündlich fast immer das Präteritum (war, hatte, konnte, musste).',
    explanationAr:
      'في الألمانية المحكية نستخدم الماضي التام Perfekt غالباً (haben أو sein في المركز الثاني + التصريف الثالث Partizip II في آخر الجملة). نستخدم sein مع أفعال الانتقال المكاني وتغيّر الحالة ومع الأفعال sein و werden و bleiben و passieren. أما مع sein و haben والأفعال المساعدة فنستخدم الماضي البسيط Präteritum حتى في المحادثة (war, hatte, konnte).',
    rules: [
      {
        titleDe: 'Bildung des Partizip II',
        titleAr: 'تكوين التصريف الثالث (Partizip II)',
        pattern: 'ge- + Stamm + -t (gemacht) | ge- + Stamm + -en (gesehen)',
        detailDe: 'Verben auf -ieren (studiert) und untrennbare Verben (be-, ver-, er-, ent-) haben KEIN ge-!',
        detailAr: 'الأفعال المنتهية بـ -ieren والأفعال غير المنفصلة (be-, ver-, er-, ent-) لا تأخذ البادئة ge- أبداً!',
      },
      {
        titleDe: 'Trennbare Verben im Perfekt',
        titleAr: 'الأفعال المنفصلة في Perfekt',
        pattern: 'Vorsilbe + ge + Stamm + Endung → eingekauft, aufgestanden',
        detailDe: 'Das „ge-“ steht zwischen der trennbaren Vorsilbe und dem Verbstamm.',
        detailAr: 'تدخل ge- بين البادئة المنفصلة وجذر الفعل: eingekauft، aufgestanden.',
      },
    ],
    examples: [
      {
        de: 'Gestern bin ich mit dem Zug nach Hamburg gefahren.',
        ar: 'أمس سافرت بالقطار إلى هامبورغ.',
      },
      {
        de: 'Ich habe den Vertrag sofort unterschrieben.',
        ar: 'وقّعتُ العقد فوراً.',
      },
      {
        de: 'Letzte Woche war ich krank und konnte nicht arbeiten.',
        ar: 'في الأسبوع الماضي كنت مريضاً ولم أستطع العمل.',
      },
    ],
    everydayUseDe:
      'Du brauchst Perfekt täglich, um über dein Wochenende, deine Ausbildung oder ein Erlebnis zu berichten.',
    everydayUseAr:
      'تحتاج صيغة Perfekt يومياً للحديث عن عطلة نهاية الأسبوع أو دراستك أو ما قمت به أمس.',
    commonMistakes: [
      {
        wrong: 'Ich habe nach Hause gegangen.',
        correct: 'Ich bin nach Hause gegangen.',
        explanationDe: '„gehen“ ist ein Bewegungsverb mit Ortswechsel → Hilfsverb „sein“.',
        explanationAr: 'الفعل gehen يدل على انتقال من مكان إلى آخر لذا يأخذ الفعل المساعد sein.',
      },
      {
        wrong: 'Er hat ein Zimmer gereserviert.',
        correct: 'Er hat ein Zimmer reserviert.',
        explanationDe: 'Verben auf -ieren bilden das Partizip II ohne „ge-“.',
        explanationAr: 'الأفعال المنتهية بـ -ieren لا تأخذ البادئة ge- في التصريف الثالث.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a2-perf-p1',
        promptDe: 'Wähle das richtige Hilfsverb: „Am Sonntag ___ wir früh aufgestanden.“',
        promptAr: 'اختر الفعل المساعد الصحيح: „Am Sonntag ___ wir früh aufgestanden.“',
        options: ['haben', 'sind', 'wurden'],
        correctAnswer: 'sind',
        explanationDe: '„aufstehen“ drückt eine Zustands-/Positionsänderung aus → Hilfsverb „sein“.',
        explanationAr: 'الفعل aufstehen يعبر عن تغير حالة وحركة فيأخذ الفعل المساعد sein.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a2-perf-q1',
        promptDe: 'Wie lautet das Partizip II von „einkaufen“?',
        promptAr: 'ما هو التصريف الثالث (Partizip II) للفعل einkaufen؟',
        options: ['geeinkauft', 'eingekauft', 'einkauft'],
        correctAnswer: 'eingekauft',
        explanationDe: 'Bei trennbaren Verben steht „ge“ zwischen Vorsilbe und Stamm: ein-ge-kauft.',
        explanationAr: 'في الأفعال المنفصلة تأتي ge بين البادئة والجذر: ein-ge-kauft.',
      },
    ],
  },
  {
    id: 'gr-a2-reflexiv-konjunktionen',
    level: 'A2',
    titleDe: 'Reflexive Verben und Konjunktionen (weil, dass, wenn, deshalb)',
    titleAr: 'الأفعال الانعكاسية وأدوات الربط (weil, dass, wenn, deshalb)',
    summaryDe: 'Sich freuen, sich beeilen, sich merken sowie Verbstellung in Haupt- und Nebensätzen.',
    summaryAr: 'تصريف الضمائر الانعكاسية وموقع الفعل في الجملة الرئيسية والفرعية مع أدوات الربط.',
    explanationDe:
      'Reflexive Verben verwenden ein Reflexivpronomen (mich/mir, dich/dir, sich, uns, euch, sich). Bei Nebensatz-Konjunktionen wie weil, dass, wenn und obwohl wandert das konjugierte Verb ans Satzende! Bei Konjunktionaladverbien wie deshalb und trotzdem steht das Verb direkt dahinter (Inversion).',
    explanationAr:
      'تستخدم الأفعال الانعكاسية ضميراً انعكاسياً يعود على الفاعل. مع أدوات الجملة الفرعية مثل weil (لأن) و dass (أنّ) و wenn (عندما/إذا) ينتقل الفعل المصرّف إلى نهاية الجملة تماماً. أما مع deshalb (لذلك) و trotzdem (رغم ذلك) فيأتي الفعل المصرّف مباشرة بعد الأداة.',
    rules: [
      {
        titleDe: 'Reflexivpronomen (Akkusativ vs. Dativ)',
        titleAr: 'الضمائر الانعكاسية (نصب مقابل جر)',
        pattern: 'Akk: mich/dich/sich/uns/euch/sich | Dat: mir/dir/sich/uns/euch/sich',
        detailDe: 'Nur bei ich und du unterscheidet man mich/mir und dich/dir (z. B. „Ich putze mir die Zähne“).',
        detailAr: 'يظهر الفرق فقط مع ich و du عند وجود مفعول به آخر في الجملة (Ich putze mir die Zähne).',
      },
      {
        titleDe: 'Nebensatz vs. Hauptsatz-Position',
        titleAr: 'موقع الفعل في الجملة الفرعية والرئيسية',
        pattern: '..., weil ich Zeit habe. | Ich bin müde, deshalb gehe ich schlafen.',
        detailDe: 'Nach „weil/dass/wenn“: Verb am Ende. Nach „und/aber/oder/denn“: Position 0 (normale Wortstellung).',
        detailAr: 'بعد weil/dass/wenn يأتي الفعل في النهاية. وبعد und/aber/oder/denn تبقى الجملة بترتيبها الطبيعي.',
      },
    ],
    examples: [
      {
        de: 'Ich freue mich, weil ich die Prüfung bestanden habe.',
        ar: 'أنا سعيد لأنني نجحت في الامتحان.',
      },
      {
        de: 'Er ist krank, deshalb bleibt er heute zu Hause.',
        ar: 'هو مريض، لذلك يبقى اليوم في المنزل.',
      },
    ],
    everydayUseDe:
      'Du verbindest Sätze flüssig und gibst Gründe, Bedingungen und Gefühle klar an.',
    everydayUseAr:
      'تساعدك على ربط الجمل بطلاقة وشرح الأسباب والشروط والمشاعر بشكل واضح.',
    commonMistakes: [
      {
        wrong: 'Ich lerne Deutsch, weil ich möchte in Deutschland arbeiten.',
        correct: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.',
        explanationDe: 'Nach „weil“ muss das konjugierte Verb (möchte) ganz am Ende stehen.',
        explanationAr: 'بعد أداة الربط weil يجب وضع الفعل المصرّف (möchte) في آخر الجملة.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-a2-refl-p1',
        promptDe: '„Ich interessiere ___ sehr für Geschichte.“',
        promptAr: 'اختر الضمير الانعكاسي الصحيح: „Ich interessiere ___ sehr für Geschichte.“',
        options: ['mir', 'mich', 'sich'],
        correctAnswer: 'mich',
        explanationDe: '„sich interessieren für“ steht immer mit Akkusativ → mich.',
        explanationAr: 'الفعل sich interessieren für يأخذ الضمير الانعكاسي في حالة النصب: mich.',
      },
    ],
    quizItems: [
      {
        id: 'gr-a2-refl-q1',
        promptDe: 'Welcher Satz ist grammatisch korrekt?',
        promptAr: 'أي جملة صحيحة نحوياً؟',
        options: [
          'Es regnet, deshalb ich nehme einen Schirm.',
          'Es regnet, deshalb nehme ich einen Schirm.',
          'Es regnet, weil nehme ich einen Schirm.',
        ],
        correctAnswer: 'Es regnet, deshalb nehme ich einen Schirm.',
        explanationDe: '„deshalb“ besetzt Position 1, daher folgt das Verb direkt auf Position 2.',
        explanationAr: 'تحتل deshalb المركز الأول فيأتي الفعل مباشرة بعدها في المركز الثاني.',
      },
    ],
  },

  /* ============================== B1 ============================== */
  {
    id: 'gr-b1-genitiv-adjektivdeklination',
    level: 'B1',
    titleDe: 'Genitiv und Adjektivdeklination',
    titleAr: 'حالة الإضافة (Genitiv) وتصريف الصفات (Adjektivdeklination)',
    summaryDe: 'Besitzverhältnisse, Genitivpräpositionen (wegen, trotz, während) und sichere Adjektivendungen.',
    summaryAr: 'التعبير عن الملكية وحروف الجر الخاصة بالـ Genitiv، وقواعد نهايات الصفات مع المعرفة والنكرة.',
    explanationDe:
      'Der Genitiv zeigt Zugehörigkeit (das Auto meines Vaters) und steht nach Präpositionen wie wegen, trotz, während und statt. Bei der Adjektivdeklination gilt eine klare Logik: Wenn der Artikel das Genus schon deutlich zeigt (der gute Mann, die neue Wohnung), bekommt das Adjektiv meist -e oder -en. Fehlt das Signal am Artikel (ein guter Mann, kaltes Wasser), übernimmt das Adjektiv die Endung.',
    explanationAr:
      'تُعبّر حالة الإضافة Genitiv عن الملكية (سيارة والدي) وتأتي بعد حروف جر مثل wegen (بسبب) و trotz (رغم) و während (أثناء). وفي تصريف الصفات توجد قاعدة ذهبية بسيطة: إذا أظهرت الأداة جنس الاسم بوضوح فتأخذ الصفة غالباً -e أو -en، وإذا لم تُظهر الأداة الجنس (مثل ein أو بدون أداة) فتتحمل الصفة إظهار نهاية الجنس.',
    rules: [
      {
        titleDe: 'Genitiv-Formen',
        titleAr: 'صيغ حالة الإضافة Genitiv',
        pattern: 'des Mannes · der Frau · des Kindes · der Kinder',
        detailDe: 'Maskulin und Neutral erhalten im Genitiv zusätzlich -(e)s am Nomen.',
        detailAr: 'يأخذ المذكر والمحايد في حالة Genitiv إضافة -s أو -es في نهاية الاسم.',
      },
      {
        titleDe: 'Adjektiv nach bestimmtem Artikel',
        titleAr: 'نهايات الصفة بعد أداة التعريف',
        pattern: 'Nom: -e (Pl. -en) · Akk: m -en, f/n -e, Pl. -en · Dat/Gen: immer -en',
        detailDe: 'Merksatz: Im Dativ, Genitiv und Plural steht nach Artikel fast immer -en!',
        detailAr: 'قاعدة سريعة: في Dativ و Genitiv والجمع بعد أداة التعريف تكون نهاية الصفة دائماً -en!',
      },
      {
        titleDe: 'Adjektiv nach unbestimmtem Artikel',
        titleAr: 'نهايات الصفة بعد أداة التنكير',
        pattern: 'ein guter Tag · eine gute Idee · ein gutes Buch · einen guten Tag',
        detailDe: 'Im Nominativ m/n zeigt das Adjektiv das Genus (-er / -es).',
        detailAr: 'في الرفع للمذكر والمحايد تُظهر الصفة الجنس (-er للمذكر و -es للمحايد).',
      },
    ],
    examples: [
      {
        de: 'Trotz des starken Regens sind wir spazieren gegangen.',
        ar: 'رغم المطر الغزير ذهبنا للتنزه.',
      },
      {
        de: 'Ich trinke morgens gern heißen Kaffee mit frischer Milch.',
        ar: 'أحب شرب القهوة الساخنة مع الحليب الطازج في الصباح.',
      },
    ],
    everydayUseDe:
      'Genitiv und präzise Adjektive heben dein Deutsch in B1-Briefen, Beschreibungen und Prüfungen sofort auf ein höheres Niveau.',
    everydayUseAr:
      'استخدام Genitiv ونهايات الصفات بدقة يرفع مستوى كتابتك وتعبيرك في رسائل B1 والامتحانات الرسمية.',
    commonMistakes: [
      {
        wrong: 'Ich kaufe ein neues Hemd für mein klein Bruder.',
        correct: 'Ich kaufe ein neues Hemd für meinen kleinen Bruder.',
        explanationDe: '„für“ verlangt Akkusativ maskulin → meinen kleinen Bruder.',
        explanationAr: 'حرف الجر für يطلب Akkusativ مذكر فتأخذ الأداة والصفة النهاية -en.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b1-adj-p1',
        promptDe: '„Wir wohnen in einer ___ Wohnung.“ (ruhig)',
        promptAr: 'أكمل نهاية الصفة: „Wir wohnen in einer ___ Wohnung.“',
        options: ['ruhige', 'ruhigen', 'ruhiger'],
        correctAnswer: 'ruhigen',
        explanationDe: '„in einer ... Wohnung“ steht im Dativ → nach Artikel immer -en.',
        explanationAr: 'الجملة في حالة Dativ وبعد الأداة einer تأخذ الصفة دائماً النهاية -en.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b1-adj-q1',
        promptDe: '„Wegen ___ starken Verkehrs kam der Bus zu spät.“ (der Verkehr)',
        promptAr: 'اختر أداة الـ Genitiv الصحيحة:',
        options: ['dem', 'des', 'den'],
        correctAnswer: 'des',
        explanationDe: '„wegen“ regiert den Genitiv; maskulin Genitiv = des (+ s am Nomen).',
        explanationAr: 'حرف الجر wegen يتبع بـ Genitiv والمذكر يأخذ des مع s في آخر الاسم.',
      },
    ],
  },
  {
    id: 'gr-b1-verben-praep-relativ-infinitiv',
    level: 'B1',
    titleDe: 'Verben mit Präpositionen, Relativsätze und Infinitiv mit zu',
    titleAr: 'الأفعال مع حروف الجر، جمل الوصل (Relativsätze) والمصدر مع zu',
    summaryDe: 'Feste Verb-Präposition-Verbindungen, da-/wo-Wörter, Relativpronomen und um...zu / ohne...zu.',
    summaryAr: 'الأفعال المقترنة بحروف جر ثابتة، وضمائر الوصل، وصيغة المصدر مع zu و um...zu.',
    explanationDe:
      'Viele deutsche Verben verlangen eine feste Präposition mit festem Kasus (warten auf + Akk., träumen von + Dat.). Relativsätze beschreiben ein Nomen genauer; das Relativpronomen richtet sich im Genus/Numerus nach dem Bezugswort, im Kasus nach dem Verb im Relativsatz. Nach vielen Verben und Ausdrücken (versuchen, planen, es ist wichtig) folgt ein Infinitivsatz mit „zu“.',
    explanationAr:
      'ترتبط أفعال كثيرة في الألمانية بحرف جر ثابت وحالة إعرابية ثابتة (مثل warten auf + Akk). وتُستخدم جمل الوصل لوصف اسم محدد حيث يطابق ضمير الوصل الاسم في الجنس والعدد ويأخذ حالته الإعرابية من فعل جملة الوصل. أما المصدر مع zu فيأتي بعد أفعال وتراكيب مثل versuchen و planen و es ist wichtig.',
    rules: [
      {
        titleDe: 'da- / wo-Komposita (für Sachen)',
        titleAr: 'مركبات da- و wo- (للأشياء)',
        pattern: 'Worauf wartest du? – Ich warte darauf. (Bei Personen: Auf wen?)',
        detailDe: 'Vor Vokalen wird ein „r“ eingefügt: darauf, worüber, daran.',
        detailAr: 'قبل الحروف الصوتية نضيف حرف r: مثل darauf و worüber و daran.',
      },
      {
        titleDe: 'Relativpronomen',
        titleAr: 'ضمائر الوصل',
        pattern: 'der/die/das/die (wie bestimmte Artikel, aber Dat. Pl. denen, Gen. dessen/deren)',
        detailDe: 'Im Relativsatz steht das konjugierte Verb immer ganz am Ende.',
        detailAr: 'في جملة الوصل يوضع الفعل المصرّف دائماً في نهاية الجملة.',
      },
      {
        titleDe: 'Infinitiv mit zu & trennbare Verben',
        titleAr: 'المصدر مع zu والأفعال المنفصلة',
        pattern: 'Ich habe vor, bald anzufangen. | Ich lerne Deutsch, um in Deutschland zu studieren.',
        detailDe: 'Bei trennbaren Verben steht „zu“ zwischen Vorsilbe und Stamm (anzufangen, einzukaufen).',
        detailAr: 'مع الأفعال المنفصلة تدخل zu بين البادئة والجذر (anzufangen).',
      },
    ],
    examples: [
      {
        de: 'Das ist der Kollege, dem ich gestern geholfen habe.',
        ar: 'هذا هو الزميل الذي ساعدته أمس.',
      },
      {
        de: 'Ich freue mich darauf, dich bald wiederzusehen.',
        ar: 'أتطلع إلى رؤيتك مجدداً قريباً.',
      },
    ],
    everydayUseDe:
      'Essentiell für B1-Gespräche, Prüfungspräsentationen und strukturierte E-Mails.',
    everydayUseAr:
      'ضرورية جداً للمحادثات المترابطة والعروض التقديمية وكتابة رسائل البريد الإلكتروني في مستوى B1.',
    commonMistakes: [
      {
        wrong: 'Ich versuche, pünktlich zu ankommen.',
        correct: 'Ich versuche, pünktlich anzukommen.',
        explanationDe: 'Bei trennbaren Verben steht „zu“ in der Mitte: an-zu-kommen.',
        explanationAr: 'في الأفعال المنفصلة تأتي zu في المنتصف بين البادئة والجذر: anzukommen.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b1-rel-p1',
        promptDe: '„Die Stadt, in ___ ich wohne, ist sehr grün.“ (die Stadt)',
        promptAr: 'اختر ضمير الوصل الصحيح: „Die Stadt, in ___ ich wohne, ist sehr grün.“',
        options: ['die', 'der', 'den'],
        correctAnswer: 'der',
        explanationDe: '„wohnen in“ verlangt Dativ (Wo?); feminin Dativ = der.',
        explanationAr: 'الفعل wohnen in يأخذ Dativ، وضميـر الوصل للمؤنث المجرور هو der.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b1-rel-q1',
        promptDe: '„Wir warten schon lange ___ eine Antwort.“',
        promptAr: 'ما حرف الجر الصحيح مع الفعل warten؟',
        options: ['über', 'auf', 'an'],
        correctAnswer: 'auf',
        explanationDe: 'Die feste Verbindung lautet „warten auf + Akkusativ“.',
        explanationAr: 'التركيب الثابت هو warten auf مع حالة النصب Akkusativ.',
      },
    ],
  },
  {
    id: 'gr-b1-passiv-konjunktiv2',
    level: 'B1',
    titleDe: 'Passiv und Konjunktiv II',
    titleAr: 'المبني للمجهول (Passiv) وصيغة التمني والتهذيب (Konjunktiv II)',
    summaryDe: 'Vorgangspassiv (werden + Partizip II), Zustandspassiv (sein + Partizip II) und höfliche Bitten / irreale Wünsche.',
    summaryAr: 'بناء الجملة للمجهول (الحدث والحالة) وصياغة الطلبات المهذبة والأمنيات الافتراضية باستخدام Konjunktiv II.',
    explanationDe:
      'Im Passiv steht die Handlung im Vordergrund, nicht die handelnde Person (Das Haus wird gebaut). Das Vorgangspassiv bildet man mit „werden + Partizip II“, das Zustandspassiv mit „sein + Partizip II“ (Das Fenster ist geöffnet). Der Konjunktiv II drückt Höflichkeit (Könnten Sie...?), Ratschläge (Du solltest...) und irreale Wünsche (Wenn ich mehr Zeit hätte, würde ich...) aus.',
    explanationAr:
      'في المبني للمجهول نركّز على الحدث نفسه لا على الفاعل (يُبنى المنزل). يُبنى مجهول الحدث بـ werden + التصريف الثالث، ومجهول الحالة بـ sein + التصريف الثالث. أما صيغة Konjunktiv II فتُستخدم للطلبات المهذبة والنصائح والأمنيات والافتراضات غير الواقعية.',
    rules: [
      {
        titleDe: 'Vorgangspassiv (Präsens & Präteritum)',
        titleAr: 'المبني للمجهول للحدث (المضارع والماضي)',
        pattern: 'Präsens: wird + Partizip II | Präteritum: wurde + Partizip II',
        detailDe: 'Der Urheber kann mit „von + Dativ“ (Person) oder „durch + Akkusativ“ (Ursache) genannt werden.',
        detailAr: 'يُذكر الفاعل عند الحاجة بـ von + Dativ للأشخاص أو durch + Akkusativ للوسيلة والسبب.',
      },
      {
        titleDe: 'Konjunktiv II',
        titleAr: 'صيغة Konjunktiv II',
        pattern: 'wäre · hätte · könnte · müsste · sollte · würde + Infinitiv',
        detailDe: 'Für die meisten anderen Verben benutzt man „würde + Infinitiv“.',
        detailAr: 'مع معظم الأفعال الأخرى نستخدم würde + المصدر في آخر الجملة.',
      },
    ],
    examples: [
      {
        de: 'Die Anträge werden innerhalb von zwei Wochen bearbeitet.',
        ar: 'تتم معالجة الطلبات خلال أسبوعين.',
      },
      {
        de: 'Wenn ich ein Auto hätte, würde ich ans Meer fahren.',
        ar: 'لو كانت لديّ سيارة، لسافرت إلى البحر.',
      },
    ],
    everydayUseDe:
      'Passiv begegnet dir ständig in Nachrichten, Behördenbriefen und Anleitungen; Konjunktiv II in jedem höflichen Gespräch.',
    everydayUseAr:
      'المبني للمجهول شائع جداً في الأخبار والرسائل الرسمية والتعليمات، وKonjunktiv II أساسي في التعامل اللبق.',
    commonMistakes: [
      {
        wrong: 'Wenn ich mehr Geld haben würde, würde ich reisen.',
        correct: 'Wenn ich mehr Geld hätte, würde ich reisen.',
        explanationDe: 'Bei „haben“, „sein“ und Modalverben nutzt man die direkte Form (hätte, wäre, könnte), nicht „würde“.',
        explanationAr: 'مع haben و sein والأفعال المساعدة نستخدم الصيغة المباشرة (hätte, wäre, könnte) وليس würde.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b1-pas-p1',
        promptDe: 'Setze ins Passiv Präsens: „Der Brief ___ heute verschickt.“',
        promptAr: 'أكمل المبني للمجهول في المضارع: „Der Brief ___ heute verschickt.“',
        options: ['ist', 'wird', 'wurde'],
        correctAnswer: 'wird',
        explanationDe: 'Vorgangspassiv im Präsens = wird + Partizip II.',
        explanationAr: 'مجهول الحدث في المضارع يتكون من wird + التصريف الثالث.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b1-pas-q1',
        promptDe: 'Höfliche Bitte im Konjunktiv II: „___ Sie mir bitte das Formular geben?“',
        promptAr: 'طلب مهذب بصيغة Konjunktiv II:',
        options: ['Konnten', 'Könnten', 'Kennen'],
        correctAnswer: 'Könnten',
        explanationDe: 'Konjunktiv II von „können“ trägt den Umlaut: könnten.',
        explanationAr: 'صيغة Konjunktiv II من الفعل können تأخذ النقطتين (Umlaut): könnten.',
      },
    ],
  },

  /* ============================== B2 ============================== */
  {
    id: 'gr-b2-plusquamperfekt-futur',
    level: 'B2',
    titleDe: 'Plusquamperfekt, Futur I und Futur II',
    titleAr: 'الماضي الأسبق (Plusquamperfekt) والمستقبل الأول والثاني (Futur I & II)',
    summaryDe: 'Vorzeitigkeit mit nachdem/bevor sowie Pläne, Prognosen und Vermutungen mit werden.',
    summaryAr: 'التعبير عن تتابع الأحداث في الماضي (بعدما/قبل أن) والتوقعات والافتراضات باستخدام المستقبل الأول والثاني.',
    explanationDe:
      'Das Plusquamperfekt (hatte/war + Partizip II) beschreibt ein Ereignis, das vor einem anderen Ereignis in der Vergangenheit stattfand – besonders häufig nach „nachdem“. Futur I (werden + Infinitiv) drückt Zukunftspläne, Versprechen oder Vermutungen über die Gegenwart aus. Futur II (werden + Partizip II + haben/sein) beschreibt eine abgeschlossene Handlung in der Zukunft oder eine Vermutung über die Vergangenheit.',
    explanationAr:
      'يصف الماضي الأسبق Plusquamperfekt حدثاً وقع قبل حدث آخر في الماضي، ويكثر استخدامه مع أداة الربط nachdem (بعد أن). يعبر Futur I عن الخطط والوعود أو التخمين في الحاضر، بينما يعبر Futur II عن حدث سيكون قد اكتمل في المستقبل أو عن افتراض حول شيء وقع في الماضي.',
    rules: [
      {
        titleDe: 'Zeitenfolge mit „nachdem“',
        titleAr: 'تتابع الأزمنة مع nachdem',
        pattern: 'Nachdem + Plusquamperfekt, Präteritum/Perfekt',
        detailDe: 'Beispiel: „Nachdem ich gegessen hatte, ging ich spazieren.“',
        detailAr: 'مثال: بعد أن أكلتُ (ماضي أسبق)، خرجتُ للتنزه (ماضي بسيط).',
      },
      {
        titleDe: 'Futur I & Futur II',
        titleAr: 'المستقبل الأول والثاني',
        pattern: 'Futur I: wird kommen | Futur II: wird angekommen sein / wird gemacht haben',
        detailDe: 'Vermutung Vergangenheit: „Er wird den Zug wohl verpasst haben.“',
        detailAr: 'تخمين في الماضي: «لا بد أنه قد فوّت القطار».',
      },
    ],
    examples: [
      {
        de: 'Nachdem sie das Studium abgeschlossen hatte, zog sie nach München.',
        ar: 'بعد أن أنهت دراستها الجامعية، انتقلت إلى ميونخ.',
      },
      {
        de: 'Bis nächsten Freitag werde ich den Bericht fertiggestellt haben.',
        ar: 'بحلول الجمعة القادمة سأكون قد أنجزت التقرير.',
      },
    ],
    everydayUseDe:
      'Unverzichtbar für Lebensläufe, Berichte, B2-Aufsätze und das präzise Ausdrücken von Vermutungen.',
    everydayUseAr:
      'مهمة جداً لسرد الخبرات والتقارير ومقالات B2 والتعبير الدقيق عن التوقعات والاحتمالات.',
    commonMistakes: [
      {
        wrong: 'Nachdem ich nach Hause kam, kochte ich.',
        correct: 'Nachdem ich nach Hause gekommen war, kochte ich.',
        explanationDe: '„nachdem“ verlangt eine Zeitstufe weiter in der Vergangenheit (Plusquamperfekt vor Präteritum).',
        explanationAr: 'بعد nachdem يجب أن يكون الزمن أقدم بدرجة واحدة (Plusquamperfekt قبل Präteritum).',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b2-plq-p1',
        promptDe: '„Nachdem er die E-Mail gelesen ___, rief er sofort an.“',
        promptAr: 'أكمل الزمن الصحيح بعد nachdem:',
        options: ['hat', 'hatte', 'war'],
        correctAnswer: 'hatte',
        explanationDe: 'Vorzeitigkeit vor Präteritum (rief an) → Plusquamperfekt mit „hatte“.',
        explanationAr: 'الأسبقية الزمنية قبل الماضي البسيط تتطلب Plusquamperfekt باستخدام hatte.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b2-plq-q1',
        promptDe: 'Vermutung über die Vergangenheit (Futur II): „Sie wird den Schlüssel wohl ___.“',
        promptAr: 'اختر الصيغة الصحيحة للمستقبل الثاني (تخمين في الماضي):',
        options: ['vergessen', 'vergessen haben', 'vergessen wird'],
        correctAnswer: 'vergessen haben',
        explanationDe: 'Futur II = werden + Partizip II + haben/sein.',
        explanationAr: 'يتكون Futur II من werden + التصريف الثالث + haben أو sein.',
      },
    ],
  },
  {
    id: 'gr-b2-partizipial-nominalisierung-konj1',
    level: 'B2',
    titleDe: 'Konjunktiv I, Partizipialkonstruktionen und Nominalisierung',
    titleAr: 'صيغة الكلام المنقول (Konjunktiv I)، وتراكيب اسم الفاعل والمفعول، والتحويل إلى الاسم (Nominalisierung)',
    summaryDe: 'Indirekte Rede in Berichten, Partizip I/II als Adjektiv und Nominalstil vs. Verbalstil.',
    summaryAr: 'نقل الكلام في الأخبار والتقارير، واستخدام Partizip I و II كصفات، والتحويل بين الأسلوب الفعلي والاسمي.',
    explanationDe:
      'Der Konjunktiv I dient der neutralen indirekten Rede in Presse und Wissenschaft (Er sagte, er habe keine Zeit). Mit Partizip I (aktiv, gleichzeitig: der lachende Gast) und Partizip II (passiv, abgeschlossen: das renovierte Haus) verdichtet man Relativsätze. Durch Nominalisierung verwandelt man Nebensätze in prägnante Präpositionalgruppen (Weil es regnet → Wegen des Regens).',
    explanationAr:
      'تُستخدم صيغة Konjunktiv I لنقل الكلام بشكل محايد في الصحافة والتقارير (قال إنه ليس لديه وقت). ويُستخدم Partizip I للمبني للمعلوم والمتزامن (الضيف الضاحك) وPartizip II للمبني للمجهول والمكتمل (المنزل المرمم). أما Nominalisierung فتحوّل الجمل الفعلية إلى تراكيب اسمية موجزة ومهنية.',
    rules: [
      {
        titleDe: 'Konjunktiv I (3. Person Singular)',
        titleAr: 'صيغة Konjunktiv I (المفرد الغائب)',
        pattern: 'sein→sei · haben→habe · können→könne · kommen→komme',
        detailDe: 'Ist Konjunktiv I identisch mit dem Indikativ (z. B. sie haben), weicht man auf Konjunktiv II aus (sie hätten).',
        detailAr: 'إذا تطابقت صيغة Konjunktiv I مع المضارع العادي ننتقل إلى Konjunktiv II لتفادي اللبس.',
      },
      {
        titleDe: 'Partizip I vs. Partizip II als Attribut',
        titleAr: 'Partizip I مقابل Partizip II كصفة',
        pattern: 'Infinitiv + d + Endung (spielende Kinder) | Partizip II + Endung (gekochte Kartoffeln)',
        detailDe: 'Partizip I = aktiv & gleichzeitig; Partizip II = passiv & abgeschlossen.',
        detailAr: 'Partizip I يدل على الفاعل والحدث الجاري؛ وPartizip II يدل على المفعول والحدث المنتهي.',
      },
      {
        titleDe: 'Verbalisierung ↔ Nominalisierung',
        titleAr: 'التحويل بين الأسلوب الفعلي والاسمي',
        pattern: 'Obwohl er krank war → Trotz seiner Krankheit | Bevor wir abfahren → Vor unserer Abfahrt',
        detailDe: 'Nominalstil wirkt sachlich und kompakt; Verbalstil klingt natürlicher im Gespräch.',
        detailAr: 'الأسلوب الاسمي رسمي ومكثف في الكتابة، بينما الأسلوب الفعلي أكثر سلاسة في المحادثة.',
      },
    ],
    examples: [
      {
        de: 'Die Ministerin erklärte, das neue Gesetz trete im Januar in Kraft.',
        ar: 'صرحت الوزيرة بأن القانون الجديد سيدخل حيز التنفيذ في يناير.',
      },
      {
        de: 'Die schnell wachsende Stadt braucht mehr Wohnraum.',
        ar: 'المدينة سريعة النمو تحتاج إلى مزيد من المساكن.',
      },
      {
        de: 'Wegen der hohen Nachfrage wurden zusätzliche Kurse eingerichtet.',
        ar: 'بسبب الإقبال الكبير تم فتح دورات إضافية.',
      },
    ],
    everydayUseDe:
      'Kernkompetenz für B2-Lesen, Zeitungsartikel, offizielle Schreiben und akademische Zusammenfassungen.',
    everydayUseAr:
      'مهارة جوهرية لقراءة نصوص B2 والمقالات الصحفية والرسائل الرسمية والملخصات الدراسية.',
    commonMistakes: [
      {
        wrong: 'Der gestohlende Wagen wurde gefunden.',
        correct: 'Der gestohlene Wagen wurde gefunden.',
        explanationDe: 'Der Wagen wurde gestohlen (passiv, abgeschlossen) → Partizip II ohne „-d-“.',
        explanationAr: 'السيارة سُرقت (مبني للمجهول ومكتمل) لذا نستخدم Partizip II بدون حرف d.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-b2-part-p1',
        promptDe: 'Partizip I oder II? „Das ___ Kind schläft ruhig.“ (schlafen → aktiv)',
        promptAr: 'اختر الصيغة الصحيحة (الطفل النائم - مبني للمعلوم):',
        options: ['geschlafene', 'schlafende', 'schlafendes'],
        correctAnswer: 'schlafende',
        explanationDe: 'Aktiv & gleichzeitig → Partizip I (schlafend) + Endung -e nach „das“.',
        explanationAr: 'حدث جارٍ ومبني للمعلوم ← Partizip I (schlafend) مع النهاية -e بعد das.',
      },
    ],
    quizItems: [
      {
        id: 'gr-b2-part-q1',
        promptDe: 'Konjunktiv I: „Der Sprecher betonte, die Lage ___ stabil.“ (sein)',
        promptAr: 'أكمل الكلام المنقول بصيغة Konjunktiv I للفعل sein:',
        options: ['ist', 'sei', 'war'],
        correctAnswer: 'sei',
        explanationDe: 'Konjunktiv I (3. Person Singular) von „sein“ lautet immer „sei“.',
        explanationAr: 'صيغة Konjunktiv I للمفرد الغائب من الفعل sein هي دائماً sei.',
      },
    ],
  },

  /* ============================== C1 ============================== */
  {
    id: 'gr-c1-satzstrukturen-erweiterte-attribute',
    level: 'C1',
    titleDe: 'Fortgeschrittene Satzstrukturen, erweiterte Partizipialattribute und Passiversatzformen',
    titleAr: 'التراكيب الجملية المتقدمة، الصفات الممتدة (Erweiterte Partizipialattribute) وبدائل المبني للمجهول',
    summaryDe: 'Komplexe Satzgefüge, mehrteilige Konnektoren, Linksattribute auflösen und Passivalternativen in Wissenschaft & Beruf.',
    summaryAr: 'بناء الجمل الأكاديمية المعقدة وفك تراكيب الصفات الممتدة واستخدام بدائل المبني للمجهول في النصوص العلمية والرسمية.',
    explanationDe:
      'Auf C1-Niveau stehen präzise Verdichtung und stilistische Vielfalt im Mittelpunkt: Erweiterte Partizipialattribute packen ganze Relativsätze vor das Nomen (die gestern vom Ausschuss verabschiedete Reform). Passiversatzformen (sich lassen + Infinitiv, sein + zu + Infinitiv, Adjektive auf -bar/-lich) ersetzen wiederholtes „werden“-Passiv. Mehrteilige Konnektoren (je...desto, sowohl...als auch, einerseits...andererseits) strukturieren anspruchsvolle Argumentationen.',
    explanationAr:
      'في مستوى C1 نركز على التكثيف الدقيق والتنوع الأسلوبي: الصفات الممتدة تدمج جملة وصل كاملة قبل الاسم، وبدائل المبني للمجهول (مثل sich lassen + مصدر، أو sein + zu + مصدر، أو النهاية -bar) تمنح النص الأكاديمي سلاسة دون تكرار werden. كما تنظّم الروابط المركبة (je...desto وغيرها) الحجج المتقدمة بدقة.',
    rules: [
      {
        titleDe: 'Erweitertes Partizipialattribut ↔ Relativsatz',
        titleAr: 'الصفة الممتدة مقابل جملة الوصل',
        pattern: 'die [von Experten empfohlene] Methode = die Methode, die von Experten empfohlen wird',
        detailDe: 'Lesestrategie: Erst Artikel + Nomen suchen, dann das Partizip direkt vor dem Nomen analysieren.',
        detailAr: 'استراتيجية القراءة: حدّد الأداة والاسم أولاً ثم اقرأ الصفة قبل الاسم مباشرة لتفهم المعنى بسرعة.',
      },
      {
        titleDe: 'Passiversatzformen',
        titleAr: 'بدائل المبني للمجهول',
        pattern: 'Das Problem lässt sich lösen. | Das Problem ist leicht zu lösen. | Das Problem ist lösbar.',
        detailDe: 'Alle drei entsprechen: „Das Problem kann gelöst werden.“',
        detailAr: 'جميع الصيغ الثلاث تعني: «يمكن حل المشكلة» بأسلوب أكاديمي رفيع.',
      },
      {
        titleDe: 'Proportionaler Satzbau (je ... desto)',
        titleAr: 'الجملة التناسبية (كلما ... كلما)',
        pattern: 'Je + Komparativ + ... + Verb (Ende), desto + Komparativ + Verb (Pos. 2) + Subjekt',
        detailDe: 'Beispiel: „Je früher man beginnt, desto sicherer beherrscht man die Sprache.“',
        detailAr: 'مثال: كلما بدأتَ أبكر، أتقنتَ اللغة بثقة أكبر (الفعل في الجملة الأولى في النهاية وفي الثانية مباشرة بعد الصفة).',
      },
    ],
    examples: [
      {
        de: 'Die seit Jahren intensiv diskutierte Bildungsreform tritt nun in Kraft.',
        ar: 'الإصلاح التعليمي الذي نوقش بعمق منذ سنوات يدخل الآن حيز التنفيذ.',
      },
      {
        de: 'Diese These lässt sich durch aktuelle Studien eindeutig belegen.',
        ar: 'يمكن إثبات هذه الأطروحة بوضوح من خلال الدراسات الحديثة.',
      },
      {
        de: 'Je präziser die Fragestellung formuliert wird, desto aussagekräftiger sind die Ergebnisse.',
        ar: 'كلما صيغ السؤال البحثي بدقة أكبر، كانت النتائج أكثر دلالة.',
      },
    ],
    everydayUseDe:
      'Unverzichtbar für C1-Hochschulprüfungen (TestDaF, DSH, Goethe/telc C1), Fachartikel und wissenschaftliche Vorträge.',
    everydayUseAr:
      'أساسية لاختبارات الجامعة C1 (TestDaF و DSH و Goethe/telc C1) وقراءة الأبحاث وكتابة المقالات العلمية.',
    commonMistakes: [
      {
        wrong: 'Je mehr ich übe, desto ich spreche besser.',
        correct: 'Je mehr ich übe, desto besser spreche ich.',
        explanationDe: 'Nach „desto“ stehen sofort der Komparativ und danach direkt das konjugierte Verb.',
        explanationAr: 'بعد desto تأتي صيغة المقارنة مباشرة ثم الفعل المصرّف قبل الفاعل.',
      },
    ],
    practiceItems: [
      {
        id: 'gr-c1-adv-p1',
        promptDe: 'Welche Passiversatzform entspricht „Der Text kann kaum verstanden werden“?',
        promptAr: 'أي بديل للمبني للمجهول يطابق معنى «يصعب فهم النص»؟',
        options: [
          'Der Text ist kaum zu verstehen.',
          'Der Text hat kaum zu verstehen.',
          'Der Text lässt kaum verstehen.',
        ],
        correctAnswer: 'Der Text ist kaum zu verstehen.',
        explanationDe: '„sein + zu + Infinitiv“ ersetzt Passiv mit „können“ oder „müssen“.',
        explanationAr: 'التركيب sein + zu + Infinitiv يحل محل المبني للمجهول مع können أو müssen.',
      },
    ],
    quizItems: [
      {
        id: 'gr-c1-adv-q1',
        promptDe: 'Ergänze korrekt: „Je länger die Diskussion dauerte, ___ komplexer wurden die Argumente.“',
        promptAr: 'أكمل أداة الربط التناسبية:',
        options: ['als', 'desto', 'wie'],
        correctAnswer: 'desto',
        explanationDe: 'Die feste zweiteilige Konjunktion lautet „je ..., desto ...“ (oder „umso“).',
        explanationAr: 'أداة الربط الثنائية الثابتة هي je ... desto (أو umso).',
      },
    ],
  },
];
