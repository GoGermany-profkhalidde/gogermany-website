import type { GesamtausgabeChapter } from './lehrbuchGesamtausgabeTypes';

/**
 * GoGermany Lehrbuch Gesamtausgabe — Teil 1:
 * Band 1 (A1 · Kapitel 1–3, kostenlose Leseprobe)
 * Band 2 (A2 · Kapitel 4–6)
 * Band 3 (B1 · Kapitel 7–9)
 */
export const GESAMTAUSGABE_CHAPTERS_PART_1: GesamtausgabeChapter[] = [
  // =========================================================================
  // BAND 1 (A1) — KAPITEL 1
  // =========================================================================
  {
    id: 'gg-kap-01',
    chapterNumber: 1,
    bandNumber: 1,
    level: 'A1',
    title: 'Begrüßung, Vorstellung & Alphabet',
    subtitle: 'Dialog (Fès / Online-Kurs), sein & heißen im Präsens, Personalpronomen & Buchstabieren',
    isFreeSample: true,
    grammarFocus: [
      'sein & heißen im Präsens',
      'Personalpronomen (ich, du, er/sie/es, wir, ihr, sie/Sie)',
      'Deutsches Alphabet & Buchstabieren (Ä, Ö, Ü, ß)',
    ],
    exerciseTypes: ['Lückentexte (sein & heißen)', 'Formular ausfüllen (telc/Goethe A1)', 'Buchstabieren & Zuordnung'],
    examReference: 'telc Deutsch A1 · Goethe-Zertifikat A1: Start Deutsch 1 · ÖSD ZA1',
    introDe:
      'In diesem ersten Kapitel begrüßen Sie Kursteilnehmerinnen und Kursteilnehmer auf Deutsch, stellen sich im Online-Kurs aus Fès vor, buchstabieren Ihren Namen sicher und füllen Ihr erstes A1-Prüfungsformular aus.',
    introAr:
      'في هذا الفصل الأول تتعلم التحية بالألمانية، وتقديم نفسك في الدورة عبر الإنترنت من فاس، وتهجئة اسمك بالحروف الألمانية، وملء أول استمارة امتحان A1 بثقة.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke („du“ vs. „Sie“ & Umlaute)',
    darijaBridgeDe:
      'Im Deutschen unterscheidet man streng zwischen „du“ (Freunde, Familie) und „Sie“ (Prof. Khalid, Behörden, Fremde). Nach „Sie“ steht das Verb immer im Plural auf „-en“ (Sie heißen, Sie sind).',
    darijaBridgeAr:
      'بالدارجة المغربية: «du» غير للصحاب والعائلة (نتا/نتي)، أما «Sie» فهي صيغة الاحترام (حضرتك) مع الأستاذ خالد والإدارة، والفعل معاها كيكون ديما بالـ ‎-en‎ بحال: \u2066Wie heißen Sie?\u2069 و \u2066Woher sind Sie?\u2069',
    learningGoals: [
      'Formell und informell begrüßen und verabschieden (Guten Tag / Hallo / Auf Wiedersehen)',
      'Sich mit „sein“ und „heißen“ korrekt im Präsens vorstellen',
      'Vor- und Nachnamen nach dem deutschen Alphabet buchstabieren',
      'Ein typisches telc/Goethe-A1-Anmeldeformular fehlerfrei ausfüllen',
    ],
    dialogueTitle: 'Dialog: Erster Abend im GoGermany Online-Kurs (Fès ↔ Deutschland)',
    dialogue: [
      {
        speaker: 'Prof. Khalid',
        de: 'Guten Abend und herzlich willkommen im GoGermany Online-Kurs! Ich bin Prof. Khalid. Wie heißen Sie?',
        ar: 'مساء الخير ومرحباً بكم في دورة GoGermany عبر الإنترنت! أنا الأستاذ خالد. ما اسم حضرتك؟',
      },
      {
        speaker: 'Salma',
        de: 'Guten Abend, Prof. Khalid! Ich heiße Salma El Mansouri. Ich komme aus Fès.',
        ar: 'مساء الخير أستاذ خالد! اسمي سلمى المنصوري. أنا من فاس.',
      },
      {
        speaker: 'Prof. Khalid',
        de: 'Freut mich sehr, Salma! Entschuldigung, wie buchstabiert man Ihren Nachnamen?',
        ar: 'تشرفت كثيراً يا سلمى! عفواً، كيف نتهجّى اسمك العائلي؟',
      },
      {
        speaker: 'Salma',
        de: 'Gern: E – L, Pause, M – A – N – S – O – U – R – I.',
        ar: 'بكل سرور: E – L، توقف، M – A – N – S – O – U – R – I.',
      },
      {
        speaker: 'Youssef',
        de: 'Hallo Salma! Ich bin Youssef. Bist du auch neu im A1-Kurs?',
        ar: 'مرحباً سلمى! أنا يوسف. هل أنتِ جديدة أيضاً في دورة A1؟',
      },
      {
        speaker: 'Salma',
        de: 'Ja, ich bin ganz neu hier. Wir sind eine tolle Gruppe!',
        ar: 'نعم، أنا جديدة تماماً هنا. نحن مجموعة رائعة!',
      },
    ],
    vocabulary: [
      {
        term: 'die Begrüßung',
        forms: 'die Begrüßungen',
        ar: 'التحية',
        darija: 'السلام / التحية',
        exampleDe: 'Eine freundliche Begrüßung eröffnet jedes Gespräch.',
      },
      {
        term: 'die Herkunft',
        forms: 'Sg.',
        ar: 'الأصل / الموطن',
        darija: 'الأصل / منين نتا',
        exampleDe: 'Meine Herkunft ist Marokko, genauer gesagt Fès.',
      },
      {
        term: 'der Buchstabe',
        forms: 'die Buchstaben',
        ar: 'الحرف',
        darija: 'الحرف',
        exampleDe: 'Der Buchstabe „Ü“ wird im Deutschen rund gesprochen.',
      },
      {
        term: 'das Gespräch',
        forms: 'die Gespräche',
        ar: 'الحوار / المحادثة',
        darija: 'الهضرة / المحادثة',
        exampleDe: 'Das erste Gespräch im Online-Kurs ist sehr freundlich.',
      },
      {
        term: 'buchstabieren',
        forms: 'er buchstabiert',
        ar: 'يتهجّى',
        darija: 'كيهجّي الحروف',
        exampleDe: 'Können Sie Ihren Familiennamen bitte buchstabieren?',
      },
      {
        term: 'das Formular',
        forms: 'die Formulare',
        ar: 'الاستمارة',
        darija: 'الورقة / الاستمارة',
        exampleDe: 'In der A1-Prüfung füllen Sie ein kurzes Formular aus.',
      },
    ],
    grammarTitle: 'Präsens von „sein“ & „heißen“ + Personalpronomen',
    grammarExplanationDe:
      'Das Verb „sein“ ist unregelmäßig und muss auswendig gelernt werden. Das Verb „heißen“ ist regelmäßig, aber weil der Stamm auf „-ß“ endet, lautet die du-Form „du heißt“ (ohne zusätzliches s).',
    grammarExplanationAr:
      'الفعل «sein» (يكون) فعل شاذ يُحفظ كما هو. أما الفعل «heißen» (يُدعى) فجذره ينتهي بـ «ß»، لذلك نكتب «du heißt» بدون إضافة حرف s آخر.',
    grammarFormula: 'Subjekt (Personalpronomen) + Verb (Position 2) + Ergänzung',
    grammarTable: {
      title: 'Konjugation im Präsens: sein & heißen',
      headers: ['Personalpronomen', 'sein (يكون)', 'heißen (يُدعى)', 'Beispielsatz'],
      rows: [
        ['ich', 'bin', 'heiße', 'Ich bin Salma. Ich heiße Salma.'],
        ['du', 'bist', 'heißt', 'Bist du aus Fès? Wie heißt du?'],
        ['er / sie / es', 'ist', 'heißt', 'Er ist Student. Sie heißt Nadia.'],
        ['wir', 'sind', 'heißen', 'Wir sind im Online-Kurs.'],
        ['ihr', 'seid', 'heißt', 'Seid ihr bereit? Wie heißt ihr?'],
        ['sie / Sie (Höflichkeit)', 'sind', 'heißen', 'Wie heißen Sie? Sind Sie aus Marokko?'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Ich bin heiße Youssef.',
        right: 'Ich heiße Youssef. / Ich bin Youssef.',
        note: 'Niemals „bin“ und „heiße“ zusammen verwenden — wähle genau ein Verb!',
      },
      {
        wrong: 'Wie heißst du?',
        right: 'Wie heißt du?',
        note: 'Nach „ß“ entfällt das zusätzliche „s“ in der 2. Person Singular.',
      },
      {
        wrong: 'Sie bist Lehrer.',
        right: 'Sie sind Lehrer.',
        note: 'Die Höflichkeitsform „Sie“ verlangt immer „sind“ und „heißen“.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap01-ex-a',
        title: 'Übung 1 · Lückentext: sein & heißen im Präsens',
        instruction: 'Ergänzen Sie die richtige Verbform von „sein“ oder „heißen“.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Hallo! Ich ______ Amine und ich ______ aus Fès.',
            shortAnswer: 'heiße / bin',
            grammarRuleOneSentence: 'Bei „ich“ endet „heißen“ auf -e und die Form von „sein“ lautet „bin“.',
            commonMistake: '„Ich bin heiße Amine“ — zwei konjugierte Verben dürfen nicht direkt nebeneinander stehen.',
          },
          {
            num: '1.2',
            prompt: 'Guten Tag, Frau Berger! Wie ______ Ihr Vorname?',
            shortAnswer: 'ist',
            grammarRuleOneSentence: '„Ihr Vorname“ steht in der 3. Person Singular (er), deshalb lautet die Form „ist“.',
            commonMistake: '„Wie sind Ihr Vorname?“ — Lernende verwechseln das höfliche „Ihr“ mit dem Plural „Sie“.',
          },
          {
            num: '1.3',
            prompt: '______ du auch im GoGermany A1-Kurs?',
            shortAnswer: 'Bist',
            grammarRuleOneSentence: 'Die 2. Person Singular von „sein“ ist „bist“ und steht in der Ja/Nein-Frage auf Position 1.',
            commonMistake: '„Seist du“ oder „Sind du“ durch falsche Analogie zu regelmäßigen Verben.',
          },
          {
            num: '1.4',
            prompt: 'Das ______ Salma und Youssef. Sie ______ Kursteilnehmer.',
            shortAnswer: 'sind / sind',
            grammarRuleOneSentence: 'Zwei Personen bilden den Plural (sie), der bei „sein“ immer „sind“ verlangt.',
            commonMistake: '„Das ist Salma und Youssef“ — im Deutschen richtet sich „sein“ nach dem Plural-Prädikativ.',
          },
          {
            num: '1.5',
            prompt: 'Entschuldigung, wie ______ Sie bitte?',
            shortAnswer: 'heißen',
            grammarRuleOneSentence: 'Nach der Höflichkeitsform „Sie“ endet das Verb immer auf „-en“.',
            commonMistake: '„Wie heißt Sie?“ — Verwechslung von „sie“ (Singular) und „Sie“ (Höflichkeit).',
          },
        ],
      },
      {
        id: 'kap01-ex-b',
        title: 'Übung 2 · Personalpronomen & Buchstabieren',
        instruction: 'Wählen Sie das passende Personalpronomen oder die richtige Aussage.',
        kind: 'multiple-choice',
        items: [
          {
            num: '2.1',
            prompt: 'Prof. Khalid unterrichtet Deutsch. ______ erklärt die Grammatik sehr klar.',
            options: ['A) Sie', 'B) Er', 'C) Ihr'],
            shortAnswer: 'B) Er',
            grammarRuleOneSentence: 'Für eine männliche Person im Singular verwendet man das Personalpronomen „er“.',
            commonMistake: 'Verwechslung von „Sie“ und „er“, wenn man über eine Respektsperson in der 3. Person spricht.',
          },
          {
            num: '2.2',
            prompt: 'Salma und ich lernen zusammen. ______ sprechen Deutsch im Kurs.',
            options: ['A) Ihr', 'B) Sie', 'C) Wir'],
            shortAnswer: 'C) Wir',
            grammarRuleOneSentence: 'Eine andere Person plus „ich“ wird immer durch das Pronomen „wir“ ersetzt.',
            commonMistake: '„Ihr sprechen“ — Verwechslung von „wir“ (1. Pl.) und „ihr“ (2. Pl.).',
          },
          {
            num: '2.3',
            prompt: 'Wie spricht man den Buchstaben „V“ im Wort „Vorname“ aus?',
            options: ['A) wie „F“', 'B) wie „W“', 'C) wie „B“'],
            shortAnswer: 'A) wie „F“',
            grammarRuleOneSentence: 'In deutschen Kernwörtern wie „Vorname“ oder „Vater“ wird „V“ stimmlos wie „F“ gesprochen.',
            commonMistake: 'Aussprache wie im Französischen („Worname“) statt stimmlosem „F“.',
          },
          {
            num: '2.4',
            prompt: 'Welche Buchstabier-Reihe gehört zum Wort „FÈS“ (ohne Akzent im Deutschen)?',
            options: ['A) F – A – S', 'B) F – E – S', 'C) V – E – Z'],
            shortAnswer: 'B) F – E – S',
            grammarRuleOneSentence: 'Im deutschen Alphabet wird „E“ als langes [eː] und „S“ als [ɛs] buchstabiert.',
            commonMistake: 'Verwechslung der englischen/französischen Buchstabennamen („I“ statt „E“).',
          },
        ],
      },
      {
        id: 'kap01-ex-c',
        title: 'Übung 3 · Prüfungsformular ausfüllen (telc / Goethe A1)',
        instruction:
          'Lesen Sie die Angaben: „Karim Bennani kommt aus Fès (Marokko). Er ist Student, lernt Deutsch im GoGermany Online-Kurs und seine E-Mail ist karim.b@mail.de.“ Ergänzen Sie die Formularfelder.',
        kind: 'formular',
        items: [
          {
            num: '3.1',
            prompt: 'Familienname / Nachname: ________________________',
            shortAnswer: 'Bennani',
            grammarRuleOneSentence: 'Im deutschen Formular steht unter „Familienname“ ausschließlich der Nachname.',
            commonMistake: 'Vor- und Nachname vertauschen oder beide in dasselbe Feld schreiben.',
          },
          {
            num: '3.2',
            prompt: 'Vorname: ________________________',
            shortAnswer: 'Karim',
            grammarRuleOneSentence: 'Der Rufname der Person gehört eindeutig in das Feld „Vorname“.',
            commonMistake: 'Nachname im Feld „Vorname“ eintragen.',
          },
          {
            num: '3.3',
            prompt: 'Herkunftsland & Wohnort: ________________________',
            shortAnswer: 'Marokko / Fès',
            grammarRuleOneSentence: 'Bei „Herkunftsland“ nennt man den Staat (Marokko) und bei „Wohnort“ die Stadt (Fès).',
            commonMistake: '„Marokkanisch“ (Adjektiv) statt des Ländernamens „Marokko“ eintragen.',
          },
          {
            num: '3.4',
            prompt: 'Beruf / Tätigkeit: ________________________',
            shortAnswer: 'Student',
            grammarRuleOneSentence: 'Berufsbezeichnungen im Formular stehen im Deutschen ohne Artikel („Student“).',
            commonMistake: '„Ich bin ein Student“ statt der knappen Formularangabe „Student“.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc Deutsch A1 / Goethe-Zertifikat A1 · Sprechen Teil 1 & Schreiben Teil 1',
      speakingTaskDe:
        'Stellen Sie sich in 5 Sätzen vor: Name, Herkunft (Stadt & Land), Beruf/Studium, Sprache und buchstabieren Sie Ihren Nachnamen.',
      speakingTaskAr:
        'قدّم نفسك في 5 جمل: الاسم، الأصل (المدينة والبلد)، المهنة أو الدراسة، اللغات، ثم تهجّ اسمك العائلي.',
      speakingChecklist: [
        'Begrüßung („Guten Tag!“)',
        'Name („Ich heiße …“)',
        'Herkunft („Ich komme aus …“)',
        'Nachname deutlich buchstabieren',
      ],
      writingTaskDe:
        'Füllen Sie ein Anmeldeformular für einen Deutschkurs aus (Familienname, Vorname, Wohnort, Herkunft, E-Mail).',
      writingTaskAr:
        'املأ استمارة تسجيل في دورة اللغة الألمانية (الاسم العائلي، الاسم الشخصي، مكان السكن، الأصل، البريد الإلكتروني).',
      writingChecklist: [
        'Groß- und Kleinschreibung beachten',
        'Alle Pflichtfelder exakt ausfüllen',
        'E-Mail-Adresse fehlerfrei übertragen',
      ],
      examTips: [
        'In der mündlichen A1-Prüfung fragt der Prüfer fast immer nach dem Buchstabieren des Nachnamens — üben Sie ihn laut!',
      ],
    },
  },

  // =========================================================================
  // BAND 1 (A1) — KAPITEL 2
  // =========================================================================
  {
    id: 'gg-kap-02',
    chapterNumber: 2,
    bandNumber: 1,
    level: 'A1',
    title: 'Zahlen, Wochentage & Alltag im Kurs',
    subtitle: 'Termin-Dialog, haben im Präsens, Artikel, Zahlen 0–100, Wochentage & Lernplan',
    isFreeSample: true,
    grammarFocus: [
      'haben im Präsens (ich habe, du hast, er/sie hat …)',
      'Bestimmte (der/die/das) & unbestimmte Artikel (ein/eine)',
      'Zahlen 0–100, Wochentage & Zeitangaben (am / um)',
    ],
    exerciseTypes: ['Lückentexte (haben & Artikel)', 'Zahlen & Wochentage', 'Richtig/Falsch-Lernplan'],
    examReference: 'telc Deutsch A1 · Goethe-Zertifikat A1 · ÖSD ZA1 (Hören & Lesen Teil 1)',
    introDe:
      'Sie vereinbaren Kurszeiten, nennen Telefonnummern und Zahlen von 0 bis 100 sicher, nutzen „haben“ sowie bestimmte und unbestimmte Artikel und prüfen einen Wochenlernplan mit Richtig/Falsch-Aufgaben.',
    introAr:
      'تتفق على مواعيد الدورة، وتنطق الأرقام من 0 إلى 100 بثقة، وتستعمل الفعل «haben» وأدوات التعريف والتنكير، وتتحقق من برنامج تعلم أسبوعي عبر تمارين صحيح/خطأ.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Zahlen 21–99 rückwärts & „am / um“)',
    darijaBridgeDe:
      'Im Deutschen liest man Zahlen ab 21 von rechts nach links — genau wie im Arabischen! „24“ heißt „vierundzwanzig“ (أربعة وعشرون). Für Wochentage steht immer „am“, für Uhrzeiten „um“.',
    darijaBridgeAr:
      'بالدارجة المغربية: خبر زوين! الأرقام فالألمانية من 21 لـ 99 كتتقرا من اليمين لليسار تماماً بحال العربية: «24» هي «أربعة وعشرون» = \u2066vierundzwanzig\u2069! ومع الأيام ديما «\u2066am Montag\u2069» ومع الساعة «\u2066um 19 Uhr\u2069».',
    learningGoals: [
      'Zahlen 0–100 und Kurszeiten korrekt lesen und schreiben',
      'Das Verb „haben“ im Präsens in allen Personen sicher anwenden',
      'Nomen immer mit ihrem Artikel (der, die, das / ein, eine) lernen',
      'Einen Wochenlernplan lesen und Richtig/Falsch-Aussagen begründen',
    ],
    dialogueTitle: 'Termin-Dialog: Wann haben wir Deutschkurs?',
    dialogue: [
      {
        speaker: 'Youssef',
        de: 'Hallo Salma! Hast du schon unseren neuen Kursplan für diese Woche?',
        ar: 'مرحباً سلمى! هل لديكِ بالفعل برنامج الدورة الجديد لهذا الأسبوع؟',
      },
      {
        speaker: 'Salma',
        de: 'Ja, ich habe den Plan hier. Wir haben am Montag, Mittwoch und Freitag Unterricht.',
        ar: 'نعم، لدي البرنامج هنا. لدينا دروس يوم الإثنين والأربعاء والجمعة.',
      },
      {
        speaker: 'Youssef',
        de: 'Super! Um wie viel Uhr beginnt der Kurs am Montag?',
        ar: 'رائع! في أي ساعة تبدأ الدورة يوم الإثنين؟',
      },
      {
        speaker: 'Salma',
        de: 'Am Montag beginnt der Unterricht um 19:30 Uhr und dauert 90 Minuten.',
        ar: 'يوم الإثنين يبدأ الدرس في الساعة 19:30 ويدوم 90 دقيقة.',
      },
      {
        speaker: 'Youssef',
        de: 'Und am Donnerstag? Haben wir da auch eine Übung?',
        ar: 'ويوم الخميس؟ هل لدينا تمرين حينها أيضاً؟',
      },
      {
        speaker: 'Salma',
        de: 'Am Donnerstag haben wir 25 Minuten Wortschatztraining und am Samstag eine kleine Wiederholung.',
        ar: 'يوم الخميس لدينا 25 دقيقة تدريب على المفردات، ويوم السبت مراجعة قصيرة.',
      },
    ],
    vocabulary: [
      {
        term: 'der Termin',
        forms: 'die Termine',
        ar: 'الموعد',
        darija: 'الرونديفو / الموعد',
        exampleDe: 'Am Mittwoch habe ich einen wichtigen Termin.',
      },
      {
        term: 'der Wochentag',
        forms: 'die Wochentage',
        ar: 'يوم الأسبوع',
        darija: 'نهار فالسيمانة',
        exampleDe: 'Montag bis Freitag sind fünf Wochentage.',
      },
      {
        term: 'der Lernplan',
        forms: 'die Lernpläne',
        ar: 'خطة التعلم',
        darija: 'البروغرام دالقراية',
        exampleDe: 'Ein klarer Lernplan hilft beim täglichen Üben.',
      },
      {
        term: 'die Aufgabe',
        forms: 'die Aufgaben',
        ar: 'التمرين / المهمة',
        darija: 'التمرين',
        exampleDe: 'Wir machen heute zehn Aufgaben im Lehrbuch.',
      },
      {
        term: 'das Heft',
        forms: 'die Hefte',
        ar: 'الدفتر',
        darija: 'الدفتر',
        exampleDe: 'Ich habe ein Heft und einen Kugelschreiber.',
      },
      {
        term: 'pünktlich',
        forms: 'Adj.',
        ar: 'في الوقت المحدد',
        darija: 'فالوقت نيشان',
        exampleDe: 'Der Online-Kurs startet pünktlich um 19 Uhr.',
      },
    ],
    grammarTitle: '„haben“ im Präsens, Artikel (der/die/das · ein/eine) & Zahlen 0–100',
    grammarExplanationDe:
      'Bei „haben“ fällt das „b“ in der 2. und 3. Person Singular weg: du hast, er/sie/es hat. Jedes deutsche Nomen hat ein grammatisches Geschlecht (maskulin der/ein, feminin die/eine, neutral das/ein).',
    grammarExplanationAr:
      'في الفعل «haben» يُحذف حرف «b» مع الضمائر du و er/sie/es فتصبح «du hast» و «er hat». كل اسم في الألمانية له جنس نحوي محدد (der / die / das).',
    grammarFormula: 'am + Wochentag (am Montag) · um + Uhrzeit (um 19 Uhr) · haben + Akkusativ',
    grammarTable: {
      title: 'haben im Präsens & Artikelübersicht',
      headers: ['Pronomen', 'haben', 'Genus / Artikel', 'Beispiel'],
      rows: [
        ['ich', 'habe', 'maskulin: der / ein', 'der Kurs · ein Kurs (Ich habe ein Buch.)'],
        ['du', 'hast', 'feminin: die / eine', 'die Aufgabe · eine Aufgabe (Du hast eine Frage.)'],
        ['er / sie / es', 'hat', 'neutral: das / ein', 'das Heft · ein Heft (Er hat ein Heft.)'],
        ['wir', 'haben', 'Plural: die / —', 'die Termine · Termine (Wir haben Zeit.)'],
        ['ihr', 'habt', 'Zahlen 0–20', 'null, eins, zwei, sieben, zwölf, sechzehn, zwanzig'],
        ['sie / Sie', 'haben', 'Zahlen 21–100', 'einundzwanzig (21), vierunddreißig (34), hundert (100)'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Du habst ein Heft.',
        right: 'Du hast ein Heft.',
        note: 'Bei „du“ und „er/sie/es“ fällt das „b“ weg: du hast, er hat.',
      },
      {
        wrong: 'In Montag um 19 Uhr.',
        right: 'Am Montag um 19 Uhr.',
        note: 'Wochentage stehen immer mit der Präposition „am“ (an + dem).',
      },
      {
        wrong: 'ein Frage / eine Heft',
        right: 'eine Frage / ein Heft',
        note: 'Feminin (die Frage) verlangt immer „eine“, Maskulin/Neutral „ein“ (im Nominativ).',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap02-ex-a',
        title: 'Übung 1 · Lückentext: haben im Präsens & Artikel',
        instruction: 'Ergänzen Sie die richtige Form von „haben“ bzw. den passenden Artikel (der/die/das oder ein/eine).',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: '______ du heute um 18 Uhr Zeit für die Hausaufgabe?',
            shortAnswer: 'Hast',
            grammarRuleOneSentence: 'Die 2. Person Singular von „haben“ lautet „hast“ (ohne b).',
            commonMistake: '„Habst du“ — häufiger Übertragungsfehler von regelmäßigen Verben.',
          },
          {
            num: '1.2',
            prompt: 'Nadia ______ am Dienstag einen Arzttermin.',
            shortAnswer: 'hat',
            grammarRuleOneSentence: 'In der 3. Person Singular verliert „haben“ das b und wird zu „hat“.',
            commonMistake: '„Nadia habt“ — Verwechslung mit der 2. Person Plural „ihr habt“.',
          },
          {
            num: '1.3',
            prompt: 'Hier liegt ______ Lehrbuch (das) und dort ______ Übungsliste (die).',
            shortAnswer: 'ein / eine',
            grammarRuleOneSentence: 'Im Nominativ steht „ein“ vor neutralen Nomen (das Buch) und „eine“ vor femininen Nomen (die Liste).',
            commonMistake: '„eine Lehrbuch“ — falsches Genus bei neutralen Nomen.',
          },
          {
            num: '1.4',
            prompt: 'Wir schreiben die Zahl 47 als Wort: ______.',
            shortAnswer: 'siebenundvierzig',
            grammarRuleOneSentence: 'Zweistellige Zahlen ab 21 werden im Deutschen als Einer + und + Zehner in einem Wort geschrieben.',
            commonMistake: '„vierzigundsieben“ — Übertragung aus dem Englischen/Französischen.',
          },
        ],
      },
      {
        id: 'kap02-ex-b',
        title: 'Übung 2 · Richtig/Falsch-Lernplan (GoGermany A1 Woche)',
        instruction:
          'Lesen Sie den Lernplan: „Montag 19:00–20:30: Live-Kurs (Kapitel 2) · Dienstag 18:00–18:30: Wortschatz (20 Karten) · Mittwoch 19:00–20:30: Live-Kurs (Grammatik) · Donnerstag: Ruhetag · Freitag 19:00–20:30: Sprechtraining · Samstag 11:00–11:45: Wochen-Test (30 Punkte).“ Kreuzen Sie Richtig oder Falsch an.',
        kind: 'richtig-falsch',
        items: [
          {
            num: '2.1',
            prompt: 'Der Live-Kurs am Montag dauert 90 Minuten.',
            options: ['Richtig', 'Falsch'],
            shortAnswer: 'Richtig',
            grammarRuleOneSentence: 'Von 19:00 bis 20:30 Uhr sind genau anderthalb Stunden, also 90 Minuten.',
            commonMistake: 'Zeitspanne 19:00–20:30 fälschlich als 60 Minuten berechnen.',
          },
          {
            num: '2.2',
            prompt: 'Am Donnerstag gibt es 30 Minuten Wortschatztraining.',
            options: ['Richtig', 'Falsch'],
            shortAnswer: 'Falsch',
            grammarRuleOneSentence: 'Laut Lernplan ist Donnerstag ein Ruhetag; das Wortschatztraining findet am Dienstag statt.',
            commonMistake: 'Dienstag und Donnerstag wegen der ähnlichen Anfangsbuchstaben verwechseln.',
          },
          {
            num: '2.3',
            prompt: 'Am Samstagvormittag um 11 Uhr schreiben die Lernenden einen Wochen-Test.',
            options: ['Richtig', 'Falsch'],
            shortAnswer: 'Richtig',
            grammarRuleOneSentence: 'Im Plan steht „Samstag 11:00–11:45: Wochen-Test“, was genau dem Samstagvormittag entspricht.',
            commonMistake: '11:00 Uhr mit 23:00 Uhr (Abend) verwechseln.',
          },
          {
            num: '2.4',
            prompt: 'Der Kurs hat fünf Live-Termine pro Woche.',
            options: ['Richtig', 'Falsch'],
            shortAnswer: 'Falsch',
            grammarRuleOneSentence: 'Es gibt nur drei Abendtermine (Montag, Mittwoch, Freitag), nicht fünf.',
            commonMistake: 'Alle Zeilen im Plan zählen, statt gezielt nach „Live-Kurs“ zu filtern.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc Deutsch A1 / Goethe-Zertifikat A1 · Hören Teil 1 & Lesen Teil 1',
      speakingTaskDe:
        'Erklären Sie Ihrem Lernpartner Ihren Wochenplan: An welchen Wochentagen und um wie viel Uhr lernen Sie Deutsch?',
      speakingTaskAr:
        'اشرح لشريكك في التعلم برنامجك الأسبوعي: في أي أيام وفي أي ساعة تتعلم اللغة الألمانية؟',
      speakingChecklist: [
        'Mindestens 3 Wochentage mit „am“ nennen',
        'Uhrzeiten mit „um“ korrekt angeben',
        '„ich habe …“ richtig konjugieren',
      ],
      writingTaskDe:
        'Schreiben Sie eine kurze Nachricht (30 Wörter) an den Kurs: Fragen Sie nach der Uhrzeit am Mittwoch und nennen Sie Ihre Telefonnummer.',
      writingTaskAr:
        'اكتب رسالة قصيرة (30 كلمة) للمجموعة: اسأل عن توقيت درس الأربعاء واذكر رقم هاتفك.',
      writingChecklist: [
        'Anrede („Hallo zusammen,“)',
        'Konkrete Frage nach Tag & Uhrzeit',
        'Abschlussgruß („Viele Grüße“)',
      ],
      examTips: [
        'Bei A1-Hörtexten werden Zahlen (Preise, Gleise, Uhrzeiten) oft zweimal gesagt — schreiben Sie Ziffern direkt beim ersten Hören mit!',
      ],
    },
  },

  // =========================================================================
  // BAND 1 (A1) — KAPITEL 3
  // =========================================================================
  {
    id: 'gg-kap-03',
    chapterNumber: 3,
    bandNumber: 1,
    level: 'A1',
    title: 'Wohnen, Herkunft & W-Fragen',
    subtitle: 'Wohnungs-/Herkunfts-Dialog, W-Fragen (wo, woher, wohin, wie), Position 2, nicht/kein & aus vs. in',
    isFreeSample: true,
    grammarFocus: [
      'W-Fragen (wo, woher, wohin, wie)',
      'Verb auf Position 2 im Aussagesatz & W-Fragesatz',
      'Verneinung mit „nicht“ und „kein/keine“',
      'Präpositionen „aus“ (Herkunft) vs. „in“ (Wohnort)',
    ],
    exerciseTypes: ['Satzbau (Position 2)', 'Verneinung (nicht vs. kein)', 'W-Fragen & Selbstpräsentation'],
    examReference: 'telc Deutsch A1 · Goethe-Zertifikat A1 · ÖSD ZA1 (Sprechen Teil 1 & 2)',
    introDe:
      'In Kapitel 3 sprechen Sie über Ihre Wohnung, Ihre Heimatstadt und Ihre Pläne für Deutschland. Sie beherrschen alle W-Fragen, die goldene Verb-Position-2-Regel, die Verneinung mit „nicht“ oder „kein“ sowie den Unterschied zwischen „aus“ und „in“.',
    introAr:
      'في الفصل الثالث تتحدث عن سكنك ومدينتك الأصلية وخططك لألمانيا. تتقن أدوات الاستفهام (wo, woher, wohin, wie)، وقاعدة الفعل في الموقع الثاني، والنفي بـ nicht و kein، والفرق بين aus و in.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke („aus“ vs. „in“ & „nicht“ vs. „kein“)',
    darijaBridgeDe:
      '„Woher?“ fragt nach dem Ursprung → Antwort immer mit „aus“ (Ich komme aus Marokko). „Wo?“ fragt nach dem Ort → Antwort mit „in“ (Ich wohne in Rabat). Nomen mit unbestimmtem Artikel verneint man mit „kein“, Verben und Adjektive mit „nicht“.',
    darijaBridgeAr:
      'بالدارجة المغربية: «\u2066Woher?\u2069» = منين جاي؟ الجواب ديما بـ «\u2066aus\u2069» (\u2066Ich komme aus Fès\u2069). «\u2066Wo?\u2069» = فين ساكن؟ الجواب بـ «\u2066in\u2069» (\u2066Ich wohne in Rabat\u2069). و«\u2066kein\u2069» كتنفي بيها الأسماء (ما عنديش سيارة = \u2066Ich habe kein Auto\u2069)، أما «\u2066nicht\u2069» فللأفعال والصفات!',
    learningGoals: [
      'W-Fragen mit wo, woher, wohin und wie treffsicher stellen',
      'Das konjugierte Verb in jedem Aussagesatz stabil auf Position 2 setzen',
      'Sicher entscheiden, wann „nicht“ und wann „kein/keine“ korrekt ist',
      'Eine flüssige Selbstpräsentation zu Herkunft, Wohnung und Zielort halten',
    ],
    dialogueTitle: 'Wohnungs- & Herkunfts-Dialog: Neue Nachbarn in Köln',
    dialogue: [
      {
        speaker: 'Lukas',
        de: 'Hallo! Ich bin Lukas, dein neuer Nachbar. Woher kommst du?',
        ar: 'مرحباً! أنا لوكاس، جارك الجديد. من أين أنت؟',
      },
      {
        speaker: 'Karim',
        de: 'Hallo Lukas! Ich komme aus Marokko, aus Meknès. Jetzt wohne ich hier in Köln.',
        ar: 'مرحباً لوكاس! أنا من المغرب، من مكناس. والآن أسكن هنا في كولن.',
      },
      {
        speaker: 'Lukas',
        de: 'Wie gefällt dir deine neue Wohnung? Ist sie groß?',
        ar: 'كيف تعجبك شقتك الجديدة؟ هل هي كبيرة؟',
      },
      {
        speaker: 'Karim',
        de: 'Sie ist nicht sehr groß, aber sehr hell. Leider hat sie keinen Balkon, doch die Küche ist modern.',
        ar: 'ليست كبيرة جداً لكنها مضيئة جداً. للأسف ليس فيها شرفة، لكن المطبخ حديث.',
      },
      {
        speaker: 'Lukas',
        de: 'Und wohin fährst du jetzt? Zur Sprachschule?',
        ar: 'وإلى أين تذهب الآن؟ إلى مدرسة اللغات؟',
      },
      {
        speaker: 'Karim',
        de: 'Nein, heute fahre ich nicht zur Schule, ich gehe in die Bibliothek.',
        ar: 'لا، اليوم لا أذهب إلى المدرسة، سأذهب إلى المكتبة.',
      },
    ],
    vocabulary: [
      {
        term: 'die Wohnung',
        forms: 'die Wohnungen',
        ar: 'الشقة',
        darija: 'البرطمة / الدار',
        exampleDe: 'Unsere Wohnung liegt in der Nähe vom Zentrum.',
      },
      {
        term: 'das Zimmer',
        forms: 'die Zimmer',
        ar: 'الغرفة',
        darija: 'البيت / الغرفة',
        exampleDe: 'Die Wohnung hat zwei Zimmer, eine Küche und ein Bad.',
      },
      {
        term: 'der Balkon',
        forms: 'die Balkone',
        ar: 'الشرفة',
        darija: 'البالكون',
        exampleDe: 'Die Wohnung hat leider keinen Balkon.',
      },
      {
        term: 'die Miete',
        forms: 'die Mieten',
        ar: 'الإيجار / الكراء',
        darija: 'الكرا',
        exampleDe: 'Wie hoch ist die Miete pro Monat?',
      },
      {
        term: 'wohnen',
        forms: 'er wohnt',
        ar: 'يسكن',
        darija: 'ساكن',
        exampleDe: 'Ich wohne seit drei Monaten in Deutschland.',
      },
      {
        term: 'hell',
        forms: 'Gegenteil: dunkel',
        ar: 'مضيء / مشرق',
        darija: 'مضوّي',
        exampleDe: 'Mein Arbeitszimmer ist sehr hell und ruhig.',
      },
    ],
    grammarTitle: 'W-Fragen, Verb auf Position 2, Verneinung (nicht/kein) & aus vs. in',
    grammarExplanationDe:
      'Im deutschen Aussagesatz und in der W-Frage steht das konjugierte Verb IMMER an Position 2. Steht am Satzanfang eine Zeitangabe („Heute“), rutscht das Subjekt direkt hinter das Verb („Heute wohne ich in Köln“).',
    grammarExplanationAr:
      'في الجملة الخبرية وسؤال W في الألمانية يأتي الفعل المصرف دائماً في الموقع الثاني. إذا بدأت الجملة بظرف زمان مثل «Heute» ينتقل الفاعل مباشرة بعد الفعل.',
    grammarFormula: 'Pos. 1 (W-Wort / Subjekt / Zeit) + Pos. 2 (VERB) + Mittelfeld + Ende',
    grammarTable: {
      title: 'W-Fragen, Präpositionen & Verneinung im Überblick',
      headers: ['Struktur', 'Regel', 'Korrektes Beispiel', 'Typisches Signal'],
      rows: [
        ['woher?', 'Herkunft → aus + Ort/Land', 'Woher kommst du? – Ich komme aus Fès.', 'kommen aus'],
        ['wo?', 'Position/Wohnort → in + Stadt', 'Wo wohnst du? – Ich wohne in Köln.', 'wohnen / leben in'],
        ['wohin?', 'Richtung/Ziel → nach / in', 'Wohin fährst du? – Ich fahre nach Berlin.', 'fahren / gehen nach'],
        ['wie?', 'Eigenschaft / Art', 'Wie ist deine Wohnung? – Sie ist modern.', 'Adjektiv'],
        ['kein / keine', 'Verneint Nomen ohne/mit unbest. Artikel', 'Ich habe kein Auto / keine Zeit.', 'Nomen (ein/eine/—)'],
        ['nicht', 'Verneint Verben, Adjektive, bestimmte Nomen', 'Sie ist nicht groß. Ich fahre nicht.', 'Verb / Adjektiv'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Heute ich wohne in Köln.',
        right: 'Heute wohne ich in Köln.',
        note: 'Inversion! Wenn „Heute“ auf Position 1 steht, bleibt das Verb auf Position 2.',
      },
      {
        wrong: 'Ich habe nicht Balkon.',
        right: 'Ich habe keinen Balkon.',
        note: 'Nomen mit unbestimmtem Artikel („ein Balkon“) werden immer mit „kein-“ verneint.',
      },
      {
        wrong: 'Ich wohne aus Rabat.',
        right: 'Ich wohne in Rabat. (Ich komme aus Rabat.)',
        note: '„wohnen“ braucht immer „in“; „aus“ steht nur bei der Herkunft („kommen aus“).',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap03-ex-a',
        title: 'Übung 1 · W-Fragen & aus vs. in',
        instruction: 'Ergänzen Sie das passende W-Wort (wo, woher, wohin, wie) oder die Präposition (aus / in).',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: '______ kommst du? – Ich komme ______ Casablanca.',
            shortAnswer: 'Woher / aus',
            grammarRuleOneSentence: 'Nach der Herkunft fragt man mit „woher“ und antwortet mit „aus“.',
            commonMistake: '„Wo kommst du?“ — fehlendes „-her“ bei der Frage nach der Herkunft.',
          },
          {
            num: '1.2',
            prompt: '______ wohnst du jetzt? – Ich wohne ______ München.',
            shortAnswer: 'Wo / in',
            grammarRuleOneSentence: 'Nach dem festen Wohnort fragt man mit „wo“ und antwortet mit „in“.',
            commonMistake: '„Ich wohne nach München“ — Verwechslung von Ort (in) und Richtung (nach).',
          },
          {
            num: '1.3',
            prompt: '______ fährst du am Wochenende? – Nach Hamburg.',
            shortAnswer: 'Wohin',
            grammarRuleOneSentence: 'Bei einer Bewegung zu einem Ziel fragt man immer mit „wohin“.',
            commonMistake: '„Wo fährst du?“ statt „Wohin fährst du?“ bei Richtungsverben.',
          },
          {
            num: '1.4',
            prompt: '______ ist deine neue Wohnung? – Sehr hell und ruhig!',
            shortAnswer: 'Wie',
            grammarRuleOneSentence: 'Nach einer Eigenschaft oder Beschreibung fragt man mit „wie“.',
            commonMistake: '„Was ist deine Wohnung?“ statt „Wie ist deine Wohnung?“.',
          },
        ],
      },
      {
        id: 'kap03-ex-b',
        title: 'Übung 2 · Verneinung (nicht vs. kein) & Satzbau (Position 2)',
        instruction: 'Bilden Sie korrekte Sätze oder wählen Sie „nicht“ bzw. „kein/keine/keinen“.',
        kind: 'satzbau',
        items: [
          {
            num: '2.1',
            prompt: 'Ordnen Sie: in Rabat / jetzt / wohnt / meine Familie / .',
            shortAnswer: 'Jetzt wohnt meine Familie in Rabat.',
            grammarRuleOneSentence: 'Wenn die Zeitangabe „Jetzt“ Position 1 besetzt, steht das Verb „wohnt“ direkt auf Position 2.',
            commonMistake: '„Jetzt meine Familie wohnt in Rabat“ — Verb fälschlich auf Position 3.',
          },
          {
            num: '2.2',
            prompt: 'Die Wohnung ist groß, aber sie hat ______ Balkon (der).',
            shortAnswer: 'keinen',
            grammarRuleOneSentence: 'Maskuline Nomen im Akkusativ („haben“ + der Balkon) verlangen „keinen“.',
            commonMistake: '„sie hat nicht Balkon“ oder „kein Balkon“ ohne Akkusativ-Endung „-en“.',
          },
          {
            num: '2.3',
            prompt: 'Meine Wohnung ist leider ______ im Stadtzentrum.',
            shortAnswer: 'nicht',
            grammarRuleOneSentence: 'Ortsangaben mit Präposition („im Stadtzentrum“) werden immer mit „nicht“ verneint.',
            commonMistake: '„kein im Stadtzentrum“ — „kein“ darf nie vor einer Präposition stehen.',
          },
          {
            num: '2.4',
            prompt: 'Ordnen Sie: am Samstag / fahren / nach Bonn / wir / .',
            shortAnswer: 'Am Samstag fahren wir nach Bonn.',
            grammarRuleOneSentence: 'Das konjugierte Verb „fahren“ bleibt auf Position 2 direkt nach „Am Samstag“.',
            commonMistake: '„Am Samstag wir fahren nach Bonn“ — Inversion vergessen.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc Deutsch A1 / Goethe-Zertifikat A1 · Selbstpräsentation & Wohnen',
      speakingTaskDe:
        'Halten Sie eine kurze Selbstpräsentation (1 Minute): Woher kommen Sie? Wo wohnen Sie? Wie ist Ihre Wohnung? Was hat sie nicht? Wohin möchten Sie in Deutschland gehen?',
      speakingTaskAr:
        'قدّم عرضاً قصيراً عن نفسك (دقيقة واحدة): من أين أنت؟ أين تسكن؟ كيف هي شقتك؟ ماذا ينقصها؟ وإلى أين تريد الذهاب في ألمانيا؟',
      speakingChecklist: [
        '„Ich komme aus …“ und „Ich wohne in …“ korrekt trennen',
        'Mindestens eine Verneinung mit „nicht“ und eine mit „kein-“',
        'Verb konsequent auf Position 2 halten',
      ],
      writingTaskDe:
        'Schreiben Sie eine E-Mail (40 Wörter) an einen Freund: Beschreiben Sie Ihre neue Wohnung (Zimmer, Lage, Miete) und laden Sie ihn ein.',
      writingTaskAr:
        'اكتب بريداً إلكترونياً (40 كلمة) لصديق: صف شقتك الجديدة (الغرف، الموقع، الإيجار) وادعُه للزيارة.',
      writingChecklist: [
        'Anrede & Grußformel',
        'Alle drei Inhaltspunkte abdecken',
        'Satzzeichen und Großschreibung prüfen',
      ],
      examTips: [
        'Bei der A1-Selbstpräsentation gewinnen Sie sofort Sicherheit, wenn Sie 6 klare Standardsätze laut mit Zeitangabe auf Position 1 üben.',
      ],
    },
  },

  // =========================================================================
  // BAND 2 (A2) — KAPITEL 4
  // =========================================================================
  {
    id: 'gg-kap-04',
    chapterNumber: 4,
    bandNumber: 2,
    level: 'A2',
    title: 'Einkaufen, Preise & Dienstleistungen',
    subtitle: 'Wechselpräpositionen (Einstieg), Komparativ, welcher/welche/welches & Goethe/telc A2 Mitteilungen',
    isFreeSample: false,
    grammarFocus: [
      'Wechselpräpositionen (in, auf, an, neben — Wo? Dativ vs. Wohin? Akkusativ)',
      'Komparativ & Vergleiche (besser als, so günstig wie)',
      'Frageartikel welcher / welche / welches',
    ],
    exerciseTypes: ['Wechselpräpositionen-Training', 'Komparativ & Vergleiche', 'Goethe/telc A2 Mitteilungen schreiben'],
    examReference: 'Goethe-Zertifikat A2 · telc Deutsch A2 · ÖSD ZA2 (Schreiben Teil 1 & Lesen)',
    introDe:
      'Sie vergleichen Preise und Qualität im Geschäft und online, orientieren sich mit Wechselpräpositionen im Kaufhaus, fragen präzise mit „welcher/welche/welches“ und schreiben typische A2-Mitteilungen.',
    introAr:
      'تقارن الأسعار والجودة في المتجر وعبر الإنترنت، وتحدد الأماكن بحروف الجر المتغيرة، وتسأل بدقة باستخدام welcher/welche/welches، وتكتب رسائل A2 قصيرة.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Wechselpräpositionen Wo? vs. Wohin?)',
    darijaBridgeDe:
      'Merksatz für Wechselpräpositionen: Steht/liegt etwas ruhig an einem Ort (Wo?) → Dativ (auf dem Tisch). Bewege ich es dorthin (Wohin?) → Akkusativ (auf den Tisch).',
    darijaBridgeAr:
      'بالدارجة المغربية: إذا الحاجة ساكنة بلاصتها (فين؟ Wo) كنستعملو Dativ بحال \u2066Die Tasche liegt auf dem Tisch\u2069. وإذا نتا لي كتحركها وتحطها (لفين؟ Wohin) كنستعملو Akkusativ بحال \u2066Ich lege die Tasche auf den Tisch\u2069.',
    learningGoals: [
      'Wechselpräpositionen beim Einkaufen und im Haushalt (Wo? / Wohin?) anwenden',
      'Produkte und Dienstleistungen mit dem Komparativ („günstiger als“, „besser als“) vergleichen',
      'Mit „welcher / welche / welches“ gezielt nach Auswahlmöglichkeiten fragen',
      'Kurze Mitteilungen (SMS/E-Mail) nach Goethe/telc A2 verfassen',
    ],
    dialogueTitle: 'Dialog: Im Elektronikgeschäft — Welcher Laptop ist besser?',
    dialogue: [
      {
        speaker: 'Kundin',
        de: 'Guten Tag! Ich suche einen leichten Laptop für meinen Online-Kurs. Welches Modell empfehlen Sie?',
        ar: 'نهارك سعيد! أبحث عن حاسوب محمول خفيف لدورتي عبر الإنترنت. أي موديل تنصحني به؟',
      },
      {
        speaker: 'Verkäufer',
        de: 'Das Modell dort auf dem Tisch ist schneller als das weiße Gerät und außerdem 80 Euro günstiger.',
        ar: 'الموديل الموجود هناك على الطاولة أسرع من الجهاز الأبيض وأرخص بـ 80 يورو أيضاً.',
      },
      {
        speaker: 'Kundin',
        de: 'Prima! Kann ich die Tasche gleich in den Einkaufskorb legen? Und welche Garantie habe ich?',
        ar: 'ممتاز! هل يمكنني وضع الحقيبة مباشرة في سلة التسوق؟ وما هو الضمان الذي أحصل عليه؟',
      },
      {
        speaker: 'Verkäufer',
        de: 'Sie haben zwei Jahre Garantie. Der Kassenzettel liegt gleich in der Tasche.',
        ar: 'لديكِ ضمان لمدة سنتين. وصل الدفع سيكون مباشرة داخل الحقيبة.',
      },
    ],
    vocabulary: [
      {
        term: 'die Dienstleistung',
        forms: 'die Dienstleistungen',
        ar: 'الخدمة',
        darija: 'الخدمة',
        exampleDe: 'Reparatur und Lieferung sind wichtige Dienstleistungen.',
      },
      {
        term: 'der Kassenbon',
        forms: 'die Kassenbons',
        ar: 'إيصال الدفع',
        darija: 'التيكي دالخلاص',
        exampleDe: 'Für einen Umtausch brauchen Sie den Kassenbon.',
      },
      {
        term: 'günstig',
        forms: 'günstiger, am günstigsten',
        ar: 'مناسب السعر / رخيص',
        darija: 'رخيص / ثمن مزيان',
        exampleDe: 'Online ist das Wörterbuch oft günstiger als im Laden.',
      },
      {
        term: 'der Umtausch',
        forms: 'Sg.',
        ar: 'الاستبدال',
        darija: 'التبدال',
        exampleDe: 'Ist ein Umtausch innerhalb von 14 Tagen möglich?',
      },
    ],
    grammarTitle: 'Wechselpräpositionen (Einstieg), Komparativ & welcher/welche/welches',
    grammarExplanationDe:
      'Im Komparativ hängt man „-er“ an das Adjektiv und vergleicht mit „als“ (teurer als). Unregelmäßig sind gut → besser, viel → mehr, gern → lieber. Der Frageartikel „welch-“ übernimmt die Endungen von der/die/das.',
    grammarExplanationAr:
      'لصياغة المقارنة نضيف «-er» للصفة ونستعمل «als» (أغلى من). الشواذ المهمة: gut → besser، viel → mehr، gern → lieber. وأداة السؤال «welch-» تأخذ نفس نهايات der/die/das.',
    grammarFormula: 'Wo? → Dativ (dem/der/dem) | Wohin? → Akkusativ (den/die/das) | Komparativ + als',
    grammarTable: {
      title: 'Komparativ & Frageartikel welcher/welche/welches',
      headers: ['Kategorie', 'Form 1', 'Form 2', 'Beispiel'],
      rows: [
        ['Komparativ regulär', 'billig → billiger', 'schnell → schneller', 'Dieser Kurs ist intensiver als der alte.'],
        ['Komparativ Umlaut/unreg.', 'alt → älter', 'gut → besser · teuer → teurer', 'Das Tablet ist besser als das Handy.'],
        ['welch- (Nominativ)', 'welcher (m) · welche (f)', 'welches (n) · welche (Pl.)', 'Welches Angebot gilt heute?'],
        ['Wechselpräposition', 'Wo? → auf dem Tisch', 'Wohin? → auf den Tisch', 'Ich lege das Paket auf den Tisch.'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Der Laptop ist schneller wie das Tablet.',
        right: 'Der Laptop ist schneller als das Tablet.',
        note: 'Nach dem Komparativ steht standardsprachlich immer „als“, niemals „wie“!',
      },
      {
        wrong: 'Welche Preis hat die Jacke?',
        right: 'Welchen Preis hat die Jacke?',
        note: '„der Preis“ steht nach „haben“ im Akkusativ Maskulin → „welchen“.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap04-ex-a',
        title: 'Übung 1 · Wechselpräpositionen, Komparativ & welcher/welche/welches',
        instruction: 'Ergänzen Sie die grammatisch richtige Form.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Ich stelle die Rechnung neben ______ Computer (der).',
            shortAnswer: 'den',
            grammarRuleOneSentence: 'Das Verb „stellen“ drückt eine Richtung (Wohin?) aus und verlangt Akkusativ Maskulin („den“).',
            commonMistake: '„neben dem Computer“ — Dativ statt Akkusativ bei Richtungsverb „stellen“.',
          },
          {
            num: '1.2',
            prompt: 'Die zweite Jacke ist ______ (gut) ______ die erste.',
            shortAnswer: 'besser / als',
            grammarRuleOneSentence: 'Der unregelmäßige Komparativ von „gut“ ist „besser“ und erfordert die Vergleichspartikel „als“.',
            commonMistake: '„guter wie“ — sowohl falsche Steigerung als auch falsche Vergleichspartikel.',
          },
          {
            num: '1.3',
            prompt: '______ Farbe (die) gefällt dir am besten?',
            shortAnswer: 'Welche',
            grammarRuleOneSentence: 'Vor dem femininen Nomen „die Farbe“ im Nominativ steht die Endung „-e“ („Welche“).',
            commonMistake: '„Welcher Farbe“ — falsches Genus.',
          },
          {
            num: '1.4',
            prompt: 'Die Quittung liegt schon in ______ Tasche (die).',
            shortAnswer: 'der',
            grammarRuleOneSentence: '„liegen“ bezeichnet eine ruhige Position (Wo?) und verlangt Dativ Feminin („in der Tasche“).',
            commonMistake: '„in die Tasche“ — Akkusativ statt Dativ bei Ortsverb „liegen“.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'Goethe-Zertifikat A2 / telc A2 · Schreiben Teil 1 (Kurze Mitteilung)',
      speakingTaskDe:
        'Vergleichen Sie zwei Produkte (z. B. Online-Shopping vs. Einkaufen im Geschäft) mit mindestens drei Komparativen.',
      speakingTaskAr:
        'قارن بين خيارين (التسوق عبر الإنترنت مقابل المتجر) باستعمال ثلاث صيغ مقارنة على الأقل.',
      speakingChecklist: ['Komparativ + „als“ nutzen', 'Vor- und Nachteile nennen', 'Eigene Wahl begründen'],
      writingTaskDe:
        'Goethe/telc A2 Mitteilung (30–40 Wörter): Sie haben ein Buch bestellt, aber es fehlt eine Seite. Schreiben Sie dem Kundenservice: Problem erklären, Umtausch wünschen, nach der Lieferzeit fragen.',
      writingTaskAr:
        'رسالة قصيرة A2 (30–40 كلمة): طلبت كتاباً لكن هناك صفحة ناقصة. اكتب لخدمة الزبائن: اشرح المشكلة، اطلب الاستبدال، واسأل عن مدة التوصيل.',
      writingChecklist: ['Alle 3 Leitpunkte behandeln', 'Höfliche Anrede & Gruß', 'Klare Bitte formulieren'],
      examTips: ['In Goethe A2 Schreiben Teil 1 zählt jede vollständige Abdeckung der drei Leitpunkte direkt für die volle Punktzahl.'],
    },
  },

  // =========================================================================
  // BAND 2 (A2) — KAPITEL 5
  // =========================================================================
  {
    id: 'gg-kap-05',
    chapterNumber: 5,
    bandNumber: 2,
    level: 'A2',
    title: 'Gesundheit, Arztbesuch & Körper',
    subtitle: 'Modalverben im Präteritum, Imperativ & Arzt-/Apotheken-Rollenspiel',
    isFreeSample: false,
    grammarFocus: [
      'Modalverben im Präteritum (konnte, musste, wollte, durfte, sollte)',
      'Imperativ (du / ihr / Sie: Nimm! / Nehmt! / Nehmen Sie!)',
      'Körperteile, Symptome & Ratschläge',
    ],
    exerciseTypes: ['Modalverben Präteritum', 'Imperativ-Umformungen', 'Arzt-/Apotheken-Rollenspiel'],
    examReference: 'telc Deutsch A2 · Goethe-Zertifikat A2 · ÖSD ZA2 (Sprechen & Alltag)',
    introDe:
      'Sie beschreiben Beschwerden präzise beim Arzt und in der Apotheke, berichten mit Modalverben im Präteritum über eine vergangene Krankheit und verstehen medizinische Anweisungen im Imperativ.',
    introAr:
      'تصف الأعراض بدقة عند الطبيب وفي الصيدلية، وتحكي عن مرض سابق بأفعال الكيفية في الماضي (Präteritum)، وتفهم تعليمات الطبيب بصيغة الأمر (Imperativ).',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Modalverben ohne Umlaut im Präteritum)',
    darijaBridgeDe:
      'Gute Nachricht: Im Präteritum verlieren ALLE Modalverben ihren Umlaut! können → konnte, müssen → musste, dürfen → durfte. Und ich/er/sie/es haben genau dieselbe Form.',
    darijaBridgeAr:
      'بالدارجة المغربية: فالمضي (Präteritum) جميع أفعال الكيفية كيحيدو النقاط (Umlaut)! \u2066können → konnte\u2069، \u2066müssen → musste\u2069، \u2066dürfen → durfte\u2069، و«ich» و«er/sie» بحال بحال!',
    learningGoals: [
      'Alle 6 Modalverben im Präteritum sicher bilden',
      'Ratschläge und Rezept-Anweisungen im Imperativ (du, ihr, Sie) formulieren',
      'Ein realistisches Arzt- und Apotheken-Rollenspiel führen',
    ],
    dialogueTitle: 'Rollenspiel: In der Hausarztpraxis & Apotheke',
    dialogue: [
      {
        speaker: 'Ärztin',
        de: 'Guten Tag, Herr Haddad. Was fehlt Ihnen? Seit wann haben Sie Beschwerden?',
        ar: 'نهارك سعيد سيد حداد. ممّ تشكو؟ منذ متى لديك هذه الأعراض؟',
      },
      {
        speaker: 'Patient',
        de: 'Seit gestern habe ich starke Halsschmerzen und Fieber. Ich konnte die ganze Nacht nicht schlafen.',
        ar: 'منذ الأمس لدي ألم شديد في الحلق وحمى. لم أستطع النوم طوال الليل.',
      },
      {
        speaker: 'Ärztin',
        de: 'Ich schreibe Sie bis Freitag krank. Nehmen Sie bitte diese Tabletten dreimal täglich und trinken Sie viel warmen Tee!',
        ar: 'سأكتب لك إجازة مرضية حتى الجمعة. تناول هذه الأقراص ثلاث مرات يومياً واشرب الكثير من الشاي الدافئ!',
      },
      {
        speaker: 'Patient',
        de: 'Vielen Dank, Frau Doktor. Musste ich heute schon nüchtern kommen? – Nein, alles gut. Gute Besserung!',
        ar: 'شكراً جزيلاً دكتورة. هل كان عليّ الحضور صائماً اليوم؟ – لا، كل شيء جيد. بالشفاء العاجل!',
      },
    ],
    vocabulary: [
      {
        term: 'die Krankschreibung',
        forms: 'die Krankschreibungen',
        ar: 'الشهادة المرضية',
        darija: 'الشهادة الطبية',
        exampleDe: 'Ich schicke die Krankschreibung sofort an meinen Arbeitgeber.',
      },
      {
        term: 'das Rezept',
        forms: 'die Rezepte',
        ar: 'الوصفة الطبية',
        darija: 'الورقة دالدوا',
        exampleDe: 'Mit dem Rezept gehen Sie direkt in die Apotheke.',
      },
      {
        term: 'die Nebenwirkung',
        forms: 'die Nebenwirkungen',
        ar: 'الأثر الجانبي',
        darija: 'الأعراض الجانبية',
        exampleDe: 'Fragen Sie in der Apotheke nach möglichen Nebenwirkungen.',
      },
      {
        term: 'die Versichertenkarte',
        forms: 'die Versichertenkarten',
        ar: 'بطاقة التأمين الصحي',
        darija: 'لاكارت دالتأمين الصحي',
        exampleDe: 'Bringen Sie zum Arzttermin immer Ihre Versichertenkarte mit.',
      },
    ],
    grammarTitle: 'Modalverben im Präteritum & Imperativ (du / ihr / Sie)',
    grammarExplanationDe:
      'Im Präteritum erhalten Modalverben das Suffix „-te“ ohne Umlaut (ich musste, du musstest, er musste). Im Imperativ steht das Verb auf Position 1; bei „Sie“ bleibt das Pronomen erhalten („Nehmen Sie!“), bei „du“ fällt es weg („Nimm!“).',
    grammarExplanationAr:
      'في الماضي تأخذ أفعال الكيفية اللاحقة «-te» بدون Umlaut. وفي صيغة الأمر يأتي الفعل في الموقع الأول؛ مع «Sie» نحتفظ بالضمير، ومع «du» نحذفه.',
    grammarFormula: 'Präteritum: Stamm (ohne Umlaut) + -te | Imperativ Sie: Verb + Sie + !',
    grammarTable: {
      title: 'Modalverben Präteritum & Imperativ-Formen',
      headers: ['Infinitiv', 'Präteritum (ich/er)', 'Imperativ du', 'Imperativ Sie'],
      rows: [
        ['können / müssen', 'konnte / musste', '—', '—'],
        ['dürfen / wollen', 'durfte / wollte', '—', '—'],
        ['nehmen', '—', 'Nimm die Medizin!', 'Nehmen Sie die Medizin!'],
        ['trinken / schlafen', '—', 'Trink Wasser! Schlaf gut!', 'Trinken Sie Wasser! Schlafen Sie gut!'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Ich könnnte gestern nicht kommen.',
        right: 'Ich konnte gestern nicht kommen.',
        note: 'Im Präteritum (Indikativ) steht KEIN Umlaut („konnte“); „könnte“ ist Konjunktiv II.',
      },
      {
        wrong: 'Nehme Sie die Tabletten!',
        right: 'Nehmen Sie die Tabletten!',
        note: 'Der höfliche Imperativ nutzt immer den Infinitiv + „Sie“.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap05-ex-a',
        title: 'Übung 1 · Modalverben im Präteritum & Imperativ',
        instruction: 'Ergänzen Sie die richtige Präteritum- oder Imperativform.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Gestern ______ (müssen) ich wegen Fieber im Bett bleiben.',
            shortAnswer: 'musste',
            grammarRuleOneSentence: 'Das Präteritum von „müssen“ verliert den Umlaut und lautet in der 1. Person Singular „musste“.',
            commonMistake: '„müsste“ statt „musste“ schreiben.',
          },
          {
            num: '1.2',
            prompt: 'Letzte Woche ______ (dürfen) wir keinen Sport machen.',
            shortAnswer: 'durften',
            grammarRuleOneSentence: '„dürfen“ wird im Präteritum Plural ohne Umlaut zu „wir durften“.',
            commonMistake: '„dürften“ (Konjunktiv II) statt „durften“ (Vergangenheit).',
          },
          {
            num: '1.3',
            prompt: 'Imperativ (Sie): ______ Sie bitte die Tropfen vor dem Essen! (nehmen)',
            shortAnswer: 'Nehmen',
            grammarRuleOneSentence: 'Die höfliche Imperativform besteht aus Infinitiv auf Position 1 plus „Sie“.',
            commonMistake: '„Nimmt Sie“ statt „Nehmen Sie“.',
          },
          {
            num: '1.4',
            prompt: 'Imperativ (du): ______ (trinken) viel Wasser und ______ (bleiben) zu Hause!',
            shortAnswer: 'Trink / bleib',
            grammarRuleOneSentence: 'Der du-Imperativ wird aus dem Verbstamm ohne „-st“ und ohne Personalpronomen gebildet.',
            commonMistake: '„Trinkst du viel Wasser!“ statt „Trink viel Wasser!“.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc A2 / Goethe A2 · Rollenspiel Arztpraxis & Apotheke',
      speakingTaskDe:
        'Rollenspiel: Sie haben seit zwei Tagen Husten und Kopfschmerzen. Vereinbaren Sie telefonisch einen Arzttermin und fragen Sie in der Apotheke nach der Einnahme.',
      speakingTaskAr:
        'لعب أدوار: لديك سعال وصداع منذ يومين. احجز موعداً هاتفياً عند الطبيب واسأل في الصيدلية عن طريقة أخذ الدواء.',
      speakingChecklist: ['Symptome klar benennen', 'Modalverb im Präteritum einbauen', 'Nach Dosierung fragen'],
      writingTaskDe:
        'Entschuldigungs-E-Mail an die Sprachschule (40 Wörter): Sie waren gestern krank, konnten nicht kommen und fragen nach den Hausaufgaben.',
      writingTaskAr:
        'بريد اعتذار لمدرسة اللغة (40 كلمة): كنت مريضاً أمس ولم تستطع الحضور، وتسأل عن الواجبات.',
      writingChecklist: ['„konnte / musste“ korrekt nutzen', 'Krankschreibung erwähnen', 'Freundlicher Schluss'],
      examTips: ['Nutzen Sie im Rollenspiel höfliche Rückfragen wie „Wie oft soll ich das Medikament einnehmen?“.'],
    },
  },

  // =========================================================================
  // BAND 2 (A2) — KAPITEL 6
  // =========================================================================
  {
    id: 'gg-kap-06',
    chapterNumber: 6,
    bandNumber: 2,
    level: 'A2',
    title: 'Reisen, Verkehr & Ausbildung-Vorbereitung',
    subtitle: 'Perfekt (haben/sein), Nebensätze mit weil & dass, Bewerbungs-/Praktikums-E-Mail',
    isFreeSample: false,
    grammarFocus: [
      'Perfekt mit „haben“ und „sein“ (Partizip II)',
      'Nebensätze mit „weil“ (Grund) und „dass“ (Verb am Ende!)',
      'Formelle Bewerbungs- & Praktikums-E-Mail',
    ],
    exerciseTypes: ['Perfekt (haben vs. sein)', 'Nebensätze (weil/dass)', 'Bewerbungs-/Praktikums-E-Mail'],
    examReference: 'telc Deutsch A2 · Goethe-Zertifikat A2 · ÖSD ZA2 (Schreiben Teil 2)',
    introDe:
      'Sie erzählen im Perfekt von Reisen und ersten Erfahrungen, begründen Ihren Ausbildungswunsch mit „weil“ und „dass“ und verfassen eine überzeugende Praktikums- oder Bewerbungs-E-Mail.',
    introAr:
      'تحكي في زمن الماضي المركب (Perfekt) عن السفر وتجاربك الأولى، وتعلّل رغبتك في التكوين المهني بـ weil و dass، وتكتب بريد طلب تدريب أو ترشح مقنعاً.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Perfekt-Klammer & Nebensatz mit „weil“)',
    darijaBridgeDe:
      'Zwei goldene Regeln für A2: Im Perfekt steht „haben/sein“ auf Position 2 und das Partizip II ganz am Ende. Nach „weil“ und „dass“ wandert das konjugierte Verb ebenfalls ganz ans Satzende!',
    darijaBridgeAr:
      'بالدارجة المغربية: فـ «Perfekt» الفعل المساعد \u2066haben/sein\u2069 كيبقى فالموقع 2 والفعل الآخر \u2066ge-...\u2069 كيمشي لآخر الجملة! ومن بعد «\u2066weil\u2069» و«\u2066dass\u2069» حتى الفعل المصرف كيهبط لآخر الجملة!',
    learningGoals: [
      'Verben der Bewegung/Zustandsänderung sicher mit „sein“ im Perfekt bilden',
      'Gründe und Meinungen mit „weil“ und „dass“ samt Verb-Endstellung formulieren',
      'Eine strukturierte Bewerbungs-/Praktikums-E-Mail auf A2-Niveau schreiben',
    ],
    dialogueTitle: 'Dialog: Zugfahrt zum Vorstellungsgespräch',
    dialogue: [
      {
        speaker: 'Omar',
        de: 'Endlich angekommen! Ich bin heute früh um sechs Uhr mit dem ICE nach Frankfurt gefahren.',
        ar: 'وصلت أخيراً! سافرت اليوم باكراً في السادسة صباحاً بالقطار السريع نحو فرانكفورت.',
      },
      {
        speaker: 'Tarek',
        de: 'Super! Warum bist du so früh losgefahren?',
        ar: 'رائع! لماذا انطلقت باكراً هكذا؟',
      },
      {
        speaker: 'Omar',
        de: 'Weil ich um zehn Uhr ein Gespräch für ein Pflege-Praktikum habe. Ich hoffe, dass alles gut läuft!',
        ar: 'لأن لدي مقابلة في العاشرة من أجل تدريب في التمريض. آمل أن يسير كل شيء بشكل جيد!',
      },
      {
        speaker: 'Tarek',
        de: 'Du hast dich sehr gut vorbereitet — das klappt bestimmt!',
        ar: 'لقد استعددت جيداً جداً — سينجح الأمر بالتأكيد!',
      },
    ],
    vocabulary: [
      {
        term: 'die Verspätung',
        forms: 'die Verspätungen',
        ar: 'التأخير',
        darija: 'الروطـار / التأخير',
        exampleDe: 'Der Regionalzug hat heute zehn Minuten Verspätung.',
      },
      {
        term: 'das Praktikum',
        forms: 'die Praktika',
        ar: 'التدريب الميداني',
        darija: 'السطاج',
        exampleDe: 'Vor der Ausbildung habe ich ein Praktikum gemacht.',
      },
      {
        term: 'die Ausbildung',
        forms: 'die Ausbildungen',
        ar: 'التكوين المهني',
        darija: 'التكوين المهني (الأوسبيلدونغ)',
        exampleDe: 'Ich interessiere mich für eine Ausbildung in Deutschland.',
      },
      {
        term: 'der Anschlusszug',
        forms: 'die Anschlusszüge',
        ar: 'قطار المواصلة',
        darija: 'التران اللي كتبدّل ليه',
        exampleDe: 'Wir haben unseren Anschlusszug zum Glück erreicht.',
      },
    ],
    grammarTitle: 'Perfekt (haben vs. sein) & Nebensätze mit weil / dass',
    grammarExplanationDe:
      'Verben der Ortsveränderung (fahren, fliegen, gehen, kommen) und „sein/bleiben/werden“ bilden das Perfekt mit „sein“. Nach den Konjunktionen „weil“ und „dass“ steht immer ein Komma und das konjugierte Verb am Ende.',
    grammarExplanationAr:
      'أفعال الحركة وتغيير المكان (fahren, fliegen, gehen, kommen) تشكل الماضي المركب بـ «sein». وبعد «weil» و «dass» نضع فاصلة دائماً وينتقل الفعل المصرف إلى آخر الجملة.',
    grammarFormula: 'Hauptsatz, weil / dass + Subjekt + … + konjugiertes Verb.',
    grammarTable: {
      title: 'Perfekt-Hilfsverben & Nebensatzstellung',
      headers: ['Struktur', 'Regel', 'Beispiel'],
      rows: [
        ['Perfekt mit haben', 'Die meisten Verben + Objekte', 'Ich habe eine E-Mail geschrieben.'],
        ['Perfekt mit sein', 'Bewegung A → B / Zustandswechsel', 'Er ist nach Frankfurt gefahren.'],
        ['Nebensatz mit weil', 'Begründung + Verb am Ende', 'Ich lerne Deutsch, weil ich eine Ausbildung mache.'],
        ['Nebensatz mit dass', 'Meinung/Hoffnung + Verb am Ende', 'Ich hoffe, dass Sie meine Bewerbung lesen.'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Ich habe nach Berlin gefahren.',
        right: 'Ich bin nach Berlin gefahren.',
        note: '„fahren“ ist ein Bewegungsverb (von A nach B) und verlangt im Perfekt „sein“.',
      },
      {
        wrong: 'Ich freue mich, weil ich habe das Praktikum bekommen.',
        right: 'Ich freue mich, weil ich das Praktikum bekommen habe.',
        note: 'Im „weil“-Nebensatz wandert das Hilfsverb „habe“ ganz ans Ende.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap06-ex-a',
        title: 'Übung 1 · Perfekt (haben/sein) & Nebensätze (weil/dass)',
        instruction: 'Ergänzen Sie „haben/sein“ + Partizip II oder verbinden Sie die Sätze mit „weil“ / „dass“.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Gestern ______ wir mit dem Zug nach München ______. (fahren)',
            shortAnswer: 'sind / gefahren',
            grammarRuleOneSentence: '„fahren“ zeigt eine Ortsveränderung und bildet das Perfekt mit „sein“ + „gefahren“.',
            commonMistake: '„haben gefahren“ statt „sind gefahren“.',
          },
          {
            num: '1.2',
            prompt: 'Ich ______ meine Bewerbungsunterlagen pünktlich ______. (schicken)',
            shortAnswer: 'habe / geschickt',
            grammarRuleOneSentence: 'Das transitive Verb „schicken“ bildet das Perfekt regelmäßig mit „haben“ und „geschickt“.',
            commonMistake: '„bin geschickt“ statt „habe geschickt“.',
          },
          {
            num: '1.3',
            prompt: 'Ich bewerbe mich bei Ihnen, ______ ich gern im Team ______. (weil / arbeiten)',
            shortAnswer: 'weil / arbeite',
            grammarRuleOneSentence: 'Nach der kausalen Konjunktion „weil“ steht das konjugierte Verb „arbeite“ am Nebensatzende.',
            commonMistake: '„weil ich arbeite gern im Team“ — Hauptsatz-Wortstellung nach „weil“.',
          },
          {
            num: '1.4',
            prompt: 'Ich hoffe, ______ ich bald eine Antwort ______. (dass / bekommen)',
            shortAnswer: 'dass / bekomme',
            grammarRuleOneSentence: 'Nach „dass“ steht immer ein Komma davor und das konjugierte Verb am Ende des Nebensatzes.',
            commonMistake: '„das“ mit einem s statt der Konjunktion „dass“ schreiben.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc A2 / Goethe A2 · Bewerbungs-/Praktikums-E-Mail',
      speakingTaskDe:
        'Berichten Sie über eine Reise oder einen wichtigen Termin: Wann sind Sie gefahren? Was haben Sie erlebt? Warum war es wichtig?',
      speakingTaskAr:
        'تحدث عن رحلة أو موعد مهم: متى سافرت؟ ماذا فعلت؟ ولماذا كان الأمر مهماً؟',
      speakingChecklist: ['Perfekt mit „sein“ und „haben“ kombinieren', 'Einen „weil“-Satz nutzen'],
      writingTaskDe:
        'Bewerbungs-/Praktikums-E-Mail (50–60 Wörter): Bewerben Sie sich um ein 4-wöchiges Praktikum. Nennen Sie Ihre Motivation (weil), Ihre Sprachkenntnisse und bitten Sie um ein Gespräch.',
      writingTaskAr:
        'بريد طلب تدريب (50–60 كلمة): تقدّم لتدريب مدته 4 أسابيع، اذكر دافعك (weil) ومستواك في الألمانية واطلب موعد مقابلة.',
      writingChecklist: ['Formelle Anrede („Sehr geehrte Damen und Herren,“)', '„weil“- und „dass“-Satz korrekt', '„Mit freundlichen Grüßen“'],
      examTips: ['Im A2-Brief bringt ein sauberer „weil“- und „dass“-Nebensatz sofort Pluspunkte bei der Sprachrichtigkeit.'],
    },
  },

  // =========================================================================
  // BAND 3 (B1) — KAPITEL 7
  // =========================================================================
  {
    id: 'gg-kap-07',
    chapterNumber: 7,
    bandNumber: 3,
    level: 'B1',
    title: 'Beruf, Bewerbung & Arbeitskultur',
    subtitle: 'Genitiv & Genitiv-Präpositionen, Passiv Präsens & telc B1 Spezial Lebenslauf & E-Mail',
    isFreeSample: false,
    grammarFocus: [
      'Genitiv (des/der) & Genitiv-Präpositionen (wegen, während, trotz, aufgrund)',
      'Vorgangspassiv im Präsens (werden + Partizip II)',
      'telc B1 Spezial: Lebenslauf & formelle Bewerbungs-E-Mail',
    ],
    exerciseTypes: ['Genitiv-Präpositionen', 'Aktiv → Passiv Umformung', 'telc B1 Spezial Lebenslauf & E-Mail'],
    examReference: 'telc Deutsch B1 (Spezial) · Goethe-Zertifikat B1 · ÖSD ZB1',
    introDe:
      'Sie meistern den beruflichen Einstieg in Deutschland: Mit dem Genitiv und Genitiv-Präpositionen drücken Sie komplexe Zusammenhänge präzise aus, beschreiben Arbeitsprozesse im Passiv Präsens und erstellen Lebenslauf und Bewerbungs-E-Mail nach telc-B1-Standard.',
    introAr:
      'تتقن دخول سوق العمل في ألمانيا: تستعمل حالة المضاف إليه (Genitiv) وحروف جرها بدقة، وتصف مراحل العمل بالمبني للمجهول (Passiv)، وتُعدّ السيرة الذاتية وبريد الترشح وفق معيار telc B1.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Passiv Präsens mit „werden“)',
    darijaBridgeDe:
      'Im Passiv zählt die Handlung, nicht die Person: „Die Bewerbung wird geprüft.“ (werden + Partizip II). Für maskuline und neutrale Nomen im Genitiv endet der Artikel auf „des“ und das Nomen auf „-s/-es“ (wegen des Termins).',
    darijaBridgeAr:
      'بالدارجة المغربية: المبني للمجهول (Passiv) كيركز على الفعل ماشي شكون دارو: \u2066Die Bewerbung wird geprüft\u2069 (الطلب كيتفحص). ومع \u2066wegen / trotz / während\u2069 كنستعملو Genitiv: \u2066wegen des Termins\u2069.',
    learningGoals: [
      'Genitiv-Attribute und die Präpositionen wegen, während, trotz sicher einsetzen',
      'Aktivsätze ins Vorgangspassiv Präsens umformen',
      'Einen tabellarischen Lebenslauf und eine telc-B1-Bewerbungs-E-Mail verfassen',
    ],
    dialogueTitle: 'Dialog: Feedback zum Lebenslauf im Bewerbungstraining',
    dialogue: [
      {
        speaker: 'Beraterin',
        de: 'Während des Gesprächs wird nicht nur Ihr Zeugnis geprüft, sondern auch Ihre Motivation.',
        ar: 'أثناء المقابلة لا يتم فحص شهادتك فقط، بل دوافعك أيضاً.',
      },
      {
        speaker: 'Bewerber',
        de: 'Trotz der kurzen Vorbereitungszeit habe ich meinen Lebenslauf komplett überarbeitet.',
        ar: 'رغم قصر وقت التحضير، قمت بمراجعة سيرتي الذاتية بالكامل.',
      },
      {
        speaker: 'Beraterin',
        de: 'Sehr gut! Wegen Ihrer Berufserfahrung im Kundenservice werden Ihre Unterlagen sicher positiv bewertet.',
        ar: 'جيد جداً! بسبب خبرتك المهنية في خدمة العملاء، سيتم تقييم ملفك بشكل إيجابي بالتأكيد.',
      },
    ],
    vocabulary: [
      {
        term: 'der Lebenslauf',
        forms: 'die Lebensläufe',
        ar: 'السيرة الذاتية',
        darija: 'السيفي (CV)',
        exampleDe: 'Ein tabellarischer Lebenslauf beginnt mit der aktuellsten Station.',
      },
      {
        term: 'die Arbeitskultur',
        forms: 'Sg.',
        ar: 'ثقافة العمل',
        darija: 'ثقافة الخدمة',
        exampleDe: 'Pünktlichkeit und direkte Kommunikation prägen die deutsche Arbeitskultur.',
      },
      {
        term: 'die Berufserfahrung',
        forms: 'die Berufserfahrungen',
        ar: 'الخبرة المهنية',
        darija: 'التجربة المهنية',
        exampleDe: 'Während des Praktikums habe ich erste Berufserfahrung gesammelt.',
      },
      {
        term: 'die Stellenausschreibung',
        forms: 'die Stellenausschreibungen',
        ar: 'إعلان الوظيفة',
        darija: 'إعلان الخدمة',
        exampleDe: 'In der Stellenausschreibung werden gute B1-Kenntnisse gefordert.',
      },
    ],
    grammarTitle: 'Genitiv & Genitiv-Präpositionen + Passiv Präsens',
    grammarExplanationDe:
      'Nach wegen, während, trotz und aufgrund steht der Genitiv (m/n: des …-(e)s; f/Pl.: der). Im Vorgangspassiv Präsens wird „werden“ konjugiert und das Partizip II steht am Satzende.',
    grammarExplanationAr:
      'بعد wegen و während و trotz و aufgrund نستخدم حالة Genitiv. وفي المبني للمجهول بالمضارع نصرّف «werden» ونضع اسم المفعول (Partizip II) في آخر الجملة.',
    grammarFormula: 'wegen/während/trotz + Genitiv | Passiv Präsens: Subjekt + werden + … + Partizip II',
    grammarTable: {
      title: 'Genitiv-Endungen & Passiv Präsens',
      headers: ['Fall / Struktur', 'Maskulin / Neutral', 'Feminin / Plural', 'Beispiel'],
      rows: [
        ['Genitiv bestimmt', 'des Berufes / des Teams', 'der Firma / der Kurse', 'Trotz des Regens komme ich pünktlich.'],
        ['Genitiv unbestimmt', 'eines Vertrages', 'einer Ausbildung', 'Während einer Ausbildung lernt man viel.'],
        ['Passiv Präsens Sg.', 'wird + Partizip II', '—', 'Der Vertrag wird heute unterschrieben.'],
        ['Passiv Präsens Pl.', 'werden + Partizip II', '—', 'Alle Bewerbungen werden sorgfältig geprüft.'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Trotz dem schlechten Wetter gehen wir.',
        right: 'Trotz des schlechten Wetters gehen wir.',
        note: 'In der Prüfungssprache (B1–C2) verlangen „trotz“ und „wegen“ stets den Genitiv!',
      },
      {
        wrong: 'Die E-Mail wird schreiben.',
        right: 'Die E-Mail wird geschrieben.',
        note: 'Passiv Präsens verlangt immer das Partizip II, niemals den Infinitiv (werden + Infinitiv = Futur I).',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap07-ex-a',
        title: 'Übung 1 · Genitiv-Präpositionen & Passiv Präsens',
        instruction: 'Setzen Sie die Genitivform oder das Passiv Präsens korrekt ein.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Während ______ ______ (das Praktikum) lernen wir die Abläufe kennen.',
            shortAnswer: 'des Praktikums',
            grammarRuleOneSentence: 'Die Präposition „während“ verlangt den Genitiv: das → des und -s am Nomen.',
            commonMistake: '„während dem Praktikum“ — umgangssprachlicher Dativ statt Genitiv.',
          },
          {
            num: '1.2',
            prompt: 'Trotz ______ ______ (die Absage) bleibt er motiviert.',
            shortAnswer: 'der Absage',
            grammarRuleOneSentence: 'Feminin Singular im Genitiv lautet immer „der“ ohne Nomen-Endung.',
            commonMistake: '„trotz des Absages“ — falsches Genus.',
          },
          {
            num: '1.3',
            prompt: 'Passiv Präsens: Man prüft die Zeugnisse. → Die Zeugnisse ______ ______.',
            shortAnswer: 'werden geprüft',
            grammarRuleOneSentence: 'Das Akkusativobjekt im Plural („die Zeugnisse“) wird Subjekt und verlangt „werden“ + Partizip II.',
            commonMistake: '„Die Zeugnisse wird geprüft“ — Singular-Verb bei Plural-Subjekt.',
          },
          {
            num: '1.4',
            prompt: 'Passiv Präsens: Die Personalabteilung lädt die Bewerberin ein. → Die Bewerberin ______ ______.',
            shortAnswer: 'wird eingeladen',
            grammarRuleOneSentence: 'Bei trennbaren Verben steht „ge-“ zwischen Vorsilbe und Stamm („eingeladen“).',
            commonMistake: '„wird geeinladen“ — falsche Position von „ge-“.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc B1 Spezial · Lebenslauf & Formelle Bewerbungs-E-Mail',
      speakingTaskDe:
        'Stellen Sie Ihren beruflichen Werdegang vor und erklären Sie, welche Werte Ihnen in der Arbeitskultur wichtig sind.',
      speakingTaskAr:
        'قدّم مسارك المهني واشرح القيم المهمة بالنسبة لك في ثقافة العمل.',
      speakingChecklist: ['Mindestens eine Genitiv-Präposition nutzen', 'Arbeitsabläufe im Passiv beschreiben'],
      writingTaskDe:
        'telc B1 Bewerbungs-E-Mail (100–120 Wörter): Reagieren Sie auf eine Stellenanzeige als Kundenberater/in. Nennen Sie Grund, bisherige Erfahrung, Verfügbarkeit und bitten Sie um ein Vorstellungsgespräch.',
      writingTaskAr:
        'بريد ترشح telc B1 (100–120 كلمة): ردّ على إعلان وظيفة، واذكر الدافع والخبرة وتاريخ الجاهزية وطلب مقابلة.',
      writingChecklist: ['Betreffzeile', 'Alle 4 Leitpunkte', 'Formelle Anrede & Schlussformel', 'Anhang (Lebenslauf) erwähnen'],
      examTips: ['Erwähnen Sie am Ende der E-Mail immer „Im Anhang sende ich Ihnen meinen Lebenslauf“ — ein klassischer B1-Pluspunkt.'],
    },
  },

  // =========================================================================
  // BAND 3 (B1) — KAPITEL 8
  // =========================================================================
  {
    id: 'gg-kap-08',
    chapterNumber: 8,
    bandNumber: 3,
    level: 'B1',
    title: 'Medien, Digitalisierung & Meinungen äußern',
    subtitle: 'Konjunktiv II, Relativsätze & Diskussion / Gemeinsame Planung',
    isFreeSample: false,
    grammarFocus: [
      'Konjunktiv II (würde + Infinitiv, wäre, hätte, könnte, sollte)',
      'Relativsätze im Nominativ, Akkusativ & Dativ (der/die/das/den/dem/denen)',
      'Meinung äußern, Vorschläge machen & gemeinsam planen',
    ],
    exerciseTypes: ['Konjunktiv-II-Ratschläge', 'Relativsätze verknüpfen', 'Diskussion & Planung (telc B1 Sprechen Teil 3)'],
    examReference: 'telc Deutsch B1 · Goethe-Zertifikat B1 · ÖSD ZB1 (Sprechen Teil 2 & 3)',
    introDe:
      'Sie diskutieren Chancen und Risiken sozialer Medien und digitaler Lernplattformen, formulieren höfliche Vorschläge im Konjunktiv II, verbinden Sätze elegant mit Relativsätzen und planen Projekte im Team.',
    introAr:
      'تناقش فرص ومخاطر وسائل التواصل والتعلم الرقمي، وتصوغ اقتراحات مهذبة بـ Konjunktiv II، وتربط الجمل بـ Relativsätze، وتخطط لمشاريع جماعية.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke (Relativpronomen & „hätte / wäre / würde“)',
    darijaBridgeDe:
      'Im Relativsatz richtet sich das Geschlecht nach dem Bezugswort, der Kasus aber nach dem Verb IM Relativsatz! Und im Konjunktiv II klingt „Könnten wir …?“ zehnmal höflicher als „Können wir …?“.',
    darijaBridgeAr:
      'بالدارجة المغربية: فـ «Relativsatz» (الذي/التي) الجنس كياخدوه من الكلمة اللي قبل الفاصلة، أما الحالة (Nom/Akk/Dat) فكتحددها الجملة الثانية! و«\u2066hätte / wäre / könnte\u2069» هما سر الأدب فالنقاش.',
    learningGoals: [
      'Wünsche, Ratschläge und höfliche Bitten im Konjunktiv II formulieren',
      'Relativsätze im Nominativ, Akkusativ und Dativ fehlerfrei anschließen',
      'Strukturiert eigene Meinungen begründen und Kompromisse planen',
    ],
    dialogueTitle: 'Diskussion: Smartphones im Unterricht — sinnvoll oder ablenkend?',
    dialogue: [
      {
        speaker: 'Lina',
        de: 'Ich finde Lern-Apps, die man täglich zehn Minuten nutzt, sehr hilfreich. Ohne mein Handy hätte ich viel weniger Vokabeln gelernt.',
        ar: 'أجد تطبيقات التعلم التي نستخدمها عشر دقائق يومياً مفيدة جداً. بدون هاتفي كنت سأتعلم مفردات أقل بكثير.',
      },
      {
        speaker: 'Mehdi',
        de: 'Da hast du recht, aber Nachrichten, denen man sofort antwortet, stören die Konzentration. Man sollte Benachrichtigungen ausschalten.',
        ar: 'معكِ حق، لكن الرسائل التي نرد عليها فوراً تشوّش التركيز. ينبغي إيقاف الإشعارات.',
      },
      {
        speaker: 'Lina',
        de: 'Wäre es nicht eine gute Idee, wenn wir am Samstag gemeinsam einen digitalen Lernabend planen würden?',
        ar: 'ألا تكون فكرة جيدة لو خططنا معاً لأمسية تعلم رقمية يوم السبت؟',
      },
    ],
    vocabulary: [
      {
        term: 'die Digitalisierung',
        forms: 'Sg.',
        ar: 'الرقمنة',
        darija: 'الرقمنة',
        exampleDe: 'Die Digitalisierung ermöglicht flexibles Lernen von überall.',
      },
      {
        term: 'die Ablenkung',
        forms: 'die Ablenkungen',
        ar: 'التشتيت',
        darija: 'تشتيت الانتباه',
        exampleDe: 'Ständige Push-Nachrichten sind eine große Ablenkung.',
      },
      {
        term: 'der Datenschutz',
        forms: 'Sg.',
        ar: 'حماية البيانات',
        darija: 'حماية المعطيات الشخصية',
        exampleDe: 'Beim Online-Lernen spielt Datenschutz eine wichtige Rolle.',
      },
      {
        term: 'der Kompromiss',
        forms: 'die Kompromisse',
        ar: 'الحل الوسط',
        darija: 'الحل الوسط / التفاهم',
        exampleDe: 'In einer Diskussion suchen wir gemeinsam einen guten Kompromiss.',
      },
    ],
    grammarTitle: 'Konjunktiv II & Relativsätze (Nom., Akk., Dat.)',
    grammarExplanationDe:
      'Für „sein“, „haben“ und Modalverben nutzt man die direkten Konjunktiv-II-Formen (wäre, hätte, könnte, sollte), für andere Verben „würde + Infinitiv“. Relativsätze stehen zwischen Kommas mit dem Verb am Ende.',
    grammarExplanationAr:
      'مع «sein» و «haben» وأفعال الكيفية نستخدم الصيغ المباشرة (wäre, hätte, könnte, sollte)، ومع باقي الأفعال نستخدم «würde + Infinitiv». وتُحاط جملة الوصل بفاصلتين مع الفعل في النهاية.',
    grammarFormula: 'Bezugswort, + Relativpronomen (Genus=Bezug, Kasus=Relativsatz) + … + Verb.',
    grammarTable: {
      title: 'Relativpronomen im Überblick & Konjunktiv II',
      headers: ['Kasus', 'Maskulin', 'Feminin', 'Neutral / Plural'],
      rows: [
        ['Nominativ', 'der', 'die', 'das / die'],
        ['Akkusativ', 'den', 'die', 'das / die'],
        ['Dativ', 'dem', 'der', 'dem / denen (!)'],
        ['Konjunktiv II', 'wäre / hätte', 'könnte / sollte', 'würde + Infinitiv'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Die Freunde, mit die ich lerne, sind nett.',
        right: 'Die Freunde, mit denen ich lerne, sind nett.',
        note: 'Im Dativ Plural lautet das Relativpronomen immer „denen“ (nicht „die“ oder „den“).',
      },
      {
        wrong: 'Ich würde mehr Zeit haben.',
        right: 'Ich hätte gern mehr Zeit.',
        note: 'Bei „haben“ und „sein“ verwendet man direkt „hätte“ / „wäre“ statt „würde haben/sein“.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap08-ex-a',
        title: 'Übung 1 · Konjunktiv II & Relativsätze',
        instruction: 'Ergänzen Sie die passende Konjunktiv-II-Form oder das richtige Relativpronomen.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Wenn ich ein schnelleres Internet ______ (haben), ______ (können) ich öfter Videos schauen.',
            shortAnswer: 'hätte / könnte',
            grammarRuleOneSentence: 'Im irrealen Bedingungssatz stehen beide Verben im Konjunktiv II („hätte“ und „könnte“).',
            commonMistake: '„Wenn ich hätte …, kann ich …“ — Moduswechsel in den Indikativ.',
          },
          {
            num: '1.2',
            prompt: 'Das ist der Artikel, ______ ich gestern im Kurs gelesen habe.',
            shortAnswer: 'den',
            grammarRuleOneSentence: '„der Artikel“ ist maskulin und steht nach „lesen“ im Akkusativ → „den“.',
            commonMistake: '„der ich gestern gelesen habe“ — Nominativ statt Akkusativ.',
          },
          {
            num: '1.3',
            prompt: 'Das sind die Lernpartner, mit ______ ich die Präsentation vorbereite.',
            shortAnswer: 'denen',
            grammarRuleOneSentence: 'Die Präposition „mit“ fordert den Dativ; das Relativpronomen im Dativ Plural ist „denen“.',
            commonMistake: '„mit den“ statt „mit denen“.',
          },
          {
            num: '1.4',
            prompt: 'Du ______ (sollen) abends eine Stunde vor dem Schlafen das Handy weglegen.',
            shortAnswer: 'solltest',
            grammarRuleOneSentence: 'Für freundliche Ratschläge verwendet man „sollen“ im Konjunktiv II („du solltest“).',
            commonMistake: '„du sollst“ klingt wie ein strenger Befehl statt eines Ratschlags.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc B1 / Goethe B1 · Diskussion & Gemeinsam etwas planen',
      speakingTaskDe:
        'Planen Sie gemeinsam mit einem Partner einen Medien-Workshop für neue Deutschlernende (Zeit, Ort, Themen, Technik).',
      speakingTaskAr:
        'خطّط مع شريكك لورشة حول الوسائط الرقمية لمتعلمي الألمانية الجدد (الوقت، المكان، المواضيع، التقنية).',
      speakingChecklist: ['Vorschläge mit „Wir könnten … / Wie wäre es, wenn …?“', 'Auf Gegenargumente eingehen', 'Einigung zusammenfassen'],
      writingTaskDe:
        'Forumsbeitrag (100 Wörter): „Brauchen Kinder unter 12 Jahren ein eigenes Smartphone?“ Äußern Sie Ihre Meinung und nennen Sie zwei Argumente.',
      writingTaskAr:
        'مشاركة منتدى (100 كلمة): هل يحتاج الأطفال دون 12 عاماً إلى هاتف ذكي؟ عبّر عن رأيك واذكر حجتين.',
      writingChecklist: ['Klare Position', 'Mindestens 1 Relativsatz & 1 Konjunktiv II', 'Persönliche Erfahrung'],
      examTips: ['Hören Sie in Sprechen Teil 3 Ihrem Partner aktiv zu und reagieren Sie direkt („Das ist ein guter Punkt, allerdings könnten wir …“).'],
    },
  },

  // =========================================================================
  // BAND 3 (B1) — KAPITEL 9
  // =========================================================================
  {
    id: 'gg-kap-09',
    chapterNumber: 9,
    bandNumber: 3,
    level: 'B1',
    title: 'Umwelt, Mobilität & Gesellschaft',
    subtitle: 'Satzverbindende Adverbien (trotzdem, dennoch, deshalb, infolgedessen), indirekte Fragen & Leseverstehen',
    isFreeSample: false,
    grammarFocus: [
      'Satzverbindende Adverbien (trotzdem, dennoch, deshalb, infolgedessen)',
      'Indirekte Fragen mit „ob“ und W-Wörtern (Verb am Ende)',
      'B1-Leseverstehen: Hauptaussagen & Details unterscheiden',
    ],
    exerciseTypes: ['Konjunktionaladverbien (Position 1 + Inversion)', 'Indirekte Fragen', 'Leseverstehen (telc/Goethe B1)'],
    examReference: 'telc Deutsch B1 · Goethe-Zertifikat B1 · ÖSD ZB1 (Lesen & Sprachbausteine)',
    introDe:
      'Sie verbinden Argumente zu Klimaschutz, öffentlichem Nahverkehr und gesellschaftlichem Engagement flüssig mit Konjunktionaladverbien, formulieren höfliche indirekte Fragen und trainieren strategisches B1-Leseverstehen.',
    introAr:
      'تربط الحجج حول حماية المناخ والنقل العمومي والمجتمع بسلاسة باستعمال الروابط الظرفية، وتصوغ أسئلة غير مباشرة مهذبة، وتتدرّب على فهم المقروء لمستوى B1.',
    darijaBridgeTitle: 'DE / AR · Darija-Brücke („deshalb / trotzdem“ = Position 1 + Verb!)',
    darijaBridgeDe:
      'Achtung Unterschied! Nach „weil / obwohl“ wandert das Verb ans ENDE. Nach „deshalb / trotzdem / dennoch / infolgedessen“ steht das Verb aber DIREKT dahinter auf Position 2 (Inversion)!',
    darijaBridgeAr:
      'بالدارجة المغربية: فرق مهم بزاف فـ B1! من بعد «\u2066weil / obwohl\u2069» الفعل كيمشي للآخر، ولكن من بعد «\u2066deshalb / trotzdem / dennoch\u2069» الفعل كيبقى مباشرة وراها فالموقع 2: \u2066Es regnet; trotzdem fahre ich Rad.\u2069',
    learningGoals: [
      'Kausale (deshalb, infolgedessen) und konzessive (trotzdem, dennoch) Adverbien korrekt positionieren',
      'Direkte Fragen in höfliche indirekte Fragen mit „ob“ und W-Wort umwandeln',
      'Sachtexte zu Umwelt & Mobilität gezielt nach Kernaussagen auswerten',
    ],
    dialogueTitle: 'Gespräch: Mit dem Fahrrad oder der Bahn zur Arbeit?',
    dialogue: [
      {
        speaker: 'Samira',
        de: 'Die Benzinpreise sind stark gestiegen; deshalb fahren immer mehr Kollegen mit der Bahn.',
        ar: 'ارتفعت أسعار البنزين بشدة؛ لذلك يذهب المزيد من الزملاء بالقطار.',
      },
      {
        speaker: 'Jonas',
        de: 'Das stimmt. Die Züge sind morgens manchmal voll, trotzdem spare ich damit viel Zeit und CO₂.',
        ar: 'هذا صحيح. القطارات مزدحمة أحياناً صباحاً، ومع ذلك أوفر بها الكثير من الوقت وثاني أكسيد الكربون.',
      },
      {
        speaker: 'Samira',
        de: 'Weißt du eigentlich, ob unsere Firma das Deutschlandticket bezuschusst?',
        ar: 'هل تعرف فعلاً ما إذا كانت شركتنا تساهم في تكلفة تذكرة ألمانيا؟',
      },
      {
        speaker: 'Jonas',
        de: 'Ich frage heute in der Personalabteilung nach, wie hoch der Zuschuss genau ist.',
        ar: 'سأسأل اليوم في قسم الموارد البشرية كم تبلغ قيمة المساهمة بالضبط.',
      },
    ],
    vocabulary: [
      {
        term: 'die Nachhaltigkeit',
        forms: 'Sg.',
        ar: 'الاستدامة',
        darija: 'الاستدامة',
        exampleDe: 'Nachhaltigkeit im Alltag beginnt oft bei kleinen Gewohnheiten.',
      },
      {
        term: 'der Nahverkehr',
        forms: 'Sg.',
        ar: 'النقل المحلي / العمومي',
        darija: 'الترانسبور العمومي',
        exampleDe: 'Ein gut ausgebauter Nahverkehr entlastet die Innenstädte.',
      },
      {
        term: 'die Mülltrennung',
        forms: 'Sg.',
        ar: 'فرز النفايات',
        darija: 'فرز الأزبال',
        exampleDe: 'In Deutschland gehört die Mülltrennung zum Alltag.',
      },
      {
        term: 'der Zuschuss',
        forms: 'die Zuschüsse',
        ar: 'المنحة / المساهمة المالية',
        darija: 'الدعم المالي',
        exampleDe: 'Viele Arbeitgeber zahlen einen Zuschuss zum ÖPNV-Ticket.',
      },
    ],
    grammarTitle: 'Satzverbindende Adverbien & Indirekte Fragen (ob / W-Wort)',
    grammarExplanationDe:
      'Konjunktionaladverbien (deshalb, infolgedessen, trotzdem, dennoch) stehen auf Position 1 des zweiten Hauptsatzes → sofort danach folgt das konjugierte Verb. Indirekte Fragen sind Nebensätze: Bei Ja/Nein-Fragen nutzt man „ob“, bei W-Fragen das W-Wort.',
    grammarExplanationAr:
      'الروابط الظرفية (deshalb, infolgedessen, trotzdem, dennoch) تأتي في الموقع 1 من الجملة الثانية ويليها الفعل المصرف مباشرة. أما الأسئلة غير المباشرة فهي جمل فرعية تبدأ بـ «ob» أو أداة استفهام مع الفعل في النهاية.',
    grammarFormula: 'Satz 1. Deshalb / Trotzdem + VERB + Subjekt. | Ich frage, ob / wann + … + Verb.',
    grammarTable: {
      title: 'Kausal vs. Konzessiv & Indirekte Fragen',
      headers: ['Funktion', 'Konnektor / Fragewort', 'Verbposition', 'Beispiel'],
      rows: [
        ['Folge (kausal)', 'deshalb / infolgedessen', 'Position 2 (Inversion)', 'Es gibt Stau; infolgedessen nehme ich die S-Bahn.'],
        ['Gegengrund (konzessiv)', 'trotzdem / dennoch', 'Position 2 (Inversion)', 'Es regnet stark; dennoch radelt sie zur Uni.'],
        ['Indirekte Ja/Nein-Frage', 'ob', 'Verb am Ende', 'Können Sie sagen, ob der Bus pünktlich kommt?'],
        ['Indirekte W-Frage', 'wann / wo / wie viel', 'Verb am Ende', 'Ich möchte wissen, wann der nächste Zug fährt.'],
      ],
    },
    stolperfallen: [
      {
        wrong: 'Es regnet, trotzdem ich gehe zu Fuß.',
        right: 'Es regnet; trotzdem gehe ich zu Fuß.',
        note: '„trotzdem“ besetzt Position 1 → direkt danach muss das Verb „gehe“ stehen!',
      },
      {
        wrong: 'Weißt du, wenn der Bus kommt?',
        right: 'Weißt du, ob / wann der Bus kommt?',
        note: 'Für Ja/Nein-Fragen nutzt man „ob“ (nicht „wenn“!), für Zeitpunkte „wann“.',
      },
    ],
    exerciseBlocks: [
      {
        id: 'kap09-ex-a',
        title: 'Übung 1 · Satzverbindende Adverbien & Indirekte Fragen',
        instruction: 'Verbinden Sie die Sätze korrekt oder formen Sie in indirekte Fragen um.',
        kind: 'lueckentext',
        items: [
          {
            num: '1.1',
            prompt: 'Die Innenstadt ist autofrei; ______ (Folge: deshalb / trotzdem) ist die Luft viel sauberer.',
            shortAnswer: 'deshalb',
            grammarRuleOneSentence: 'Zwischen autofreier Innenstadt und sauberer Luft besteht eine logische Folge → „deshalb“.',
            commonMistake: '„trotzdem“ wählen, obwohl kein Gegensatz vorliegt.',
          },
          {
            num: '1.2',
            prompt: 'Der Bau neuer Radwege ist teuer; ______ (Gegensatz: dennoch / infolgedessen) investieren viele Städte darin.',
            shortAnswer: 'dennoch',
            grammarRuleOneSentence: 'Hohe Kosten und dennoch erfolgte Investition bilden einen Gegensatz → konzessives Adverb „dennoch“.',
            commonMistake: '„infolgedessen“ für einen Widerspruch einsetzen.',
          },
          {
            num: '1.3',
            prompt: 'Direkt: „Fährt die Straßenbahn auch nachts?“ → Können Sie mir sagen, ______ die Straßenbahn auch nachts ______?',
            shortAnswer: 'ob / fährt',
            grammarRuleOneSentence: 'Eine Ja/Nein-Frage wird indirekt mit „ob“ eingeleitet und setzt das Verb „fährt“ ans Ende.',
            commonMistake: '„ob fährt die Straßenbahn“ — Verb nicht ans Satzende verschoben.',
          },
          {
            num: '1.4',
            prompt: 'Direkt: „Wo kann man alte Batterien abgeben?“ → Ich weiß nicht, ______ man alte Batterien ______ ______.',
            shortAnswer: 'wo / abgeben kann',
            grammarRuleOneSentence: 'Im indirekten W-Fragesatz steht das konjugierte Modalverb „kann“ ganz am Ende nach dem Infinitiv.',
            commonMistake: '„wo man kann abgeben“ — falsche Endstellung bei Modalverben.',
          },
        ],
      },
    ],
    examBridge: {
      examName: 'telc B1 / Goethe B1 · Leseverstehen & Sprachbausteine',
      speakingTaskDe:
        'Kurzvortrag (2 Min.): „Wie können wir im Alltag die Umwelt schützen?“ Nennen Sie Beispiele aus Deutschland und Ihrem Heimatland.',
      speakingTaskAr:
        'عرض قصير (دقيقتان): «كيف يمكننا حماية البيئة في حياتنا اليومية؟» اذكر أمثلة من ألمانيا وبلدك.',
      speakingChecklist: ['„deshalb“ und „trotzdem“ korrekt mit Inversion nutzen', 'Vor- und Nachteile abwägen'],
      writingTaskDe:
        'Leserbrief (110 Wörter): Reagieren Sie auf einen Artikel über autofreie Innenstädte und fragen Sie die Redaktion indirekt nach einer Umfrage.',
      writingTaskAr:
        'رسالة إلى الصحيفة (110 كلمات): علّق على مقال حول مراكز المدن الخالية من السيارات، واسأل المحرر بسؤال غير مباشر عن استطلاع الرأي.',
      writingChecklist: ['Mindestens zwei Satzadverbien', 'Eine indirekte Frage mit „ob“', 'Klares Fazit'],
      examTips: ['Lesen Sie beim B1-Leseverstehen zuerst die Aufgaben/Überschriften und markieren Sie Signalwörter wie „trotzdem“ oder „infolgedessen“.'],
    },
  },
];
