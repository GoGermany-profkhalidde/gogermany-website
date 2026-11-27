import type { VideoStudioLesson } from '../types/videoStudio';

export const STARTER_VIDEO_LESSONS: VideoStudioLesson[] = [
  // 1. [A1] Begrüßung & Sich vorstellen in Deutschland
  {
    id: 'starter-a1-sich-vorstellen',
    level: 'A1',
    titleDe: 'Begrüßung & Sich vorstellen in Deutschland',
    titleAr: 'التحية والتعريف بالنفس في ألمانيا',
    subtitleDe: 'Name, Herkunft, Wohnort & höfliche Begrüßung im Alltag und in der A1-Prüfung',
    subtitleAr: 'الاسم، البلد الأصلي، مكان السكن والتحية المهذبة في الحياة اليومية وامتحان A1',
    durationLabel: '01:45',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Begrüßung & Sich vorstellen in Deutschland',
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
        'استمع جيداً إلى كل جملة ألمانية بالأعلى وكررها بصوت مرتفع (يمكنك تفعيل السرعة البطيئة 0.75x للتدرب على النطق). لاحظ أن الأفعال المظللة بالألوان تقع دائماً في الموقع الثاني، وفي الجملة الرابعة «Von Beruf bin ich» بقي الفعل «bin» في الموقع الثاني.',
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
        'نصيحة ذهبية لامتحان Goethe و telc A1 (الجزء الأول من المحادثة): يتوقع الممتحن منك تقديم نفسك في 5 إلى 6 جمل قصيرة وواضحة، ثم يطلب منك عادةً تهجئة اسمك العائلي وذكر رقم هاتفك. لا تنس كلمة «alt» عند ذكر العمر، واستخدم دائماً «aus» للبلد الأصلي.',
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

  // 2. [A1] Artikel (der, die, das) & Plural-Regeln
  {
    id: 'starter-a1-artikel-plural',
    level: 'A1',
    titleDe: 'Artikel (der, die, das) & Plural-Regeln',
    titleAr: 'أدوات التعريف (der, die, das) وقواعد الجمع في الألمانية',
    subtitleDe: 'Die wichtigsten Endungen sicher erkennen und den Plural auf A1 fehlerfrei bilden',
    subtitleAr: 'كيف تتعرف على أداة التعريف من نهاية الكلمة وتصوغ الجمع بسهولة في المستوى A1',
    durationLabel: '01:55',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Artikel (der, die, das) & Plural-Regeln',
      taglineDe: 'Nie wieder raten – mit klaren Endungs-Tricks auf Niveau A1',
      narrationDe: [
        'Willkommen zu unserer zweiten A1-Video-Lektion bei GoGermany!',
        'Heute lernst du die wichtigsten Regeln für der, die, das und die deutsche Pluralbildung.',
      ],
      explanationAr:
        'أهلاً بك في الدرس الثاني للمستوى A1! يجد الكثير من المتعلمين صعوبة في أدوات التعريف (der / die / das)، لكن بفضل نهايات الكلمات الواضحة ستتمكن اليوم من تحديد الأداة الصحيحة وصيغة الجمع بثقة عالية.',
    },
    grammar: {
      headingDe: 'Endungs-Signale für der, die, das & Plural',
      formulaDe: 'der (-er, -or, Tage) · die (-ung, -heit, -keit, -ion, -e) · das (-chen, -lein, -ment)',
      rulePointsDe: [
        'Maskulin (der): männliche Personen, Wochentage, Monate und Endungen wie -er (der Lehrer).',
        'Feminin (die): fast alle Nomen auf -ung, -heit, -keit, -schaft, -ion und viele auf -e (die Wohnung).',
        'Neutrum (das): alle Verkleinerungen auf -chen / -lein (das Mädchen) und Infinitive als Nomen (das Lernen). Im Plural haben ALLE Nomen den Artikel „die“!',
      ],
      narrationDe: [
        'Lerne jedes neue Nomen immer direkt mit seinem Artikel und dem Plural.',
        'Endungen wie ung, heit, keit und ion sind immer feminin und haben den Artikel die.',
        'Wörter auf chen und lein sind immer neutral und haben das. Und im Plural benutzen alle Nomen immer den Artikel die!',
      ],
      explanationAr:
        'القاعدة الأساسية: احفظ كل اسم جديد مع أداته وصيغة جمعه معاً. الكلمات المنتهية بـ (ung / heit / keit / ion) دائماً مؤنثة (die)، والكلمات المنتهية بـ (chen / lein) دائماً محايدة (das). والأجمل من ذلك: في حالة الجمع تأخذ جميع الأسماء في الألمانية الأداة «die» بدون استثناء!',
    },
    examples: {
      headingDe: '4 Merk-Beispiele für Artikel & Plural',
      sentences: [
        {
          id: 'a1-art-1',
          prefixDe: 'Im Kurs erklärt ',
          highlightDe: 'der Lehrer',
          suffixDe: ' die neuen Wörter – viele Lehrer helfen gern.',
          fullDe: 'Im Kurs erklärt der Lehrer die neuen Wörter – viele Lehrer helfen gern.',
          highlightColor: 'sky',
          noteDe: 'der Lehrer -> die Lehrer (Maskulin -er)',
          ar: 'في الدورة يشرح المعلم الكلمات الجديدة – الكثير من المعلمين يساعدون بكل سرور.',
        },
        {
          id: 'a1-art-2',
          prefixDe: 'Meine Familie sucht ',
          highlightDe: 'die Wohnung',
          suffixDe: ' – in Berlin sind die Wohnungen teuer.',
          fullDe: 'Meine Familie sucht die Wohnung – in Berlin sind die Wohnungen teuer.',
          highlightColor: 'rose',
          noteDe: 'die Wohnung -> die Wohnungen (-ung immer feminin + -en)',
          ar: 'عائلتي تبحث عن الشقة – في برلين الشقق غالية الثمن.',
        },
        {
          id: 'a1-art-3',
          prefixDe: 'Hier steht ',
          highlightDe: 'das Brötchen',
          suffixDe: ' – zum Frühstück essen wir zwei Brötchen.',
          fullDe: 'Hier steht das Brötchen – zum Frühstück essen wir zwei Brötchen.',
          highlightColor: 'emerald',
          noteDe: 'das Brötchen -> die Brötchen (-chen immer das)',
          ar: 'هنا قطعة الخبز الصغيرة – على الإفطار نأكل قطعتين من الخبز.',
        },
        {
          id: 'a1-art-4',
          prefixDe: 'Auf dem Tisch liegen ',
          highlightDe: 'die Bücher',
          suffixDe: ' für die Deutschprüfung.',
          fullDe: 'Auf dem Tisch liegen die Bücher für die Deutschprüfung.',
          highlightColor: 'gold',
          noteDe: 'das Buch -> die Bücher (Plural immer „die“)',
          ar: 'على الطاولة توجد الكتب الخاصة بامتحان اللغة الألمانية.',
        },
      ],
      explanationAr:
        'تأمل الألوان الأربعة في الأمثلة: الأزرق للمذكر (der Lehrer)، الوردي للمؤنث (die Wohnung)، الأخضر للمحايد (das Brötchen)، والذهبي للجمع (die Bücher). لاحظ كيف أن نهاية «-ung» حسمت الأداة «die» ونهاية «-chen» حسمت الأداة «das».',
    },
    examTip: {
      examBadgeDe: 'Goethe & telc A1 · Wortschatz & Schreiben',
      tipTitleDe: 'Prüfungs-Tipp: Farbsystem beim Vokabellernen nutzen!',
      tipBodyDe:
        'Markiere neue Wörter beim Lernen immer farbig (Blau = der, Rot = die, Grün = das). Im A1-Brief und im mündlichen Teil achtet der Prüfer besonders auf korrekte Artikel bei Alltagsnomen wie „die Prüfung“, „der Termin“ und „das Zimmer“.',
      mistakeDe: 'Falsch: Ich habe ein Prüfung. Die Kind spielt.',
      correctDe: 'Richtig: Ich habe eine Prüfung. Das Kind spielt.',
      narrationDe: [
        'Prüfungs-Tipp von Prof. Khalid für Niveau A1:',
        'Prüfung endet auf ung, deshalb heißt es immer die Prüfung und eine Prüfung.',
        'Lerne alle wichtigen Alltagswörter mit Farben: Blau für der, Rot für die und Grün für das!',
      ],
      explanationAr:
        'نصيحة ذهبية من الأستاذ خالد: اعتمد نظام الألوان عند حفظ المفردات (أزرق لـ der، أحمر لـ die، أخضر لـ das). تذكر أن كلمة «Prüfung» تنتهي بـ «ung» لذلك هي دائماً مؤنثة (die Prüfung / eine Prüfung).',
    },
    quiz: {
      questionDe: 'Welcher Artikel passt immer zu Wörtern mit der Endung „-ung“ (z. B. Wohnung, Zeitung, Prüfung)?',
      questionAr: 'أي أداة تعريف تناسب دائماً الكلمات التي تنتهي بـ «-ung» مثل (Wohnung, Zeitung, Prüfung)؟',
      options: ['der (maskulin)', 'die (feminin)', 'das (neutrum)'],
      correctIndex: 1,
      explanationDe:
        'Richtig! 100 % aller deutschen Nomen auf „-ung“ sind feminin („die“) und bilden den Plural auf „-en“ (die Prüfungen).',
      explanationAr:
        'إجابة صحيحة 100%! جميع الأسماء الألمانية المنتهية بـ «-ung» مؤنثة وتأخذ الأداة «die»، ويُصاغ جمعها بإضافة «-en».',
    },
  },

  // 3. [A2] Nebensätze mit „weil“, „dass“ und „wenn“
  {
    id: 'starter-a2-nebensaetze-weil-dass',
    level: 'A2',
    titleDe: 'Nebensätze mit „weil“, „dass“ und „wenn“',
    titleAr: 'الجمل الفرعية مع «weil» و «dass» و «wenn»',
    subtitleDe: 'Warum das Verb ans Ende wandert – mit Komma-Regel und klaren A2-Beispielen',
    subtitleAr: 'لماذا ينتقل الفعل إلى نهاية الجملة؟ مع قاعدة الفاصلة وأمثلة واضحة للمستوى A2',
    durationLabel: '02:00',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Nebensätze mit „weil“, „dass“ und „wenn“',
      taglineDe: 'Die wichtigste Satzstruktur auf Niveau A2 sicher meistern',
      narrationDe: [
        'Hallo und herzlich willkommen zur A2 Video-Lektion bei GoGermany!',
        'Heute klären wir die wichtigste Grammatikregel auf Niveau A2: Nebensätze mit weil, dass und wenn.',
      ],
      explanationAr:
        'أهلاً بك في درس الفيديو للمستوى A2! اليوم سنتقن واحدة من أهم قواعد اللغة الألمانية وأكثرها استخداماً في الحياة اليومية والامتحانات: الجمل الفرعية باستخدام «weil» (لأن)، و «dass» (أنّ)، و «wenn» (عندما / إذا).',
    },
    grammar: {
      headingDe: 'Die Verb-Ende-Regel nach „weil“, „dass“ und „wenn“',
      formulaDe: 'Hauptsatz , + weil / dass / wenn + Subjekt + ... + konjugiertes Verb (ENDE)',
      rulePointsDe: [
        '„weil“ nennt einen Grund, „dass“ leitet eine Meinung/Info ein, „wenn“ nennt eine Bedingung oder Zeit.',
        'Vor „weil“, „dass“ und „wenn“ steht immer ein Komma – und das konjugierte Verb steht ganz am Ende!',
        'Startet der Satz mit „Wenn ...“, gilt: Verb, Verb! (Wenn ich Zeit habe, lerne ich Deutsch.)',
      ],
      narrationDe: [
        'Nach den Konjunktionen weil, dass und wenn wandert das konjugierte Verb ganz ans Ende des Satzes.',
        'Vergiss beim Schreiben niemals das Komma vor weil, dass und wenn.',
        'Wenn du den Satz mit Wenn beginnst, steht das Verb des Hauptsatzes direkt nach dem Komma.',
      ],
      explanationAr:
        'عند استخدام أدوات الربط «weil» أو «dass» أو «wenn»، نضع فاصلة (,) وينتقل الفعل المصرف إلى نهاية الجملة الفرعية تماماً. وإذا بدأنا الجملة بـ «Wenn»، تأتي قاعدة «فعل، فعل» مباشرة حول الفاصلة: (Wenn ich Zeit habe, lerne ich Deutsch).',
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
          prefixDe: 'Ich finde es super, ',
          highlightDe: 'dass du pünktlich zum Kurs kommst',
          suffixDe: '.',
          fullDe: 'Ich finde es super, dass du pünktlich zum Kurs kommst.',
          highlightColor: 'sky',
          noteDe: 'Meinung + Komma + dass ... kommst',
          ar: 'أرى أنه من الرائع أنك تأتي إلى الدورة في الوقت المحدد.',
        },
        {
          id: 'a2-ex-3',
          prefixDe: 'Wir machen einen Ausflug, ',
          highlightDe: 'wenn das Wetter am Sonntag schön ist',
          suffixDe: '.',
          fullDe: 'Wir machen einen Ausflug, wenn das Wetter am Sonntag schön ist.',
          highlightColor: 'emerald',
          noteDe: 'Bedingung mit „wenn“ + Verb am Ende',
          ar: 'سنقوم برحلة، إذا كان الطقس جميلاً يوم الأحد.',
        },
        {
          id: 'a2-ex-4',
          prefixDe: 'Wenn ich die Prüfung bestehe, ',
          highlightDe: 'feiere ich mit meiner Familie',
          suffixDe: '.',
          fullDe: 'Wenn ich die Prüfung bestehe, feiere ich mit meiner Familie.',
          highlightColor: 'rose',
          noteDe: 'Verb-Verb-Regel am Komma: bestehe, feiere',
          ar: 'عندما أنجح في الامتحان، سأحتفل مع عائلتي.',
        },
      ],
      explanationAr:
        'تأمل الأجزاء الملونة في الجمل الأربع أعلاه: بعد «weil» و «dass» و «wenn» يذهب الفعل المصرف إلى آخر الجملة. وفي الجملة الرابعة التي تبدأ بـ «Wenn»، جاء الفعلان متجاورين حول الفاصلة (bestehe, feiere).',
    },
    examTip: {
      examBadgeDe: 'Goethe & telc A2 · Schreiben & Sprechen',
      tipTitleDe: 'Prüfungs-Tipp: „denn“ vs. „weil“ nicht verwechseln!',
      tipBodyDe:
        'In A2-E-Mails und im mündlichen Teil geben Nebensätze mit „weil“, „dass“ und „wenn“ sofort Pluspunkte. Achtung: Nach „denn“ bleibt das Verb auf Position 2, nach „weil“ steht es am Ende!',
      mistakeDe: 'Falsch: Ich komme nicht, weil ich habe keine Zeit.',
      correctDe: 'Richtig: Ich komme nicht, weil ich keine Zeit habe.',
      narrationDe: [
        'Achtung in der A2-Prüfung! Viele Lernende sagen: weil ich habe keine Zeit. Das ist leider falsch.',
        'Richtig heißt es: Ich komme nicht, weil ich keine Zeit habe.',
        'Benutze in jeder Prüfungs-E-Mail mindestens einen weil-, dass- oder wenn-Satz!',
      ],
      explanationAr:
        'تنبيه مهم لامتحان A2: لا تضع الفعل في الموقع الثاني بعد «weil» أبداً! الصحيح هو «weil ich keine Zeit habe». استخدام جمل فرعية بـ «weil» و «dass» و «wenn» يمنحك نقاطاً ممتازة في معيار القواعد.',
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
        'إجابة صحيحة تماماً! في زمن الماضي التام داخل الجملة الفرعية، يأتي الفعل المساعد المصرف «hat» في النهاية تماماً بعد «bestanden».',
    },
  },

  // 4. [A2] Perfekt mit „haben“ und „sein“
  {
    id: 'starter-a2-perfekt-haben-sein',
    level: 'A2',
    titleDe: 'Perfekt mit „haben“ und „sein“',
    titleAr: 'زمن الماضي التام (Perfekt) مع «haben» و «sein»',
    subtitleDe: 'Wann benutzt man „haben“, wann „sein“? Plus Satzklammer & Partizip II sicher anwenden',
    subtitleAr: 'متى نستخدم «haben» ومتى نستخدم «sein»؟ مع تكوين التصريف الثالث (Partizip II) بسهولة',
    durationLabel: '02:05',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Perfekt mit „haben“ und „sein“',
      taglineDe: 'Sicher über die Vergangenheit sprechen – auf Niveau A2 unverzichtbar',
      narrationDe: [
        'Herzlich willkommen zur A2-Lektion über das Perfekt mit haben und sein!',
        'Im gesprochenen Deutsch benutzen wir für die Vergangenheit fast immer das Perfekt.',
      ],
      explanationAr:
        'مرحباً بك في درس زمن الماضي التام (Perfekt)! في اللغة الألمانية المحكية نستخدم هذا الزمن دائماً للحديث عن أمس، عطلة نهاية الأسبوع، أو التجارب السابقة. اليوم سنتعلم متى نختار الفعل المساعد «haben» ومتى نختار «sein».',
    },
    grammar: {
      headingDe: 'Die Perfekt-Satzklammer: Hilfsverb (Pos. 2) + Partizip II (Ende)',
      formulaDe: 'Subjekt + haben / sein (Position 2) + ... + Partizip II (Satzende)',
      rulePointsDe: [
        '„sein“ bei Ortswechsel (gehen, fahren, fliegen, kommen) und Zustandswechsel (aufwachen, einschlafen) + sein, bleiben, passieren.',
        '„haben“ bei fast allen anderen Verben (lernen, arbeiten, essen, kaufen, schreiben) und allen reflexiven Verben.',
        'Regelmäßiges Partizip II: ge + Stamm + t (gelernt, gemacht). Verben auf -ieren haben KEIN ge- (studiert, telefoniert)!',
      ],
      narrationDe: [
        'Im Perfekt bilden haben oder sein auf Position 2 und das Partizip 2 am Satzende eine feste Satzklammer.',
        'Wir benutzen sein bei Bewegung von A nach B wie gehen, fahren und fliegen sowie bei bleiben und passieren.',
        'Alle anderen Verben benutzen haben. Und merk dir: Verben auf ieren bekommen niemals ein ge!',
      ],
      explanationAr:
        'يتكون الماضي التام من فعل مساعد في الموقع الثاني (haben أو sein) وتصريف ثالث (Partizip II) في نهاية الجملة. نستخدم «sein» مع أفعال الحركة والانتقال من مكان لآخر (gehen / fahren / fliegen / kommen) وتغير الحالة (aufwachen) بالإضافة إلى (sein / bleiben / passieren). أما باقي الأفعال فتأخذ «haben». وتذكر: الأفعال المنتهية بـ «-ieren» لا تأخذ البادئة «ge-» أبداً!',
    },
    examples: {
      headingDe: '4 klare Perfekt-Sätze im Alltag',
      sentences: [
        {
          id: 'a2-perf-1',
          prefixDe: 'Gestern ',
          highlightDe: 'habe ich zwei Stunden Deutsch gelernt',
          suffixDe: '.',
          fullDe: 'Gestern habe ich zwei Stunden Deutsch gelernt.',
          highlightColor: 'gold',
          noteDe: 'haben + gelernt (kein Ortswechsel)',
          ar: 'أمس درست اللغة الألمانية لمدة ساعتين.',
        },
        {
          id: 'a2-perf-2',
          prefixDe: 'Am Samstag ',
          highlightDe: 'sind wir mit dem Zug nach Köln gefahren',
          suffixDe: '.',
          fullDe: 'Am Samstag sind wir mit dem Zug nach Köln gefahren.',
          highlightColor: 'emerald',
          noteDe: 'sein + gefahren (Ortswechsel A -> B)',
          ar: 'يوم السبت سافرنا بالقطار إلى مدينة كولونيا.',
        },
        {
          id: 'a2-perf-3',
          prefixDe: 'Mein Bruder ',
          highlightDe: 'hat in Rabat Informatik studiert',
          suffixDe: '.',
          fullDe: 'Mein Bruder hat in Rabat Informatik studiert.',
          highlightColor: 'sky',
          noteDe: 'studiert (ohne „ge-“ wegen -ieren!)',
          ar: 'درس أخي علوم الحاسوب في الرباط.',
        },
        {
          id: 'a2-perf-4',
          prefixDe: 'Letzte Woche ',
          highlightDe: 'bin ich zwei Tage zu Hause geblieben',
          suffixDe: '.',
          fullDe: 'Letzte Woche bin ich zwei Tage zu Hause geblieben.',
          highlightColor: 'rose',
          noteDe: 'Ausnahme: „bleiben“ immer mit „sein“!',
          ar: 'الأسبوع الماضي بقيت يومين في المنزل.',
        },
      ],
      explanationAr:
        'انظر إلى القوس اللغوي (Satzklammer) في الأمثلة الأربعة: الفعل المساعد في المركز الثاني والتصريف الثالث في آخر الجملة. انتبه خصوصاً للمثال الثالث (studiert بدون ge-) وللمثال الرابع حيث يأخذ الفعل «bleiben» دائماً الفعل المساعد «sein».',
    },
    examTip: {
      examBadgeDe: 'Goethe & telc A2 · Erzählen über die Vergangenheit',
      tipTitleDe: 'Prüfungs-Tipp: „bleiben“ & „-ieren“-Verben sind echte Klassiker!',
      tipBodyDe:
        'In A2-Aufgaben wie „Was haben Sie am Wochenende gemacht?“ prüfen die Bewerter genau, ob du „sein“ bei Bewegungsverben nutzt und Verben wie „studiert“, „organisiert“ oder „eingekauft“ korrekt bildest.',
      mistakeDe: 'Falsch: Ich habe nach Berlin gefahren. Ich habe gestudiert.',
      correctDe: 'Richtig: Ich bin nach Berlin gefahren. Ich habe studiert.',
      narrationDe: [
        'Wichtiger A2-Prüfungs-Tipp:',
        'Sag niemals ich habe gefahren oder ich habe gestudiert.',
        'Richtig heißt es: Ich bin nach Berlin gefahren, und: Ich habe studiert!',
      ],
      explanationAr:
        'نصيحة مهمة لامتحان A2: من أشهر الأخطاء التي تخصم عليها النقاط قول «ich habe gefahren» أو «ich habe gestudiert». الصحيح دائماً: «ich bin gefahren» (لأنه انتقال من مكان لآخر) و «ich habe studiert» (بدون ge-).',
    },
    quiz: {
      questionDe: 'Welcher Perfekt-Satz ist komplett richtig?',
      questionAr: 'أي جملة في زمن الماضي التام (Perfekt) صحيحة تماماً؟',
      options: [
        'Ich habe gestern früh nach Hause gegangen.',
        'Ich bin gestern früh nach Hause gegangen.',
        'Ich bin gestern früh nach Hause gegeht.',
      ],
      correctIndex: 1,
      explanationDe:
        'Super! „gehen“ ist ein Bewegungsverb (Ortswechsel) -> Hilfsverb „sein“, und das unregelmäßige Partizip II heißt „gegangen“.',
      explanationAr:
        'رائع! الفعل «gehen» يدل على حركة وانتقال لذلك يأخذ «sein»، وتصريفه الثالث الشاذ هو «gegangen».',
    },
  },

  // 5. [B1] Verben mit Präpositionen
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
      taglineDe: 'sich interessieren für · warten auf · denken an · sich freuen auf',
      narrationDe: [
        'Willkommen zur B1-Lektion im GoGermany Video-Lernstudio!',
        'Heute trainieren wir die wichtigsten Verben mit festen Präpositionen: sich interessieren für, warten auf und denken an.',
      ],
      explanationAr:
        'مرحباً بك في درس المستوى B1! تعتبر الأفعال المقترنة بحروف جر ثابتة من أهم مفاتيح الطلاقة في اللغة الألمانية ومن الأسئلة الأساسية في امتحانات Goethe و telc B1. اليوم نركز على أشهرها وكيفية تحديد الحالة الإعرابية بعدها بدقة.',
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
        'القاعدة الذهبية في المستوى B1: لا تحفظ الفعل وحده، بل احفظه دائماً كحزمة ثلاثية (الفعل + حرف الجر + الحالة الإعرابية). الأفعال الثلاثة هنا تتطلب جميعها حالة النصب (Akkusativ). للسؤال عن الأشياء نستخدم (Wofür / Worauf / Woran)، وللأشخاص نستخدم (Auf wen / An wen).',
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
        'لاحظ في الأمثلة الثلاثة الأولى تغيّر الأداة إلى حالة النصب (Akkusativ): «den Termin» و «deinen Reisepass». وفي المثال الرابع استخدمنا الظرف الضميري «darauf» للربط مع الجملة المصدرية، وهو تعبير احترافي يمنحك نقاطاً عالية في B1.',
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
        'نصيحة ذهبية لامتحان telc B1: لا تترجم حروف الجر حرفياً من الفرنسية أو الإنجليزية أو العربية! الخطأ الأكثر شيوعاً هو قول «warten für» بدلاً من «warten auf»، أو نسيان تحويل «der» إلى «den».',
    },
    quiz: {
      questionDe: 'Wähle die richtige Ergänzung: „Mein Bruder wartet gespannt ___ ___ Antwort der Firma.“',
      questionAr: 'اختر التكملة الصحيحة: «Mein Bruder wartet gespannt ___ ___ Antwort der Firma.»',
      options: ['für die', 'auf die', 'auf der'],
      correctIndex: 1,
      explanationDe:
        'Sehr stark! „warten auf“ steht immer mit Akkusativ, und „die Antwort“ bleibt im Akkusativ „die Antwort“.',
      explanationAr:
        'أحسنت! الفعل «warten» يأخذ دائماً حرف الجر «auf» مع حالة النصب (Akkusativ)، وكلمة «die Antwort» تبقى «die» في حالة النصب.',
    },
  },

  // 6. [B1] telc / Goethe B1 – Brief schreiben & Redemittel
  {
    id: 'starter-b1-brief-schreiben',
    level: 'B1',
    titleDe: 'telc / Goethe B1 – Brief schreiben & Redemittel',
    titleAr: 'كتابة الرسالة في امتحان telc و Goethe B1 وأهم التراكيب الجاهزة',
    subtitleDe: 'Perfekter Aufbau in 5 Teilen: Anrede, Einleitung, alle 4 Leitpunkte, Schluss & Gruß',
    subtitleAr: 'الهيكل المثالي للرسالة في 5 خطوات: التحية، المقدمة، تغطية النقاط الأربع، الخاتمة والتوقيع',
    durationLabel: '02:20',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'telc / Goethe B1 – Brief schreiben',
      taglineDe: 'Mit diesen Redemitteln holst du volle Punktzahl im Prüfungsteil Schreiben',
      narrationDe: [
        'Willkommen zur B1-Schreibwerkstatt mit Prof. Khalid!',
        'Heute lernst du den perfekten Aufbau und die stärksten Redemittel für den telc und Goethe B1 Brief.',
      ],
      explanationAr:
        'أهلاً بك في ورشة الكتابة لمستوى B1 مع الأستاذ خالد! جزء الكتابة (Schreiben) في امتحانات telc و Goethe B1 مضمون النجاح تماماً إذا التزمت بالهيكل الصحيح، غطيت جميع النقاط المطلوبة، واستخدمت تراكيب جاهزة صحيحة للمقدمة والربط والخاتمة.',
    },
    grammar: {
      headingDe: 'Der 5-Schritte-Bauplan für jeden B1-Brief',
      formulaDe: 'Anrede (Komma!) -> Einleitung -> Leitpunkte 1–4 mit Konnektoren -> Schluss -> Gruß',
      rulePointsDe: [
        'Nach der Anrede steht ein Komma, und das erste Wort der neuen Zeile beginnt KLEIN (Lieber Sami, vielen Dank ...).',
        'Halbformell/Formell (Sie): „Sehr geehrte Frau Müller,“ / „Mit freundlichen Grüßen“.',
        'Informell (du): „Liebe Sara,“ / „Lieber Karim,“ / „Viele Grüße“ – niemals Sie und du mischen!',
      ],
      narrationDe: [
        'Merke dir zuerst die wichtigste Formregel beim deutschen Brief: Nach der Anrede steht ein Komma, und der erste Satz danach beginnt klein.',
        'Verbinde alle vier Leitpunkte mit guten B1-Konnektoren wie deshalb, außerdem, obwohl und weil.',
        'Prüfe ganz am Ende noch einmal: Hast du du und Sie sauber getrennt und alle vier Punkte beantwortet?',
      ],
      explanationAr:
        'قاعدة ذهبية لكتابة الرسالة الألمانية: بعد التحية نضع فاصلة (,) وتبدأ الكلمة الأولى في السطر الجديد بحرف صغير (إلا إذا كانت اسماً أو ضمير الاحترام Sie). لا تخلط أبداً بين الصيغة الرسمية (Sie) وغير الرسمية (du)، وتأكد من ربط جميع النقاط الأربع بروابط B1 مثل (deshalb / außerdem / obwohl).',
    },
    examples: {
      headingDe: '4 goldene B1-Redemittel für volle Punktzahl',
      sentences: [
        {
          id: 'b1-brief-1',
          prefixDe: 'Vielen Dank für deine nette E-Mail – ',
          highlightDe: 'ich habe mich riesig darüber gefreut',
          suffixDe: '!',
          fullDe: 'Vielen Dank für deine nette E-Mail – ich habe mich riesig darüber gefreut!',
          highlightColor: 'gold',
          noteDe: 'Perfekte Einleitung (informell)',
          ar: 'شكراً جزيلاً على رسالتك اللطيفة – لقد سعدت بها كثيراً!',
        },
        {
          id: 'b1-brief-2',
          prefixDe: 'Leider kann ich am Freitag nicht kommen, ',
          highlightDe: 'weil ich einen wichtigen Arzttermin habe',
          suffixDe: '.',
          fullDe: 'Leider kann ich am Freitag nicht kommen, weil ich einen wichtigen Arzttermin habe.',
          highlightColor: 'emerald',
          noteDe: 'Höfliche Absage + Nebensatz mit „weil“',
          ar: 'للأسف لا أستطيع الحضور يوم الجمعة، لأن لدي موعداً مهماً عند الطبيب.',
        },
        {
          id: 'b1-brief-3',
          prefixDe: 'Deshalb möchte ich dir vorschlagen, ',
          highlightDe: 'dass wir uns stattdessen am Samstag treffen',
          suffixDe: '.',
          fullDe: 'Deshalb möchte ich dir vorschlagen, dass wir uns stattdessen am Samstag treffen.',
          highlightColor: 'sky',
          noteDe: 'Konstruktiver Gegenvorschlag (B1-Niveau!)',
          ar: 'لذلك أود أن أقترح عليك أن نلتقي بدلاً من ذلك يوم السبت.',
        },
        {
          id: 'b1-brief-4',
          prefixDe: 'Über eine baldige Rückmeldung ',
          highlightDe: 'würde ich mich sehr freuen',
          suffixDe: '. Mit freundlichen Grüßen',
          fullDe: 'Über eine baldige Rückmeldung würde ich mich sehr freuen. Mit freundlichen Grüßen',
          highlightColor: 'rose',
          noteDe: 'Top-Schlusssatz (formell / halbformell)',
          ar: 'سأكون سعيداً جداً بتلقي ردكم القريب. مع أطيب التحيات.',
        },
      ],
      explanationAr:
        'احفظ هذه الجمل الأربع كقوالب ذهبية جاهزة: الجملة الأولى للمقدمة الودية، الثانية للاعتذار مع ذكر السبب بـ «weil»، الثالثة لتقديم اقتراح بديل بـ «deshalb + dass»، والرابعة للخاتمة الرسمية الراقية.',
    },
    examTip: {
      examBadgeDe: 'telc B1 & Goethe B1 · Schreiben (30 Min.)',
      tipTitleDe: 'Prüfungs-Tipp: Alle 4 Leitpunkte abhaken & 5 Minuten Korrekturlesen!',
      tipBodyDe:
        'Bei telc B1 musst du alle 4 vorgegebenen Leitpunkte behandeln – fehlt ein einziger Punkt, verlierst du direkt wertvolle Punkte in der Aufgabenbewältigung. Plane 5 Minuten am Ende für Verb-Positionen und Artikel ein.',
      mistakeDe: 'Falsch: Liebe Frau Weber, ich freue mich auf deine Antwort.',
      correctDe: 'Richtig: Sehr geehrte Frau Weber, ich freue mich auf Ihre Antwort.',
      narrationDe: [
        'Wichtiger B1-Schreib-Tipp von Prof. Khalid:',
        'Hake auf dem Aufgabenblatt jeden der vier Leitpunkte erst ab, wenn du mindestens zwei Sätze dazu geschrieben hast.',
        'Und mische niemals Frau Weber mit deine Antwort – bei Frau und Herr benutzen wir immer Sie und Ihre!',
      ],
      explanationAr:
        'نصيحة حاسمة للنجاح في كتابة B1: ضع علامة صح أمام كل نقطة من النقاط الأربع فقط بعد أن تكتب عنها جملتين على الأقل، واترك آخر 5 دقائق لمراجعة مواقع الأفعال والتأكد من عدم خلط صيغة الاحترام (Sie/Ihre) مع الصيغة الودية (du/deine).',
    },
    quiz: {
      questionDe: 'Wie beginnt der erste Satz nach der Anrede „Lieber Karim,“ im deutschen Brief korrekt?',
      questionAr: 'كيف تبدأ الجملة الأولى بعد التحية «Lieber Karim,» في الرسالة الألمانية بالشكل الصحيح؟',
      options: [
        'Vielen Dank für deine Einladung!',
        'vielen Dank für deine Einladung!',
        'VIELEN Dank für deine Einladung!',
      ],
      correctIndex: 1,
      explanationDe:
        'Exakt! Nach dem Komma in der Anrede wird das erste Wort kleingeschrieben (außer Nomen oder „Sie“).',
      explanationAr:
        'صحيح تماماً! بعد الفاصلة في سطر التحية نبدأ السطر الجديد بحرف صغير (vielen)، ما لم تكن الكلمة الأولى اسماً أو ضمير الاحترام «Sie».',
    },
  },

  // 7. [B2] Konjunktiv II – Höfliche Bitten & Wünsche
  {
    id: 'starter-b2-konjunktiv-2',
    level: 'B2',
    titleDe: 'Konjunktiv II – Höfliche Bitten & Wünsche',
    titleAr: 'صيغة التمني والطلب المهذب (Konjunktiv II) في المستوى B2',
    subtitleDe: 'würde, hätte, wäre, könnte & „Wenn ich ... hätte, würde ich ...“ professionell nutzen',
    subtitleAr: 'استخدام (würde / hätte / wäre / könnte) لصياغة الطلبات الراقية والأمنيات والجمل الشرطية في B2',
    durationLabel: '02:20',
    source: 'starter',
    published: true,
    intro: {
      headlineDe: 'Konjunktiv II – Höfliche Bitten & Wünsche',
      taglineDe: 'Stilsicher, höflich und souverän kommunizieren auf Niveau B2',
      narrationDe: [
        'Herzlich willkommen zur B2-Grammatik-Lektion über den Konjunktiv 2!',
        'Auf Niveau B2 macht der Konjunktiv 2 deine Sprache sofort höflicher, professioneller und diplomatischer.',
      ],
      explanationAr:
        'مرحباً بك في درس المستوى B2 حول صيغة «Konjunktiv II»! هذه الصيغة هي سر اللباقة والاحترافية في ألمانيا، سواء عند التحدث مع المدير، أو كتابة بريد رسمي، أو التعبير عن أمنية وافتراض غير واقعي.',
    },
    grammar: {
      headingDe: 'Bildung & Einsatz des Konjunktiv II auf B2-Niveau',
      formulaDe: 'hätte · wäre · könnte · sollte · müsste | würde + Infinitiv (am Satzende)',
      rulePointsDe: [
        'Für haben, sein und Modalverben nutzen wir IMMER die direkte Form: hätte, wäre, könnte, dürfte, sollte, müsste.',
        'Für fast alle anderen Verben nutzen wir „würde + Infinitiv“ (Ich würde gern einen Termin vereinbaren).',
        'Irrealer Wunsch mit „wenn“: Wenn ich mehr Zeit hätte, würde ich noch öfter üben.',
      ],
      narrationDe: [
        'Verwende bei haben, sein und den Modalverben immer die direkten Formen: hätte, wäre, könnte und sollte.',
        'Sag niemals würde haben oder würde sein – das klingt unnatürlich.',
        'Bei allen anderen Verben benutzt du elegant würde plus Infinitiv am Ende des Satzes!',
      ],
      explanationAr:
        'القاعدة الأساسية في مستوى B2: مع الأفعال (haben / sein) والأفعال المساعدة نستخدم الصيغ المباشرة دائماً (hätte / wäre / könnte / sollte / müsste) ولا نقول أبداً «würde haben». أما مع باقي الأفعال فنستخدم «würde + المصدر في نهاية الجملة».',
    },
    examples: {
      headingDe: '4 elegante B2-Sätze im Konjunktiv II',
      sentences: [
        {
          id: 'b2-k2-1',
          prefixDe: 'Entschuldigung, ',
          highlightDe: 'könnten Sie mir bitte weiterhelfen',
          suffixDe: '?',
          fullDe: 'Entschuldigung, könnten Sie mir bitte weiterhelfen?',
          highlightColor: 'gold',
          noteDe: 'Sehr höfliche Bitte mit „könnten“',
          ar: 'عذراً، هل يمكنك من فضلك مساعدتي؟',
        },
        {
          id: 'b2-k2-2',
          prefixDe: 'Ich ',
          highlightDe: 'hätte noch eine kurze Rückfrage',
          suffixDe: ' zu den Arbeitszeiten.',
          fullDe: 'Ich hätte noch eine kurze Rückfrage zu den Arbeitszeiten.',
          highlightColor: 'emerald',
          noteDe: 'Direkte Form „hätte“ statt „würde haben“',
          ar: 'لدي استفسار قصير آخر بخصوص أوقات العمل.',
        },
        {
          id: 'b2-k2-3',
          prefixDe: 'Wenn ich die B2-Prüfung schon bestanden ',
          highlightDe: 'hätte, wäre ich unglaublich stolz',
          suffixDe: '.',
          fullDe: 'Wenn ich die B2-Prüfung schon bestanden hätte, wäre ich unglaublich stolz.',
          highlightColor: 'sky',
          noteDe: 'Irrealer Bedingungssatz (Konjunktiv II)',
          ar: 'لو كنت قد اجتزت امتحان B2 بالفعل، لكنت فخوراً للغاية.',
        },
        {
          id: 'b2-k2-4',
          prefixDe: 'An Ihrer Stelle ',
          highlightDe: 'würde ich den Vertrag sorgfältig prüfen',
          suffixDe: '.',
          fullDe: 'An Ihrer Stelle würde ich den Vertrag sorgfältig prüfen.',
          highlightColor: 'rose',
          noteDe: 'Höflicher Ratschlag für B2 Sprechen & Schreiben',
          ar: 'لو كنت مكانك، لقمت بمراجعة العقد بعناية.',
        },
      ],
      explanationAr:
        'هذه الجمل الأربع تمنحك أسلوباً راقياً جداً في المحادثة والكتابة: «könnten Sie» للطلب المهذب، «ich hätte eine Rückfrage» في المقابلات، و «An Ihrer Stelle würde ich ...» لتقديم نصيحة دبلوماسية في الجزء الشفوي لامتحان B2.',
    },
    examTip: {
      examBadgeDe: 'Goethe & telc B2 · Beschwerde, Bitte & Diskussion',
      tipTitleDe: 'Prüfungs-Tipp: Konjunktiv II entschärft jede Beschwerde!',
      tipBodyDe:
        'In der B2-Beschwerde-E-Mail und in der mündlichen Diskussion erwarten Prüfer einen diplomatischen Ton. Statt „Sie müssen das Geld zurückgeben“ schreibe: „Ich wäre Ihnen sehr dankbar, wenn Sie mir den Betrag erstatten könnten.“',
      mistakeDe: 'Falsch: Wenn ich reich wäre, ich würde kaufen ein Haus.',
      correctDe: 'Richtig: Wenn ich reich wäre, würde ich ein Haus kaufen.',
      narrationDe: [
        'B2-Prüfungs-Tipp von Prof. Khalid:',
        'In jeder Beschwerde-E-Mail bringt der Satz Ich wäre Ihnen sehr dankbar, wenn Sie ... sofort Top-Punkte für Stil und Höflichkeit.',
        'Achte nach dem Komma im Wenn-Satz immer auf die Verb-Verb-Regel: wäre, würde ich!',
      ],
      explanationAr:
        'نصيحة ذهبية لامتحان B2: في رسائل الشكوى والمناقشات، استخدام أسلوب مهذب بـ Konjunktiv II مثل «Ich wäre Ihnen sehr dankbar, wenn Sie ...» يرفع تقييمك في الأسلوب فوراً، وتذكر دائماً وضع الفعل مباشرة بعد الفاصلة في جمل «Wenn».',
    },
    quiz: {
      questionDe: 'Welche höfliche Formulierung ist auf Niveau B2 stilistisch am besten?',
      questionAr: 'أي صياغة مهذبة هي الأفضل أسلوبياً وقواعدياً في المستوى B2؟',
      options: [
        'Ich würde gern noch eine Frage haben.',
        'Ich hätte gern noch eine Frage zu Ihrem Angebot.',
        'Ich habe müssen eine Frage fragen.',
      ],
      correctIndex: 1,
      explanationDe:
        'Perfekt! Bei „haben“ nutzt man im Konjunktiv II immer die direkte Form „hätte“, niemals „würde haben“.',
      explanationAr:
        'ممتاز! مع الفعل «haben» نستخدم دائماً الصيغة المباشرة «hätte» في Konjunktiv II ولا نستخدم «würde haben».',
    },
  },

  // 8. [B2] Vorstellungsgespräch für Ausbildung & Arbeit in Deutschland
  {
    id: 'starter-b2-vorstellungsgespraech-ausbildung-arbeit',
    level: 'B2',
    titleDe: 'Vorstellungsgespräch für Ausbildung & Arbeit in Deutschland',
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
        'في مقابلات العمل الألمانية، يقدّر المحاورون الوضوح والبنية المنطقية أكثر من النصوص المحفوظة. اعتمد قاعدة الخطوات الثلاث: 1) خلفيتك وتجربتك، 2) نقطة قوة محددة مع مثال عملي، 3) القيمة التي ستضيفها للشركة أو المستشفى.',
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
        'هذه الجمل الأربع تغطي أهم أربع لحظات في أي مقابلة ألمانية: لماذا اخترت شركتنا؟ ما هي نقاط قوتك؟ ما هي خبرتك العملية؟ وهل لديك أسئلة لنا؟ تدرّب عليها باستخدام السرعة البطيئة (0.75x) ثم العادية (1.0x).',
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
        'نصيحة مهنية حاسمة من الأستاذ خالد: لا تقل أبداً في المقابلة «ليست لدي أي نقاط ضعف» أو «أحتاج فقط إلى تأشيرة بسرعة». اجعل كل إجابة بين 30 و 45 ثانية، وأظهر شغفاً حقيقياً بالمهنة واستعداداً للعمل الجماعي.',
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
