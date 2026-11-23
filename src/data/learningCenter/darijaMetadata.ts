/**
 * Ergänzende marokkanische Darija-Erklärungen und Strukturvergleiche
 * für bestehende A1–C1 Grammatikthemen, damit Lernende Deutsch, Hocharabisch
 * und bei Bedarf verständliche Alltagserklärungen auf marokkanischer Darija nutzen können.
 */
export interface GrammarDarijaEnrichment {
  explanationDarija: string;
  comparisonDe: string;
  comparisonAr: string;
  difficulty: 'leicht' | 'mittel' | 'anspruchsvoll';
}

export const GRAMMAR_DARIJA_ENRICHMENT: Record<string, GrammarDarijaEnrichment> = {
  'gr-a1-artikel': {
    explanationDarija:
      'فالألمانية كل اسم عندو أداة ديالو: der للمذكر، die للمؤنث، das للمحايد، و die ديما للجمع. أحسن طريقة هي تحفظ الكلمة مع الأداة ديالها من النهار اللول.',
    comparisonDe:
      'Bestimmter Artikel (der/die/das = bekannt) vs. unbestimmter Artikel (ein/eine = neu oder allgemein).',
    comparisonAr:
      'أداة التعريف (der/die/das) للشيء المحدد والمعروف، وأداة التنكير (ein/eine) لشيء يُذكر لأول مرة أو بشكل عام.',
    difficulty: 'leicht',
  },
  'gr-a1-praesens': {
    explanationDarija:
      'باش تصرف فعل عادي فالحاضر، كنحيدو en من الآخر وكنزيدو النهايات: ich -e، du -st، er/sie/es -t، wir -en، ihr -t، sie/Sie -en. والفعل ديما كيجي فالمكان رقم 2 فالجملة.',
    comparisonDe:
      'Regelmäßige Verben (lernen → du lernst) vs. Verben mit Vokalwechsel (sprechen → du sprichst).',
    comparisonAr:
      'الأفعال المنتظمة تحافظ على جذرها، بينما يتغير حرف العلة مع du و er/sie/es في الأفعال القوية.',
    difficulty: 'leicht',
  },
  'gr-a1-kasus-nom-akk': {
    explanationDarija:
      'فـ Akkusativ، غير المذكر der هو اللي كيتبدل وكيرجع den (و ein كترجع einen). أما المؤنث die والمحايد das والجمع die كيبقاو كيف ما هما!',
    comparisonDe:
      'Nominativ fragt „Wer oder was?“ (Subjekt) · Akkusativ fragt „Wen oder was?“ (direktes Objekt).',
    comparisonAr:
      'الرفع Nominativ للفاعل، والنصب Akkusativ للمفعول به المباشر.',
    difficulty: 'leicht',
  },
  'gr-a1-modalverben': {
    explanationDarija:
      'الأفعال الناقصة (können, müssen, wollen...) كتصرف فالمكان 2، والفعل الثاني كيمشي لآخر الجملة فالمصدر بلا ما يتصرف.',
    comparisonDe:
      '„müssen“ (Notwendigkeit/Pflicht) vs. „dürfen“ (Erlaubnis) · „nicht müssen“ = keine Pflicht, „nicht dürfen“ = Verbot!',
    comparisonAr:
      '«nicht müssen» تعني لا يلزم (لا يوجد إلزام)، أما «nicht dürfen» فتعني ممنوع تماماً.',
    difficulty: 'leicht',
  },
  'gr-a1-trennbare-verben': {
    explanationDarija:
      'الأفعال المنفصلة بحال aufstehen ولا einkaufen كتتقسم فالحاضر: الجزء الأساسي كيتصرف فالمكان 2 والبادئة كتمشي حتى لآخر الجملة.',
    comparisonDe:
      'Trennbar (betonte Vorsilbe: auf|stehen → Ich stehe auf) vs. untrennbar (unbetont: ver|stehen → Ich verstehe).',
    comparisonAr:
      'البادئة المنفصلة تكون منبورة وتنتقل لآخر الجملة، أما غير المنفصلة فتبقى متصلة بالفعل دائماً.',
    difficulty: 'mittel',
  },
  'gr-a2-perfekt': {
    explanationDarija:
      'الماضي Perfekt هو اللي كنستعملو بزاف فالهضرة اليومية: haben ولا sein فالمكان 2، والفعل فـ Partizip II فآخر الجملة. الأفعال ديال الحركة والتنقل بحال gehen و fahren كياخدو sein.',
    comparisonDe:
      'Perfekt (Alltag & Gespräche: „Ich habe gelernt“) vs. Präteritum (schriftliche Berichte & bei sein/haben/Modalverben: „Ich war müde“).',
    comparisonAr:
      'Perfekt هو الأكثر شيوعاً في الحديث اليومي، بينما يُفضل Präteritum في الكتابة ومع sein و haben والأفعال الناقصة.',
    difficulty: 'mittel',
  },
  'gr-a2-dativ-wechsel': {
    explanationDarija:
      'حروف المكان التسعة (in, auf, an...): إلا كان السؤال "فين؟" (ثابت بلا حركة لمكان جديد) كنستعملو Dativ، وإلا كان السؤال "لفين؟" (حركة واتجاه) كنستعملو Akkusativ.',
    comparisonDe:
      'Wo? (Position/Ruhe → Dativ: Das Buch liegt auf dem Tisch) vs. Wohin? (Richtung/Bewegung → Akkusativ: Ich lege das Buch auf den Tisch).',
    comparisonAr:
      'السؤال بـ Wo (المكان الثابت) يتطلب Dativ، والسؤال بـ Wohin (الاتجاه والحركة) يتطلب Akkusativ.',
    difficulty: 'mittel',
  },
  'gr-a2-nebensaetze': {
    explanationDarija:
      'ملي كتستعمل weil ولا dass ولا wenn، الفعل المصرف كيمشي ديما حتى لآخر الجملة الفرعية، وما تنساش الفاصلة قبل أداة الربط.',
    comparisonDe:
      '„denn“ (Position 0, Verb bleibt auf Pos. 2) vs. „weil“ (Nebensatz, Verb am Ende).',
    comparisonAr:
      'أداة denn لا تغيّر ترتيب الجملة ويبقى الفعل ثانياً، بينما weil تنقل الفعل المصرف إلى نهاية الجملة.',
    difficulty: 'mittel',
  },
  'gr-a2-reflexiv': {
    explanationDarija:
      'الأفعال الانعكاسية كتجي مع الضمير mich/dich/sich... بحال ich freue mich. إلا كان كاين مفعول به آخر فالجملة، الضمير كيتبدل لـ Dativ بحال: Ich putze mir die Zähne.',
    comparisonDe:
      'Reflexiv im Akkusativ („Ich wasche mich“) vs. Dativ bei zusätzlichem Akkusativobjekt („Ich wasche mir die Hände“).',
    comparisonAr:
      'يكون الضمير الانعكاسي في Akkusativ إلا إذا وُجد مفعول به آخر في الجملة فيتحول إلى Dativ.',
    difficulty: 'mittel',
  },
  'gr-b1-passiv': {
    explanationDarija:
      'المبني للمجهول (Passiv) كنستعملوه ملي كيكون الفعل والنتيجة أهم من الشخص اللي دارهم: werden + Partizip II فآخر الجملة.',
    comparisonDe:
      'Vorgangspassiv („Die Tür wird geöffnet“ = Handlung) vs. Zustandspassiv („Die Tür ist geöffnet“ = Ergebnis).',
    comparisonAr:
      'Vorgangspassiv يركز على الحدث الجاري (بـ werden)، أما Zustandspassiv فيصف الحالة الناتجة (بـ sein).',
    difficulty: 'mittel',
  },
  'gr-b1-konjunktiv2': {
    explanationDarija:
      'Konjunktiv II كنستعملوه للأمنيات والطلبات المهذبة والافتراضات الخيالية: wäre، hätte، könnte، و würde + المصدر.',
    comparisonDe:
      'Direkte Bitte („Gib mir das Salz“) vs. höfliche Bitte im Konjunktiv II („Könnten Sie mir bitte das Salz reichen?“).',
    comparisonAr:
      'الأمر المباشر مقابل الطلب المهذب جداً باستخدام Konjunktiv II.',
    difficulty: 'mittel',
  },
  'gr-b1-relativsaetze': {
    explanationDarija:
      'جملة الوصل كتعطيك معلومات إضافية على الاسم اللي قبلها: الجنس والعدد ديال ضمير الوصل كيتبع الاسم، ولكن الحالة الإعرابية (Nom/Akk/Dat/Gen) كيتحكم فيها الفعل ديال جملة الوصل.',
    comparisonDe:
      'Genus & Numerus kommen vom Bezugswort; der Kasus kommt vom Verb/der Präposition im Relativsatz.',
    comparisonAr:
      'الجنس والعدد يُؤخذان من الاسم الموصوف، بينما الحالة الإعرابية يحددها فعل أو حرف جر جملة الوصل.',
    difficulty: 'mittel',
  },
  'gr-b1-genitiv-infinitiv': {
    explanationDarija:
      'حروف الجر ديال Genitiv بحال wegen و trotz و während مهمين بزاف فـ B1 و B2. وباش تعبر على الهدف كنستعملو um ... zu إلا كان نفس الفاعل، و damit إلا تبدل الفاعل.',
    comparisonDe:
      '„um … zu“ (gleiches Subjekt in Haupt- und Nebensatz) vs. „damit“ (verschiedene Subjekte möglich).',
    comparisonAr:
      'تُستخدم «um ... zu» عند تطابق الفاعل، وتُستخدم «damit» عند اختلاف الفاعل بين الجملتين.',
    difficulty: 'mittel',
  },
  'gr-b2-konnektoren': {
    explanationDarija:
      'الروابط الثنائية بحال sowohl ... als auch و zwar ... aber كتعطي للنص ديالك فـ B2 مستوى عالي بزاف وترابط منطقي ممتاز فالكتابة والمحادثة.',
    comparisonDe:
      'Konjunktionen (obwohl → Verb am Ende) vs. Konjunktionaladverbien (trotzdem → Verb sofort auf Position 2).',
    comparisonAr:
      'الروابط التبعية تنقل الفعل للنهاية، بينما الظروف الرابطة مثل trotzdem يليها الفعل مباشرة في المركز الثاني.',
    difficulty: 'anspruchsvoll',
  },
  'gr-b2-partizipien': {
    explanationDarija:
      'Partizip I كيعني شي حاجة خدامة دابا (فاعل: das schlafende Kind)، و Partizip II كيعني شي حاجة تسالات ولا وقعت عليها (مفعول: das reparierte Auto).',
    comparisonDe:
      'Partizip I = aktiv & gleichzeitig („der lesende Student“) vs. Partizip II = passivisch/abgeschlossen („der gelesene Text“).',
    comparisonAr:
      'Partizip I للمعنى الفاعل المتزامن، و Partizip II للمعنى المفعول أو المكتمل.',
    difficulty: 'anspruchsvoll',
  },
  'gr-b2-passiversatz': {
    explanationDarija:
      'بلاصت ما تكرر ديما wird gemacht، فـ B2 و C1 كنستعملو بدائل راقية بحال sich lassen + Infinitiv ولا sein + zu + Infinitiv ولا صفات كتسالي بـ -bar.',
    comparisonDe:
      '„Das Problem kann gelöst werden“ = „Das Problem lässt sich lösen“ = „Das Problem ist lösbar“.',
    comparisonAr:
      'كل هذه الصيغ تعبّر عن إمكانية وقوع الفعل بأسلوب أكثر تنوعاً ورشاقة من المبني للمجهول التقليدي.',
    difficulty: 'anspruchsvoll',
  },
  'gr-c1-nominalisierung': {
    explanationDarija:
      'التحويل للاسم (Nominalisierung) هو سر فهم وقراءة النصوص الجامعية والأخبار الألمانية: كيرد الجملة الطويلة بـ weil أو obwohl لاسم قصير مع حرف جر.',
    comparisonDe:
      'Verbal: „Obwohl es stark regnete, …“ ↔ Nominal: „Trotz des starken Regens …“.',
    comparisonAr:
      'التحويل بين الأسلوب الفعلي والأسلوب الاسمي مع الحفاظ التام على المعنى.',
    difficulty: 'anspruchsvoll',
  },
  'gr-c1-konjunktiv1': {
    explanationDarija:
      'Konjunktiv I هو اللغة ديال الأخبار والصحافة الألمانية باش ينقلو كلام السياسيين والخبراء بلا ما يأكدو واش صحيح ولا لا.',
    comparisonDe:
      'Konjunktiv I (neutraler Bericht) vs. Konjunktiv II (Ersatz bei Formengleichheit oder Skepsis).',
    comparisonAr:
      'Konjunktiv I للنقل المحايد، و Konjunktiv II كبديل عند تطابق الصيغ أو للتعبير عن التشكيك.',
    difficulty: 'anspruchsvoll',
  },
  'gr-c1-subjektive-modalverben': {
    explanationDarija:
      'الأفعال الناقصة فـ C1 كتستعمل للتخمين والاحتمال: muss (تقريباً متأكد)، dürfte (غالباً)، könnte (يمكن).',
    comparisonDe:
      'Objektive Bedeutung („Er muss lernen“ = Pflicht) vs. subjektive Bedeutung („Er muss krank sein“ = starke Vermutung).',
    comparisonAr:
      'المعنى الموضوعي يعبّر عن الإلزام، بينما المعنى الذاتي يعبّر عن درجة اليقين أو الاحتمال.',
    difficulty: 'anspruchsvoll',
  },
};

export const VOCAB_DARIJA_HINTS: Record<string, string> = {
  'voc-a1-01': 'العائلة',
  'voc-a1-02': 'السكن / الدار',
  'voc-a1-03': 'الموعد',
  'voc-a1-04': 'الخدمة / العمل',
  'voc-a1-05': 'التسوق / التقدية',
  'voc-a1-06': 'الطبيب',
  'voc-a1-07': 'المأكولات والمشروبات',
  'voc-a1-08': 'المواصلات / التران',
  'voc-a2-01': 'الكراء / عقد الكراء',
  'voc-a2-02': 'الشكاية',
  'voc-a2-03': 'التكوين المهني',
  'voc-b1-01': 'البيئة والمناخ',
  'voc-b1-02': 'طلب عمل / الترشح',
  'voc-b2-01': 'سوق الشغل',
  'voc-b2-02': 'الرقمنة',
  'voc-c1-01': 'البحث العلمي',
  'voc-c1-02': 'الاستدامة',
};
