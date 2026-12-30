import type { ExamCenterProvider } from '../types/examCenter';
import type { LiveCefrLevel } from '../types/liveAiGenerator';

export interface LocalMcQuestion {
  id: string;
  promptDe: string;
  options: readonly [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanationDe: string;
  explanationAr: string;
}

export interface LocalReadingUnit {
  titleDe: string;
  contextDe: string;
  passageDe: string;
  questions: readonly LocalMcQuestion[];
}

export interface LocalListeningUnit {
  titleDe: string;
  situationDe: string;
  replayHintDe: string;
  transcriptDe: string;
  questions: readonly LocalMcQuestion[];
}

export interface LocalWritingTask {
  titleDe: string;
  registerDe: string;
  minWords: number;
  promptDe: string;
  promptAr: string;
  bulletPointsDe: readonly string[];
  modelAnswerDe: string;
}

export interface LocalSpeakingTask {
  titleDe: string;
  partLabelDe: string;
  promptDe: string;
  promptAr: string;
  usefulPhrasesDe: readonly string[];
  sampleDialogueDe: readonly { speaker: string; text: string }[];
}

export interface LocalVocabEntry {
  termDe: string;
  variantDachDe: string;
  meaningAr: string;
  exampleDe: string;
}

export interface LocalGrammarUnit {
  titleDe: string;
  ruleDe: string;
  ruleAr: string;
  examplesDe: readonly string[];
  quiz: readonly LocalMcQuestion[];
}

export interface LocalExamCoursePack {
  reading: LocalReadingUnit;
  listening: LocalListeningUnit;
  writing: LocalWritingTask;
  speaking: LocalSpeakingTask;
  tipsChecklistDe: readonly { title: string; detail: string; ar: string }[];
  vocabEntries: readonly LocalVocabEntry[];
  grammar: LocalGrammarUnit;
}

const BASE_PACKS_BY_LEVEL: Record<LiveCefrLevel, LocalExamCoursePack> = {
  A1: {
    reading: {
      titleDe: 'Alltagsanzeige & Öffnungszeiten',
      contextDe: 'Lies den kurzen Aushang im Sprachzentrum und wähle die richtige Antwort.',
      passageDe:
        'Sprachcafé im Stadtteilzentrum: Jeden Dienstag und Donnerstag von 16:00 bis 18:30 Uhr können Sie kostenlos Deutsch sprechen, Tee trinken und neue Leute kennenlernen. Am Freitag ist das Café geschlossen. Bitte melden Sie sich am Empfang an, wenn Sie zum ersten Mal kommen.',
      questions: [
        {
          id: 'a1-r1',
          promptDe: 'Wann ist das Sprachcafé geöffnet?',
          options: [
            'Am Dienstag und Donnerstag am Nachmittag.',
            'Am Freitag von 16:00 bis 18:30 Uhr.',
            'Jeden Tag am Vormittag.',
          ],
          correctIndex: 0,
          explanationDe: 'Im Text steht: „Jeden Dienstag und Donnerstag von 16:00 bis 18:30 Uhr“.',
          explanationAr: 'يفتح المقهى اللغوي يومي الثلاثاء والخميس من 16:00 إلى 18:30.',
        },
        {
          id: 'a1-r2',
          promptDe: 'Was kostet der Besuch im Sprachcafé?',
          options: ['5 Euro pro Termin.', 'Nichts, der Besuch ist kostenlos.', 'Nur der Tee kostet Geld.'],
          correctIndex: 1,
          explanationDe: '„können Sie kostenlos Deutsch sprechen, Tee trinken …“',
          explanationAr: 'الزيارة مجانية تماماً (kostenlos).',
        },
        {
          id: 'a1-r3',
          promptDe: 'Was sollen neue Besucher tun?',
          options: ['Einen Kuchen mitbringen.', 'Am Freitag anrufen.', 'Sich am Empfang anmelden.'],
          correctIndex: 2,
          explanationDe: '„Bitte melden Sie sich am Empfang an, wenn Sie zum ersten Mal kommen.“',
          explanationAr: 'يُطلب من الزوار الجدد التسجيل في الاستقبال.',
        },
      ],
    },
    listening: {
      titleDe: 'Durchsage am Bahnhof & Anrufbeantworter',
      situationDe: 'Du hörst eine kurze Durchsage am Hauptbahnhof. Lies die Fragen vorab.',
      replayHintDe: 'Im A1-Training kannst du das Transkript jederzeit zum Mitlesen einblenden.',
      transcriptDe:
        'Achtung, eine Durchsage für die Fahrgäste nach Salzburg: Der Regionalzug um 14:15 Uhr fährt heute nicht von Gleis 3, sondern von Gleis 7. Bitte beachten Sie die Änderung. Der Zug hat etwa zehn Minuten Verspätung. Vielen Dank für Ihr Verständnis.',
      questions: [
        {
          id: 'a1-l1',
          promptDe: 'Von welchem Gleis fährt der Zug nach Salzburg heute ab?',
          options: ['Von Gleis 3.', 'Von Gleis 7.', 'Von Gleis 14.'],
          correctIndex: 1,
          explanationDe: 'Der Zug fährt heute „nicht von Gleis 3, sondern von Gleis 7“.',
          explanationAr: 'ينطلق القطار اليوم من الرصيف رقم 7 بدلاً من 3.',
        },
        {
          id: 'a1-l2',
          promptDe: 'Wie viel Verspätung hat der Zug?',
          options: ['Etwa 10 Minuten.', 'Etwa 15 Minuten.', 'Er ist pünktlich.'],
          correctIndex: 0,
          explanationDe: '„Der Zug hat etwa zehn Minuten Verspätung.“',
          explanationAr: 'تأخر القطار حوالي عشر دقائق.',
        },
      ],
    },
    writing: {
      titleDe: 'Kurze E-Mail an einen Freund / eine Freundin',
      registerDe: 'Informell (Du-Form) · ca. 30–40 Wörter',
      minWords: 30,
      promptDe:
        'Du möchtest am Samstag mit deinem Freund Lukas ins Kino gehen. Schreibe eine kurze E-Mail (ca. 30 Wörter).',
      promptAr: 'اكتب رسالة بريد قصيرة إلى صديقك لوكاس لدعوته إلى السينما يوم السبت (حوالي 30 كلمة).',
      bulletPointsDe: [
        'Warum schreibst du?',
        'Wann und wo möchtet ihr euch treffen?',
        'Bitte um eine schnelle Antwort.',
      ],
      modelAnswerDe:
        'Hallo Lukas,\nwie geht es dir? Am Samstag möchte ich gern ins Kino gehen. Hast du Zeit? Wir können uns um 18:00 Uhr vor dem Kino treffen. Bitte schreib mir bald!\nViele Grüße\nAmir',
    },
    speaking: {
      titleDe: 'Sich vorstellen & einfache Bitten formulieren',
      partLabelDe: 'Teil 1–3 · Alltagssituationen',
      promptDe:
        'Stelle dich kurz vor (Name, Wohnort, Sprachen, Hobbys) und formuliere danach eine höfliche Bitte zum Thema „Wörterbuch“.',
      promptAr: 'عرّف بنفسك بإيجاز ثم اطلب طلباً مهذباً حول «القاموس».',
      usefulPhrasesDe: [
        'Ich heiße … und komme aus …',
        'Ich wohne seit … in …',
        'In meiner Freizeit lerne ich Deutsch und …',
        'Entschuldigung, können Sie mir bitte das Wörterbuch geben?',
      ],
      sampleDialogueDe: [
        { speaker: 'Prüfer/in', text: 'Hallo! Bitte stellen Sie sich kurz vor.' },
        {
          speaker: 'Teilnehmer/in',
          text: 'Guten Tag! Ich heiße Sara, ich komme aus Jordanien und wohne jetzt in Wien. Ich spreche Arabisch, Englisch und lerne Deutsch.',
        },
        { speaker: 'Partner/in', text: 'Kannst du mir bitte dein Wörterbuch leihen?' },
        { speaker: 'Teilnehmer/in', text: 'Ja, sehr gern! Hier ist es.' },
      ],
    },
    tipsChecklistDe: [
      {
        title: 'Schlüsselwörter zuerst markieren',
        detail: 'Lies bei A1-Texten zuerst die Uhrzeit, den Tag und den Ort – genau danach wird gefragt.',
        ar: 'حدد الأوقات والأيام والأماكن في النص أولاً لأن الأسئلة تركز عليها.',
      },
      {
        title: 'Alle 3 Schreibpunkte abhaken',
        detail: 'Schreibe zu jedem Punkt mindestens einen vollständigen Satz plus Anrede und Gruß.',
        ar: 'اكتب جملة كاملة على الأقل لكل نقطة مع التحية والخاتمة.',
      },
      {
        title: 'Langsam und deutlich sprechen',
        detail: 'Im Sprechen zählt Verständlichkeit mehr als Tempo. Bei Unklarheit einfach nachfragen: „Können Sie das bitte wiederholen?“',
        ar: 'الوضوح أهم من السرعة في التحدث، ويمكنك طلب الإعادة بأدب.',
      },
    ],
    vocabEntries: [
      {
        termDe: 'die Anmeldung',
        variantDachDe: 'D/A/CH einheitlich · sich anmelden',
        meaningAr: 'التسجيل',
        exampleDe: 'Die Anmeldung für den Deutschkurs ist bis Freitag möglich.',
      },
      {
        termDe: 'der Fahrschein',
        variantDachDe: 'D: Fahrkarte · A: Fahrschein · CH: Billett',
        meaningAr: 'تذكرة المواصلات',
        exampleDe: 'Ich kaufe den Fahrschein am Automaten.',
      },
      {
        termDe: 'das Frühstück',
        variantDachDe: 'D/A: Frühstück · CH: Zmorge',
        meaningAr: 'الفطور',
        exampleDe: 'Um acht Uhr essen wir zusammen Frühstück.',
      },
      {
        termDe: 'der Januar',
        variantDachDe: 'D/CH: Januar · A: Jänner',
        meaningAr: 'يناير / كانون الثاني',
        exampleDe: 'Mein neuer Kurs beginnt am 10. Jänner / Januar.',
      },
    ],
    grammar: {
      titleDe: 'Verb auf Position 2 & trennbare Verben',
      ruleDe:
        'Im deutschen Aussagesatz steht das konjugierte Verb immer auf Position 2. Bei trennbaren Verben (aufstehen, anrufen, einkaufen) wandert die Vorsilbe ans Satzende.',
      ruleAr: 'في الجملة الخبرية يأتي الفعل المصرف دائماً في المركز الثاني، وفي الأفعال المنفصلة تنتقل البادئة إلى نهاية الجملة.',
      examplesDe: [
        'Am Montag fahre ich um 8 Uhr zur Arbeit.',
        'Ich rufe meine Lehrerin heute Nachmittag an.',
        'Morgen kaufen wir im Supermarkt Obst ein.',
      ],
      quiz: [
        {
          id: 'a1-g1',
          promptDe: 'Am Samstag _______ ich meine Familie in München _______.',
          options: ['rufe … an', 'anrufe … —', 'ruft … an'],
          correctIndex: 0,
          explanationDe: '„anrufen“ ist trennbar: „ich rufe … an“.',
          explanationAr: 'الفعل anrufen منفصل لذا نقول: ich rufe ... an.',
        },
        {
          id: 'a1-g2',
          promptDe: 'Wählen Sie den grammatisch richtigen Satz:',
          options: [
            'Morgen ich gehe in die Schule.',
            'Morgen gehe ich in die Schule.',
            'In die Schule morgen gehe ich.',
          ],
          correctIndex: 1,
          explanationDe: 'Nach „Morgen“ (Pos. 1) steht das Verb „gehe“ direkt auf Position 2.',
          explanationAr: 'بعد الظرف Morgen يأتي الفعل مباشرة في المركز الثاني.',
        },
      ],
    },
  },
  A2: {
    reading: {
      titleDe: 'Mitteilung der Hausverwaltung',
      contextDe: 'Lies die Information im Treppenhaus und beantworte die Fragen.',
      passageDe:
        'Liebe Hausbewohnerinnen und Hausbewohner, am kommenden Mittwoch (12. Mai) wird zwischen 09:00 und 13:00 Uhr die Heizung im ganzen Gebäude gewartet. Bitte sorgen Sie dafür, dass der Techniker Zugang zu allen Heizkörpern hat. Falls Sie nicht zu Hause sind, hinterlegen Sie den Schlüssel bitte bei einer Nachbarin oder melden Sie sich bis Montag telefonisch im Büro.',
      questions: [
        {
          id: 'a2-r1',
          promptDe: 'Warum kommt am Mittwoch ein Techniker ins Haus?',
          options: [
            'Er repariert den Aufzug.',
            'Er wartet die Heizung im Gebäude.',
            'Er streicht das Treppenhaus.',
          ],
          correctIndex: 1,
          explanationDe: '„wird zwischen 09:00 und 13:00 Uhr die Heizung im ganzen Gebäude gewartet.“',
          explanationAr: 'يأتي الفني لصيانة نظام التدفئة في المبنى.',
        },
        {
          id: 'a2-r2',
          promptDe: 'Was sollen Mieter tun, wenn sie am Mittwoch arbeiten müssen?',
          options: [
            'Den Termin auf nächsten Monat verschieben.',
            'Den Schlüssel bei Nachbarn lassen oder bis Montag anrufen.',
            'Die Heizung komplett abbauen.',
          ],
          correctIndex: 1,
          explanationDe:
            'Sie sollen den Schlüssel bei einer Nachbarin hinterlegen oder bis Montag anrufen.',
          explanationAr: 'ترك المفتاح لدى الجيران أو الاتصال بالمكتب قبل يوم الاثنين.',
        },
      ],
    },
    listening: {
      titleDe: 'Telefonnachricht aus der Arztpraxis',
      situationDe: 'Du hörst eine Nachricht auf deiner Mailbox. Achte auf Datum und Uhrzeit.',
      replayHintDe: 'Nutze bei Bedarf das Transkript zur Selbstkontrolle.',
      transcriptDe:
        'Guten Tag, hier spricht die Praxis Dr. Berger. Sie hatten für Donnerstag um 10:30 Uhr einen Termin zur Impfung. Leider ist Herr Dr. Berger am Donnerstag auf einer Fortbildung. Wir können Ihnen stattdessen Freitag um 09:15 Uhr oder Montag um 15:00 Uhr anbieten. Bitte rufen Sie uns heute bis 17:00 Uhr zurück.',
      questions: [
        {
          id: 'a2-l1',
          promptDe: 'Warum ruft die Praxis an?',
          options: [
            'Der Donnerstagstermin muss verschoben werden.',
            'Die Versichertenkarte fehlt.',
            'Die Praxis ist die ganze Woche geschlossen.',
          ],
          correctIndex: 0,
          explanationDe: 'Dr. Berger ist am Donnerstag auf einer Fortbildung.',
          explanationAr: 'الطبيب في دورة تدريبية يوم الخميس لذا يجب تأجيل الموعد.',
        },
        {
          id: 'a2-l2',
          promptDe: 'Bis wann soll man zurückrufen?',
          options: ['Bis morgen 09:15 Uhr.', 'Bis heute 17:00 Uhr.', 'Bis Montag 15:00 Uhr.'],
          correctIndex: 1,
          explanationDe: '„Bitte rufen Sie uns heute bis 17:00 Uhr zurück.“',
          explanationAr: 'يجب معاودة الاتصال اليوم قبل الساعة 17:00.',
        },
      ],
    },
    writing: {
      titleDe: 'Entschuldigung & Terminverschiebung',
      registerDe: 'Halbformell / Formell · ca. 50–60 Wörter',
      minWords: 45,
      promptDe:
        'Du kannst am Donnerstag nicht zum Deutschkurs kommen, weil du einen wichtigen Arzttermin hast. Schreibe deiner Kursleiterin Frau Weber eine E-Mail.',
      promptAr: 'اكتب بريداً إلكترونياً لمعلمتك السيدة فيبر تعتذر فيه عن حضور درس الخميس بسبب موعد طبي.',
      bulletPointsDe: [
        'Entschuldige dich und nenne den Grund.',
        'Frage nach den Hausaufgaben.',
        'Schreibe, wann du wieder im Kurs bist.',
      ],
      modelAnswerDe:
        'Sehr geehrte Frau Weber,\nleider kann ich am Donnerstag nicht zum Deutschkurs kommen, weil ich einen wichtigen Arzttermin habe. Es tut mir sehr leid. Könnten Sie mir bitte schreiben, welche Hausaufgaben wir machen sollen? Am Montag bin ich natürlich wieder im Unterricht.\nMit freundlichen Grüßen\nKarim',
    },
    speaking: {
      titleDe: 'Etwas gemeinsam vereinbaren (Wochenendausflug)',
      partLabelDe: 'Partnergespräch · Termin & Aktivität planen',
      promptDe:
        'Plant gemeinsam einen Ausflug am Sonntag. Vergleicht eure Kalender und einigt euch auf Uhrzeit, Ort und Verpflegung.',
      promptAr: 'خطّط مع زميلك لرحلة يوم الأحد واتفقا على الوقت والمكان والطعام.',
      usefulPhrasesDe: [
        'Hast du am Sonntagvormittag Zeit?',
        'Wollen wir mit dem Zug zum See fahren?',
        'Um 10 Uhr passt es mir leider nicht, wie wäre es um 11 Uhr?',
        'Super, dann bringe ich Getränke mit!',
      ],
      sampleDialogueDe: [
        { speaker: 'A', text: 'Hallo! Wollen wir am Sonntag zusammen an den See fahren?' },
        { speaker: 'B', text: 'Gute Idee! Wann können wir losfahren? Passt 9:30 Uhr?' },
        { speaker: 'A', text: 'Um 9:30 Uhr muss ich noch frühstücken. Geht es um 10:30 Uhr?' },
        { speaker: 'B', text: 'Ja, perfekt! Ich bringe Brötchen mit und du bringst Wasser mit.' },
      ],
    },
    tipsChecklistDe: [
      {
        title: 'Nebensätze mit weil / dass / wenn nutzen',
        detail: 'Auf A2 geben einfache Nebensätze mit Verb am Ende sofort bessere Bewertung im Schreiben & Sprechen.',
        ar: 'استخدام الجمل الفرعية مثل weil وdass وwenn يرفع تقييمك في A2 مباشرة.',
      },
      {
        title: 'Perfekt sicher anwenden',
        detail: 'Achte bei „haben“ vs. „sein“ auf Verben der Bewegung (gefahren, gegangen, geflogen).',
        ar: 'انتبه للفرق بين haben وsein في الماضي Perfekt مع أفعال الحركة.',
      },
      {
        title: 'W-Fragen & Gegenfragen üben',
        detail: 'Im Partnergespräch immer aktiv zurückfragen („Und was meinst du?“).',
        ar: 'في المحادثة الثنائية وجّه دائماً أسئلة متبادلة لشريكك.',
      },
    ],
    vocabEntries: [
      {
        termDe: 'die Verspätung',
        variantDachDe: 'D/A/CH einheitlich',
        meaningAr: 'التأخير',
        exampleDe: 'Der Bus hatte heute leider zehn Minuten Verspätung.',
      },
      {
        termDe: 'das Krankenhaus',
        variantDachDe: 'D: Krankenhaus · A/CH: Spital',
        meaningAr: 'المستشفى',
        exampleDe: 'Meine Schwester arbeitet als Pflegekraft im Spital / Krankenhaus.',
      },
      {
        termDe: 'die Kartoffel',
        variantDachDe: 'D/CH: Kartoffel · A: Erdapfel',
        meaningAr: 'البطاطا',
        exampleDe: 'Zum Mittagessen kochen wir Suppe mit Kartoffeln / Erdäpfeln.',
      },
      {
        termDe: 'der Termin',
        variantDachDe: 'einen Termin vereinbaren / verschieben',
        meaningAr: 'الموعد',
        exampleDe: 'Ich muss meinen Zahnarzttermin leider auf Freitag verschieben.',
      },
    ],
    grammar: {
      titleDe: 'Nebensätze mit „weil“ und „obwohl“ + Perfekt',
      ruleDe:
        'Nach Konjunktionen wie „weil“, „dass“ oder „wenn“ steht das konjugierte Verb am Ende des Nebensatzes. Vor der Konjunktion steht ein Komma.',
      ruleAr: 'بعد أدوات الربط مثل weil وdass وwenn ينتقل الفعل المصرف إلى نهاية الجملة الفرعية مع وضع فاصلة قبلها.',
      examplesDe: [
        'Ich bleibe heute zu Hause, weil ich eine starke Erkältung habe.',
        'Wir gehen spazieren, obwohl das Wetter kalt ist.',
      ],
      quiz: [
        {
          id: 'a2-g1',
          promptDe: 'Ich lerne jeden Tag Deutsch, weil ich bald in Österreich _______.',
          options: ['möchte arbeiten', 'arbeiten möchte', 'arbeite möchte'],
          correctIndex: 1,
          explanationDe: 'Im Nebensatz mit „weil“ steht das Modalverb „möchte“ ganz am Ende: „arbeiten möchte“.',
          explanationAr: 'في الجملة الفرعية مع weil يأتي الفعل الناقص möchte في النهاية.',
        },
        {
          id: 'a2-g2',
          promptDe: 'Gestern _______ wir mit dem Zug nach Graz _______.',
          options: ['haben … gefahren', 'sind … gefahren', 'sind … fahren'],
          correctIndex: 1,
          explanationDe: '„fahren“ bildet das Perfekt mit „sein“ + Partizip II („gefahren“).',
          explanationAr: 'الفعل fahren يأخذ sein في صيغة الماضي Perfekt.',
        },
      ],
    },
  },
  B1: {
    reading: {
      titleDe: 'Sachtext & Meinungen: Arbeiten im Homeoffice',
      contextDe: 'Lies den kurzen Artikel und entscheide, welche Aussage genau zum Text passt.',
      passageDe:
        'Immer mehr Betriebe im deutschsprachigen Raum bieten flexible Arbeitsmodelle an. Viele Beschäftigte schätzen es, zwei Tage pro Woche von zu Hause zu arbeiten, weil sie so Pendelzeit sparen und konzentrierter schreiben können. Gleichzeitig warnen Teamleitungen davor, dass der informelle Austausch im Büro verloren geht. Deshalb setzen viele Unternehmen heute auf hybride Lösungen mit festen Präsenztagen für gemeinsame Besprechungen.',
      questions: [
        {
          id: 'b1-r1',
          promptDe: 'Welchen Vorteil des Homeoffice nennt der Text?',
          options: [
            'Höheres Gehalt für alle Angestellten.',
            'Weniger Pendelzeit und konzentrierteres Arbeiten.',
            'Kürzere wöchentliche Arbeitszeiten.',
          ],
          correctIndex: 1,
          explanationDe: 'Der Text nennt gesparte Pendelzeit und konzentrierteres Schreiben.',
          explanationAr: 'يذكر النص توفير وقت التنقل والعمل بتركيز أكبر.',
        },
        {
          id: 'b1-r2',
          promptDe: 'Wie reagieren viele Unternehmen auf die Bedenken der Teamleitungen?',
          options: [
            'Sie verbieten Homeoffice vollständig.',
            'Sie schaffen alle Büros ab.',
            'Sie führen hybride Modelle mit festen Präsenztagen ein.',
          ],
          correctIndex: 2,
          explanationDe:
            '„Deshalb setzen viele Unternehmen heute auf hybride Lösungen mit festen Präsenztagen …“',
          explanationAr: 'تعتمد الشركات حلولاً هجينة بأيام حضور ثابتة للاجتماعات.',
        },
        {
          id: 'b1-r3',
          promptDe: 'Worüber machen sich Teamleitungen Sorgen?',
          options: [
            'Dass der spontane Austausch im Team abnimmt.',
            'Dass die Internetverbindung zu schnell ist.',
            'Dass zu viele Bewerbungen eingehen.',
          ],
          correctIndex: 0,
          explanationDe: '„dass der informelle Austausch im Büro verloren geht“.',
          explanationAr: 'يقلق القادة من تراجع التواصل غير الرسمي داخل الفريق.',
        },
      ],
    },
    listening: {
      titleDe: 'Radiointerview: Ehrenamt in der Nachbarschaft',
      situationDe: 'Du hörst einen Auszug aus einer Radiosendung über Nachbarschaftshilfe.',
      replayHintDe: 'Lies zuerst die Fragen und vergleiche danach deine Lösung mit dem Transkript.',
      transcriptDe:
        'Moderatorin: Frau Leitner, Sie organisieren seit drei Jahren ein Reparaturcafé in Ihrer Gemeinde. Wie funktioniert das genau?\nFrau Leitner: Einmal im Monat treffen sich bei uns zwölf Freiwillige im Gemeindesaal. Bürgerinnen und Bürger bringen kaputte Toaster, Fahrräder oder Lampen mit – und gemeinsam versuchen wir, die Geräte kostenlos zu reparieren.\nModeratorin: Müssen die Gäste Werkzeug mitbringen?\nFrau Leitner: Nein, Werkzeug haben wir genug. Nur spezielle Ersatzteile sollte man selbst besorgen. Am schönsten finde ich, dass sich dort junge und ältere Menschen kennenlernen.',
      questions: [
        {
          id: 'b1-l1',
          promptDe: 'Wie oft findet das Reparaturcafé statt?',
          options: ['Jede Woche.', 'Einmal im Monat.', 'Zweimal im Jahr.'],
          correctIndex: 1,
          explanationDe: 'Frau Leitner sagt: „Einmal im Monat treffen sich bei uns zwölf Freiwillige“.',
          explanationAr: 'يُقام مقهى الإصلاح مرة واحدة شهرياً.',
        },
        {
          id: 'b1-l2',
          promptDe: 'Was müssen Besucher eventuell selbst mitbringen?',
          options: ['Werkzeug.', 'Spezielle Ersatzteile.', 'Eintrittsgeld.'],
          correctIndex: 1,
          explanationDe: '„Nur spezielle Ersatzteile sollte man selbst besorgen.“',
          explanationAr: 'فقط قطع الغيار الخاصة يجب على الزائر إحضارها.',
        },
      ],
    },
    writing: {
      titleDe: 'Meinungsäußerung / E-Mail mit 4 Leitpunkten (B1)',
      registerDe: 'Klar gegliedert · ca. 90–120 Wörter',
      minWords: 80,
      promptDe:
        'In einem Online-Forum wird diskutiert, ob Smartphones im Unterricht erlaubt sein sollten. Schreibe deinen Beitrag mit eigener Meinung, Beispiel und Begründung.',
      promptAr: 'اكتب مشاركة منظمة حول استخدام الهواتف الذكية في الصف الدراسي مع رأيك الشخصي ومثال وتبرير.',
      bulletPointsDe: [
        'Nenne deine eigene Meinung klar.',
        'Beschreibe eine persönliche Erfahrung aus Kurs oder Schule.',
        'Nenne einen Vorteil und einen Nachteil.',
        'Formuliere einen praktischen Vorschlag.',
      ],
      modelAnswerDe:
        'Hallo zusammen,\nich finde das Thema sehr wichtig, weil fast alle Lernenden heute ein Smartphone besitzen. Einerseits kann ein Handy im Unterricht sehr nützlich sein, zum Beispiel wenn man schnell ein unbekanntes Wort nachschlägt oder Hörübungen abspielt. Andererseits lenken Nachrichten aus sozialen Medien oft stark ab.\nIn meinem Deutschkurs hatten wir eine gute Regel: Während der Erklärungen blieben alle Handys in der Tasche, aber bei Gruppenaufgaben durften wir sie nutzen. Deshalb schlage ich vor, Smartphones nicht komplett zu verbieten, sondern klare Regeln für den Unterricht zu vereinbaren.\nViele Grüße',
    },
    speaking: {
      titleDe: 'Gemeinsam planen & Kurzpräsentation (B1)',
      partLabelDe: 'B1 Sprechen · Struktur & Redemittel',
      promptDe:
        'Präsentiere das Thema „Sport im Alltag“ in ca. 3 Minuten (eigene Erfahrung → Heimatland → Vor- und Nachteile → Abschluss) und beantworte Rückfragen.',
      promptAr: 'قدّم عرضاً قصيراً عن «الرياضة في الحياة اليومية» خلال 3 دقائق مع الإجابة عن أسئلة الشريك.',
      usefulPhrasesDe: [
        'Heute möchte ich über das Thema „…“ sprechen.',
        'Zuerst erzähle ich von meinen eigenen Erfahrungen.',
        'Ein großer Vorteil ist, dass … / Ein Nachteil könnte jedoch sein, dass …',
        'Zusammenfassend lässt sich sagen, dass … Vielen Dank für Ihre Aufmerksamkeit!',
      ],
      sampleDialogueDe: [
        {
          speaker: 'Vortragende/r',
          text: 'Heute präsentiere ich das Thema Sport im Alltag. Ich fahre dreimal pro Woche Fahrrad, weil ich danach besser lernen kann.',
        },
        {
          speaker: 'Partner/in',
          text: 'Danke für deinen Vortrag! Wie findest du Zeit für Sport, wenn du viel arbeiten musst?',
        },
        {
          speaker: 'Vortragende/r',
          text: 'Ich plane feste kurze Einheiten von 25 Minuten direkt nach der Arbeit ein – das klappt sehr gut.',
        },
      ],
    },
    tipsChecklistDe: [
      {
        title: 'Konnektoren variieren (obwohl, trotzdem, deshalb, während)',
        detail: 'Abwechslungsreiche Satzverbindungen heben deinen B1-Text deutlich vom A2-Niveau ab.',
        ar: 'تنويع الروابط اللغوية يرفع نصك بوضوح إلى مستوى B1.',
      },
      {
        title: 'Auf Register achten (informell vs. formell)',
        detail: 'Prüfe vor dem ersten Satz: Schreibe ich an Freunde („Liebe/r …“) oder an Institutionen („Sehr geehrte …“)?',
        ar: 'حدد فوراً هل الرسالة رسمية (Sie) أم غير رسمية (du) والتزم بها حتى النهاية.',
      },
      {
        title: 'Synonyme beim Lesen erkennen',
        detail: 'Die richtige Antwort wiederholt selten dasselbe Wort wie im Text – suche nach inhaltlichen Umschreibungen.',
        ar: 'الإجابة الصحيحة تعتمد غالباً على المرادفات وليس تكرار نفس الكلمة حرفياً.',
      },
    ],
    vocabEntries: [
      {
        termDe: 'das Abitur',
        variantDachDe: 'D: Abitur · A: Matura · CH: Matur / Matura',
        meaningAr: 'الثانوية العامة / البكالوريا',
        exampleDe: 'Nach der Matura / dem Abitur möchte sie Informatik studieren.',
      },
      {
        termDe: 'das Rathaus / Amt',
        variantDachDe: 'D/A: Rathaus · A: Magistrat (Wien)',
        meaningAr: 'مبنى البلدية / الدائرة الرسمية',
        exampleDe: 'Die Meldebestätigung bekommt man beim Bürgeramt oder Magistrat.',
      },
      {
        termDe: 'die Tüte',
        variantDachDe: 'D: Tüte · A: Sackerl · CH: Sack',
        meaningAr: 'كيس التسوق',
        exampleDe: 'Ich bringe immer meine eigene Stofftasche statt einer Plastiktüte mit.',
      },
      {
        termDe: 'die Berufserfahrung',
        variantDachDe: 'D/A/CH einheitlich · Erfahrungen sammeln',
        meaningAr: 'الخبرة المهنية',
        exampleDe: 'Während des Praktikums habe ich wertvolle Berufserfahrung gesammelt.',
      },
    ],
    grammar: {
      titleDe: 'Konjunktiv II, Relativsätze & Passiv Präsens',
      ruleDe:
        'Auf B1-Niveau gehören höfliche Bitten/Wünsche (Konjunktiv II: würde, könnte, hätte, wäre), Relativsätze (der/die/das + Verb am Ende) und Vorgangspassiv (werden + Partizip II) zum Kernstoff.',
      ruleAr: 'في مستوى B1 تُعد صيغة الطلب المهذب (Konjunktiv II) وجمل الوصل والمبني للمجهول من أهم القواعد.',
      examplesDe: [
        'Könnten Sie mir bitte die Unterlagen bis Freitag zusenden?',
        'Das ist die Kollegin, mit der ich das Projekt vorbereitet habe.',
        'Der Antrag wird innerhalb von zwei Wochen bearbeitet.',
      ],
      quiz: [
        {
          id: 'b1-g1',
          promptDe: 'Das ist der Sprachkurs, _______ ich dir gestern empfohlen habe.',
          options: ['der', 'den', 'dem'],
          correctIndex: 1,
          explanationDe: '„empfehlen“ verlangt den Akkusativ (der Kurs → den).',
          explanationAr: 'الفعل empfehlen يتطلب حالة المفعول به Akkusativ مع المذكر (den).',
        },
        {
          id: 'b1-g2',
          promptDe: '_______ es stark geregnet hat, sind wir pünktlich angekommen.',
          options: ['Trotzdem', 'Obwohl', 'Deshalb'],
          correctIndex: 1,
          explanationDe: '„Obwohl“ leitet einen konzessiven Nebensatz ein (Verb am Ende).',
          explanationAr: 'أداة الربط Obwohl تبدأ جملة فرعية بمعنى «بالرغم من» مع الفعل في النهاية.',
        },
      ],
    },
  },
  B2: {
    reading: {
      titleDe: 'Kommentar & Analyse: Künstliche Intelligenz in der Weiterbildung',
      contextDe: 'Lies den Kommentar aufmerksam und bestimme die präzise Aussage.',
      passageDe:
        'Digitale Lernplattformen passen Übungen heute in Echtzeit an individuelle Stärken und Schwächen an. Befürworter betonen, dass Berufstätige dadurch selbstbestimmter lernen und Prüfungen schneller bestehen können. Kritische Stimmen geben jedoch zu bedenken, dass automatisierte Rückmeldungen weder echte Gesprächsdynamik noch pädagogische Ermutigung vollständig ersetzen. Langfristig überzeugen daher Konzepte, die datengestütztes Einzeltraining mit gezieltem Austausch in Lerngruppen verbinden.',
      questions: [
        {
          id: 'b2-r1',
          promptDe: 'Welche Kritik wird an rein automatisierten Lernprogrammen geäußert?',
          options: [
            'Sie sind technisch zu langsam für Berufstätige.',
            'Sie können menschliche Gesprächsdynamik und Ermutigung nicht völlig ersetzen.',
            'Sie bieten zu wenige Grammatikübungen.',
          ],
          correctIndex: 1,
          explanationDe:
            'Laut Text ersetzen automatisierte Rückmeldungen weder echte Gesprächsdynamik noch pädagogische Ermutigung vollständig.',
          explanationAr: 'النقد هو أن التغذية الراجعة الآلية لا تعوض الحوار البشري والتشجيع التربوي بالكامل.',
        },
        {
          id: 'b2-r2',
          promptDe: 'Welches Lernkonzept bewertet der Autor langfristig positiv?',
          options: [
            'Ausschließlich Präsenzunterricht ohne digitale Hilfsmittel.',
            'Die Kombination aus individuellem digitalem Training und Gruppenaustausch.',
            'Reines Selbststudium ohne feste Termine.',
          ],
          correctIndex: 1,
          explanationDe:
            '„Konzepte, die datengestütztes Einzeltraining mit gezieltem Austausch in Lerngruppen verbinden.“',
          explanationAr: 'الجمع بين التدريب الرقمي الفردي والتبادل المنظم ضمن مجموعات التعلم.',
        },
      ],
    },
    listening: {
      titleDe: 'Experteninterview: Nachhaltige Stadtplanung',
      situationDe: 'Du hörst ein Interview mit einer Verkehrsplanerin. Achte auf genaue Zahlen und Einschränkungen.',
      replayHintDe: 'Auf B2 wird oft nur einmal gehört – lies die Fragen konzentriert und prüfe danach das Transkript.',
      transcriptDe:
        'Interviewer: Frau Dr. Lindner, immer mehr Großstädte sperren Teile der Innenstadt für Autos. Führt das nicht zu Umsatzeinbußen im Einzelhandel?\nDr. Lindner: Diese Sorge hören wir am Anfang fast überall. Untersuchungen aus Wien, München und Zürich zeigen jedoch ein differenziertes Bild: In den ersten sechs Monaten schwanken die Besucherzahlen leicht, doch nach einem Jahr steigen Aufenthaltsdauer und Umsatz in den Fußgängerzonen meist spürbar an – vorausgesetzt, die Anbindung an öffentliche Verkehrsmittel wird gleichzeitig verbessert.',
      questions: [
        {
          id: 'b2-l1',
          promptDe: 'Unter welcher Bedingung steigen die Umsätze in verkehrsberuhigten Innenstädten laut Dr. Lindner?',
          options: [
            'Nur wenn Parkplätze kostenlos bleiben.',
            'Wenn gleichzeitig der öffentliche Nahverkehr gut angebunden wird.',
            'Bereits innerhalb der ersten zwei Wochen ohne weitere Maßnahmen.',
          ],
          correctIndex: 1,
          explanationDe:
            '„vorausgesetzt, die Anbindung an öffentliche Verkehrsmittel wird gleichzeitig verbessert.“',
          explanationAr: 'بشرط تحسين الربط بوسائل النقل العام في الوقت نفسه.',
        },
        {
          id: 'b2-l2',
          promptDe: 'Was passiert in den ersten sechs Monaten häufig?',
          options: [
            'Die Besucherzahlen schwanken leicht.',
            'Alle Geschäfte schließen dauerhaft.',
            'Der Umsatz verdoppelt sich sofort.',
          ],
          correctIndex: 0,
          explanationDe: '„In den ersten sechs Monaten schwanken die Besucherzahlen leicht …“',
          explanationAr: 'في الأشهر الستة الأولى تتذبذب أعداد الزوار قليلاً.',
        },
      ],
    },
    writing: {
      titleDe: 'Formelle Stellungnahme / Beschwerde (B2)',
      registerDe: 'Formell & argumentativ · mind. 150 Wörter',
      minWords: 150,
      promptDe:
        'Du hast einen kostenpflichtigen Online-Vorbereitungskurs gebucht, doch wichtige Übungsmaterialien wurden nicht wie versprochen bereitgestellt. Verfasse eine formelle Beschwerde oder Stellungnahme (mind. 150 Wörter).',
      promptAr: 'اكتب رسالة شكوى رسمية منظمة (150 كلمة على الأقل) حول دورة تدريبية لم تلتزم بالمواد الموعودة.',
      bulletPointsDe: [
        'Schildere den Anlass und nenne konkrete Erwartungen aus der Anzeige.',
        'Beschreibe zwei konkrete Mängel sachlich.',
        'Erkläre, welche Folgen das für deine Prüfungsvorbereitung hat.',
        'Formuliere eine klare, höfliche Forderung mit Frist.',
      ],
      modelAnswerDe:
        'Betreff: Beschwerde über den Online-Vorbereitungskurs (Buchungsnummer 4821)\n\nSehr geehrte Damen und Herren,\n\nam 15. März habe ich mich aufgrund Ihrer vielversprechenden Ausschreibung für Ihren Intensivkurs angemeldet. Leider muss ich Ihnen mitteilen, dass die tatsächliche Leistung deutlich hinter den vereinbarten Punkten zurückbleibt.\n\nIn Ihrem Programm wurden vollständige Modelltests mit Hörtexten sowie wöchentliches schriftliches Feedback garantiert. Tatsächlich fehlten in den ersten drei Wochen sowohl die Transkriptionen als auch die angekündigten Korrekturen. Da mein Prüfungstermin bereits im kommenden Monat stattfindet, führt dieser Verzug zu einer erheblichen Beeinträchtigung meiner Vorbereitung.\n\nIch erwarte daher, dass die fehlenden Unterlagen bis spätestens kommenden Freitag bereitgestellt werden, oder bitte andernfalls um eine anteilige Rückerstattung der Kursgebühr von 30 Prozent. Über eine zeitnahe schriftliche Rückmeldung würde ich mich freuen.\n\nMit freundlichen Grüßen\nNadia Mansour',
    },
    speaking: {
      titleDe: 'Vortrag & Pro-Contra-Diskussion (B2)',
      partLabelDe: 'B2 Sprechen · Argumentation & Interaktion',
      promptDe:
        'Halte einen strukturierten Kurzvortrag zum Thema „Auslandsstudium oder direkt in den Beruf?“ (2 Alternativen vergleichen, Vor-/Nachteile abwägen, eigene Position begründen).',
      promptAr: 'قدّم عرضاً منظماً يقارن بين الدراسة في الخارج والدخول المباشر لسوق العمل مع تبرير موقفك.',
      usefulPhrasesDe: [
        'Im Folgenden möchte ich zwei Alternativen gegenüberstellen …',
        'Für diese Option spricht vor allem, dass …',
        'Demgegenüber sollte man jedoch berücksichtigen, dass …',
        'Ich stimme dir in diesem Punkt teilweise zu, möchte aber einwenden, dass …',
      ],
      sampleDialogueDe: [
        {
          speaker: 'A',
          text: 'Ein Auslandssemester stärkt nicht nur die Sprachkompetenz, sondern auch die Selbstständigkeit. Allerdings ist es mit erheblichen Kosten verbunden.',
        },
        {
          speaker: 'B',
          text: 'Das sehe ich ähnlich. Dennoch lassen sich die Kosten häufig durch Stipendien oder Teilzeitjobs spürbar reduzieren.',
        },
      ],
    },
    tipsChecklistDe: [
      {
        title: 'Nominalstil & Passiv-Ersatzformen gezielt einsetzen',
        detail: 'Strukturen wie „lässt sich lösen“, „aufgrund + Genitiv“ und Partizipialattribute zeigen sicheres B2-Niveau.',
        ar: 'توظيف التراكيب الاسمية وبدائل المبني للمجهول يبرز تمكنك من مستوى B2.',
      },
      {
        title: 'Zweiteilige Konnektoren nutzen',
        detail: '„Einerseits … andererseits“, „sowohl … als auch“ und „zwar … aber“ strukturieren jede B2-Argumentation.',
        ar: 'الروابط الثنائية تمنح مقالك الحجاجي بنية قوية وواضحة.',
      },
      {
        title: 'Höflich-bestimmt statt emotional beschweren',
        detail: 'Formuliere Forderungen sachlich mit klarer Frist („Ich bitte um Rückmeldung bis zum …“).',
        ar: 'في رسائل الشكوى حافظ على نبرة مهذبة وحازمة مع تحديد مهلة زمنية.',
      },
    ],
    vocabEntries: [
      {
        termDe: 'die Stellungnahme',
        variantDachDe: 'Stellung nehmen zu + Dativ',
        meaningAr: 'إبداء الرأي / الموقف الرسمي',
        exampleDe: 'Im zweiten Teil verfassen Sie eine differenzierte Stellungnahme.',
      },
      {
        termDe: 'die Rückerstattung',
        variantDachDe: 'D/A/CH · eine anteilige Rückerstattung fordern',
        meaningAr: 'استرداد المبلغ / التعويض',
        exampleDe: 'Bei erheblichen Mängeln bitte ich um eine anteilige Rückerstattung.',
      },
      {
        termDe: 'die Lehre / Ausbildung',
        variantDachDe: 'D: Ausbildung · A/CH: Lehre (Lehrling)',
        meaningAr: 'التدريب المهني',
        exampleDe: 'In Österreich und der Schweiz absolvieren viele Jugendliche eine Lehre.',
      },
      {
        termDe: 'die Voraussetzung',
        variantDachDe: 'etwas voraussetzen / unter der Voraussetzung, dass',
        meaningAr: 'الشرط المسبق / المتطلب',
        exampleDe: 'Ein B2-Zertifikat ist eine wichtige Voraussetzung für die Anerkennung.',
      },
    ],
    grammar: {
      titleDe: 'Nomen-Verb-Verbindungen, Genitivpräpositionen & Konjunktiv II Vergangenheit',
      ruleDe:
        'Für B2 sind Genitivpräpositionen (aufgrund, trotz, während, innerhalb), feste Nomen-Verb-Verbindungen (in Betracht ziehen, Kritik üben an, zur Verfügung stehen) und Konjunktiv II der Vergangenheit (hätte … gemacht / wäre … gefahren) entscheidend.',
      ruleAr: 'في B2 تُعد حروف الجر المجرورة (Genitiv) والتراكيب الفعلية-الاسمية وKonjunktiv II في الماضي عناصر أساسية.',
      examplesDe: [
        'Aufgrund der hohen Nachfrage wurde ein zusätzlicher Prüfungstermin eingerichtet.',
        'Hätte ich die Hinweise früher gelesen, wäre mir dieser Fehler nicht passiert.',
        'Das Team zieht mehrere nachhaltige Lösungen in Betracht.',
      ],
      quiz: [
        {
          id: 'b2-g1',
          promptDe: '_______ des starken Regens fand die Veranstaltung im Freien statt.',
          options: ['Wegen', 'Trotz', 'Anstatt'],
          correctIndex: 1,
          explanationDe: 'Hier liegt ein Gegensatz (konzessiv) vor → „Trotz + Genitiv“.',
          explanationAr: 'المعنى يفيد التناقض لذا نستخدم Trotz مع حالة المضاف إليه Genitiv.',
        },
        {
          id: 'b2-g2',
          promptDe: 'Die Hochschule stellt allen Studierenden kostenlose Lernräume _______.',
          options: ['in Anspruch', 'zur Verfügung', 'zum Ausdruck'],
          correctIndex: 1,
          explanationDe: 'Feste Verbindung: „etwas zur Verfügung stellen“ (= bereitstellen).',
          explanationAr: 'التعبير الثابت الصحيح هو zur Verfügung stellen بمعنى «يُتيح / يوفّر».',
        },
      ],
    },
  },
  C1: {
    reading: {
      titleDe: 'Hochschultext: Wissenschaftskommunikation im digitalen Wandel',
      contextDe: 'Lies den Auszug aus einem Fachartikel und bestimme die präzise Kernaussage.',
      passageDe:
        'Wissenschaftliche Erkenntnisse erreichen die Öffentlichkeit heute selten unvermittelt über Fachzeitschriften, sondern zunehmend über kuratierte Kurzformate. Während diese Entwicklung die Zugänglichkeit komplexer Forschung spürbar erhöht, birgt sie die Gefahr einer unzulässigen Verkürzung methodischer Vorbehalte. Hochschulen reagieren darauf, indem sie Forschende gezielt darin schulen, Unsicherheiten transparent zu benennen, ohne an Verständlichkeit einzubüßen.',
      questions: [
        {
          id: 'c1-r1',
          promptDe: 'Welches Spannungsfeld beschreibt der Text?',
          options: [
            'Höhere Reichweite vs. drohende Vereinfachung methodischer Einschränkungen.',
            'Steigende Druckkosten vs. sinkende Studierendenzahlen.',
            'Mangelnde Digitalisierung vs. internationale Konferenzen.',
          ],
          correctIndex: 0,
          explanationDe:
            'Kurzformate erhöhen die Zugänglichkeit, bergen aber die Gefahr der Verkürzung methodischer Vorbehalte.',
          explanationAr: 'التعارض بين زيادة الوصول للجمهور وخطر تبسيط التحفظات المنهجية.',
        },
      ],
    },
    listening: {
      titleDe: 'Vorlesungsausschnitt: Empirische Bildungsforschung',
      situationDe: 'Höre den Vortrag und notiere die entscheidende methodische Einschränkung.',
      replayHintDe: 'Prüfe deine Antwort anhand des Transkripts.',
      transcriptDe:
        'In unserer Längsschnittstudie über vier Semester zeigte sich ein signifikanter Lernzuwachs bei gemischten Lerngruppen. Allerdings muss einschränkend festgehalten werden, dass die Teilnahme freiwillig war – besonders motivierte Studierende könnten daher leicht überrepräsentiert sein.',
      questions: [
        {
          id: 'c1-l1',
          promptDe: 'Welche methodische Einschränkung nennt die Vortragende?',
          options: [
            'Die Studie dauerte nur zwei Wochen.',
            'Durch die freiwillige Teilnahme könnten stark motivierte Personen überrepräsentiert sein.',
            'Es nahmen keine Studierenden teil.',
          ],
          correctIndex: 1,
          explanationDe: 'Freiwillige Teilnahme kann zu einer Selbstselektion besonders Motivierter führen.',
          explanationAr: 'المشاركة الطوعية قد تؤدي إلى تمثيل زائد للطلاب الأكثر تحفيزاً.',
        },
      ],
    },
    writing: {
      titleDe: 'Wissenschaftliche Stellungnahme (C1 Hochschule)',
      registerDe: 'Wissenschaftssprachlich · ca. 300–350 Wörter',
      minWords: 200,
      promptDe:
        'Erörtere die Frage, ob Anwesenheitspflicht in universitären Seminaren die Studienqualität nachhaltig verbessert.',
      promptAr: 'ناقش بأسلوب أكاديمي مسألة الحضور الإلزامي في الحلقات الجامعية وأثره على جودة الدراسة.',
      bulletPointsDe: [
        'Einleitung & Problemaufriss.',
        'Differenzierte Pro- und Contra-Argumentation mit Beispielen.',
        'Abwägendes Fazit mit eigener Position.',
      ],
      modelAnswerDe:
        'Die Frage nach einer verpflichtenden Teilnahme an universitären Lehrveranstaltungen wird seit Jahren kontrovers diskutiert. Befürworter argumentieren, dass kontinuierlicher Diskurs im Seminarraum erst das wissenschaftliche Denken schärft. Demgegenüber verweisen Kritiker darauf, dass selbstständiges Zeitmanagement – insbesondere für berufstätige Studierende – durch starre Vorgaben erschwert wird. Tragfähig erscheint daher ein differenziertes Modell, das interaktive Pflichtseminare gezielt von frei zugänglichen Vorlesungen trennt.',
    },
    speaking: {
      titleDe: 'Akademische Präsentation & Diskussion (C1)',
      partLabelDe: 'C1 Hochschule · Präsentation & Zusammenfassung',
      promptDe:
        'Präsentiere ein Fachthema in 3 Minuten strukturiert und fasse anschließend die Position deines Gesprächspartners präzise zusammen.',
      promptAr: 'قدّم عرضاً أكاديمياً موجزاً ثم لخّص موقف شريكك بدقة.',
      usefulPhrasesDe: [
        'Im Mittelpunkt meines Beitrags steht die Fragestellung, inwiefern …',
        'Besonders hervorzuheben ist der Befund, dass …',
        'Zusammenfassend lässt sich festhalten, dass …',
      ],
      sampleDialogueDe: [
        {
          speaker: 'A',
          text: 'Wenn ich Ihre Argumentation richtig zusammenfasse, plädieren Sie für transparente Bewertungskriterien statt strenger Anwesenheitskontrollen.',
        },
        { speaker: 'B', text: 'Genau das ist mein zentraler Punkt – die Leistung im Seminar sollte zählen.' },
      ],
    },
    tipsChecklistDe: [
      {
        title: 'Wissenschaftssprachliche Neutralität wahren',
        detail: 'Bevorzuge unpersönliche Wendungen („Es lässt sich feststellen, dass …“) statt umgangssprachlicher Floskeln.',
        ar: 'حافظ على الحياد الأكاديمي وتجنب التعابير العامية.',
      },
      {
        title: 'Konjunktiv I bei indirekter Rede nutzen',
        detail: 'Zitiere Quellen und Partneraussagen präzise („Die Studie zeige, dass …“).',
        ar: 'استخدم صيغة Konjunktiv I لنقل الآراء والمصادر بدقة.',
      },
    ],
    vocabEntries: [
      {
        termDe: 'die Schlussfolgerung',
        variantDachDe: 'Schlussfolgerungen ziehen aus + Dativ',
        meaningAr: 'الاستنتاج',
        exampleDe: 'Aus den erhobenen Daten lassen sich belastbare Schlussfolgerungen ziehen.',
      },
      {
        termDe: 'der Vorbehalt',
        variantDachDe: 'unter Vorbehalt · methodische Vorbehalte',
        meaningAr: 'التحفظ',
        exampleDe: 'Die Ergebnisse sind unter methodischem Vorbehalt zu interpretieren.',
      },
    ],
    grammar: {
      titleDe: 'Partizipialattribute, Konjunktiv I & komplexe Nominalisierung',
      ruleDe:
        'Auf C1-Niveau verdichten Partizipialattribute („die gestern veröffentlichte Studie“) und indirekte Rede (Konjunktiv I) komplexe Sachverhalte präzise.',
      ruleAr: 'في C1 تُستخدم صفات اسم الفاعل/المفعول والكلام غير المباشر لتكثيف المعنى بدقة أكاديمية.',
      examplesDe: [
        'Die im Bericht vorgestellten Maßnahmen stoßen auf breite Zustimmung.',
        'Der Dekan betonte, die Reform werde im Wintersemester umgesetzt.',
      ],
      quiz: [
        {
          id: 'c1-g1',
          promptDe: 'Die Expertin erklärte, die Daten _______ noch sorgfältig geprüft werden.',
          options: ['müssten', 'müssen', 'mussten'],
          correctIndex: 0,
          explanationDe: 'Da „müssen“ (Indikativ = Konjunktiv I im Plural) nicht eindeutig ist, weicht man auf Konjunktiv II („müssten“) aus.',
          explanationAr: 'عندما تتطابق صيغة Konjunktiv I مع المضارع نلجأ إلى Konjunktiv II (müssten).',
        },
      ],
    },
  },
  C2: {
    reading: {
      titleDe: 'Essay-Analyse',
      contextDe: 'Lies den kurzen Auszug.',
      passageDe:
        'Sprachliche Präzision entsteht nicht durch unnötige Verkomplizierung, sondern durch die treffsichere Wahl des angemessenen Registers.',
      questions: [
        {
          id: 'c2-r1',
          promptDe: 'Was kennzeichnet laut Text sprachliche Präzision?',
          options: [
            'Möglichst lange Schachtelsätze.',
            'Die treffsichere Wahl des passenden Registers.',
            'Der Verzicht auf Fachbegriffe.',
          ],
          correctIndex: 1,
          explanationDe: 'Präzision zeigt sich in der angemessenen Registerwahl.',
          explanationAr: 'الدقة اللغوية تكمن في اختيار الأسلوب المناسب للسياق.',
        },
      ],
    },
    listening: {
      titleDe: 'Podiumsdiskussion',
      situationDe: 'Kurzer Diskussionsbeitrag.',
      replayHintDe: 'Transkript zur Kontrolle verfügbar.',
      transcriptDe:
        'Entscheidend ist weniger die schiere Informationsmenge als vielmehr die Fähigkeit, Quellen kritisch einzuordnen.',
      questions: [
        {
          id: 'c2-l1',
          promptDe: 'Worauf kommt es laut Sprecher besonders an?',
          options: [
            'Auf möglichst viele Informationen.',
            'Auf die kritische Einordnung von Quellen.',
            'Auf schnelle Zusammenfassungen.',
          ],
          correctIndex: 1,
          explanationDe: 'Kritische Quellenbewertung steht im Mittelpunkt.',
          explanationAr: 'التركيز على التقييم النقدي للمصادر.',
        },
      ],
    },
    writing: {
      titleDe: 'Erörterung (C2)',
      registerDe: 'Stilsicher & differenziert · ab 250 Wörter',
      minWords: 200,
      promptDe: 'Erörtere differenziert den Wert von Mehrsprachigkeit in Wissenschaft und Kultur.',
      promptAr: 'ناقش بعمق قيمة التعددية اللغوية في العلم والثقافة.',
      bulletPointsDe: ['These', 'Differenzierte Analyse', 'Pointiertes Fazit'],
      modelAnswerDe:
        'Mehrsprachigkeit erschließt nicht nur zusätzliche Kommunikationsräume, sondern schärft auch das Bewusstsein für kulturelle Nuancen und Denkmuster.',
    },
    speaking: {
      titleDe: 'Freier Vortrag & Debatte',
      partLabelDe: 'C2 · Spontane Stellungnahme',
      promptDe: 'Nimm spontan Stellung zu einer kontroversen kulturpolitischen These.',
      promptAr: 'قدّم موقفاً عفوياً ومنظماً حول قضية ثقافية معاصرة.',
      usefulPhrasesDe: [
        'Bei genauerer Betrachtung offenbart sich hier ein grundlegendes Dilemma …',
      ],
      sampleDialogueDe: [
        { speaker: 'A', text: 'Ich möchte die These um eine historische Perspektive erweitern.' },
      ],
    },
    tipsChecklistDe: [
      {
        title: 'Stilebene und Nuancen beherrschen',
        detail: 'Achte auf feine Bedeutungsunterschiede und idiomatische Sicherheit.',
        ar: 'احرص على الدقة الأسلوبية والفروق الدلالية الدقيقة.',
      },
    ],
    vocabEntries: [
      {
        termDe: 'die Tragweite',
        variantDachDe: 'von großer Tragweite sein',
        meaningAr: 'الأبعاد / الأهمية البالغة',
        exampleDe: 'Diese Entscheidung ist von erheblicher gesellschaftlicher Tragweite.',
      },
    ],
    grammar: {
      titleDe: 'Stilistische Satzverknüpfung',
      ruleDe: 'Nutze präzise Konnektoren und Modalpartikeln adressatengerecht.',
      ruleAr: 'استخدم الروابط الدقيقة وفق السياق.',
      examplesDe: ['Dessen ungeachtet blieb die Grundthese bestehen.'],
      quiz: [
        {
          id: 'c2-g1',
          promptDe: 'Es gab starke Bedenken – _______ wurde der Entwurf verabschiedet.',
          options: ['dessen ungeachtet', 'infolge', 'zwecks'],
          correctIndex: 0,
          explanationDe: '„dessen ungeachtet“ drückt einen gehobenen Gegensatz aus.',
          explanationAr: 'التعبير dessen ungeachtet يعني «بغض النظر عن ذلك».',
        },
      ],
    },
  },
};

export function getLocalExamCoursePack(
  provider: ExamCenterProvider,
  level: LiveCefrLevel
): LocalExamCoursePack {
  const base = BASE_PACKS_BY_LEVEL[level] ?? BASE_PACKS_BY_LEVEL.B1;
  // Slightly tailor provider-specific context note in tips without duplicating whole banks
  if (provider === 'telc' && level !== 'A1') {
    return {
      ...base,
      tipsChecklistDe: [
        {
          title: `telc ${level} · Sprachbausteine im 90-Min.-Block`,
          detail:
            'Bearbeite Sprachbausteine Teil 1 (Grammatik) und Teil 2 (Wortschatz) zügig in ca. 18–20 Min., damit genügend Zeit für Lesen bleibt.',
          ar: `في telc ${level} خصّص 18–20 دقيقة لقسم Sprachbausteine ضمن كتلة القراءة.`,
        },
        ...base.tipsChecklistDe,
      ],
    };
  }
  if (provider === 'oesd') {
    return {
      ...base,
      tipsChecklistDe: [
        {
          title: `ÖSD ${level} · D/A/CH-Standardvarianten kennen`,
          detail:
            'ÖSD prüft Standardsprache aus Deutschland, Österreich und der Schweiz (z. B. Jänner, Spital, Matura, Sackerl). Alle drei Varianten sind korrekt.',
          ar: `يعتمد ÖSD ${level} اللغة القياسية في ألمانيا والنمسا وسويسرا مع قبول مفردات الدول الثلاث.`,
        },
        ...base.tipsChecklistDe,
      ],
    };
  }
  return base;
}
