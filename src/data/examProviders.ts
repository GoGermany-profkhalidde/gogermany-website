import type { ExamLevel, ExamProvider, ExamProviderSpec } from '../types/exam';

/**
 * Official-reference exam structures for telc Deutsch, Goethe-Zertifikat, and ÖSD
 * across all 5 CEFR levels (A1–C1). All exercises inside GoGermany are clearly
 * labeled as training material and never mix formats across providers.
 */
export const EXAM_PROVIDER_SPECS: Record<`${ExamProvider}-${ExamLevel}`, ExamProviderSpec> = {
  'telc-A1': {
    provider: 'telc',
    level: 'A1',
    officialName: 'telc Deutsch A1 (Start Deutsch 1)',
    shortName: 'telc A1',
    isModular: false,
    includesSprachbausteine: false,
    totalDurationMinutes: 80,
    totalPoints: 100,
    passingRule: {
      de: 'Gesamtprüfung (100 Punkte): Schriftliche Prüfung (Hören, Lesen, Schreiben) + Mündliche Prüfung — bestanden ab 60 Punkten (60 %).',
      ar: 'امتحان شامل (100 نقطة): القسم الكتابي (الاستماع، القراءة، الكتابة) + القسم الشفوي — النجاح ابتداءً من 60 نقطة (60%).',
    },
    learningGoals: [
      { de: 'Alltägliche Ausdrücke, einfache Durchsagen und kurze Hinweise verstehen', ar: 'فهم العبارات اليومية والإعلانات القصيرة واللافتات البسيطة' },
      { de: 'Formulare ausfüllen und sehr kurze Nachrichten (ca. 30 Wörter) schreiben', ar: 'ملء الاستمارات وكتابة رسائل قصيرة (حوالي 30 كلمة)' },
      { de: 'Sich vorstellen, einfache Fragen stellen und Bitten äußern', ar: 'التعريف بالنفس وطرح أسئلة بسيطة وتقديم طلبات يومية' },
    ],
    modules: [
      {
        id: 'hoeren',
        label: { de: 'Hören (3 Teile)', ar: 'الاستماع (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 20,
        maxPoints: 25,
        passingPoints: 15,
        defaultReplays: 2,
        replayPolicy: {
          de: 'Teil 1 & 3 werden 2× gehört, Teil 2 (Durchsagen) wird 1× gehört.',
          ar: 'الجزء 1 و3 يُسمعان مرتين، والجزء 2 (الإعلانات) يُسمع مرة واحدة.',
        },
        description: {
          de: 'Kurze Alltagsgespräche (MC), Durchsagen (Richtig/Falsch) und Telefonnachrichten (MC).',
          ar: 'محادثات يومية قصيرة (MC)، إعلانات (صحيح/خطأ) ورسائل هاتفية (MC).',
        },
      },
      {
        id: 'lesen',
        label: { de: 'Lesen (3 Teile)', ar: 'القراءة (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 25,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Kurze Notizen/E-Mails (R/F), Websites/Anzeigen zuordnen und Schilder/Aushänge verstehen.',
          ar: 'ملاحظات ورسائل قصيرة (صحيح/خطأ)، مطابقة إعلانات، وفهم اللافتات.',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (2 Teile)', ar: 'الكتابة (جزآن)' },
        partsCount: 2,
        durationMinutes: 20,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Teil 1: Einfaches Formular ausfüllen (5 Angaben) · Teil 2: Kurze Nachricht/E-Mail (ca. 30 Wörter, 3 Punkte).',
          ar: 'الجزء 1: ملء استمارة بسيطة · الجزء 2: رسالة قصيرة (حوالي 30 كلمة، 3 نقاط).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Teile)', ar: 'التحدث (3 أجزاء)' },
        partsCount: 3,
        durationMinutes: 15,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Teil 1: Sich vorstellen & buchstabieren · Teil 2: Fragen stellen (Wortkarten) · Teil 3: Bitten formulieren (Bildkarten).',
          ar: 'الجزء 1: التعريف بالنفس والتهجئة · الجزء 2: طرح أسئلة · الجزء 3: التعبير عن طلبات.',
        },
      },
    ],
    timeManagementTips: [
      { de: 'Lesen & Schreiben (45 Min.): Plane 25 Min. für Lesen und 20 Min. für Formular + kurze Nachricht ein.', ar: 'القراءة والكتابة (45 دقيقة): خصّص 25 دقيقة للقراءة و20 دقيقة للاستمارة والرسالة.' },
      { de: 'Achte bei der kurzen Nachricht auf alle 3 Leitpunkte, Anrede und Grußformel.', ar: 'تأكد في الرسالة القصيرة من تغطية النقاط الثلاث والتحية والخاتمة.' },
    ],
    examTactics: [
      { de: 'Bei telc A1 gibt es keinen separaten Prüfungsteil Sprachbausteine — unsere A1-Grammatik- und Zusatzübungen festigen jedoch deine Sicherheit für alle Teile.', ar: 'لا يوجد جزء Sprachbausteine مستقل في امتحان telc A1، لكن تمارين القواعد الإضافية تقوي مستواك في كل الأقسام.' },
    ],
  },

  'goethe-A1': {
    provider: 'goethe',
    level: 'A1',
    officialName: 'Goethe-Zertifikat A1: Start Deutsch 1',
    shortName: 'Goethe A1',
    isModular: false,
    includesSprachbausteine: false,
    totalDurationMinutes: 80,
    totalPoints: 100,
    passingRule: {
      de: 'Gesamtprüfung (100 Punkte): 75 Punkte schriftlich (Hören, Lesen, Schreiben) + 25 Punkte mündlich — bestanden ab 60 von 100 Punkten.',
      ar: 'امتحان شامل (100 نقطة): 75 نقطة كتابي + 25 نقطة شفوي — النجاح ابتداءً من 60 نقطة من 100.',
    },
    learningGoals: [
      { de: 'Kurze Gespräche, Durchsagen und Telefonansagen im Alltag sicher verstehen', ar: 'فهم المحادثات القصيرة والإعلانات والرسائل الهاتفية اليومية' },
      { de: 'Einfache E-Mails, Anzeigen und Hinweisschilder gezielt auswerten', ar: 'فهم الرسائل القصيرة والإعلانات واللافتات الإرشادية' },
      { de: 'Formulare ausfüllen, 30-Wörter-Mitteilungen schreiben und im Gruppen-Gespräch reagieren', ar: 'ملء الاستمارات وكتابة رسالة من 30 كلمة والتفاعل الشفوي البسيط' },
    ],
    modules: [
      {
        id: 'hoeren',
        label: { de: 'Hören (3 Teile · 15 Aufgaben)', ar: 'الاستماع (3 أجزاء · 15 سؤالاً)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 20,
        maxPoints: 25,
        passingPoints: 15,
        defaultReplays: 2,
        replayPolicy: {
          de: 'Teil 1 (6 Aufg.) & Teil 3 (5 Aufg.) werden 2× gehört; Teil 2 (4 Durchsagen) wird 1× gehört.',
          ar: 'الجزء 1 و3 يُسمعان مرتين، والجزء 2 (الإعلانات) يُسمع مرة واحدة.',
        },
        description: {
          de: 'Alltagsdialoge (MC a/b/c), Durchsagen am Bahnhof/Kaufhaus (Richtig/Falsch) und Telefonnachrichten (MC a/b/c).',
          ar: 'حوارات يومية (MC)، إعلانات عامة (صحيح/خطأ) ورسائل هاتفية (MC).',
        },
      },
      {
        id: 'lesen',
        label: { de: 'Lesen (3 Teile · 15 Aufgaben)', ar: 'القراءة (3 أجزاء · 15 سؤالاً)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 25,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Teil 1: Zwei kurze E-Mails/Briefe (R/F) · Teil 2: Passende Website/Anzeige wählen (a/b) · Teil 3: Hinweisschilder (R/F).',
          ar: 'الجزء 1: رسالتان قصيرتان (صحيح/خطأ) · الجزء 2: اختيار الموقع/الإعلان المناسب · الجزء 3: لافتات (صحيح/خطأ).',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (2 Teile)', ar: 'الكتابة (جزآن)' },
        partsCount: 2,
        durationMinutes: 20,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Teil 1: Formular mit 5 fehlenden Daten ergänzen · Teil 2: Kurze Nachricht/E-Mail (ca. 30 Wörter, 3 Inhaltspunkte).',
          ar: 'الجزء 1: إكمال استمارة بـ 5 بيانات · الجزء 2: رسالة قصيرة (~30 كلمة، 3 نقاط).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Teile · Gruppenprüfung)', ar: 'التحدث (3 أجزاء · امتحان جماعي)' },
        partsCount: 3,
        durationMinutes: 15,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Teil 1: Sich vorstellen, Name buchstabieren & Telefonnummer nennen · Teil 2: Fragen mit Wortkarten · Teil 3: Bitten mit Bildkarten.',
          ar: 'الجزء 1: التعريف بالنفس والتهجئة والرقم · الجزء 2: أسئلة ببطاقات كلمات · الجزء 3: طلبات ببطاقات صور.',
        },
      },
    ],
    timeManagementTips: [
      { de: 'Goethe A1 Schreiben (20 Min.): 5 Min. für das Formular (Rechtschreibung der Daten prüfen!), 15 Min. für die 30-Wörter-E-Mail.', ar: 'الكتابة Goethe A1 (20 دقيقة): 5 دقائق للاستمارة و15 دقيقة للرسالة القصيرة.' },
      { de: 'In Hören Teil 2 hörst du jede Durchsage nur einmal — lies die Aussage vor dem Abspielen genau.', ar: 'في الجزء 2 من الاستماع يُسمع الإعلان مرة واحدة فقط؛ اقرأ العبارة قبل التشغيل.' },
    ],
    examTactics: [
      { de: 'Goethe-Zertifikat A1 hat keinen Sprachbausteine-Teil. Im Sprechen Teil 1 unbedingt das deutsche Alphabet (Buchstabieren) und Zahlen sicher beherrschen.', ar: 'لا يوجد قسم Sprachbausteine في Goethe A1. أتقن تهجئة الحروف والأرقام للجزء الأول من التحدث.' },
    ],
  },

  'oesd-A1': {
    provider: 'oesd',
    level: 'A1',
    officialName: 'ÖSD Zertifikat A1 (ZA1)',
    shortName: 'ÖSD A1',
    isModular: true,
    includesSprachbausteine: false,
    totalDurationMinutes: 65,
    totalPoints: 100,
    passingRule: {
      de: '2 Module (Schriftlich & Mündlich): Schriftliche Prüfung (Lesen, Hören, Schreiben) + Mündliche Prüfung (Sprechen) — bestanden ab jeweils 60 %.',
      ar: 'وحدتان (كتابي وشفوي): الامتحان الكتابي (قراءة، استماع، كتابة) + الامتحان الشفوي — النجاح من 60% في كل وحدة.',
    },
    learningGoals: [
      { de: 'Einfache Alltagstexte, Schilder und Mitteilungen aus dem D-A-CH-Raum verstehen', ar: 'فهم النصوص اليومية واللافتات والرسائل البسيطة من ألمانيا والنمسا وسويسرا' },
      { de: 'Kurze Alltagsgespräche und Ansagen mit österreichischer/deutscher Standardaussprache erfassen', ar: 'فهم الحوارات والإعلانات اليومية بنطق ألماني ونمساوي قياسي' },
      { de: 'Formulare ausfüllen, kurze Mitteilungen schreiben, ein Bild beschreiben und ein kurzes Rollenspiel führen', ar: 'ملء استمارة وكتابة رسالة قصيرة ووصف صورة وإجراء حوار قصير' },
    ],
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (3 Aufgaben)', ar: 'القراءة (3 مهام)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 25,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Global-, Detail- und selektives Verstehen kurzer Alltagsnotizen, Anzeigen und Schilder (D-A-CH).',
          ar: 'الفهم العام والتفصيلي والانتقائي لملاحظات وإعلانات ولافتات يومية.',
        },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (3 Aufgaben)', ar: 'الاستماع (3 مهام)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 10,
        maxPoints: 25,
        passingPoints: 15,
        defaultReplays: 2,
        replayPolicy: {
          de: 'Einfache standardsprachliche Hörtexte aus Österreich, Deutschland und der Schweiz (je Aufgabe 1× oder 2×).',
          ar: 'نصوص سمعية بسيطة من النمسا وألمانيا وسويسرا.',
        },
        description: {
          de: 'Kurze Gespräche, Durchsagen und Telefonansagen zu Alltagsthemen (Einkaufen, Bahnhof, Arzt/Ordination).',
          ar: 'محادثات قصيرة وإعلانات ومكالمات حول الحياة اليومية (التسوق، المحطة، العيادة).',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (Formular + Kurztext)', ar: 'الكتابة (استمارة + نص قصير)' },
        partsCount: 2,
        durationMinutes: 20,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Formular vollständig ausfüllen und eine sehr einfache persönliche Nachricht (ca. 30 Wörter) verfassen.',
          ar: 'ملء استمارة بالكامل وكتابة رسالة شخصية بسيطة (حوالي 30 كلمة).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Aufgaben)', ar: 'التحدث (3 مهام)' },
        partsCount: 3,
        durationMinutes: 10,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Aufgabe 1: Kurze Selbstvorstellung · Aufgabe 2: Einfache Bildbeschreibung · Aufgabe 3: Kurzes Alltags-Rollenspiel.',
          ar: 'المهمة 1: تقديم النفس · المهمة 2: وصف صورة بسيطة · المهمة 3: تمثيل موقف يومي قصير.',
        },
      },
    ],
    timeManagementTips: [
      { de: 'ÖSD A1 Hören dauert nur ca. 10 Min. — lies die Aufgabenstellungen sehr konzentriert vor dem Start.', ar: 'يستغرق استماع ÖSD A1 حوالي 10 دقائق فقط — اقرأ الأسئلة بتركيز قبل البدء.' },
      { de: 'Übe für ÖSD A1 Sprechen Aufgabe 2 feste Satzanfänge zur Bildbeschreibung („Auf dem Bild sehe ich …“).', ar: 'تدرّب للمهمة 2 من التحدث على عبارات وصف الصور الثابتة.' },
    ],
    examTactics: [
      { de: 'Typische D-A-CH-Wörter im ÖSD A1 kennen: Jänner (Januar), Ordination (Arztpraxis), Sackerl (Tüte), Grüß Gott (Guten Tag).', ar: 'تعرّف على مفردات ÖSD الشائعة مثل Jänner وOrdination وGrüß Gott.' },
    ],
  },

  'telc-A2': {
    provider: 'telc',
    level: 'A2',
    officialName: 'telc Deutsch A2 (Start Deutsch 2)',
    shortName: 'telc A2',
    isModular: false,
    includesSprachbausteine: true,
    totalDurationMinutes: 85,
    totalPoints: 100,
    passingRule: {
      de: 'Gesamtprüfung (60 Rohpunkte → 100 Punkte): Schriftlich + Mündlich zusammen mindestens 60 Punkte (60 %).',
      ar: 'امتحان شامل (60 نقطة خام → 100 نقطة): النجاح بـ 60 نقطة على الأقل في المجموع.',
    },
    learningGoals: [
      { de: 'Häufige Alltagssituationen in Arbeit, Freizeit, Reisen und Einkauf sicher verstehen', ar: 'فهم مواقف الحياة اليومية والعمل والسفر والتسوق بثقة' },
      { de: 'Kurze Lückentexte (Sprachbausteine) sowie E-Mails und Formulare auf A2-Niveau lösen', ar: 'حل نصوص الفراغات (Sprachbausteine) والرسائل القصيرة والاستمارات بمستوى A2' },
    ],
    modules: [
      {
        id: 'hoeren',
        label: { de: 'Hören (3 Teile)', ar: 'الاستماع (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 20,
        maxPoints: 25,
        passingPoints: 15,
        defaultReplays: 2,
        description: { de: 'Alltagsgespräche, Radio-/Bahnhofsdurchsagen und Telefonmitteilungen.', ar: 'محادثات يومية وإعلانات ورسائل هاتفية.' },
      },
      {
        id: 'lesen',
        label: { de: 'Lesen (3 Teile)', ar: 'القراءة (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 30,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Kurze Texte, E-Mails, Anzeigen und Broschüren (Zuordnung & R/F).', ar: 'نصوص قصيرة ورسائل وإعلانات (مطابقة وصحيح/خطأ).' },
      },
      {
        id: 'sprachbausteine',
        label: { de: 'Sprachbausteine (im Leseteil)', ar: 'تركيب اللغة (ضمن القراءة)' },
        partsCount: 1,
        itemsCount: 10,
        durationMinutes: 10,
        combinedWith: 'lesen',
        maxPoints: 10,
        passingPoints: 6,
        description: { de: 'Grammatik & Wortschatz im Kontext (Lückentext mit a/b/c).', ar: 'القواعد والمفردات في السياق (نص بفراغات a/b/c).' },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (2 Teile)', ar: 'الكتابة (جزآن)' },
        partsCount: 2,
        durationMinutes: 20,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Teil 1: Formular ausfüllen · Teil 2: Kurze persönliche E-Mail / Nachricht.', ar: 'الجزء 1: ملء استمارة · الجزء 2: رسالة بريد قصيرة.' },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Teile · Paarprüfung)', ar: 'التحدث (3 أجزاء · ثنائي)' },
        partsCount: 3,
        durationMinutes: 15,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Sich vorstellen, Alltagsgespräch mit Kärtchen und gemeinsam etwas aushandeln.', ar: 'التعريف بالنفس، حوار يومي ببطاقات، والتخطيط المشترك.' },
      },
    ],
    timeManagementTips: [
      { de: 'Im 50-Minuten-Block Lesen/Schreiben bleiben 30 Min. für Lesen & Sprachbausteine und 20 Min. für Schreiben.', ar: 'في كتلة الـ 50 دقيقة، خصّص 30 دقيقة للقراءة و20 دقيقة للكتابة.' },
    ],
    examTactics: [
      { de: 'Sprechen Teil 3 (Aushandeln): Mache konkrete Terminvorschläge („Passt dir Samstag um 15 Uhr?“).', ar: 'في الجزء 3 من التحدث: قدّم اقتراحات مواعيد واضحة.' },
    ],
  },

  'goethe-A2': {
    provider: 'goethe',
    level: 'A2',
    officialName: 'Goethe-Zertifikat A2',
    shortName: 'Goethe A2',
    isModular: false,
    includesSprachbausteine: false,
    totalDurationMinutes: 105,
    totalPoints: 100,
    passingRule: {
      de: 'Gesamtprüfung (100 Punkte): Mindestens 60 Punkte gesamt, davon mind. 45/75 im schriftlichen Teil und mind. 15/25 im mündlichen Teil.',
      ar: 'امتحان شامل (100 نقطة): النجاح بـ 60 نقطة على الأقل (منها 45/75 كتابي و15/25 شفوي).',
    },
    learningGoals: [
      { de: 'Zeitungsmeldungen, Anzeigen, SMS und E-Mails im Alltag sicher verstehen', ar: 'فهم الأخبار القصيرة والإعلانات والرسائل النصية والإلكترونية' },
      { de: 'SMS/Kurznachricht (Teil 1) und halbformelle E-Mail (Teil 2) klar strukturieren', ar: 'كتابة رسالة نصية قصيرة وبريد إلكتروني شبه رسمي بوضوح' },
    ],
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (4 Teile · 20 Aufgaben)', ar: 'القراءة (4 أجزاء · 20 سؤالاً)' },
        partsCount: 4,
        itemsCount: 20,
        durationMinutes: 30,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Zeitungstext (MC), Kaufhaus-Informationstafel, E-Mail (MC) und Anzeigen zuordnen.', ar: 'مقال صحفي، لوحة معلومات، بريد إلكتروني ومطابقة إعلانات.' },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (4 Teile · 20 Aufgaben)', ar: 'الاستماع (4 أجزاء · 20 سؤالاً)' },
        partsCount: 4,
        itemsCount: 20,
        durationMinutes: 30,
        maxPoints: 25,
        passingPoints: 15,
        defaultReplays: 2,
        description: { de: 'Kurze Nachrichten, Alltagsgespräch, kurze Dialoge und Radiointerview.', ar: 'رسائل قصيرة، محادثة يومية، حوارات ومقابلة إذاعية.' },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (2 Teile)', ar: 'الكتابة (جزآن)' },
        partsCount: 2,
        durationMinutes: 30,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Teil 1: SMS/Kurznachricht (30–40 Wörter) · Teil 2: E-Mail an Chef/Kollegen (30–40 Wörter).', ar: 'الجزء 1: رسالة SMS قصيرة · الجزء 2: بريد إلكتروني للعمل/الزملاء.' },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Teile)', ar: 'التحدث (3 أجزاء)' },
        partsCount: 3,
        durationMinutes: 15,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Fragen zur Person (Kärtchen), über das eigene Leben erzählen und gemeinsam etwas planen.', ar: 'أسئلة شخصية، التحدث عن الحياة اليومية، والتخطيط المشترك.' },
      },
    ],
    timeManagementTips: [
      { de: 'Goethe A2 Schreiben (30 Min.): 12 Min. für die SMS und 18 Min. für die E-Mail inkl. Korrektur.', ar: 'الكتابة Goethe A2 (30 دقيقة): 12 دقيقة للرسالة النصية و18 دقيقة للبريد.' },
    ],
    examTactics: [
      { de: 'Achte bei Goethe A2 unbedingt auf die doppelte Bestehenshürde: mindestens 45 Pkt. schriftlich UND 15 Pkt. mündlich.', ar: 'انتبه لشرط النجاح المزدوج في Goethe A2: 45 نقطة على الأقل كتابياً و15 شفوياً.' },
    ],
  },

  'oesd-A2': {
    provider: 'oesd',
    level: 'A2',
    officialName: 'ÖSD Zertifikat A2 (ZA2)',
    shortName: 'ÖSD A2',
    isModular: true,
    includesSprachbausteine: false,
    totalDurationMinutes: 85,
    totalPoints: 100,
    passingRule: {
      de: '2 Module (Schriftlich & Mündlich): Jeweils mindestens 60 % der Punkte zum Bestehen erforderlich.',
      ar: 'وحدتان (كتابي وشفوي): يتطلب النجاح 60% على الأقل في كل وحدة.',
    },
    learningGoals: [
      { de: 'Vertraute Alltagssituationen aus Beruf, Freizeit und Reisen im D-A-CH-Raum meistern', ar: 'إتقان المواقف اليومية المألوفة في العمل والسفر وأوقات الفراغ' },
      { de: 'Eine persönliche E-Mail auf einen Impulstext schreiben und eine Aktivität planen', ar: 'كتابة بريد شخصي رداً على نص محفّز والتخطيط لنشاط مشترك' },
    ],
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (2 Aufgaben)', ar: 'القراءة (مهمتان)' },
        partsCount: 2,
        itemsCount: 15,
        durationMinutes: 30,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Überschriften zuordnen und Multiple-Choice zu kurzen Alltagstexten und Anzeigen.', ar: 'مطابقة عناوين واختيار من متعدد لنصوص وإعلانات يومية.' },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (3 Aufgaben)', ar: 'الاستماع (3 مهام)' },
        partsCount: 3,
        itemsCount: 15,
        durationMinutes: 15,
        maxPoints: 25,
        passingPoints: 15,
        defaultReplays: 2,
        description: { de: 'Global- und Detailverstehen von Alltagsgesprächen und Durchsagen.', ar: 'فهم عام وتفصيلي لمحادثات وإعلانات يومية.' },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (Persönliche E-Mail)', ar: 'الكتابة (بريد شخصي)' },
        partsCount: 1,
        durationMinutes: 30,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Persönliche E-Mail als Antwort auf einen Impulstext mit Leitpunkten.', ar: 'كتابة بريد شخصي رداً على رسالة مع تغطية النقاط المطلوبة.' },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (2 Aufgaben · 10 Min. Vorb.)', ar: 'التحدث (مهمتان · 10 د. تحضير)' },
        partsCount: 2,
        durationMinutes: 10,
        prepMinutes: 10,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Aufgabe 1: Sich anhand von Leitpunkten vorstellen · Aufgabe 2: Gemeinsam eine Aktivität planen.', ar: 'المهمة 1: التعريف بالنفس وفق نقاط · المهمة 2: التخطيط لنشاط مشترك.' },
      },
    ],
    timeManagementTips: [
      { de: 'Nutze die 10 Minuten Vorbereitungszeit vor dem mündlichen Teil für Stichwörter zu beiden Aufgaben.', ar: 'استغل 10 دقائق التحضير لكتابة كلمات مفتاحية للمهمتين.' },
    ],
    examTactics: [
      { de: 'ÖSD A2 hat keinen Sprachbausteine-Teil — konzentriere dich im Schreiben auf saubere Perfekt- und Nebensatzstrukturen.', ar: 'لا يوجد جزء Sprachbausteine في ÖSD A2؛ ركز على صحة الماضي والجمل الفرعية في الكتابة.' },
    ],
  },

  'telc-C1': {
    provider: 'telc',
    level: 'C1',
    officialName: 'telc Deutsch C1 Hochschule',
    shortName: 'telc C1',
    isModular: false,
    includesSprachbausteine: true,
    totalDurationMinutes: 216,
    totalPoints: 214,
    passingRule: {
      de: 'Schriftliche Prüfung (166 Pkt., mind. 99 Pkt. / 60 %) + Mündliche Prüfung (48 Pkt., mind. 29 Pkt. / 60 %).',
      ar: 'الامتحان الكتابي (60% على الأقل) + الامتحان الشفوي (60% على الأقل).',
    },
    learningGoals: [
      { de: 'Wissenschaftliche Texte rekonstruieren, selektiv auswerten und kritisch prüfen', ar: 'تحليل النصوص الأكاديمية وإعادة بنائها وتقييمها بدقة' },
      { de: 'Anspruchsvolle C1-Sprachbausteine (22 Lücken) und akademische Stellungnahmen meistern', ar: 'إتقان Sprachbausteine الأكاديمي (22 فراغاً) وكتابة المقالات العلمية' },
    ],
    modules: [
      {
        id: 'lesen',
        label: { de: 'Leseverstehen (3 Teile)', ar: 'فهم المقروء (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 24,
        durationMinutes: 70,
        maxPoints: 48,
        passingPoints: 29,
        description: { de: 'Textrekonstruktion, selektives Verstehen und Detail-/Globalverstehen (R/F/Nicht im Text).', ar: 'إعادة بناء النص والفهم الانتقائي والتفصيلي.' },
      },
      {
        id: 'sprachbausteine',
        label: { de: 'Sprachbausteine (1 Teil · 22 Lücken)', ar: 'تركيب اللغة (جزء واحد · 22 فراغاً)' },
        partsCount: 1,
        itemsCount: 22,
        durationMinutes: 20,
        combinedWith: 'lesen',
        maxPoints: 22,
        passingPoints: 14,
        description: { de: 'Wissenschaftlicher Lückentext mit 22 Lücken (4 Optionen) im 90-Min.-Block mit Lesen.', ar: 'نص أكاديمي بـ 22 فراغاً ضمن كتلة الـ 90 دقيقة مع القراءة.' },
      },
      {
        id: 'hoeren',
        label: { de: 'Hörverstehen (3 Teile inkl. Notizen)', ar: 'فهم المسموع (3 أجزاء مع تدوين ملاحظات)' },
        partsCount: 3,
        itemsCount: 20,
        durationMinutes: 40,
        maxPoints: 48,
        passingPoints: 29,
        defaultReplays: 1,
        description: { de: 'Aussagen zuordnen, Fachinterview (MC) und Vortrag mit stichpunktartigen Notizen.', ar: 'مطابقة تصريحات، مقابلة متخصصة ومحاضرة مع تدوين ملاحظات.' },
      },
      {
        id: 'schreiben',
        label: { de: 'Schriftlicher Ausdruck (Stellungnahme)', ar: 'التعبير الكتابي (مقال رأي أكاديمي)' },
        partsCount: 1,
        durationMinutes: 70,
        maxPoints: 48,
        passingPoints: 29,
        description: { de: 'Wissenschaftlich-argumentative Stellungnahme zu einem gesellschaftlichen/akademischen Thema (~350 Wörter).', ar: 'مقال حجاجي أكاديمي منظم حول قضية علمية أو مجتمعية (~350 كلمة).' },
      },
      {
        id: 'sprechen',
        label: { de: 'Mündliche Prüfung (2 Teile · 20 Min. Vorb.)', ar: 'الامتحان الشفوي (جزآن · 20 د. تحضير)' },
        partsCount: 2,
        durationMinutes: 16,
        prepMinutes: 20,
        maxPoints: 48,
        passingPoints: 29,
        description: { de: 'Teil 1: Akademische Präsentation + Anschlussfragen · Teil 2: Wissenschaftliche Diskussion.', ar: 'الجزء 1: عرض أكاديمي + أسئلة · الجزء 2: نقاش علمي.' },
      },
    ],
    timeManagementTips: [
      { de: '90-Minuten-Block Lesen + Sprachbausteine: Max. 18 Min. für die 22 Sprachbausteine-Lücken einplanen.', ar: 'خصّص 18 دقيقة كحد أقصى لفراغات Sprachbausteine الـ 22 ضمن كتلة الـ 90 دقيقة.' },
    ],
    examTactics: [
      { de: 'Im Hören Teil 3 (Notizen) reichen knappe, präzise Stichwörter — keine ganzen Sätze mitschreiben.', ar: 'في الجزء 3 من الاستماع تكفي الكلمات المفتاحية الدقيقة دون كتابة جمل كاملة.' },
    ],
  },

  'goethe-C1': {
    provider: 'goethe',
    level: 'C1',
    officialName: 'Goethe-Zertifikat C1',
    shortName: 'Goethe C1',
    isModular: true,
    includesSprachbausteine: false,
    totalDurationMinutes: 200,
    totalPoints: 400,
    passingRule: {
      de: 'Modular (4 getrennte Module): Jedes Modul max. 100 Punkte — bestanden ab jeweils 60 Punkten (60 %). Kein Ausgleich zwischen Modulen.',
      ar: 'نظام الوحدات المستقلة (4 وحدات × 100 نقطة): النجاح من 60 نقطة في كل وحدة بشكل مستقل.',
    },
    learningGoals: [
      { de: 'Komplexe Sachtexte, Fachartikel und Hörbeiträge nuanciert verstehen', ar: 'فهم النصوص المعقدة والمقالات المتخصصة والمحاضرات بدقة' },
      { de: 'Grafikgestützte Forumsbeiträge, formelle Schreiben und freie Vorträge auf C1-Niveau meistern', ar: 'إتقان الكتابة الأكاديمية والرسائل الرسمية والعروض التقديمية بمستوى C1' },
    ],
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (4 Teile · 30 Aufgaben)', ar: 'القراءة (4 أجزاء · 30 سؤالاً)' },
        partsCount: 4,
        itemsCount: 30,
        durationMinutes: 65,
        maxPoints: 100,
        passingPoints: 60,
        description: { de: 'Lückentext-Wortschatz, Sachtext (MC), Textabschnitte einsetzen und Positionen zuordnen.', ar: 'نصوص أكاديمية واختيار من متعدد وإدراج فقرات ومطابقة مواقف.' },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (4 Teile · 30 Aufgaben)', ar: 'الاستماع (4 أجزاء · 30 سؤالاً)' },
        partsCount: 4,
        itemsCount: 30,
        durationMinutes: 40,
        maxPoints: 100,
        passingPoints: 60,
        defaultReplays: 1,
        description: { de: 'Podcasts, Interviews, Diskussionsrunden und Fachvorträge.', ar: 'بودكاست ومقابلات وحلقات نقاش ومحاضرات متخصصة.' },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (2 Teile)', ar: 'الكتابة (جزآن)' },
        partsCount: 2,
        durationMinutes: 75,
        maxPoints: 100,
        passingPoints: 60,
        description: { de: 'Teil 1: Strukturierter Forumsbeitrag mit Grafikauswertung · Teil 2: Formelle Nachricht.', ar: 'الجزء 1: مقال منتدى مع تحليل رسم بياني · الجزء 2: رسالة رسمية.' },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (2 Teile · 20 Min. Vorb.)', ar: 'التحدث (جزآن · 20 د. تحضير)' },
        partsCount: 2,
        durationMinutes: 20,
        prepMinutes: 20,
        maxPoints: 100,
        passingPoints: 60,
        description: { de: 'Teil 1: Vortrag & Rückfragen · Teil 2: Strukturierte Diskussion.', ar: 'الجزء 1: عرض تقديمي + أسئلة · الجزء 2: نقاش منظم.' },
      },
    ],
    timeManagementTips: [
      { de: 'Goethe C1 Schreiben (75 Min.): 50 Min. für den Forumsbeitrag mit Grafikdaten und 25 Min. für die formelle Nachricht.', ar: 'الكتابة Goethe C1 (75 دقيقة): 50 دقيقة للمقال و25 دقيقة للرسالة الرسمية.' },
    ],
    examTactics: [
      { de: 'Goethe C1 hat keinen separaten Sprachbausteine-Teil — jedes der 4 Module wird unabhängig mit 100 Punkten bewertet.', ar: 'لا يوجد قسم Sprachbausteine في Goethe C1 وتُقيّم كل وحدة من 100 نقطة بشكل مستقل.' },
    ],
  },

  'oesd-C1': {
    provider: 'oesd',
    level: 'C1',
    officialName: 'ÖSD Zertifikat C1 (ZC1)',
    shortName: 'ÖSD C1',
    isModular: true,
    includesSprachbausteine: true,
    totalDurationMinutes: 240,
    totalPoints: 100,
    passingRule: {
      de: '2 Module: Schriftlich max. 70 Pkt. (mind. 42 Pkt. / 60 % + Teil-Mindestwerte) und Mündlich max. 30 Pkt. (mind. 18 Pkt. / 60 %).',
      ar: 'وحدتان: الكتابي 70 نقطة (النجاح من 42 نقطة) والشفوي 30 نقطة (النجاح من 18 نقطة).',
    },
    learningGoals: [
      { de: 'Anspruchsvolle D-A-CH-Sachtexte, Interviews und akademische Debatten souverän erfassen', ar: 'فهم النصوص والمقابلات والمناظرات الأكاديمية من ألمانيا والنمسا وسويسرا' },
      { de: 'Formelle E-Mails, strukturierte Kommentare sowie Telefongespräch, Diskussion und Referat meistern', ar: 'إتقان الرسائل الرسمية والمقالات والتحدث الهاتفي والنقاش والعرض التقديمي' },
    ],
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (4 Aufgaben inkl. Lückentext)', ar: 'القراءة (4 مهام تشمل ملء الفراغات)' },
        partsCount: 4,
        itemsCount: 25,
        durationMinutes: 90,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Authentische Sachtexte, Global-/Detailverstehen und Textlücken im Kontext.', ar: 'نصوص أصلية وفهم عام وتفصيلي وفراغات نصية.' },
      },
      {
        id: 'sprachbausteine',
        label: { de: 'Textlücken & Strukturen (ÖSD C1)', ar: 'الفراغات والتراكيب اللغوية (ÖSD C1)' },
        partsCount: 1,
        itemsCount: 15,
        durationMinutes: 20,
        combinedWith: 'lesen',
        maxPoints: 10,
        passingPoints: 6,
        description: { de: 'Fortgeschrittene Grammatik- und Lexikstrukturen im Kontext des ÖSD C1 Leseteils.', ar: 'تراكيب قواعدية ومعجمية متقدمة ضمن قسم القراءة لـ ÖSD C1.' },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (2 Aufgaben)', ar: 'الاستماع (مهمتان)' },
        partsCount: 2,
        itemsCount: 20,
        durationMinutes: 40,
        maxPoints: 20,
        passingPoints: 12,
        defaultReplays: 2,
        description: { de: 'Längere Fachinterviews und gesellschaftliche Radiobeiträge aus dem D-A-CH-Raum.', ar: 'مقابلات متخصصة وتقارير إذاعية طويلة.' },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (2 Aufgaben)', ar: 'الكتابة (مهمتان)' },
        partsCount: 2,
        durationMinutes: 90,
        maxPoints: 25,
        passingPoints: 15,
        description: { de: 'Formelle E-Mail und strukturierter Kommentar/Stellungnahme mit Vorgaben.', ar: 'بريد رسمي ومقال رأي منظم بناءً على معطيات.' },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Aufgaben · 20 Min. Vorb.)', ar: 'التحدث (3 مهام · 20 د. تحضير)' },
        partsCount: 3,
        durationMinutes: 20,
        prepMinutes: 20,
        maxPoints: 30,
        passingPoints: 18,
        description: { de: 'Telefongespräch simulieren, strukturierte Diskussion und kurzes Referat.', ar: 'محاكاة مكالمة هاتفية، نقاش منظم وعرض قصير.' },
      },
    ],
    timeManagementTips: [
      { de: 'ÖSD C1 bietet 90 Min. für Lesen und 90 Min. für Schreiben — plane immer 10 Min. Endkorrektur ein.', ar: 'يوفر ÖSD C1 مدة 90 دقيقة للقراءة و90 للكتابة — اترك دائماً 10 دقائق للمراجعة.' },
    ],
    examTactics: [
      { de: 'Übe für ÖSD C1 Sprechen Aufgabe 1 klare telefonische Redemittel (Anliegen nennen, nachfragen, zusammenfassen).', ar: 'تدرّب للمهمة 1 من التحدث على عبارات المكالمة الهاتفية الرسمية.' },
    ],
  },

  'goethe-B1': {
    provider: 'goethe',
    level: 'B1',
    officialName: 'Goethe-Zertifikat B1',
    shortName: 'Goethe B1',
    isModular: true,
    includesSprachbausteine: false,
    totalDurationMinutes: 180,
    totalPoints: 400,
    passingRule: {
      de: 'Modular (4 getrennte Module). Jedes Modul hat max. 100 Punkte — bestanden ab 60 Punkten (60 %).',
      ar: 'امتحان مقسّم إلى 4 وحدات مستقلة. كل وحدة من 100 نقطة، والنجاح ابتداءً من 60 نقطة (60%).',
    },
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (5 Teile)', ar: 'القراءة (5 أجزاء)' },
        partsCount: 5,
        itemsCount: 30,
        durationMinutes: 65,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: 'Blogbeitrag (R/F), Zeitungsartikel (MC), Anzeigen zuordnen, Forumsmeinungen (Ja/Nein) und Regeltexte (MC).',
          ar: 'تدوينة (صحيح/خطأ)، مقالات صحفية (اختيار من متعدد)، مطابقة إعلانات، آراء منتدى (نعم/لا) ونصوص تعليمات.',
        },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (4 Teile)', ar: 'الاستماع (4 أجزاء)' },
        partsCount: 4,
        itemsCount: 30,
        durationMinutes: 40,
        maxPoints: 100,
        passingPoints: 60,
        defaultReplays: 2,
        replayPolicy: {
          de: 'Teil 1 & 4 werden 2× gehört, Teil 2 & 3 werden 1× gehört. Transkript im Prüfungsmodus gesperrt.',
          ar: 'الجزء 1 و4 يُسمعان مرتين، والجزء 2 و3 يُسمعان مرة واحدة. النص مخفي أثناء المحاكاة.',
        },
        description: {
          de: 'Kurze Ansagen, Führung/Vortrag, Alltagsgespräch und Radiodiskussion (R/F, MC und Zuordnung).',
          ar: 'إعلانات قصيرة، محاضرة، محادثة يومية، ونقاش إذاعي (صحيح/خطأ، اختيار من متعدد ومطابقة).',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (3 Aufgaben)', ar: 'الكتابة (3 مهام)' },
        partsCount: 3,
        durationMinutes: 60,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: 'Aufgabe 1: Persönliche E-Mail (~80 Wörter) · Aufgabe 2: Forumsbeitrag/Meinung (~80 Wörter) · Aufgabe 3: Formelle E-Mail (~40 Wörter).',
          ar: 'المهمة 1: بريد شخصي (~80 كلمة) · المهمة 2: رأي في منتدى (~80 كلمة) · المهمة 3: رسالة رسمية (~40 كلمة).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Teile)', ar: 'التحدث (3 أجزاء)' },
        partsCount: 3,
        durationMinutes: 15,
        prepMinutes: 15,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: 'Teil 1: Gemeinsam etwas planen · Teil 2: Kurze Präsentation zu einem Alltagsthema · Teil 3: Rückmeldung & Fragen.',
          ar: 'الجزء 1: التخطيط المشترك · الجزء 2: عرض قصير حول موضوع يومي · الجزء 3: تعليق وأسئلة.',
        },
      },
    ],
    timeManagementTips: [
      {
        de: 'Lesen (65 Min.): Plane 10 Min. für Teil 1, 15 Min. für Teil 2, 12 Min. für Teil 3, 13 Min. für Teil 4, 10 Min. für Teil 5 und 5 Min. Kontrolle.',
        ar: 'القراءة (65 دقيقة): خصّص 10 دقائق للجزء 1، و15 للجزء 2، و12 للجزء 3، و13 للجزء 4، و10 للجزء 5، و5 دقائق للمراجعة.',
      },
      {
        de: 'Schreiben (60 Min.): 20 Min. für Aufgabe 1, 25 Min. für Aufgabe 2 (Meinung begründen) und 15 Min. für Aufgabe 3 inkl. Korrekturlesen.',
        ar: 'الكتابة (60 دقيقة): 20 دقيقة للمهمة 1، و25 دقيقة للمهمة 2 (تبرير الرأي)، و15 دقيقة للمهمة 3 مع التدقيق.',
      },
      {
        de: 'Sprechen (15 Min. Vorbereitung): Schreibe nur Stichwörter auf — keine ganzen Sätze ablesen.',
        ar: 'التحدث (15 دقيقة تحضير): دوّن كلمات مفتاحية فقط دون قراءة جمل كاملة حرفياً.',
      },
    ],
    examTactics: [
      {
        de: 'Goethe B1 prüft Meinungen besonders genau (Teil 4 Lesen & Teil 4 Hören): Achte auf Signalwörter wie „zwar … aber“, „allerdings“ und „hingegen“.',
        ar: 'يركز Goethe B1 على التمييز بين الآراء: انتبه لكلمات الإشارة مثل zwar... aber و allerdings و hingegen.',
      },
      {
        de: 'Behandle beim Schreiben wirklich jeden Inhaltspunkt — ausgelassene Punkte kosten direkt Aufgabenbewältigung.',
        ar: 'عالج جميع النقاط المطلوبة في الكتابة؛ إغفال أي نقطة يخفض درجة إنجاز المهمة مباشرة.',
      },
      {
        de: 'Kein Sprachbausteine-Teil bei Goethe B1: Grammatik wird indirekt in Schreiben, Sprechen und Leseverstehen bewertet.',
        ar: 'لا يوجد قسم Sprachbausteine مستقل في Goethe B1؛ تُقيّم القواعد عملياً داخل الكتابة والتحدث والفهم.',
      },
    ],
  },

  'goethe-B2': {
    provider: 'goethe',
    level: 'B2',
    officialName: 'Goethe-Zertifikat B2',
    shortName: 'Goethe B2',
    isModular: true,
    includesSprachbausteine: false,
    totalDurationMinutes: 195,
    totalPoints: 400,
    passingRule: {
      de: 'Modular (4 getrennte Module). Jedes Modul hat max. 100 Punkte — bestanden ab 60 Punkten (60 %).',
      ar: 'امتحان مقسّم إلى 4 وحدات مستقلة. كل وحدة من 100 نقطة، والنجاح ابتداءً من 60 نقطة (60%).',
    },
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (5 Teile)', ar: 'القراءة (5 أجزاء)' },
        partsCount: 5,
        itemsCount: 30,
        durationMinutes: 65,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: 'Forumsbeiträge zuordnen, Zeitungsartikel mit Textlücken (Sätze einsetzen), Sachtext (MC), Kommentare (Positionen) und offizielle Regeln.',
          ar: 'مطابقة مساهمات منتدى، ملء فراغات جمل في مقال، نص موضوعي (MC)، مواقف وتعليقات، ونصوص لوائح رسمية.',
        },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (4 Teile)', ar: 'الاستماع (4 أجزاء)' },
        partsCount: 4,
        itemsCount: 30,
        durationMinutes: 40,
        maxPoints: 100,
        passingPoints: 60,
        defaultReplays: 1,
        replayPolicy: {
          de: 'Teil 1 & 3 werden 1× gehört, Teil 2 & 4 werden 2× gehört. Im Prüfungsmodus kein Transkript.',
          ar: 'الجزء 1 و3 يُسمعان مرة واحدة، والجزء 2 و4 يُسمعان مرتين. النص غير مرئي أثناء المحاكاة.',
        },
        description: {
          de: 'Radiobeiträge, Radiointerview, Gespräch unter Freunden/Kollegen und längerer Fachvortrag.',
          ar: 'تقارير إذاعية، مقابلة إذاعية، حوار يومي/مهني ومحاضرة متخصصة.',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (2 Aufgaben)', ar: 'الكتابة (مهمتان)' },
        partsCount: 2,
        durationMinutes: 75,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: 'Aufgabe 1: Strukturierter Forumsbeitrag zu einem gesellschaftlichen Thema (mind. 150 Wörter) · Aufgabe 2: Formelle Nachricht im beruflichen Kontext (mind. 100 Wörter).',
          ar: 'المهمة 1: مساهمة منظّمة في منتدى حول موضوع مجتمعي (150 كلمة على الأقل) · المهمة 2: رسالة رسمية مهنية (100 كلمة على الأقل).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (2 Teile)', ar: 'التحدث (جزآن)' },
        partsCount: 2,
        durationMinutes: 15,
        prepMinutes: 15,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: 'Teil 1: Kurzvortrag mit Alternativen, Vor- und Nachteilen (~4 Min.) + Rückfragen · Teil 2: Kontroverse Diskussion mit Gesprächspartner (~5 Min.).',
          ar: 'الجزء 1: عرض قصير مع البدائل والمزايا والعيوب (~4 دقائق) + أسئلة · الجزء 2: نقاش جدلي مع الشريك (~5 دقائق).',
        },
      },
    ],
    timeManagementTips: [
      {
        de: 'Lesen B2 (65 Min.): Verliere dich nicht in Teil 2 (Satzlücken) — löse zuerst die klaren Konnektoren und gehe dann zu Teil 3–5 weiter.',
        ar: 'القراءة B2 (65 دقيقة): لا تتوقف طويلاً عند فراغات الجمل؛ اعتمد على الروابط النصية ثم انتقل لبقية الأجزاء.',
      },
      {
        de: 'Schreiben B2 (75 Min.): 45 Min. für den Forumsbeitrag (4 Inhaltspunkte + Einleitung/Schluss) und 30 Min. für die formelle E-Mail.',
        ar: 'الكتابة B2 (75 دقيقة): 45 دقيقة لمقال المنتدى (4 نقاط + مقدمة وخاتمة) و30 دقيقة للرسالة الرسمية.',
      },
      {
        de: 'Hören B2: Nutze die Vorlesepausen konsequent, um Schlüsselwörter und Verneinungen in den Fragen zu unterstreichen.',
        ar: 'الاستماع B2: استثمر فترات القراءة الأولية لتحديد الكلمات المفتاحية وصيغ النفي في الأسئلة.',
      },
    ],
    examTactics: [
      {
        de: 'Verwende bei Goethe B2 konsequent Konnektoren (einerseits … andererseits, demzufolge, nichtsdestotrotz) und Passiv-/Nominalstrukturen.',
        ar: 'استخدم في Goethe B2 الروابط المتقدمة والمبني للمجهول والتراكيب الاسمية لرفع مستوى التماسك.',
      },
      {
        de: 'In Sprechen Teil 1 (Vortrag): Vergleiche immer mindestens zwei Alternativen, nenne Vor- und Nachteile und begründe deine Wahl.',
        ar: 'في الجزء 1 من التحدث: قارن دائماً بين بديلين على الأقل واذكر الإيجابيات والسلبيات مع تبرير اختيارك.',
      },
      {
        de: 'Goethe B2 ist modular: Jedes Modul wird separat zertifiziert und kann bei Bedarf einzeln wiederholt werden.',
        ar: 'امتحان Goethe B2 مقسّم إلى وحدات مستقلة ويمكن إعادة أي وحدة بمفردها عند الحاجة.',
      },
    ],
  },

  'telc-B1': {
    provider: 'telc',
    level: 'B1',
    officialName: 'telc Deutsch B1 (Zertifikat Deutsch)',
    shortName: 'telc B1',
    isModular: false,
    includesSprachbausteine: true,
    totalDurationMinutes: 165,
    totalPoints: 300,
    passingRule: {
      de: 'Gesamtprüfung (300 Punkte): Schriftliche Prüfung 225 Pkt. (mind. 135 Pkt. / 60 %) + Mündliche Prüfung 75 Pkt. (mind. 45 Pkt. / 60 %).',
      ar: 'امتحان شامل (300 نقطة): الكتابي 225 نقطة (النجاح من 135 نقطة / 60%) والشفوي 75 نقطة (النجاح من 45 نقطة / 60%).',
    },
    modules: [
      {
        id: 'lesen',
        label: { de: 'Leseverstehen (3 Teile)', ar: 'فهم المقروء (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 20,
        durationMinutes: 70,
        maxPoints: 75,
        passingPoints: 45,
        description: {
          de: 'Teil 1: Globalverstehen (Überschriften A–J) · Teil 2: Detailverstehen (MC a/b/c) · Teil 3: Selektives Verstehen (Anzeigen A–L / X).',
          ar: 'الجزء 1: الفهم العام (عناوين A–J) · الجزء 2: الفهم التفصيلي (اختيار a/b/c) · الجزء 3: الفهم الانتقائي (إعلانات A–L أو X).',
        },
      },
      {
        id: 'sprachbausteine',
        label: { de: 'Sprachbausteine (2 Teile)', ar: 'تركيب اللغة (جزآن)' },
        partsCount: 2,
        itemsCount: 20,
        durationMinutes: 20,
        combinedWith: 'lesen',
        maxPoints: 30,
        passingPoints: 18,
        description: {
          de: 'Gemeinsamer 90-Minuten-Block mit Lesen! Teil 1: Grammatik im Brief (10 Lücken, MC) · Teil 2: Wortschatz & Kohärenz (10 Lücken aus 15 Wörtern).',
          ar: 'ضمن نفس كتلة الـ 90 دقيقة مع القراءة! الجزء 1: القواعد في رسالة (10 فراغات) · الجزء 2: المفردات والتماسك (10 فراغات من 15 كلمة).',
        },
      },
      {
        id: 'hoeren',
        label: { de: 'Hörverstehen (3 Teile)', ar: 'فهم المسموع (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 20,
        durationMinutes: 30,
        maxPoints: 75,
        passingPoints: 45,
        defaultReplays: 2,
        replayPolicy: {
          de: 'Teil 1 (1×), Teil 2 (2×) und Teil 3 (2×) — Richtig/Falsch-Aufgaben. Kein Transkript in der Simulation.',
          ar: 'الجزء 1 (مرة واحدة)، الجزء 2 و3 (مرتان) — أسئلة صحيح/خطأ، والنص مخفي في المحاكاة.',
        },
        description: {
          de: 'Teil 1: 5 Meinungen (Global) · Teil 2: Radiointerview (Detail) · Teil 3: 5 kurze Durchsagen (Selektiv).',
          ar: 'الجزء 1: 5 آراء (فهم عام) · الجزء 2: مقابلة إذاعية (تفصيلي) · الجزء 3: 5 إعلانات قصيرة (انتقائي).',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schriftlicher Ausdruck (1 Brief/E-Mail)', ar: 'التعبير الكتابي (رسالة / بريد)' },
        partsCount: 1,
        durationMinutes: 30,
        maxPoints: 45,
        passingPoints: 27,
        description: {
          de: 'Persönliche oder halbformelle E-Mail / Brief mit 4 vorgegebenen Leitpunkten (ca. 100–130 Wörter).',
          ar: 'رسالة أو بريد شخصي/شبه رسمي يغطي 4 نقاط توجيهية محددة (حوالي 100–130 كلمة).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Mündliche Prüfung (3 Teile)', ar: 'الامتحان الشفوي (3 أجزاء)' },
        partsCount: 3,
        durationMinutes: 15,
        prepMinutes: 20,
        maxPoints: 75,
        passingPoints: 45,
        description: {
          de: 'Teil 1: Kontaktaufnahme (Sich vorstellen) · Teil 2: Gespräch über ein Thema (Erfahrungen) · Teil 3: Gemeinsam etwas planen.',
          ar: 'الجزء 1: التعارف · الجزء 2: محادثة حول موضوع وتبادل الخبرات · الجزء 3: التخطيط المشترك.',
        },
      },
    ],
    timeManagementTips: [
      {
        de: '90-Minuten-Block Lesen + Sprachbausteine: Reserviere 65 Min. für Lesen (15 / 25 / 25 Min.), 20 Min. für Sprachbausteine und 5 Min. für den Antwortbogen.',
        ar: 'كتلة الـ 90 دقيقة (القراءة + Sprachbausteine): خصّص 65 دقيقة للقراءة، و20 دقيقة لـ Sprachbausteine، و5 دقائق للمراجعة.',
      },
      {
        de: 'Schreiben (30 Min.): 4 Min. Planung der 4 Leitpunkte, 21 Min. Schreiben, 5 Min. Prüfung von Verbposition, Kasus und Anrede/Gruß.',
        ar: 'الكتابة (30 دقيقة): 4 دقائق للتخطيط، 21 دقيقة للكتابة، 5 دقائق لمراجعة موقع الفعل والحالات الإعرابية.',
      },
      {
        de: 'Bei telc B1 zählen Lesen, Sprachbausteine, Hören und Schreiben gemeinsam zum schriftlichen Teil (225 Pkt.).',
        ar: 'في telc B1 تُجمع نقاط القراءة وSprachbausteine والاستماع والكتابة معاً في النتيجة الكتابية (225 نقطة).',
      },
    ],
    examTactics: [
      {
        de: 'Lesen Teil 3: Etwa 1–2 Situationen haben „X“ (keine passende Anzeige) — prüfe immer alle Bedingungen der Situation genau.',
        ar: 'القراءة الجزء 3: توجد عادة حالة أو حالتان إجابتهما X (لا يوجد إعلان مناسب) — تحقق من كل شرط في الموقف.',
      },
      {
        de: 'Sprachbausteine Teil 2: Streiche jedes genutzte Wort aus der 15er-Wortbank und achte auf Groß-/Kleinschreibung am Satzanfang.',
        ar: 'Sprachbausteine الجزء 2: اشطب كل كلمة تستخدمها من القائمة وانتبه لحرف البداية الكبير.',
      },
      {
        de: 'In Sprechen Teil 3 (Planen): Gehe aktiv auf Vorschläge ein („Das ist eine gute Idee, aber könnten wir …?“).',
        ar: 'في التحدث الجزء 3 (التخطيط): تفاعل بنشاط مع مقترحات الشريك وقدّم بدائل مهذبة.',
      },
    ],
  },

  'telc-B2': {
    provider: 'telc',
    level: 'B2',
    officialName: 'telc Deutsch B2',
    shortName: 'telc B2',
    isModular: false,
    includesSprachbausteine: true,
    totalDurationMinutes: 155,
    totalPoints: 300,
    passingRule: {
      de: 'Gesamtprüfung (300 Punkte): Schriftlich 225 Pkt. (mind. 135 Pkt. / 60 %) + Mündlich 75 Pkt. (mind. 45 Pkt. / 60 %).',
      ar: 'امتحان شامل (300 نقطة): الكتابي 225 نقطة (النجاح من 135 نقطة / 60%) والشفوي 75 نقطة (النجاح من 45 نقطة / 60%).',
    },
    modules: [
      {
        id: 'lesen',
        label: { de: 'Leseverstehen (3 Teile)', ar: 'فهم المقروء (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 20,
        durationMinutes: 70,
        maxPoints: 75,
        passingPoints: 45,
        description: {
          de: 'Teil 1: 5 Texte / 10 Überschriften (25 Pkt.) · Teil 2: Sachtext 5 MC-Fragen (25 Pkt.) · Teil 3: 10 Situationen / 12 Anzeigen + X (25 Pkt.).',
          ar: 'الجزء 1: 5 نصوص و10 عناوين (25 نقطة) · الجزء 2: نص موضوعي و5 أسئلة MC (25 نقطة) · الجزء 3: 10 مواقف و12 إعلاناً + X (25 نقطة).',
        },
      },
      {
        id: 'sprachbausteine',
        label: { de: 'Sprachbausteine (2 Teile)', ar: 'تركيب اللغة (جزآن)' },
        partsCount: 2,
        itemsCount: 20,
        durationMinutes: 20,
        combinedWith: 'lesen',
        maxPoints: 30,
        passingPoints: 18,
        description: {
          de: 'Teil 1: 10 Lücken Grammatik (MC a/b/c, je 1,5 Pkt.) · Teil 2: 10 Lücken Wortschatz aus 15 Wörtern (je 1,5 Pkt.) — zusammen mit Lesen in 90 Min.',
          ar: 'الجزء 1: 10 فراغات قواعد (1.5 نقطة لكل إجابة) · الجزء 2: 10 فراغات مفردات من 15 كلمة — ضمن 90 دقيقة مع القراءة.',
        },
      },
      {
        id: 'hoeren',
        label: { de: 'Hörverstehen (3 Teile)', ar: 'فهم المسموع (3 أجزاء)' },
        partsCount: 3,
        itemsCount: 20,
        durationMinutes: 20,
        maxPoints: 75,
        passingPoints: 45,
        defaultReplays: 1,
        replayPolicy: {
          de: 'Bei telc B2 werden ALLE drei Hörteile nur 1× abgespielt! Volle Konzentration ab Sekunde 1.',
          ar: 'في telc B2 تُسمع جميع أجزاء الاستماع الثلاثة مرة واحدة فقط! التركيز الكامل منذ الثانية الأولى ضروري.',
        },
        description: {
          de: 'Teil 1: 5 Kurzmeldungen (25 Pkt.) · Teil 2: Radiointerview mit 10 Aussagen (25 Pkt.) · Teil 3: 5 Durchsagen (25 Pkt.).',
          ar: 'الجزء 1: 5 أخبار قصيرة (25 نقطة) · الجزء 2: مقابلة إذاعية من 10 عبارات (25 نقطة) · الجزء 3: 5 إعلانات (25 نقطة).',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schriftlicher Ausdruck (Wahlaufgabe)', ar: 'التعبير الكتابي (مهمة اختيارية)' },
        partsCount: 1,
        durationMinutes: 30,
        maxPoints: 45,
        passingPoints: 27,
        description: {
          de: 'Wahl zwischen formeller Beschwerde oder Bitte um Information (mind. 150 Wörter, 4 Leitpunkte + formeller Briefaufbau).',
          ar: 'الاختيار بين رسالة شكوى رسمية أو طلب معلومات (150 كلمة على الأقل، 4 نقاط وهيكل رسالة رسمية).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Mündliche Prüfung (3 Teile)', ar: 'الامتحان الشفوي (3 أجزاء)' },
        partsCount: 3,
        durationMinutes: 15,
        prepMinutes: 20,
        maxPoints: 75,
        passingPoints: 45,
        description: {
          de: 'Teil 1: Präsentation (~1,5 Min.) · Teil 2: Diskussion eines Textes · Teil 3: Problemlösung / Gemeinsame Planung.',
          ar: 'الجزء 1: عرض تقديمي · الجزء 2: مناقشة نص · الجزء 3: حل مشكلة وتخطيط مشترك.',
        },
      },
    ],
    timeManagementTips: [
      {
        de: 'Lesen + Sprachbausteine (90 Min.): Starte mit Sprachbausteine 1 & 2 (max. 18 Min.), solange du frisch bist — danach 72 Min. für Lesen 1–3.',
        ar: 'القراءة + Sprachbausteine (90 دقيقة): ابدأ بـ Sprachbausteine في 18 دقيقة كحد أقصى ثم خصّص 72 دقيقة لأجزاء القراءة الثلاثة.',
      },
      {
        de: 'Hören B2 (ca. 20 Min., nur 1× Hören!): Lies jede Aussage vor dem Gong aktiv vor und markiere Zahlen, Orte und Negationen.',
        ar: 'الاستماع B2 (مرة واحدة فقط!): اقرأ كل عبارة قبل بدء الصوت وحدد الأرقام والأماكن والنفي.',
      },
      {
        de: 'Schreiben B2 (30 Min.): Entscheide dich in den ersten 2 Minuten für Beschwerde oder Anfrage und halte strikt Betreff, Anrede, 4 Punkte und Schlussformel ein.',
        ar: 'الكتابة B2 (30 دقيقة): اختر موضوع الرسالة خلال أول دقيقتين والتزم بالموضوع والتحية والنقاط الأربع والخاتمة.',
      },
    ],
    examTactics: [
      {
        de: 'In telc B2 Hören sind falsche Aussagen oft an kleinen Details (z. B. „immer“, „kostenlos“, „erst nächstes Jahr“) erkennbar.',
        ar: 'في استماع telc B2 غالباً ما تنكشف العبارة الخاطئة من تفاصيل دقيقة مثل immer أو kostenlos أو التواريخ.',
      },
      {
        de: 'Beim Beschwerdebrief (Schreiben): Höflich-bestimmtes Register halten („Ich fordere eine anteilige Rückerstattung bis zum …“ statt unhöflicher Sprache).',
        ar: 'في رسالة الشكوى: حافظ على أسلوب رسمي مهذب وحازم مع تحديد مهلة واضحة للرد أو التعويض.',
      },
      {
        de: 'Mündliche Prüfung Teil 2 & 3: Zeige Gesprächsführung durch gezielte Rückfragen, Zustimmung und begründeten Widerspruch.',
        ar: 'في الشفوي الجزء 2 و3: أظهر مهارة إدارة الحوار عبر الأسئلة المتبادلة والموافقة والاعتراض المبرر.',
      },
    ],
  },

  'oesd-B1': {
    provider: 'oesd',
    level: 'B1',
    officialName: 'ÖSD Zertifikat B1 (ZB1)',
    shortName: 'ÖSD B1',
    isModular: true,
    includesSprachbausteine: false,
    totalDurationMinutes: 180,
    totalPoints: 400,
    passingRule: {
      de: 'Modular (4 getrennte Module). Jedes Modul max. 100 Punkte — bestanden ab 60 Punkten (60 %). D-A-CH-Standardvarianten enthalten.',
      ar: 'امتحان مقسّم إلى 4 وحدات مستقلة. كل وحدة من 100 نقطة والنجاح من 60 نقطة (60%) مع تنوع لغوي ألماني-نمساوي-سويسري.',
    },
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (5 Teile)', ar: 'القراءة (5 أجزاء)' },
        partsCount: 5,
        itemsCount: 30,
        durationMinutes: 65,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: '5 Teile (R/F, MC, Zuordnung, Ja/Nein-Meinungen, Hausordnung/Regeln) mit Texten aus Deutschland, Österreich und der Schweiz.',
          ar: '5 أجزاء (صحيح/خطأ، MC، مطابقة، آراء نعم/لا، تعليمات) بنصوص من ألمانيا والنمسا وسويسرا.',
        },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (4 Teile)', ar: 'الاستماع (4 أجزاء)' },
        partsCount: 4,
        itemsCount: 30,
        durationMinutes: 40,
        maxPoints: 100,
        passingPoints: 60,
        defaultReplays: 2,
        replayPolicy: {
          de: 'Teil 1 & 4 werden 2× abgespielt, Teil 2 & 3 werden 1× abgespielt. Im Prüfungsmodus bleibt das Transkript verborgen.',
          ar: 'الجزء 1 و4 مرتان، والجزء 2 و3 مرة واحدة. النص مخفي بالكامل أثناء المحاكاة.',
        },
        description: {
          de: 'Durchsagen, Vortrag/Führung, Alltagsgespräch und Radiodiskussion (auch mit österreichischer/schweizerischer Färbung).',
          ar: 'إعلانات، محاضرة، محادثة يومية، ونقاش إذاعي بتنوع صوتي طبيعي.',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (3 Aufgaben)', ar: 'الكتابة (3 مهام)' },
        partsCount: 3,
        durationMinutes: 60,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: 'Informelle E-Mail (~80 W.), persönliche Meinungsäußerung (~80 W.) und formelle Kurzmitteilung (~40 W.).',
          ar: 'بريد غير رسمي (~80 كلمة)، إبداء رأي (~80 كلمة) ورسالة رسمية قصيرة (~40 كلمة).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Aufgaben)', ar: 'التحدث (3 مهام)' },
        partsCount: 3,
        durationMinutes: 15,
        prepMinutes: 15,
        maxPoints: 100,
        passingPoints: 60,
        description: {
          de: 'Gemeinsam planen, kurzes Thema präsentieren und aktiv auf Fragen des Partners reagieren.',
          ar: 'تخطيط مشترك، تقديم عرض قصير، والتفاعل مع أسئلة الشريك.',
        },
      },
    ],
    timeManagementTips: [
      {
        de: 'ÖSD B1 entspricht in der Grundstruktur der gemeinsamen B1-Prüfung: Teile 65 Min. Lesen gleichmäßig auf alle 5 Teile auf.',
        ar: 'وزّع 65 دقيقة في القراءة بالتوازن على الأجزاء الخمسة مع ترك 5 دقائق للمراجعة النهائية.',
      },
      {
        de: 'Mache dich mit häufigen D-A-CH-Varianten vertraut (z. B. Jänner = Januar, Spital = Krankenhaus, Matura = Abitur).',
        ar: 'تعرّف على المفردات النمساوية/السويسرية الشائعة مثل Jänner (يناير) وSpital (مستشفى) وMatura (بكالوريا).',
      },
    ],
    examTactics: [
      {
        de: 'Lies bei Meinungsaufgaben (Teil 4) zuerst die zentrale Frage und entscheide klar: Dafür (Ja) oder Dagegen (Nein).',
        ar: 'في مهام الآراء، اقرأ السؤال المحوري أولاً وحدد بوضوح: مع (نعم) أم ضد (لا).',
      },
      {
        de: 'Achte bei Aufgabe 3 (formelle Kurzmitteilung) auf höfliche Sie-Form, klaren Anlass und Entschuldigung/Bitte.',
        ar: 'في المهمة 3 (الرسالة الرسمية القصيرة)، التزم بصيغة الاحترام Sie وبسبب واضح للرسالة.',
      },
    ],
  },

  'oesd-B2': {
    provider: 'oesd',
    level: 'B2',
    officialName: 'ÖSD Zertifikat B2 (ZB2)',
    shortName: 'ÖSD B2',
    isModular: true,
    includesSprachbausteine: true,
    totalDurationMinutes: 230,
    totalPoints: 100,
    passingRule: {
      de: '2 Hauptmodule: Schriftlich max. 70 Pkt. (bestanden ab 42 Pkt. / 60 % + Subtest-Mindestwerte) und Mündlich max. 30 Pkt. (ab 18 Pkt. / 60 %).',
      ar: 'وحدتان رئيسيتان: الكتابي 70 نقطة (النجاح من 42 نقطة / 60% مع الحد الأدنى لكل فرع) والشفوي 30 نقطة (النجاح من 18 نقطة).',
    },
    modules: [
      {
        id: 'lesen',
        label: { de: 'Lesen (4 Aufgaben inkl. Lückentext)', ar: 'القراءة (4 مهام تشمل ملء الفراغات)' },
        partsCount: 4,
        itemsCount: 25,
        durationMinutes: 90,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Authentische Sachtexte, Überschriften-/Detailverstehen sowie Sprachstrukturen im Kontext (Lückentext-Aufgaben).',
          ar: 'نصوص أصلية، فهم عام وتفصيلي، إضافةً إلى تراكيب لغوية في السياق (نصوص بفراغات).',
        },
      },
      {
        id: 'sprachbausteine',
        label: { de: 'Textlücken & Strukturen (ÖSD B2)', ar: 'الفراغات والتراكيب اللغوية (ÖSD B2)' },
        partsCount: 2,
        itemsCount: 20,
        durationMinutes: 20,
        combinedWith: 'lesen',
        maxPoints: 10,
        passingPoints: 6,
        description: {
          de: 'Gezieltes Training für Aufgabe 3 & 4 des ÖSD B2 Leseverstehens (Grammatik- und Wortschatzlücken im Text).',
          ar: 'تدريب مخصص لمهام ملء الفراغات القواعدية والمعجمية في قسم القراءة لـ ÖSD B2.',
        },
      },
      {
        id: 'hoeren',
        label: { de: 'Hören (2 Aufgaben)', ar: 'الاستماع (مهمتان)' },
        partsCount: 2,
        itemsCount: 20,
        durationMinutes: 30,
        maxPoints: 20,
        passingPoints: 12,
        defaultReplays: 2,
        replayPolicy: {
          de: 'Aufgabe 1 wird 1× gehört (Global/Interview), Aufgabe 2 wird 2× gehört (Detailgespräch). Transkript im Prüfungsmodus gesperrt.',
          ar: 'المهمة 1 تُسمع مرة واحدة والمهمة 2 تُسمع مرتين، والنص مخفي في وضع المحاكاة.',
        },
        description: {
          de: 'Längere Interviews, Radiobeiträge und authentische Gespräche aus dem D-A-CH-Raum.',
          ar: 'مقابلات طويلة وتقارير إذاعية ومحادثات واقعية من البلدان الناطقة بالألمانية.',
        },
      },
      {
        id: 'schreiben',
        label: { de: 'Schreiben (2 Texte)', ar: 'الكتابة (نصان)' },
        partsCount: 2,
        durationMinutes: 90,
        maxPoints: 25,
        passingPoints: 15,
        description: {
          de: 'Aufgabe 1: Formelle E-Mail / Beschwerde / Anfrage (~120 W.) · Aufgabe 2: Strukturierte Stellungnahme / Argumentation (~150 W.).',
          ar: 'المهمة 1: رسالة رسمية / شكوى / استفسار (~120 كلمة) · المهمة 2: مقال حجاجي ورأي منظّم (~150 كلمة).',
        },
      },
      {
        id: 'sprechen',
        label: { de: 'Sprechen (3 Teile)', ar: 'التحدث (3 أجزاء)' },
        partsCount: 3,
        durationMinutes: 20,
        prepMinutes: 15,
        maxPoints: 30,
        passingPoints: 18,
        description: {
          de: 'Teil 1: Informationsgespräch (Ratschläge geben) · Teil 2: Bildbesprechung & Deutung · Teil 3: Strukturierte Meinungsdiskussion.',
          ar: 'الجزء 1: محادثة معلومات ونصائح · الجزء 2: وصف وتحليل صورة · الجزء 3: نقاش آراء منظّم.',
        },
      },
    ],
    timeManagementTips: [
      {
        de: 'ÖSD B2 Schreiben (90 Min.): 40 Min. für die formelle E-Mail und 50 Min. für die Argumentation inkl. Gliederung und Feinschliff.',
        ar: 'الكتابة ÖSD B2 (90 دقيقة): 40 دقيقة للرسالة الرسمية و50 دقيقة للمقال الحجاجي مع المراجعة.',
      },
      {
        de: 'Lesen (90 Min.): Großzügige Zeit — lies anspruchsvolle Kommentare zweimal und belege jede Antwort direkt im Text.',
        ar: 'القراءة (90 دقيقة): وقت كافٍ لقراءة النصوص التحليلية مرتين والتأكد من الدليل داخل النص.',
      },
    ],
    examTactics: [
      {
        de: 'Beachte bei ÖSD B2 die Mindestpunktzahl in jedem Subtest — eine sehr starke Leistung im Schreiben gleicht ein zu schwaches Hören nicht unbegrenzt aus.',
        ar: 'انتبه للحد الأدنى المطلوب في كل قسم فرعي داخل الاختبار الكتابي لـ ÖSD B2.',
      },
      {
        de: 'Bei der Bildbesprechung (Sprechen Teil 2): Beschreibe kurz das Sichtbare, interpretiere die Aussage und schlage die Brücke zum Thema.',
        ar: 'في وصف الصورة (الجزء 2): صف المشهد بإيجاز، ثم فسّر الفكرة واربطها بموضوع النقاش.',
      },
    ],
  },
};

export const EXAM_PROVIDERS_LIST: {
  id: ExamProvider;
  label: string;
  taglineDe: string;
  taglineAr: string;
}[] = [
  {
    id: 'telc',
    label: 'telc',
    taglineDe: 'telc Deutsch Prüfungsformat',
    taglineAr: 'صيغة امتحانات telc الألمانية',
  },
  {
    id: 'goethe',
    label: 'Goethe-Zertifikat',
    taglineDe: 'Goethe-Institut Prüfungsformat',
    taglineAr: 'صيغة امتحانات معهد غوته',
  },
  {
    id: 'oesd',
    label: 'ÖSD',
    taglineDe: 'ÖSD Zertifikat (D-A-CH-Format)',
    taglineAr: 'شهادة ÖSD الرسمية (ألمانيا/النمسا/سويسرا)',
  },
];

export const PROVIDER_LIST = EXAM_PROVIDERS_LIST;

export function getExamProviderSpec(
  provider: ExamProvider,
  level: ExamLevel
): ExamProviderSpec {
  return EXAM_PROVIDER_SPECS[`${provider}-${level}`];
}
