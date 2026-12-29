import type {
  OesdB1GeneratedWorksheet,
  OesdB1ModuleId,
  OesdB1PartKey,
} from '../types/oesdB1Library.ts';

/**
 * Guaranteed local offline/429 fallbacks for the 4 permanently free starter sets
 * in ÖSD Zertifikat B1 (ZB1) — including Teil 2 Nr. 1 „Eine Führung durch das Deutsche Museum“.
 * Every fallback matches the exact ÖSD ZB1 task structure (5 / 5 / 4+2 / 4) and
 * includes a complete separate bilingual Lösungsblatt.
 */
const LESEN_FREE_SAMPLE_FALLBACKS: Record<string, OesdB1GeneratedWorksheet> = {
  'zb1-t1-01': {
    worksheetId: 'fallback-oesd-zb1-lesen-teil1-zb1-t1-01',
    generatedAtIso: '2026-12-29T12:00:00.000Z',
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'lesen',
    moduleLabelDe: 'Lesen',
    part: 'teil1',
    partLabelDe: 'Teil 1',
    topicId: 'zb1-t1-01',
    topicTitleDe: 'Wohnungssuche, Reisepläne und Einkaufstipps',
    topicTitleAr: 'البحث عن سكن وخطط السفر ونصائح التسوق',
    formatLabelDe: 'Teil 1 · Richtig / Falsch (5 Aufgaben)',
    durationMinutes: 15,
    maxPoints: 5,
    instructionsDe:
      'Lesen Sie die fünf kurzen Alltagstexte und entscheiden Sie für jede Aufgabe (1–5), ob die Aussage richtig oder falsch ist.',
    instructionsAr:
      'اقرأ النصوص اليومية الخمسة القصيرة وحدد لكل عبارة (1–5) ما إذا كانت صحيحة (Richtig) أم خاطئة (Falsch).',
    stimulusHeading: 'Kurze Alltagstexte: Wohnung, Reise und Einkauf',
    contextNoteDe: 'ÖSD ZB1 · Beispielaufgabe (fester Offline-Stand)',
    passages: [
      {
        label: 'Text 1',
        title: 'WG-Zimmer in Innsbruck frei',
        body: 'Ab dem 1. Oktober wird in unserer 3er-WG nahe der Universität ein helles Zimmer (16 m²) frei. Die Warmmiete beträgt 430 Euro inklusive WLAN. Wir kochen gerne gemeinsam und suchen eine ruhige, ordentliche Person. Haustiere sind vom Vermieter leider nicht erlaubt.',
      },
      {
        label: 'Text 2',
        title: 'Hinweis für Bahnreisende Salzburg – Linz',
        body: 'Wegen Bauarbeiten an den Gleisen fahren am kommenden Samstag zwischen 8:00 und 16:00 Uhr Ersatzbusse statt der Regionalzüge. Die Busse starten jeweils zehn Minuten vor der regulären Zugabfahrt am Bahnhofsvorplatz. Fahrräder können im Bus nicht mitgenommen werden.',
      },
      {
        label: 'Text 3',
        title: 'Wochenmarkt am Hauptplatz in Graz',
        body: 'Jeden Mittwoch und Samstag bieten regionale Bauern frisches Obst, Gemüse und hausgemachten Käse an. Zwar sind die Preise etwas höher als im Supermarkt, dafür stammen alle Produkte aus der direkten Umgebung. Ab 12:30 Uhr geben viele Stände 20 Prozent Rabatt auf Backwaren.',
      },
      {
        label: 'Text 4',
        title: 'Nachricht von Miriam (Reiseplanung)',
        body: 'Hallo Lukas, ich habe gerade die Hotels für unsere Reise nach Wien verglichen. Das kleine Hotel am Westbahnhof ist zwar etwas teurer als das Hostel, aber das Frühstück ist im Preis schon enthalten und wir sparen morgens viel Zeit. Sollen wir es heute Abend buchen?',
      },
      {
        label: 'Text 5',
        title: 'Kundeninfo: Sommer-Schlussverkauf im Kaufhaus',
        body: 'Nur noch bis Freitag erhalten alle Kundinnen und Kunden beim Kauf von zwei Kleidungsstücken 30 Prozent Rabatt auf den günstigeren Artikel. Reduzierte Ware kann innerhalb von 14 Tagen mit Kassenbon umgetauscht werden; eine Barauszahlung ist jedoch nicht möglich.',
      },
    ],
    guidelinePoints: [],
    usefulPhrases: [],
    tasks: [
      {
        number: 1,
        prompt: 'In der Innsbrucker WG darf man eine Katze oder einen Hund mitbringen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        points: 1,
      },
      {
        number: 2,
        prompt: 'Die Ersatzbusse nach Linz fahren früher ab als die normalen Züge.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        points: 1,
      },
      {
        number: 3,
        prompt: 'Auf dem Wochenmarkt in Graz sind Obst und Gemüse günstiger als im Supermarkt.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        points: 1,
      },
      {
        number: 4,
        prompt: 'Im Hotel am Westbahnhof muss man das Frühstück nicht extra bezahlen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        points: 1,
      },
      {
        number: 5,
        prompt: 'Bei der Rückgabe reduzierter Kleidung bekommt man im Kaufhaus sein Geld bar zurück.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        points: 1,
      },
    ],
    solutionSheet: {
      sheetTitleDe: 'Separates Lösungsblatt · ÖSD ZB1 Lesen Teil 1',
      answers: [
        {
          number: 1,
          correctAnswer: 'Falsch',
          explanationDe: 'Der Vermieter erlaubt ausdrücklich keine Haustiere in der WG.',
          explanationAr: 'العبارة خاطئة لأن المالك لا يسمح باصطحاب الحيوانات الأليفة في الشقة المشتركة.',
          evidenceQuote: 'Haustiere sind vom Vermieter leider nicht erlaubt.',
        },
        {
          number: 2,
          correctAnswer: 'Richtig',
          explanationDe: 'Die Ersatzbusse starten bereits zehn Minuten vor der regulären Zugabfahrt.',
          explanationAr: 'العبارة صحيحة لأن الحافلات البديلة تنطلق قبل موعد القطار المعتاد بعشر دقائق.',
          evidenceQuote: 'starten jeweils zehn Minuten vor der regulären Zugabfahrt',
        },
        {
          number: 3,
          correctAnswer: 'Falsch',
          explanationDe: 'Im Text steht, dass die Preise auf dem Wochenmarkt etwas höher sind als im Supermarkt.',
          explanationAr: 'العبارة خاطئة لأن الأسعار في السوق الأسبوعي أعلى قليلاً من السوبر ماركت.',
          evidenceQuote: 'Zwar sind die Preise etwas höher als im Supermarkt',
        },
        {
          number: 4,
          correctAnswer: 'Richtig',
          explanationDe: 'Das Frühstück ist im Zimmerpreis des Hotels am Westbahnhof bereits enthalten.',
          explanationAr: 'العبارة صحيحة لأن وجبة الإفطار مشمولة بالفعل في سعر الفندق.',
          evidenceQuote: 'das Frühstück ist im Preis schon enthalten',
        },
        {
          number: 5,
          correctAnswer: 'Falsch',
          explanationDe: 'Ein Umtausch ist möglich, aber eine Barauszahlung wird ausdrücklich ausgeschlossen.',
          explanationAr: 'العبارة خاطئة لأن الاستبدال ممكن لكن استرجاع المبلغ نقداً غير متاح.',
          evidenceQuote: 'eine Barauszahlung ist jedoch nicht möglich.',
        },
      ],
      assessmentCriteriaDe: [
        '1 Punkt pro richtiger Entscheidung (maximal 5 Punkte).',
        'Achten Sie genau auf Negationen („nicht“, „kein“) und Vergleichswörter („höher“, „früher“).',
      ],
      examTipDe:
        'Unterstreichen Sie zuerst die Schlüsselwörter in der Aussage und suchen Sie dann genau diese Information im passenden Kurztext.',
      examTipAr:
        'ضع خطاً تحت الكلمات المفتاحية في العبارة أولاً، ثم ابحث عن المعلومة المطابقة لها بدقة في النص القصير.',
    },
  },

  'zb1-t2-01': {
    worksheetId: 'fallback-oesd-zb1-lesen-teil2-zb1-t2-01',
    generatedAtIso: '2026-12-29T12:00:00.000Z',
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'lesen',
    moduleLabelDe: 'Lesen',
    part: 'teil2',
    partLabelDe: 'Teil 2',
    topicId: 'zb1-t2-01',
    topicTitleDe: 'Eine Führung durch das Deutsche Museum',
    topicTitleAr: 'جولة إرشادية في المتحف الألماني',
    formatLabelDe: 'Teil 2 · Multiple Choice a / b / c (5 Aufgaben)',
    durationMinutes: 15,
    maxPoints: 10,
    instructionsDe:
      'Lesen Sie den folgenden Informationstext über das Deutsche Museum in München und wählen Sie für jede Aufgabe (1–5) die richtige Lösung (a, b oder c).',
    instructionsAr:
      'اقرأ النص التعريفي التالي حول المتحف الألماني في ميونخ واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال من 1 إلى 5.',
    stimulusHeading: 'Technik erleben auf der Museumsinsel in München',
    contextNoteDe: 'ÖSD ZB1 · Beispielaufgabe (fester Offline-Stand)',
    passages: [
      {
        label: 'Informationstext',
        title: 'Eine Führung durch das Deutsche Museum',
        body: 'Mitten in München, auf einer kleinen Insel in der Isar, liegt das Deutsche Museum – eines der größten naturwissenschaftlichen und technischen Museen der Welt. Jedes Jahr besuchen mehr als eine Million Gäste die Ausstellungen, die von historischen Schiffen bis zur modernen Raumfahrt reichen. Weil das Haus so riesig ist, schafft man an einem einzigen Tag nur einen kleinen Teil aller Abteilungen.\n\nBesonders beliebt bei Schulklassen und Touristen ist die 90-minütige Überblicksführung. Sie beginnt täglich um 11:00 Uhr direkt hinter dem Haupteingang und ist im regulären Eintrittspreis bereits inbegriffen, man muss sich jedoch vorher an der Information eine kostenlose Teilnahmekarte holen. Maximal 20 Personen können pro Gruppe mitgehen, damit alle die Erklärungen gut verstehen.\n\nWährend des Rundgangs zeigt die Museumsführerin nicht nur alte Flugzeuge und erste Computer, sondern führt auch spannende Experimente vor. Ein Höhepunkt ist die Starkstrom-Vorführung: Dort wird ein echter Blitz erzeugt, während ein Mitarbeiter sicher in einem Metallkäfig sitzt. Kinder unter sechs Jahren dürfen wegen der hohen Lautstärke allerdings nicht in diesen Vorführraum.\n\nSeit der großen Modernisierung gibt es außerdem ein neues Kinderreich sowie zahlreiche Stationen zum Ausprobieren. Wer nach der Führung noch Zeit hat, kann im hauseigenen Café eine Pause machen oder auf der Dachterrasse den Blick über die Münchner Altstadt genießen. Für größere Reisegruppen empfiehlt das Museum, mindestens zwei Wochen vor dem Besuch online einen eigenen Termin zu buchen.',
      },
    ],
    guidelinePoints: [],
    usefulPhrases: [],
    tasks: [
      {
        number: 1,
        prompt: 'Was erfährt man im ersten Abschnitt über das Deutsche Museum?',
        taskType: 'multiple_choice',
        options: [
          'a) Es befindet sich auf einer Insel mitten in München.',
          'b) Man kann alle Abteilungen problemlos an einem Tag ansehen.',
          'c) Es zeigt ausschließlich moderne Technik aus der Raumfahrt.',
        ],
        points: 2,
      },
      {
        number: 2,
        prompt: 'Was muss man für die tägliche Überblicksführung um 11:00 Uhr tun?',
        taskType: 'multiple_choice',
        options: [
          'a) Man muss ein zusätzliches Ticket für die Führung kaufen.',
          'b) Man holt sich vorher eine kostenlose Teilnahmekarte an der Information.',
          'c) Man muss sich schon zwei Wochen im Voraus einzeln anmelden.',
        ],
        points: 2,
      },
      {
        number: 3,
        prompt: 'Warum ist die Teilnehmerzahl der Führung auf 20 Personen begrenzt?',
        taskType: 'multiple_choice',
        options: [
          'a) Weil die Räume im Museum sehr schmal sind.',
          'b) Weil sonst die Führung länger als zwei Stunden dauert.',
          'c) Damit alle Gäste die Erklärungen gut verstehen können.',
        ],
        points: 2,
      },
      {
        number: 4,
        prompt: 'Welche Regel gilt für die Starkstrom-Vorführung?',
        taskType: 'multiple_choice',
        options: [
          'a) Besucher dürfen selbst in den Metallkäfig steigen.',
          'b) Kleine Kinder unter sechs Jahren dürfen wegen des Lärms nicht hinein.',
          'c) Die Vorführung findet nur am Wochenende für Schulklassen statt.',
        ],
        points: 2,
      },
      {
        number: 5,
        prompt: 'Was rät das Museum größeren Reisegruppen?',
        taskType: 'multiple_choice',
        options: [
          'a) Sie sollten mindestens zwei Wochen vorher online einen Termin reservieren.',
          'b) Sie sollten direkt nach der Ankunft auf der Dachterrasse warten.',
          'c) Sie sollten das Kinderreich vor dem Rundgang besuchen.',
        ],
        points: 2,
      },
    ],
    solutionSheet: {
      sheetTitleDe: 'Separates Lösungsblatt · ÖSD ZB1 Lesen Teil 2',
      answers: [
        {
          number: 1,
          correctAnswer: 'a) Es befindet sich auf einer Insel mitten in München.',
          explanationDe:
            'Im ersten Satz wird genannt, dass das Museum mitten in München auf einer kleinen Insel in der Isar liegt.',
          explanationAr:
            'الإجابة الصحيحة هي (a) لأن النص يذكر في الجملة الأولى أن المتحف يقع وسط ميونخ على جزيرة صغيرة في نهر إيزار.',
          evidenceQuote: 'Mitten in München, auf einer kleinen Insel in der Isar',
        },
        {
          number: 2,
          correctAnswer:
            'b) Man holt sich vorher eine kostenlose Teilnahmekarte an der Information.',
          explanationDe:
            'Die Führung ist im Eintrittspreis enthalten, erfordert aber eine kostenlose Teilnahmekarte an der Information.',
          explanationAr:
            'الإجابة الصحيحة هي (b) لأن الجولة مشمولة في سعر التذكرة، لكن يجب أخذ بطاقة مشاركة مجانية من مكتب الاستعلامات.',
          evidenceQuote: 'an der Information eine kostenlose Teilnahmekarte holen.',
        },
        {
          number: 3,
          correctAnswer: 'c) Damit alle Gäste die Erklärungen gut verstehen können.',
          explanationDe:
            'Die Gruppengröße ist auf 20 Personen begrenzt, damit alle den Erklärungen gut folgen können.',
          explanationAr:
            'الإجابة الصحيحة هي (c) لأن عدد المشاركين محدد بعشرين شخصاً حتى يتمكن الجميع من سماع وفهم الشروحات جيداً.',
          evidenceQuote: 'damit alle die Erklärungen gut verstehen.',
        },
        {
          number: 4,
          correctAnswer:
            'b) Kleine Kinder unter sechs Jahren dürfen wegen des Lärms nicht hinein.',
          explanationDe:
            'Aufgrund der hohen Lautstärke ist der Zutritt für Kinder unter sechs Jahren nicht erlaubt.',
          explanationAr:
            'الإجابة الصحيحة هي (b) لأنه لا يُسمح للأطفال دون سن السادسة بالدخول بسبب شدة الصوت والضجيج.',
          evidenceQuote: 'Kinder unter sechs Jahren dürfen wegen der hohen Lautstärke allerdings nicht in diesen Vorführraum.',
        },
        {
          number: 5,
          correctAnswer:
            'a) Sie sollten mindestens zwei Wochen vorher online einen Termin reservieren.',
          explanationDe:
            'Im letzten Satz empfiehlt das Museum größeren Reisegruppen eine Online-Buchung mindestens zwei Wochen im Voraus.',
          explanationAr:
            'الإجابة الصحيحة هي (a) لأن المتحف ينصح المجموعات السياحية الكبيرة بحجز موعد عبر الإنترنت قبل أسبوعين على الأقل.',
          evidenceQuote: 'mindestens zwei Wochen vor dem Besuch online einen eigenen Termin zu buchen.',
        },
      ],
      assessmentCriteriaDe: [
        '2 Punkte pro richtiger Multiple-Choice-Antwort (maximal 10 Punkte).',
        'Prüfen Sie falsche Optionen auf typische Fallen wie „ausschließlich“, „nur“ oder falsche Zahlen.',
      ],
      examTipDe:
        'Die Fragen in Teil 2 folgen meist der Reihenfolge der Absätze im Text. Lesen Sie Frage für Frage und streichen Sie unpassende Antworten aus.',
      examTipAr:
        'تأتي الأسئلة في الجزء الثاني عادةً وفق نفس ترتيب فقرات النص. اقرأ سؤالاً بسؤال واستبعد الخيارات غير الصحيحة تدريجياً.',
    },
  },

  'zb1-t3-01': {
    worksheetId: 'fallback-oesd-zb1-lesen-teil3-zb1-t3-01',
    generatedAtIso: '2026-12-29T12:00:00.000Z',
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'lesen',
    moduleLabelDe: 'Lesen',
    part: 'teil3',
    partLabelDe: 'Teil 3',
    topicId: 'zb1-t3-01',
    topicTitleDe: 'Ferienfreundschaften und die erste Verliebtheit',
    topicTitleAr: 'صداقات العطلة والإعجاب الأول',
    formatLabelDe: 'Teil 3 · Zuordnung Situationen ↔ Anzeigen (4 + 2 übrig)',
    durationMinutes: 15,
    maxPoints: 8,
    instructionsDe:
      'Lesen Sie die 4 Situationen (1–4) und die 6 Anzeigen (A–F). Welche Anzeige passt zu welcher Situation? Zwei Anzeigen bleiben übrig.',
    instructionsAr:
      'اقرأ المواقف الأربعة (1–4) والإعلانات الستة (A–F). اختر الإعلان المناسب لكل موقف، علماً أن إعلانين لن يُستخدما.',
    stimulusHeading: 'Ferienangebote, Jugendcamps und Freizeitprojekte',
    contextNoteDe: 'ÖSD ZB1 · Beispielaufgabe (fester Offline-Stand · 4 + 2 übrig)',
    passages: [
      {
        label: 'Anzeige A',
        title: 'Sommer-Segelcamp am Bodensee (14–17 Jahre)',
        body: 'Eine Woche Wassersport, Lagerfeuer am Abend und neue Freunde aus ganz Deutschland, Österreich und der Schweiz! Anfänger willkommen. Vollpension in modernen Mehrbettzimmern. Termin: 12.–19. Juli.',
      },
      {
        label: 'Anzeige B',
        title: 'Sprach-Tandem & Brieffreundschaften weltweit',
        body: 'Du möchtest nach den Ferien in Kontakt bleiben oder neue Leute aus anderen Ländern kennenlernen? Auf unserer kostenlosen, moderierten Jugend-Plattform findest du sichere Schreib- und Video-Tandems ab 15 Jahren.',
      },
      {
        label: 'Anzeige C',
        title: 'Familien-Wanderwoche in Südtirol',
        body: 'Erholsame Bergtouren speziell für Eltern mit Kindern von 6 bis 12 Jahren. Geführte Almwanderungen, Kinderbetreuung am Nachmittag und gemütliche Familienzimmer mit Halbpension.',
      },
      {
        label: 'Anzeige D',
        title: 'Kreativ-Workshop: Ferienfotos & Reisetagebuch',
        body: 'Du hast im Urlaub viele schöne Erinnerungen gesammelt? An zwei Samstagen lernst du bei uns, wie man Fotos professionell bearbeitet und ein persönliches Fotobuch gestaltet. Kosten: 25 Euro inklusive Material.',
      },
      {
        label: 'Anzeige E',
        title: 'Jugend-Musikcamp in Salzburg',
        body: 'Spiele gemeinsam mit anderen Jugendlichen in einer Band oder singe im Pop-Chor! Am letzten Abend gibt es ein großes Abschlusskonzert. Voraussetzung: mindestens ein Jahr Erfahrung mit einem Instrument oder Gesang.',
      },
      {
        label: 'Anzeige F',
        title: 'Nachhilfe-Intensivkurs vor Schulbeginn',
        body: 'Fit ins neue Schuljahr in Mathematik, Deutsch und Englisch! Kleine Gruppen von maximal 6 Schülerinnen und Schülern, täglich vormittags in der letzten Ferienwoche.',
      },
    ],
    guidelinePoints: [],
    usefulPhrases: [],
    tasks: [
      {
        number: 1,
        prompt:
          'Jonas (16) möchte in den Sommerferien ohne seine Eltern ans Wasser fahren, einen neuen Sport ausprobieren und Gleichaltrige treffen.',
        taskType: 'zuordnung',
        options: ['A', 'B', 'C', 'D', 'E', 'F'],
        points: 2,
      },
      {
        number: 2,
        prompt:
          'Alina hat im Urlaub ihre erste große Ferienfreundschaft geschlossen und sucht nun eine sichere Online-Möglichkeit, regelmäßig mit Jugendlichen aus dem Ausland zu schreiben.',
        taskType: 'zuordnung',
        options: ['A', 'B', 'C', 'D', 'E', 'F'],
        points: 2,
      },
      {
        number: 3,
        prompt:
          'Timo möchte aus den Bildern seines Sommerurlaubs ein schönes Erinnerungsalbum als Geschenk für seine neue Freundin gestalten.',
        taskType: 'zuordnung',
        options: ['A', 'B', 'C', 'D', 'E', 'F'],
        points: 2,
      },
      {
        number: 4,
        prompt:
          'Clara spielt seit drei Jahren Gitarre und möchte in den Ferien andere musikbegeisterte Jugendliche kennenlernen und gemeinsam auftreten.',
        taskType: 'zuordnung',
        options: ['A', 'B', 'C', 'D', 'E', 'F'],
        points: 2,
      },
    ],
    solutionSheet: {
      sheetTitleDe: 'Separates Lösungsblatt · ÖSD ZB1 Lesen Teil 3',
      answers: [
        {
          number: 1,
          correctAnswer: 'A',
          explanationDe:
            'Das Segelcamp am Bodensee richtet sich an 14–17-Jährige, bietet Wassersport für Anfänger und Kontakte zu Gleichaltrigen.',
          explanationAr:
            'الإعلان (A) هو المناسب لأن مخيم الإبحار موجه للفئة 14–17 سنة، ويوفر رياضة مائية للمبتدئين وتعارفاً مع أقران.',
          evidenceQuote: 'Sommer-Segelcamp am Bodensee (14–17 Jahre) · Anfänger willkommen',
        },
        {
          number: 2,
          correctAnswer: 'B',
          explanationDe:
            'Anzeige B bietet eine sichere, moderierte Jugend-Plattform für regelmäßige Schreib- und Video-Kontakte ins Ausland.',
          explanationAr:
            'الإعلان (B) مناسب لأنه يوفر منصة آمنة ومراقبة للشباب للتواصل الكتابي وتبادل اللغات مع أصدقاء من الخارج.',
          evidenceQuote: 'sichere Schreib- und Video-Tandems ab 15 Jahren',
        },
        {
          number: 3,
          correctAnswer: 'D',
          explanationDe:
            'Im Kreativ-Workshop lernt Timo, Urlaubsfotos zu bearbeiten und ein persönliches Fotobuch zu gestalten.',
          explanationAr:
            'الإعلان (D) مناسب لأن الورشة الإبداعية تعلّم كيفية تعديل صور العطلة وتصميم ألبوم صور شخصي.',
          evidenceQuote: 'wie man Fotos professionell bearbeitet und ein persönliches Fotobuch gestaltet',
        },
        {
          number: 4,
          correctAnswer: 'E',
          explanationDe:
            'Das Jugend-Musikcamp in Salzburg sucht Jugendliche mit Instrumentalerfahrung für Bandproben und ein Abschlusskonzert.',
          explanationAr:
            'الإعلان (E) مناسب لأنه مخيم موسيقي للشباب ذوي الخبرة في العزف مع حفل ختامي مشترك.',
          evidenceQuote: 'mindestens ein Jahr Erfahrung mit einem Instrument · großes Abschlusskonzert',
        },
      ],
      assessmentCriteriaDe: [
        '2 Punkte pro richtiger Zuordnung (maximal 8 Punkte).',
        'Die Anzeigen C (Familienurlaub) und F (Nachhilfe) bleiben als Distraktoren übrig.',
      ],
      examTipDe:
        'Markieren Sie in jeder Situation die zwei wichtigsten Bedingungen (z. B. Alter, Ziel, Voraussetzung) und prüfen Sie erst danach die Anzeigen.',
      examTipAr:
        'حدد أهم شرطين في كل موقف (مثل العمر والهدف والخبرة) ثم قارن الإعلانات الستة لاستبعاد الإعلانين الزائدين بسهولة.',
    },
  },

  'zb1-t4-01': {
    worksheetId: 'fallback-oesd-zb1-lesen-teil4-zb1-t4-01',
    generatedAtIso: '2026-12-29T12:00:00.000Z',
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'lesen',
    moduleLabelDe: 'Lesen',
    part: 'teil4',
    partLabelDe: 'Teil 4',
    topicId: 'zb1-t4-01',
    topicTitleDe: 'Workcamps: Helfen, lernen und die Welt entdecken',
    topicTitleAr: 'معسكرات العمل التطوعي: مساعدة وتعلم واكتشاف العالم',
    formatLabelDe: 'Teil 4 · Meinung Ja / Nein (4 Aussagen)',
    durationMinutes: 20,
    maxPoints: 8,
    instructionsDe:
      'Lesen Sie die 4 Lesermeinungen zum Thema „Internationale Workcamps für junge Erwachsene“. Entscheiden Sie für jede Person (1–4): Ist die Person für die Teilnahme an einem Workcamp? (Ja oder Nein)',
    instructionsAr:
      'اقرأ آراء القراء الأربعة حول معسكرات العمل التطوعي الدولية، وحدد لكل شخص (1–4) هل هو مؤيد للمشاركة (Ja) أم غير مؤيد (Nein).',
    stimulusHeading: 'Diskussionsforum: Lohnt sich ein internationales Workcamp?',
    contextNoteDe: 'ÖSD ZB1 · Beispielaufgabe (fester Offline-Stand · 4 Aussagen)',
    passages: [
      {
        label: 'Person 1 (Lena, Wien)',
        title: 'Unbezahlbare Erfahrungen',
        body: 'Letzten Sommer habe ich drei Wochen bei einem Naturschutz-Workcamp in Slowenien mitgemacht. Wir haben Wanderwege repariert und abends zusammen gekocht. Klar war die Arbeit manchmal anstrengend, aber ich habe so viel Selbstvertrauen gewonnen und mein Englisch verbessert. Ich kann das jedem jungen Menschen nur ans Herz legen!',
      },
      {
        label: 'Person 2 (Markus, Bern)',
        title: 'Lieber bezahlt arbeiten',
        body: 'Ehrlich gesagt verstehe ich den Trend nicht ganz. Viele Organisationen verlangen hohe Anmeldegebühren, obwohl man dort umsonst arbeitet. Wenn junge Leute in den Ferien Geld für ihr Studium brauchen, ist ein regulärer Ferienjob viel sinnvoller. Für mich kommt so ein Camp deshalb nicht infrage.',
      },
      {
        label: 'Person 3 (Amina, Köln)',
        title: 'Kulturen wirklich verstehen',
        body: 'Als Tourist sieht man meistens nur das Hotel und bekannte Sehenswürdigkeiten. In einem Workcamp lebt man dagegen direkt mit den Menschen vor Ort zusammen und unterstützt ein echtes Projekt. Trotz einfacher Unterkunft war mein Einsatz in einer kleinen Dorfschule die beste Zeit meines Lebens.',
      },
      {
        label: 'Person 4 (Tobias, Graz)',
        title: 'Zu kurz für echte Hilfe',
        body: 'Die Idee klingt auf den ersten Blick toll, aber zwei Wochen reichen meiner Meinung nach kaum aus, um nachhaltig etwas zu verändern. Oft fehlt den Freiwilligen auch die nötige Fachausbildung für Bau- oder Sozialprojekte. Ich finde, man sollte sich lieber langfristig im eigenen Heimatort engagieren.',
      },
    ],
    guidelinePoints: [],
    usefulPhrases: [],
    tasks: [
      {
        number: 1,
        prompt: 'Ist Lena dafür, dass junge Menschen an einem Workcamp teilnehmen?',
        taskType: 'ja_nein',
        options: ['Ja', 'Nein'],
        points: 2,
      },
      {
        number: 2,
        prompt: 'Ist Markus dafür, in den Ferien an einem Workcamp teilzunehmen?',
        taskType: 'ja_nein',
        options: ['Ja', 'Nein'],
        points: 2,
      },
      {
        number: 3,
        prompt: 'Ist Amina für internationale Workcamps?',
        taskType: 'ja_nein',
        options: ['Ja', 'Nein'],
        points: 2,
      },
      {
        number: 4,
        prompt: 'Ist Tobias dafür, für zwei Wochen an einem Workcamp teilzunehmen?',
        taskType: 'ja_nein',
        options: ['Ja', 'Nein'],
        points: 2,
      },
    ],
    solutionSheet: {
      sheetTitleDe: 'Separates Lösungsblatt · ÖSD ZB1 Lesen Teil 4',
      answers: [
        {
          number: 1,
          correctAnswer: 'Ja',
          explanationDe:
            'Lena beschreibt das Workcamp sehr positiv und empfiehlt es allen jungen Menschen ausdrücklich.',
          explanationAr:
            'نعم (Ja)، لأن لينا تصف تجربتها بإيجابية كبيرة وتنصح كل شاب وشابة بالمشاركة.',
          evidenceQuote: 'Ich kann das jedem jungen Menschen nur ans Herz legen!',
        },
        {
          number: 2,
          correctAnswer: 'Nein',
          explanationDe:
            'Markus kritisiert die Gebühren, bevorzugt bezahlte Ferienjobs und schließt eine Teilnahme für sich aus.',
          explanationAr:
            'لا (Nein)، لأن ماركوس ينتقد رسوم التسجيل ويفضل العمل الصيفي المأجور ويرفض الفكرة.',
          evidenceQuote: 'Für mich kommt so ein Camp deshalb nicht infrage.',
        },
        {
          number: 3,
          correctAnswer: 'Ja',
          explanationDe:
            'Amina hebt den echten kulturellen Austausch hervor und nennt ihren Einsatz die beste Zeit ihres Lebens.',
          explanationAr:
            'نعم (Ja)، لأن أمينة تشيد بالتبادل الثقافي الحقيقي وتصف مشاركتها بأنها أجمل فترة في حياتها.',
          evidenceQuote: 'war mein Einsatz in einer kleinen Dorfschule die beste Zeit meines Lebens.',
        },
        {
          number: 4,
          correctAnswer: 'Nein',
          explanationDe:
            'Tobias hält zwei Wochen für zu kurz und empfiehlt stattdessen langfristiges Engagement vor Ort.',
          explanationAr:
            'لا (Nein)، لأن توبياس يرى أن أسبوعين غير كافيين لإحداث أثر حقيقي ويفضل التطوع طويل الأمد محلياً.',
          evidenceQuote: 'man sollte sich lieber langfristig im eigenen Heimatort engagieren.',
        },
      ],
      assessmentCriteriaDe: [
        '2 Punkte pro richtiger Einschätzung (maximal 8 Punkte).',
        'Achten Sie besonders auf den letzten Satz jeder Meinung — dort steht oft das klare Fazit.',
      ],
      examTipDe:
        'Lassen Sie sich nicht von einleitenden Nebensätzen („Klingt toll, aber…“ / „Klar war es anstrengend, aber…“) täuschen — entscheidend ist das Gesamturteil nach dem „aber“.',
      examTipAr:
        'لا تنخدع بالجملة الافتتاحية مثل (يبدو رائعاً ولكن...)؛ الحكم الحقيقي للكاتب يظهر دائماً بعد كلمة (aber) وفي الجملة الختامية.',
    },
  },
};

export function getLocalOesdB1FreeSampleFallback(
  moduleId: OesdB1ModuleId,
  _part: OesdB1PartKey,
  topicId: string
): OesdB1GeneratedWorksheet | null {
  const base = LESEN_FREE_SAMPLE_FALLBACKS[topicId];
  if (!base) return null;

  if (moduleId === 'lesen') {
    return base;
  }

  // Provide clean module-adapted offline fallbacks for the 4 free starter sets in Hören/Schreiben/Sprechen too
  if (moduleId === 'hoeren') {
    return {
      ...base,
      worksheetId: `fallback-oesd-zb1-hoeren-${base.part}-${topicId}`,
      module: 'hoeren',
      moduleLabelDe: 'Hören',
      contextNoteDe: 'ÖSD ZB1 Hören · Lokale Beispielaufgabe (Hörtranskript im separaten Lösungsblatt)',
      passages: [
        {
          label: 'Hörsituation',
          title: base.topicTitleDe,
          body: 'Hören Sie den dazugehörigen Text (vollständiges Hörtranskript zum Vorlesen befindet sich auf dem separaten Lösungsblatt) und lösen Sie die Aufgaben 1–' + base.tasks.length + '.',
        },
      ],
      solutionSheet: {
        ...base.solutionSheet,
        sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 Hören ${base.partLabelDe}`,
        audioTranscript: base.passages
          .map((p) => `${p.label}${p.title ? ` — ${p.title}` : ''}:\n${p.body}`)
          .join('\n\n'),
      },
    };
  }

  if (moduleId === 'schreiben') {
    return {
      ...base,
      worksheetId: `fallback-oesd-zb1-schreiben-${base.part}-${topicId}`,
      module: 'schreiben',
      moduleLabelDe: 'Schreiben',
      formatLabelDe: `${base.partLabelDe} · B1-Schreibaufgabe (ca. 80 Wörter)`,
      instructionsDe: `Schreiben Sie einen zusammenhängenden B1-Text (ca. 80 Wörter) zum Thema „${base.topicTitleDe}“ und gehen Sie auf alle Leitpunkte ein.`,
      instructionsAr: `اكتب نصاً مترابطاً بمستوى B1 (حوالي 80 كلمة) حول موضوع «${base.topicTitleDe}» مع تغطية جميع النقاط الأساسية.`,
      passages: [base.passages[0]],
      guidelinePoints: [
        'Beschreiben Sie kurz Ihre eigene Situation oder Erfahrung zum Thema.',
        'Nennen Sie mindestens zwei wichtige Details oder Gründe.',
        'Schlagen Sie einen konkreten nächsten Schritt oder eine Frage vor.',
      ],
      usefulPhrases: [
        'Ich schreibe dir heute, weil …',
        'Besonders wichtig finde ich, dass …',
        'Meiner Meinung nach wäre es sinnvoll, …',
        'Was hältst du davon? Melde dich bald!',
      ],
      tasks: [
        {
          number: 1,
          prompt: 'Passende Anrede & Anlass des Schreibens formulieren',
          taskType: 'schreibauftrag',
          options: [],
          points: 3,
        },
        {
          number: 2,
          prompt: 'Alle drei Leitpunkte inhaltlich klar und vollständig abdecken',
          taskType: 'schreibauftrag',
          options: [],
          points: 6,
        },
        {
          number: 3,
          prompt: 'Sätze mit B1-Konnektoren (weil, obwohl, deshalb) logisch verbinden',
          taskType: 'schreibauftrag',
          options: [],
          points: 3,
        },
        {
          number: 4,
          prompt: 'Passender Schluss & Grußformel ergänzen',
          taskType: 'schreibauftrag',
          options: [],
          points: 3,
        },
      ],
      maxPoints: 15,
      solutionSheet: {
        ...base.solutionSheet,
        sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 Schreiben ${base.partLabelDe}`,
        modelAnswerDe: `Hallo liebe/r Freund/in,\n\nich schreibe dir heute wegen unseres Themas „${base.topicTitleDe}“. Letzte Woche habe ich mich genau darüber informiert und viele interessante Details entdeckt. Besonders wichtig finde ich, dass man vorher gut plant, weil man so Zeit und Geld spart. Außerdem möchte ich dich fragen, ob du am Samstag Lust hast, gemeinsam darüber zu sprechen. Schreib mir gerne kurz zurück!\n\nViele Grüße\nDein/e Lernpartner/in`,
      },
    };
  }

  // sprechen
  return {
    ...base,
    worksheetId: `fallback-oesd-zb1-sprechen-${base.part}-${topicId}`,
    module: 'sprechen',
    moduleLabelDe: 'Sprechen',
    formatLabelDe: `${base.partLabelDe} · B1-Sprechaufgabe (Paarprüfung)`,
    instructionsDe: `Bereiten Sie ein kurzes B1-Prüfungsgespräch zum Thema „${base.topicTitleDe}“ vor und nutzen Sie die Leitpunkte und Redemittel.`,
    instructionsAr: `حضّر محادثة قصيرة بمستوى B1 حول موضوع «${base.topicTitleDe}» باستخدام النقاط التوجيهية والعبارات المساعدة.`,
    passages: [base.passages[0]],
    guidelinePoints: [
      'Eigene Erfahrungen kurz schildern',
      'Vor- und Nachteile aus dem Alltag vergleichen',
      'Auf Vorschläge oder Rückfragen der Gesprächspartnerin / des Gesprächspartners reagieren',
      'Gemeinsam zu einem Fazit kommen',
    ],
    usefulPhrases: [
      'Ich habe persönlich die Erfahrung gemacht, dass …',
      'Ein großer Vorteil ist …, allerdings …',
      'Wie siehst du das? Hast du einen anderen Vorschlag?',
      'Einverstanden, dann machen wir das so!',
    ],
    tasks: [
      {
        number: 1,
        prompt: 'Gespräch freundlich eröffnen und das Thema benennen',
        taskType: 'sprechauftrag',
        options: [],
        points: 4,
      },
      {
        number: 2,
        prompt: 'Eigene Sichtweise mit einem konkreten Beispiel begründen',
        taskType: 'sprechauftrag',
        options: [],
        points: 4,
      },
      {
        number: 3,
        prompt: 'Auf eine Rückfrage spontan und verständlich reagieren',
        taskType: 'sprechauftrag',
        options: [],
        points: 4,
      },
      {
        number: 4,
        prompt: 'Gespräch gemeinsam sinnvoll abschließen',
        taskType: 'sprechauftrag',
        options: [],
        points: 4,
      },
    ],
    maxPoints: 16,
    solutionSheet: {
      ...base.solutionSheet,
      sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 Sprechen ${base.partLabelDe}`,
      modelAnswerDe: `Prüfling A: Hallo! Lass uns kurz über „${base.topicTitleDe}“ sprechen. Ich finde das Thema sehr wichtig für den Alltag.\nPrüfling B: Ja, das sehe ich genauso! Hast du schon einmal ähnliche Erfahrungen gemacht?\nPrüfling A: Ja, letztes Jahr musste ich das selbst organisieren. Zuerst war es etwas stressig, aber mit guter Vorbereitung hat alles geklappt.\nPrüfling B: Super Idee – dann achten wir am besten auf klare Termine und vergleichen vorher alle Angebote!`,
    },
  };
}
