import type { VideoStudioLesson } from '../types/videoStudio';

export const STARTER_VIDEO_LESSONS: VideoStudioLesson[] = [
  {
    id: 'starter-a1-sich-vorstellen',
    level: 'A1',
    titleDe: 'Sich vorstellen & Begrüßung in Deutschland',
    titleAr: 'التعريف بالنفس والتحية في ألمانيا',
    subtitleDe: 'Name, Herkunft, Wohnort & höfliche Begrüßung im Alltag und in der A1-Prüfung',
    subtitleAr: 'الاسم، البلد الأصلي، مكان السكن والتحية المهذبة في الحياة اليومية وامتحان A1',
    durationLabel: '01:45',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Sich vorstellen & Begrüßung in Deutschland',
      taglineDe: 'Dein sicherer Start auf Niveau A1 mit Prof. Khalid',
      narrationDe: [
        'Willkommen im GoGermany Video-Lernstudio mit Prof. Khalid!',
        'Heute lernst du auf Niveau A1, wie du dich in Deutschland freundlich begrüßt und sicher vorstellst.',
      ],
      explanationAr:
        'مرحباً بكم في استوديو الفيديو التفاعلي لمنصة GoGermany مع الأستاذ خالد! في هذا الدرس (المستوى A1) ستتعلم كيفية إلقاء التحية المهذبة في ألمانيا والتعريف بنفسك بثقة ووضوح في الحياة اليومية وفي الامتحان الشفوي.',
    },
    grammar: {
      headingDe: 'Grundregel: Verb auf Position 2 & Siezen vs. Duzen',
      formulaDe: 'Subjekt (Pos. 1) + konjugiertes Verb (Pos. 2) + Information',
      rulePointsDe: [
        'Formell (Behörde, Arzt, Prüfung): Guten Tag! Wie heißen Sie?',
        'Informell (Freunde, Kurs): Hallo! Wie heißt du?',
        'Das Verb steht im Aussagesatz immer auf Position 2 (heiße, komme, wohne, spreche).',
      ],
      narrationDe: [
        'Merke dir zuerst die goldene Regel im Deutschen: Das konjugierte Verb steht im Aussagesatz immer auf Position 2.',
        'Bei fremden Personen, in Behörden und in der Prüfung sagen wir höflich: Guten Tag, und benutzen Sie.',
        'Unter Freunden und im Sprachkurs sagen wir: Hallo, und benutzen du.',
      ],
      explanationAr:
        'القاعدة الذهبية في اللغة الألمانية: الفعل المصرف يأتي دائماً في الموقع الثاني في الجملة الخبرية (Ich heiße / Ich komme / Ich wohne). مع الأشخاص الغرباء وفي الدوائر الرسمية وامتحان Goethe/telc نستخدم صيغة الاحترام (Sie) وتحية «Guten Tag»، أما مع الأصدقاء فنستخدم (du) وتحية «Hallo».',
    },
    examples: {
      headingDe: '4 typische Sätze zum Mitsprechen',
      sentences: [
        {
          id: 'a1-ex-1',
          prefixDe: 'Guten Tag! Ich ',
          highlightDe: 'heiße',
          suffixDe: ' Youssef und komme aus Marokko.',
          fullDe: 'Guten Tag! Ich heiße Youssef und komme aus Marokko.',
          highlightColor: 'gold',
          noteDe: 'Verb „heißen“ -> ich heiße',
          ar: 'نهاركم سعيد! اسمي يوسف وأنا قادم من المغرب.',
        },
        {
          id: 'a1-ex-2',
          prefixDe: 'Ich ',
          highlightDe: 'wohne',
          suffixDe: ' seit zwei Monaten in München.',
          fullDe: 'Ich wohne seit zwei Monaten in München.',
          highlightColor: 'emerald',
          noteDe: 'Wohnort mit „in“ + Stadt',
          ar: 'أسكن منذ شهرين في مدينة ميونخ.',
        },
        {
          id: 'a1-ex-3',
          prefixDe: 'Ich ',
          highlightDe: 'spreche',
          suffixDe: ' Arabisch, Französisch und ein bisschen Deutsch.',
          fullDe: 'Ich spreche Arabisch, Französisch und ein bisschen Deutsch.',
          highlightColor: 'sky',
          noteDe: 'Sprachen ohne Artikel',
          ar: 'أتحدث العربية والفرنسية وقليلاً من الألمانية.',
        },
        {
          id: 'a1-ex-4',
          prefixDe: 'Von Beruf ',
          highlightDe: 'bin ich',
          suffixDe: ' Krankenpfleger und ich lerne Deutsch für Deutschland.',
          fullDe: 'Von Beruf bin ich Krankenpfleger und ich lerne Deutsch für Deutschland.',
          highlightColor: 'rose',
          noteDe: 'Inversion: Verb bleibt auf Position 2!',
          ar: 'مهنتي ممرض وأتعلم اللغة الألمانية من أجل ألمانيا.',
        },
      ],
      explanationAr:
        'استمع جيداً إلى كل جملة ألمانية بالأعلى وكررها بصوت مرتفع (يمكنك تفعيل السرعة البطيئة 0.75x للتدرب على النطق). لاحظ أن الأفعال المظللة بالألوان تقع دائماً في الموقع الثاني، وفي الجملة الرابعة «Von Beruf bin ich» بقي الفعل «bin» في الموقع الثاني رغم أننا بدأنا بعبارة «Von Beruf».',
    },
    examTip: {
      examBadgeDe: 'Goethe & telc A1 · Sprechen Teil 1',
      tipTitleDe: 'Prüfungs-Tipp: Klar sprechen & Buchstabieren üben',
      tipBodyDe:
        'In der mündlichen A1-Prüfung stellen sich alle Teilnehmer zuerst in 5 bis 6 kurzen Sätzen vor. Danach fragt der Prüfer fast immer nach deinem Nachnamen zum Buchstabieren und deiner Telefonnummer.',
      mistakeDe: 'Falsch: Ich bin 24 Jahre. Ich komme in Marokko.',
      correctDe: 'Richtig: Ich bin 24 Jahre alt. Ich komme aus Marokko.',
      narrationDe: [
        'Wichtiger Prüfungs-Tipp für Goethe und telc A1, Sprechen Teil 1:',
        'Sag immer: Ich bin vierundzwanzig Jahre alt, und: Ich komme aus Marokko.',
        'Vergiss das Wort alt nicht und benutze für die Herkunft immer die Präposition aus!',
      ],
      explanationAr:
        'نصيحة ذهبية لامتحان Goethe و telc A1 (الجزء الأول من المحادثة): يتوقع الممتحن منك تقديم نفسك في 5 إلى 6 جمل قصيرة وواضحة، ثم يطلب منك عادةً تهجئة اسمك العائلي (buchstabieren) وذكر رقم هاتفك. تجنب الخطأ الشائع: لا تنس كلمة «alt» عند ذكر العمر، واستخدم دائماً حرف الجر «aus» للبلد الأصلي.',
    },
    quiz: {
      questionDe: 'Welcher Satz ist auf Niveau A1 grammatisch komplett richtig?',
      questionAr: 'أي جملة من الجمل التالية صحيحة تماماً من الناحية القواعدية في المستوى A1؟',
      options: [
        'Ich komme in Marokko und wohne aus Berlin.',
        'Ich komme aus Marokko und wohne in Berlin.',
        'Ich aus Marokko komme und in Berlin wohne.',
      ],
      correctIndex: 1,
      explanationDe:
        'Perfekt! „kommen aus“ steht für die Herkunft und „wohnen in“ für den Wohnort – und das Verb steht immer auf Position 2.',
      explanationAr:
        'ممتاز! نستخدم «kommen aus» للتعبير عن بلد القدوم و «wohnen in» لمكان السكن، مع بقاء الفعل المصرف في الموقع الثاني دائماً.',
    },
  },
  {
    id: 'starter-a2-nebensaetze-weil-dass',
    level: 'A2',
    titleDe: 'Nebensätze mit „weil“ und „dass“ einfach erklärt',
    titleAr: 'الجمل الفرعية مع «weil» و «dass» بشرح مبسط',
    subtitleDe: 'Warum das Verb ans Ende wandert – mit Komma-Regel und klaren A2-Beispielen',
    subtitleAr: 'لماذا ينتقل الفعل إلى نهاية الجملة؟ مع قاعدة الفاصلة وأمثلة واضحة للمستوى A2',
    durationLabel: '02:00',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Nebensätze mit „weil“ und „dass“',
      taglineDe: 'Die wichtigste Satzstruktur auf Niveau A2 sicher meistern',
      narrationDe: [
        'Hallo und herzlich willkommen zur A2 Video-Lektion bei GoGermany!',
        'Heute klären wir die wichtigste Grammatikregel auf Niveau A2: Nebensätze mit weil und dass.',
      ],
      explanationAr:
        'أهلاً بك في درس الفيديو للمستوى A2! اليوم سنتقن واحدة من أهم قواعد اللغة الألمانية وأكثرها استخداماً في الحياة اليومية والامتحانات: الجمل الفرعية باستخدام «weil» (لأن) و «dass» (أنّ).',
    },
    grammar: {
      headingDe: 'Die Verb-Ende-Regel nach „weil“ und „dass“',
      formulaDe: 'Hauptsatz , + weil / dass + Subjekt + ... + konjugiertes Verb (ENDE)',
      rulePointsDe: [
        '„weil“ nennt einen Grund (Antwort auf die Frage: Warum?).',
        '„dass“ leitet eine Meinung, ein Gefühl oder eine Information ein (Ich glaube, dass ...).',
        'Vor „weil“ und „dass“ steht immer ein Komma – und das konjugierte Verb steht ganz am Ende!',
      ],
      narrationDe: [
        'Nach den Konjunktionen weil und dass passiert etwas Besonderes: Das konjugierte Verb wandert ganz ans Ende des Satzes.',
        'Vergiss beim Schreiben niemals das Komma vor weil und dass.',
        'Bei Modalverben steht das konjugierte Modalverb am allerletzten Platz, direkt hinter dem Infinitiv.',
      ],
      explanationAr:
        'عند استخدام أداتي الربط «weil» (لذكر السبب) أو «dass» (بعد أفعال الرأي والمعرفة مثل denken / glauben / wissen / hoffen)، نضع دائماً فاصلة (,) قبلهما، وينتقل الفعل المصرف مباشرة إلى آخر الجملة الفرعية. وإذا كان لدينا فعل مساعد (Modalverb)، يكون الفعل المساعد المصرف في آخر موضع تماماً بعد المصدر.',
    },
    examples: {
      headingDe: '4 Beispielsätze mit markiertem Verb am Ende',
      sentences: [
        {
          id: 'a2-ex-1',
          prefixDe: 'Ich lerne jeden Tag Deutsch, ',
          highlightDe: 'weil ich in Deutschland arbeiten möchte',
          suffixDe: '.',
          fullDe: 'Ich lerne jeden Tag Deutsch, weil ich in Deutschland arbeiten möchte.',
          highlightColor: 'gold',
          noteDe: 'Modalverb „möchte“ ganz am Ende',
          ar: 'أتعلم الألمانية كل يوم، لأنني أرغب في العمل في ألمانيا.',
        },
        {
          id: 'a2-ex-2',
          prefixDe: 'Amir bleibt heute zu Hause, ',
          highlightDe: 'weil er stark erkältet ist',
          suffixDe: '.',
          fullDe: 'Amir bleibt heute zu Hause, weil er stark erkältet ist.',
          highlightColor: 'emerald',
          noteDe: '„ist“ wandert ans Satzende',
          ar: 'يبقى أمير في المنزل اليوم، لأنه مصاب بنزلة برد شديدة.',
        },
        {
          id: 'a2-ex-3',
          prefixDe: 'Ich finde es super, ',
          highlightDe: 'dass du pünktlich zum Kurs kommst',
          suffixDe: '.',
          fullDe: 'Ich finde es super, dass du pünktlich zum Kurs kommst.',
          highlightColor: 'sky',
          noteDe: 'Meinung + Komma + dass ... kommst',
          ar: 'أرى أنه من الرائع أنك تأتي إلى الدورة في الوقت المحدد.',
        },
        {
          id: 'a2-ex-4',
          prefixDe: 'Prof. Khalid weiß, ',
          highlightDe: 'dass alle fleißigen Schüler die Prüfung bestehen',
          suffixDe: '.',
          fullDe: 'Prof. Khalid weiß, dass alle fleißigen Schüler die Prüfung bestehen.',
          highlightColor: 'rose',
          noteDe: '„wissen, dass ...“ + Verb am Ende',
          ar: 'يعلم الأستاذ خالد أن جميع الطلاب المجتهدين سينجحون في الامتحان.',
        },
      ],
      explanationAr:
        'تأمل الأجزاء الملونة في الجمل الأربع أعلاه: في كل مرة تبدأ الجملة الفرعية بـ «weil» أو «dass»، يذهب الفعل المصرف (möchte / ist / kommst / bestehen) إلى آخر نقطة في الجملة. هذه البنية ترفع درجتك بشكل كبير في مهارتي الكتابة والمحادثة!',
    },
    examTip: {
      examBadgeDe: 'Goethe & telc A2 · Schreiben & Sprechen',
      tipTitleDe: 'Prüfungs-Tipp: „denn“ vs. „weil“ nicht verwechseln!',
      tipBodyDe:
        'In A2-E-Mails und im mündlichen Teil geben Nebensätze mit „weil“ und „dass“ sofort Pluspunkte bei der Grammatikbewertung. Achtung: Nach „denn“ bleibt das Verb auf Position 2, nach „weil“ steht es am Ende!',
      mistakeDe: 'Falsch: Ich komme nicht, weil ich habe keine Zeit.',
      correctDe: 'Richtig: Ich komme nicht, weil ich keine Zeit habe.',
      narrationDe: [
        'Achtung in der A2-Prüfung! Viele Lernende sagen: weil ich habe keine Zeit. Das ist leider falsch.',
        'Richtig heißt es: Ich komme nicht, weil ich keine Zeit habe.',
        'Benutze in jeder Prüfungs-E-Mail mindestens einen weil-Satz und einen dass-Satz!',
      ],
      explanationAr:
        'تنبيه مهم لامتحان A2 (الكتابة والمحادثة): يقع الكثير من المتعلمين في خطأ وضع الفعل في الموقع الثاني بعد «weil». تذكر دائماً: «weil ich keine Zeit habe» وليس «weil ich habe keine Zeit». استخدام جملة واحدة بـ «weil» وأخرى بـ «dass» في رسالة البريد الإلكتروني يمنحك نقاطاً عالية في معيار التراكيب اللغوية.',
    },
    quiz: {
      questionDe: 'Ergänze den Nebensatz korrekt: „Sara freut sich sehr, dass ...“',
      questionAr: 'أكمل الجملة الفرعية بالشكل الصحيح: «Sara freut sich sehr, dass ...»',
      options: [
        'sie hat die A2-Prüfung bestanden.',
        'sie die A2-Prüfung bestanden hat.',
        'hat sie die A2-Prüfung bestanden.',
      ],
      correctIndex: 1,
      explanationDe:
        'Genau richtig! Im Perfekt im Nebensatz steht das Hilfsverb „hat“ ganz am Ende hinter „bestanden“.',
      explanationAr:
        'إجابة صحيحة تماماً! في زمن الماضي التام (Perfekt) داخل الجملة الفرعية، يأتي الفعل المساعد المصرف «hat» في النهاية تماماً بعد «bestanden».',
    },
  },
  {
    id: 'starter-b1-verben-mit-praepositionen',
    level: 'B1',
    titleDe: 'Verben mit Präpositionen (sich interessieren für, warten auf, denken an)',
    titleAr: 'الأفعال مع حروف الجر الثابتة في المستوى B1',
    subtitleDe: 'Feste Präpositionen mit Akkusativ & Dativ + „darauf / dafür / daran“ im B1-Alltag',
    subtitleAr: 'حروف الجر الثابتة مع النصب والجر واستخدام الضمائر المركبة (dafür / darauf / daran)',
    durationLabel: '02:15',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Verben mit festen Präpositionen',
      taglineDe: 'sich interessieren für · warten auf · denken an · träumen von',
      narrationDe: [
        'Willkommen zur B1-Lektion im GoGermany Video-Lernstudio!',
        'Heute trainieren wir die wichtigsten Verben mit festen Präpositionen: sich interessieren für, warten auf und denken an.',
      ],
      explanationAr:
        'مرحباً بك في درس المستوى B1! تعتبر الأفعال المقترنة بحروف جر ثابتة من أهم مفاتيح الطلاقة في اللغة الألمانية ومن الأسئلة الأساسية في امتحانات Goethe و telc B1. اليوم نركز على أشهرها وكيفية تحديد الحالة الإعرابية (Akkusativ / Dativ) بعدها بدقة.',
    },
    grammar: {
      headingDe: 'Verb + feste Präposition + fester Kasus',
      formulaDe: 'sich interessieren für (+ Akk) · warten auf (+ Akk) · denken an (+ Akk)',
      rulePointsDe: [
        'Lerne jedes Verb immer als 3er-Paket: Verb + Präposition + Kasus!',
        'Frage nach Sachen: Wofür interessierst du dich? – Worauf wartest du? – Woran denkst du?',
        'Frage nach Personen: Auf wen wartest du? – An wen denkst du?',
      ],
      narrationDe: [
        'Merke dir diese Regel für das Niveau B1: Lerne ein Verb mit Präposition niemals allein, sondern immer als Dreier-Paket mit seinem Kasus.',
        'sich interessieren für, warten auf und denken an verlangen alle den Akkusativ.',
        'Bei Sachen fragen wir mit wo plus Präposition, zum Beispiel: Wofür interessierst du dich? Bei Personen fragen wir: Auf wen wartest du?',
      ],
      explanationAr:
        'القاعدة الذهبية في المستوى B1: لا تحفظ الفعل وحده، بل احفظه دائماً كحزمة ثلاثية (الفعل + حرف الجر + الحالة الإعرابية). الأفعال الثلاثة الأساسية هنا (sich interessieren für / warten auf / denken an) تتطلب جميعها حالة النصب (Akkusativ). عند السؤال عن الأشياء نستخدم «wo(r) + حرف الجر» مثل (Wofür / Worauf / Woran)، وعند السؤال عن الأشخاص نستخدم «حرف الجر + wen/wem» مثل (Auf wen / An wen).',
    },
    examples: {
      headingDe: '4 B1-Sätze mit markierter Präposition + Kasus',
      sentences: [
        {
          id: 'b1-ex-1',
          prefixDe: 'Ich interessiere mich sehr ',
          highlightDe: 'für eine Ausbildung',
          suffixDe: ' in der Pflege.',
          fullDe: 'Ich interessiere mich sehr für eine Ausbildung in der Pflege.',
          highlightColor: 'gold',
          noteDe: 'für + Akkusativ (eine Ausbildung)',
          ar: 'أهتم كثيراً بالحصول على تكوين مهني في مجال التمريض.',
        },
        {
          id: 'b1-ex-2',
          prefixDe: 'Wir warten schon seit zwei Wochen ',
          highlightDe: 'auf den Termin',
          suffixDe: ' bei der Botschaft.',
          fullDe: 'Wir warten schon seit zwei Wochen auf den Termin bei der Botschaft.',
          highlightColor: 'emerald',
          noteDe: 'auf + Akkusativ (der Termin -> den Termin)',
          ar: 'ننتظر منذ أسبوعين موعداً في السفارة.',
        },
        {
          id: 'b1-ex-3',
          prefixDe: 'Denk bitte morgen ',
          highlightDe: 'an deinen Reisepass',
          suffixDe: ' und dein B1-Zertifikat!',
          fullDe: 'Denk bitte morgen an deinen Reisepass und dein B1-Zertifikat!',
          highlightColor: 'sky',
          noteDe: 'an + Akkusativ (deinen Reisepass)',
          ar: 'تذكر من فضلك غداً جواز سفرك وشهادة B1 الخاصة بك!',
        },
        {
          id: 'b1-ex-4',
          prefixDe: 'Ich freue mich schon ',
          highlightDe: 'darauf',
          suffixDe: ', bald mein neues Leben in Deutschland zu starten.',
          fullDe: 'Ich freue mich schon darauf, bald mein neues Leben in Deutschland zu starten.',
          highlightColor: 'rose',
          noteDe: 'Pronominaladverb „darauf“ vor Infinitivsatz',
          ar: 'أتطلع بفرح كبير إلى بدء حياتي الجديدة في ألمانيا قريباً.',
        },
      ],
      explanationAr:
        'لاحظ في الأمثلة الثلاثة الأولى تغيّر الأداة إلى حالة النصب (Akkusativ): «den Termin» و «deinen Reisepass». وفي المثال الرابع استخدمنا الظرف الضميري «darauf» للربط مع الجملة المصدرية، وهو تعبير احترافي يعجب الممتحنين في مستوى B1.',
    },
    examTip: {
      examBadgeDe: 'telc B1 · Sprachbausteine & Goethe B1',
      tipTitleDe: 'Prüfungs-Tipp: Lieblingsfalle in den Sprachbausteinen!',
      tipBodyDe:
        'In telc B1 Sprachbausteine Teil 1 und 2 wird fast immer geprüft, ob du die richtige Präposition UND den richtigen Artikel wählst – besonders „warten auf + Akkusativ“ (nicht „warten für“!) und „denken an + Akkusativ“.',
      mistakeDe: 'Falsch: Ich warte für den Bus. Ich denke über meine Prüfung.',
      correctDe: 'Richtig: Ich warte auf den Bus. Ich denke an meine Prüfung.',
      narrationDe: [
        'Prüfungs-Tipp für telc B1 Sprachbausteine:',
        'Übersetze Präpositionen niemals wörtlich aus dem Französischen, Englischen oder Arabischen.',
        'Im Deutschen heißt es immer warten auf den Bus, niemals warten für den Bus!',
      ],
      explanationAr:
        'نصيحة ذهبية لامتحان telc B1 (قسم القواعد Sprachbausteine): لا تترجم حروف الجر حرفياً من الفرنسية أو الإنجليزية أو العربية! الخطأ الأكثر شيوعاً هو قول «warten für» بدلاً من «warten auf»، أو نسيان تحويل «der» إلى «den» بعد «auf» و «an» و «für».',
    },
    quiz: {
      questionDe: 'Wähle die richtige Ergänzung: „Mein Bruder wartet gespannt ___ ___ Antwort der Firma.“',
      questionAr: 'اختر التكملة الصحيحة: «Mein Bruder wartet gespannt ___ ___ Antwort der Firma.»',
      options: [
        'für die',
        'auf die',
        'auf der',
      ],
      correctIndex: 1,
      explanationDe:
        'Sehr stark! „warten auf“ steht immer mit Akkusativ, und „die Antwort“ bleibt im Akkusativ „die Antwort“.',
      explanationAr:
        'أحسنت! الفعل «warten» يأخذ دائماً حرف الجر «auf» مع حالة النصب (Akkusativ)، وكلمة «die Antwort» تبقى «die» في حالة النصب.',
    },
  },
  {
    id: 'starter-b2-vorstellungsgespraech-ausbildung-arbeit',
    level: 'B2',
    titleDe: 'Vorstellungsgespräch für Ausbildung & Arbeit in Deutschland (Top-Antworten)',
    titleAr: 'مقابلة العمل والتكوين المهني في ألمانيا (أفضل الإجابات الاحترافية B2)',
    subtitleDe: 'Professionelle B2-Redemittel für Selbstpräsentation, Stärken, Motivation & Rückfragen',
    subtitleAr: 'تراكيب لغوية احترافية بمستوى B2 للتعريف المهني، نقاط القوة، الدافعية وأسئلة نهاية المقابلة',
    durationLabel: '02:30',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Vorstellungsgespräch in Deutschland (B2)',
      taglineDe: 'Überzeugende Antworten für Ausbildung, Pflege, Technik & Fachkräfte',
      narrationDe: [
        'Herzlich willkommen zur B2-Karriere-Lektion mit Prof. Khalid!',
        'Heute trainierst du die stärksten B2-Antworten für dein Vorstellungsgespräch für eine Ausbildung oder Arbeitsstelle in Deutschland.',
      ],
      explanationAr:
        'مرحباً بك في درس المستوى B2 المخصص للنجاح المهني في ألمانيا! سواء كنت تتقدم لفرصة تكوين مهني (Ausbildung) أو عقد عمل ككفاءة مهنية، ستتعلم اليوم الصياغات الألمانية الراقية التي تترك انطباعاً احترافياً قوياً لدى أرباب العمل الألمان.',
    },
    grammar: {
      headingDe: 'Die 3-Schritte-Struktur für professionelle Antworten',
      formulaDe: '1. Erfahrung / Hintergrund -> 2. Konkrete Stärke + Beispiel -> 3. Nutzen für den Betrieb',
      rulePointsDe: [
        'Verwende gehobene B2-Verben: verfügen über, mitbringen, beitragen zu, überzeugen durch.',
        'Begründe deine Motivation mit „da / weil“ und „um ... zu“ statt kurzer A2-Sätze.',
        'Stelle am Ende immer 1 bis 2 kluge Rückfragen zu Einarbeitung und Team.',
      ],
      narrationDe: [
        'Im deutschen Vorstellungsgespräch zählt Struktur mehr als auswendig gelernte Texte.',
        'Antworte in drei klaren Schritten: Erstens dein Hintergrund, zweitens deine konkrete Stärke mit einem Beispiel, drittens dein Nutzen für das Unternehmen.',
        'Nutze professionelle B2-Ausdrücke wie: Ich bringe praktische Erfahrung mit, und: Ich möchte aktiv zum Teamerfolg beitragen.',
      ],
      explanationAr:
        'في مقابلات العمل الألمانية، يقدّر المحاورون الوضوح والبنية المنطقية أكثر من النصوص المحفوظة. اعتمد قاعدة الخطوات الثلاث: 1) خلفيتك وتجربتك، 2) نقطة قوة محددة مع مثال عملي، 3) القيمة التي ستضيفها للشركة أو المستشفى. استخدام تراكيب B2 مثل «verfügen über» و «mitbringen» و «um ... zu» يرفع مستواك فوراً في أعين لجنة التوظيف.',
    },
    examples: {
      headingDe: '4 Top-Antworten für das deutsche Interview',
      sentences: [
        {
          id: 'b2-ex-1',
          prefixDe: 'Ich habe mich bewusst für Ihren Betrieb entschieden, ',
          highlightDe: 'da mich Ihre praxisnahe Ausbildung sehr überzeugt',
          suffixDe: '.',
          fullDe: 'Ich habe mich bewusst für Ihren Betrieb entschieden, da mich Ihre praxisnahe Ausbildung sehr überzeugt.',
          highlightColor: 'gold',
          noteDe: 'Motivation mit gehobenem „da“',
          ar: 'لقد اخترت مؤسستكم عن وعي، لأن برنامج التكوين العملي لديكم أقنعني كثيراً.',
        },
        {
          id: 'b2-ex-2',
          prefixDe: 'Zu meinen größten Stärken gehören Zuverlässigkeit, Teamfähigkeit und ',
          highlightDe: 'die Bereitschaft, mich ständig weiterzuentwickeln',
          suffixDe: '.',
          fullDe: 'Zu meinen größten Stärken gehören Zuverlässigkeit, Teamfähigkeit und die Bereitschaft, mich ständig weiterzuentwickeln.',
          highlightColor: 'emerald',
          noteDe: 'Infinitivsatz nach Nomen „die Bereitschaft“',
          ar: 'من أبرز نقاط قوتي الموثوقية والعمل ضمن فريق والاستعداد للتطور المستمر.',
        },
        {
          id: 'b2-ex-3',
          prefixDe: 'Durch mein Praktikum ',
          highlightDe: 'bringe ich bereits erste praktische Erfahrungen mit',
          suffixDe: ', die ich gern bei Ihnen einbringen möchte.',
          fullDe: 'Durch mein Praktikum bringe ich bereits erste praktische Erfahrungen mit, die ich gern bei Ihnen einbringen möchte.',
          highlightColor: 'sky',
          noteDe: 'Trennbares B2-Verb „mitbringen“ + Relativsatz',
          ar: 'من خلال تدريبي الميداني أمتلك خبرة عملية أولية أرغب في توظيفها لديكم.',
        },
        {
          id: 'b2-ex-4',
          prefixDe: 'Zum Schluss hätte ich noch eine Frage: ',
          highlightDe: 'Wie sieht die Einarbeitung in den ersten Wochen aus',
          suffixDe: '?',
          fullDe: 'Zum Schluss hätte ich noch eine Frage: Wie sieht die Einarbeitung in den ersten Wochen aus?',
          highlightColor: 'rose',
          noteDe: 'Höflicher Konjunktiv II „hätte“ + kluge Rückfrage',
          ar: 'في الختام لدي سؤال بسيط: كيف تتم فترة التوجيه والاندماج في الأسابيع الأولى؟',
        },
      ],
      explanationAr:
        'هذه الجمل الأربع تغطي أهم أربع لحظات في أي مقابلة ألمانية: 1) لماذا اخترت شركتنا؟ 2) ما هي نقاط قوتك؟ 3) ما هي خبرتك العملية؟ 4) هل لديك أسئلة لنا؟ تدرّب عليها باستخدام السرعة البطيئة (0.75x) ثم العادية (1.0x) حتى تنطقها بثقة وهدوء.',
    },
    examTip: {
      examBadgeDe: 'B2 Beruf & Ausbildung · Interview-Praxis',
      tipTitleDe: 'Karriere- & Prüfungs-Tipp: Keine auswendige Monolog-Falle!',
      tipBodyDe:
        'Halte deine Antworten auf 30 bis 45 Sekunden pro Frage, sprich ruhig und schaue in die Kamera bzw. deinem Gesprächspartner in die Augen. Bei der Frage nach Schwächen nenne eine echte, aber lösbare Schwäche plus deine Strategie.',
      mistakeDe: 'Falsch: Ich habe keine Schwächen und ich brauche einfach schnell ein Visum.',
      correctDe: 'Richtig: Manchmal bin ich sehr perfektionistisch, deshalb arbeite ich strukturiert mit Prioritäten.',
      narrationDe: [
        'Wichtiger Karriere-Tipp von Prof. Khalid:',
        'Sag im Vorstellungsgespräch niemals: Ich habe keine Schwächen, oder: Ich brauche einfach ein Visum.',
        'Zeige stattdessen echtes Interesse am Beruf, nenne eine ehrliche Lernstrategie und stelle am Ende eine kluge Frage zur Einarbeitung!',
      ],
      explanationAr:
        'نصيحة مهنية حاسمة من الأستاذ خالد: لا تقل أبداً في المقابلة «ليست لدي أي نقاط ضعف» أو «أحتاج فقط إلى تأشيرة بسرعة»، فهذا يعطي انطباعاً غير مهني في ألمانيا. اجعل كل إجابة بين 30 و 45 ثانية، وأظهر شغفاً حقيقياً بالمهنة واستعداداً للعمل الجماعي، واذكر عند سؤال نقاط الضعف نقطة واقعية مع كيفية تطويرها.',
    },
    quiz: {
      questionDe: 'Welche Antwort auf „Haben Sie noch Fragen an uns?“ wirkt im deutschen Interview am professionellsten?',
      questionAr: 'أي رد على سؤال «هل لديك أسئلة أخرى لنا؟» يبدو الأكثر احترافية في مقابلة ألمانية؟',
      options: [
        'Nein, ich habe keine Fragen. Wann bekomme ich Urlaub?',
        'Ja, vielen Dank! Wie sieht die Einarbeitung in den ersten Monaten bei Ihnen aus?',
        'Keine Ahnung, erzählen Sie einfach irgendetwas.',
      ],
      correctIndex: 1,
      explanationDe:
        'Hervorragend! Eine Frage zur Einarbeitung zeigt echtes Engagement, Lernbereitschaft und Professionalität.',
      explanationAr:
        'ممتاز! طرح سؤال حول فترة التوجيه والاندماج (Einarbeitung) يظهر التزامك الجدي ورغبتك الصادقة في النجاح والاندماج السريع داخل الفريق.',
    },
  },
];
