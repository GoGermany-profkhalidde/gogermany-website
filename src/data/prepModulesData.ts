import type {
  ExamProvider,
  ExtendedListeningLesson,
  ExtendedReadingLesson,
  PrepLevel,
  SpeakingTaskSpec,
  WritingTaskSpec,
} from '../types/exam';

/* ============================================================================
 * EXTENDED READING (LESEN) — Goethe / telc / ÖSD (B1 & B2)
 * Authentic training material covering diverse genres & question types
 * ============================================================================ */
export const EXTENDED_READING_LESSONS: ExtendedReadingLesson[] = [
  {
    id: 'read-b1-blog-ausbildung',
    level: 'B1',
    providers: ['goethe', 'oesd', 'telc'],
    genre: 'erfahrungsbericht',
    title: 'Mein erstes Jahr in der dualen Ausbildung in Köln',
    subtitle: 'Erfahrungsbericht · Richtig/Falsch, Multiple Choice & Synonyme erkennen',
    trainingBadge: 'GoGermany Trainingsmaterial · B1 Lesen',
    durationMinutes: 15,
    focusSkills: ['Hauptaussagen erkennen', 'Informationen finden', 'Synonyme verstehen'],
    passageTitle: 'Blogbeitrag von Youssef (21) — Von Fès nach Köln',
    paragraphs: [
      'Als ich vor einem Jahr am Flughafen in Düsseldorf ankam, war ich gleichzeitig aufgeregt und ein bisschen nervös. Ich hatte in Marokko mein B1-Zertifikat gemacht und einen Ausbildungsplatz als Pflegefachmann in Köln erhalten. In den ersten Wochen war alles neu: die Pünktlichkeit der S-Bahn, die vielen Fachbegriffe im Krankenhaus und natürlich das kühle Wetter im Oktober.',
      'Am Anfang fiel es mir schwer, die schnellen Gespräche der Kollegen in der Pause zu verstehen. Doch meine Praxisanleiterin Frau Becker ermutigte mich jeden Tag, einfach nachzufragen, wenn ein Wort unklar war. Außerdem habe ich mir ein kleines Notizbuch angelegt, in dem ich abends fünf bis zehn neue Ausdrücke mit Beispielsätzen aufschreibe.',
      'Besonders hilfreich war für mich die Berufsschule. Dort treffe ich zweimal pro Woche andere Auszubildende aus Deutschland, der Türkei, Brasilien und Marokko. Gemeinsam bereiten wir Referate vor und üben medizinische Dialoge. Heute, zwölf Monate später, fühle ich mich viel sicherer. Mein Tipp an alle, die noch in der Vorbereitung stecken: Wartet nicht auf perfektes Deutsch, sondern sprecht ab dem ersten Tag mutig mit!',
    ],
    vocabularyHints: [
      { term: 'die Praxisanleiterin', de: 'Fachperson, die Auszubildende im Betrieb begleitet', ar: 'المشرفة العملية في مكان التكوين' },
      { term: 'ermutigen', de: 'jemandem Mut und Selbstvertrauen geben', ar: 'يشجّع' },
      { term: 'das Referat', de: 'kurzer Vortrag in der Schule oder Ausbildung', ar: 'عرض شفهي مدرسي' },
    ],
    questions: [
      {
        number: 1,
        type: 'rf',
        prompt: 'Youssef hatte bei seiner Ankunft in Deutschland bereits das Sprachniveau B1 abgeschlossen.',
        options: [
          { key: 'richtig', text: 'Richtig' },
          { key: 'falsch', text: 'Falsch' },
        ],
        correct: 'richtig',
        explanationDe: 'Im ersten Absatz steht: „Ich hatte in Marokko mein B1-Zertifikat gemacht“.',
        explanationAr: 'جاء في الفقرة الأولى أنه حصل على شهادة B1 في المغرب قبل سفره.',
      },
      {
        number: 2,
        type: 'mc',
        prompt: 'Wie hat Youssef seinen Wortschatz im ersten Jahr verbessert?',
        options: [
          { key: 'a', text: 'Er hat jeden Abend neue Ausdrücke mit Beispielsätzen notiert.' },
          { key: 'b', text: 'Er hat abends einen privaten Online-Kurs bezahlt.' },
          { key: 'c', text: 'Er hat nur mit marokkanischen Freunden gesprochen.' },
        ],
        correct: 'a',
        explanationDe: 'Absatz 2 nennt das kleine Notizbuch mit fünf bis zehn neuen Ausdrücken pro Abend.',
        explanationAr: 'في الفقرة الثانية يذكر أنه خصص دفتراً صغيراً لتدوين 5 إلى 10 تعابير جديدة كل مساء.',
      },
      {
        number: 3,
        type: 'synonym',
        prompt: 'Welches Wort hat im Text die gleiche Bedeutung wie „ermutigte“ (Absatz 2)?',
        options: [
          { key: 'a', text: 'kritisierte streng' },
          { key: 'b', text: 'bestärkte und gab Zuversicht' },
          { key: 'c', text: 'entschuldigte sich' },
        ],
        correct: 'b',
        explanationDe: '„ermutigen“ bedeutet, jemanden zu bestärken und ihm Mut zu machen.',
        explanationAr: 'فعل ermutigen يعني يشجّع ويمنح الثقة.',
      },
      {
        number: 4,
        type: 'mc',
        prompt: 'Was empfiehlt Youssef zukünftigen Auszubildenden am Ende seines Beitrags?',
        options: [
          { key: 'a', text: 'Erst nach dem C1-Zertifikat nach Deutschland zu reisen.' },
          { key: 'b', text: 'Im Betrieb lieber still zuzuhören statt zu sprechen.' },
          { key: 'c', text: 'Von Beginn an aktiv zu sprechen, auch ohne perfektes Deutsch.' },
        ],
        correct: 'c',
        explanationDe: 'Sein Schlussrat lautet: „Wartet nicht auf perfektes Deutsch, sondern sprecht ab dem ersten Tag mutig mit!“',
        explanationAr: 'نصيحته في النهاية هي التحدث بشجاعة منذ اليوم الأول دون انتظار الكمال اللغوي.',
      },
    ],
  },
  {
    id: 'read-b1-forum-handyverbot',
    level: 'B1',
    providers: ['goethe', 'oesd'],
    genre: 'forumsbeitrag',
    title: 'Diskussion im Forum: Sollten Smartphones im Unterricht verboten sein?',
    subtitle: 'Goethe / ÖSD B1 Teil 4 · Meinungen (Ja / Nein) unterscheiden',
    trainingBadge: 'GoGermany Trainingsmaterial · B1 Meinungen',
    durationMinutes: 13,
    focusSkills: ['Aussagen und Meinungen unterscheiden', 'Signalwörter erkennen'],
    passageTitle: 'Lesermeinungen auf jugend-bildung.de',
    paragraphs: [
      'Beitrag 1 (Nadia, 19): Viele Jugendliche schauen alle paar Minuten auf ihr Display, selbst wenn der Lehrer etwas Wichtiges erklärt. Seit an meiner Berufsschule die Handys in einer Box liegen, kann ich mich deutlich besser konzentrieren. Ich finde diese Regelung absolut sinnvoll.',
      'Beitrag 2 (Tobias, 24): Ein komplettes Verbot löst das Problem nicht. Im Arbeitsleben müssen wir digitale Geräte verantwortungsvoll nutzen können. Statt Verbote auszusprechen, sollten Schulen zeigen, wie man Apps gezielt zum Nachschlagen und Lernen einsetzt.',
      'Beitrag 3 (Salma, 22): Ich bin hin- und hergerissen, aber letztlich überwiegen die Vorteile eines Verbots in den Klassenräumen. In den Pausen kann man ja wieder Nachrichten lesen — während der Stunde lenken Benachrichtigungen einfach zu stark ab.',
      'Beitrag 4 (Lukas, 28): Verbote machen Smartphones oft nur noch interessanter. Wenn Lehrkräfte klare Zeiten vereinbaren, wann das Gerät auf dem Tisch liegen darf und wann nicht, funktioniert das viel besser als strenge Strafen.',
    ],
    questions: [
      {
        number: 1,
        type: 'ja-nein',
        prompt: 'Ist Nadia (Beitrag 1) für ein Smartphone-Verbot im Unterricht?',
        options: [
          { key: 'ja', text: 'Ja (Dafür)' },
          { key: 'nein', text: 'Nein (Dagegen)' },
        ],
        correct: 'ja',
        explanationDe: 'Nadia schreibt ausdrücklich: „Ich finde diese Regelung absolut sinnvoll.“',
        explanationAr: 'نادية تؤيد القاعدة بوضوح وتقول إنها مفيدة للتركيز.',
      },
      {
        number: 2,
        type: 'ja-nein',
        prompt: 'Ist Tobias (Beitrag 2) für ein komplettes Smartphone-Verbot im Unterricht?',
        options: [
          { key: 'ja', text: 'Ja (Dafür)' },
          { key: 'nein', text: 'Nein (Dagegen)' },
        ],
        correct: 'nein',
        explanationDe: 'Tobias lehnt ein komplettes Verbot ab und plädiert für gezielten Einsatz zum Lernen.',
        explanationAr: 'توبياس يعارض المنع الكلي ويقترح تعليم الاستخدام الهادف للتطبيقات.',
      },
      {
        number: 3,
        type: 'ja-nein',
        prompt: 'Ist Salma (Beitrag 3) für ein Smartphone-Verbot während der Unterrichtsstunde?',
        options: [
          { key: 'ja', text: 'Ja (Dafür)' },
          { key: 'nein', text: 'Nein (Dagegen)' },
        ],
        correct: 'ja',
        explanationDe: 'Trotz Zweifeln („hin- und hergerissen“) sagt sie klar: „letztlich überwiegen die Vorteile eines Verbots“.',
        explanationAr: 'رغم ترددها في البداية، تحسم سلمى رأيها بأن مزايا المنع أثناء الحصة أكبر.',
      },
      {
        number: 4,
        type: 'ja-nein',
        prompt: 'Ist Lukas (Beitrag 4) für ein generelles Smartphone-Verbot?',
        options: [
          { key: 'ja', text: 'Ja (Dafür)' },
          { key: 'nein', text: 'Nein (Dagegen)' },
        ],
        correct: 'nein',
        explanationDe: 'Lukas kritisiert Verbote und bevorzugt vereinbarte Nutzungszeiten.',
        explanationAr: 'لوكاس يعارض المنع ويفضّل الاتفاق على أوقات محددة للاستخدام.',
      },
    ],
  },
  {
    id: 'read-b2-kommentar-ki-arbeitswelt',
    level: 'B2',
    providers: ['goethe', 'telc', 'oesd'],
    genre: 'kommentar',
    title: 'Künstliche Intelligenz im Büro: Entlastung oder neue Hürde?',
    subtitle: 'Zeitungs-Kommentar · Detailverstehen, Haltung des Autors & Redewendungen',
    trainingBadge: 'GoGermany Trainingsmaterial · B2 Lesen',
    durationMinutes: 20,
    focusSkills: ['Argumentation analysieren', 'Haltung erkennen', 'Redewendungen & Synonyme'],
    passageTitle: 'Kommentar aus der Wirtschaftsredaktion',
    paragraphs: [
      'Kaum ein Thema sorgt derzeit in deutschen Unternehmen für so hitzige Debatten wie der Einsatz generativer künstlicher Intelligenz. Während Befürworter davon sprechen, dass Routineaufgaben endlich der Vergangenheit angehören, warnen Gewerkschaften vor wachsendem Leistungsdruck und Intransparenz bei Personalentscheidungen.',
      'Ein nüchterner Blick auf erste Pilotprojekte zeigt jedoch ein differenzierteres Bild. Wo Mitarbeitende frühzeitig geschult und in die Auswahl der Werkzeuge einbezogen wurden, sank die Bearbeitungszeit für Standardberichte um rund ein Drittel — ohne dass Stellen gestrichen werden mussten. Die gewonnene Zeit floss stattdessen in komplexere Kundenberatung und Qualitätskontrolle.',
      'Problematisch wird es hingegen dort, wo Betriebe neue Software über Nacht einführen, ohne klare Leitlinien zu Datenschutz und Verantwortlichkeit festzulegen. Wenn niemand genau weiß, wer für einen fehlerhaften automatisierten Bescheid geradesteht, wächst das Misstrauen auf beiden Seiten. Entscheidend ist also nicht die Technik allein, sondern die Frage, ob sie dem Menschen als Werkzeug dient oder ihn unter ständigen Rechtfertigungsdruck setzt.',
    ],
    vocabularyHints: [
      { term: 'geradestehen für', de: 'die Verantwortung für etwas übernehmen', ar: 'يتحمّل المسؤولية الكاملة عن' },
      { term: 'ein nüchterner Blick', de: 'eine sachliche, realistische Betrachtung', ar: 'نظرة موضوعية وواقعية' },
      { term: 'der Vergangenheit angehören', de: 'nicht mehr existieren / vorbei sein', ar: 'يصبح من الماضي' },
    ],
    questions: [
      {
        number: 1,
        type: 'mc',
        prompt: 'Was zeigten erste Pilotprojekte mit KI-Werkzeugen laut Absatz 2?',
        options: [
          { key: 'a', text: 'Ein Drittel der Belegschaft wurde sofort durch Software ersetzt.' },
          { key: 'b', text: 'Mit rechtzeitiger Schulung sank der Aufwand für Standardberichte spürbar.' },
          { key: 'c', text: 'Die Kundenberatung wurde vollständig automatisiert.' },
        ],
        correct: 'b',
        explanationDe: 'Absatz 2 betont: Bei Schulung und Einbindung sank die Bearbeitungszeit um rund ein Drittel ohne Stellenabbau.',
        explanationAr: 'أوضحت الفقرة الثانية أن التدريب المبكر قلّص زمن إعداد التقارير بنحو الثلث دون إلغاء وظائف.',
      },
      {
        number: 2,
        type: 'synonym',
        prompt: 'Was bedeutet die Redewendung „für einen Bescheid geradestehen“ (Absatz 3)?',
        options: [
          { key: 'a', text: 'Die Verantwortung für mögliche Fehler übernehmen.' },
          { key: 'b', text: 'Während der Besprechung aufstehen.' },
          { key: 'c', text: 'Einen Antrag schriftlich ablehnen.' },
        ],
        correct: 'a',
        explanationDe: '„für etwas geradestehen“ ist eine feste Redewendung für „Verantwortung übernehmen“.',
        explanationAr: 'التعبير الاصطلاحي geradestehen für يعني تحمّل المسؤولية عن شيء ما.',
      },
      {
        number: 3,
        type: 'mc',
        prompt: 'Welche Grundhaltung vertritt der Autor dieses Kommentars?',
        options: [
          { key: 'a', text: 'Er lehnt jede Form von KI im Unternehmen grundsätzlich ab.' },
          { key: 'b', text: 'Er fordert eine sofortige Pflicht zur Vollautomatisierung.' },
          { key: 'c', text: 'Er bewertet KI differenziert und betont die Bedeutung klarer Regeln und Schulungen.' },
        ],
        correct: 'c',
        explanationDe: 'Der Autor wägt Chancen (Entlastung) und Risiken (fehlende Leitlinien) sachlich ab.',
        explanationAr: 'يتبنى الكاتب موقفاً متوازناً يربط نجاح الذكاء الاصطناعي بالتدريب ووضوح القواعد.',
      },
      {
        number: 4,
        type: 'rf',
        prompt: 'Laut Text entsteht Misstrauen vor allem dann, wenn Software ohne klare Datenschutz- und Zuständigkeitsregeln eingeführt wird.',
        options: [
          { key: 'richtig', text: 'Richtig' },
          { key: 'falsch', text: 'Falsch' },
        ],
        correct: 'richtig',
        explanationDe: 'Absatz 3 nennt genau diesen Zusammenhang zwischen fehlenden Leitlinien und wachsendem Misstrauen.',
        explanationAr: 'الفقرة الثالثة تؤكد أن غياب القواعد الواضحة للبيانات والمسؤولية يزيد من انعدام الثقة.',
      },
    ],
  },
  {
    id: 'read-b2-interview-stadtverkehr',
    level: 'B2',
    providers: ['goethe', 'oesd', 'telc'],
    genre: 'interview',
    title: 'Interview zur Mobilität: Brauchen Innenstädte autofreie Zonen?',
    subtitle: 'Interview · Standpunkte erfassen & Detailinformationen prüfen',
    trainingBadge: 'GoGermany Trainingsmaterial · B2 Lesen',
    durationMinutes: 18,
    focusSkills: ['Interviewaussagen zuordnen', 'Vor- und Nachteile erkennen'],
    passageTitle: 'Gespräch mit Verkehrsplanerin Dr. Katrin Lindner',
    paragraphs: [
      'Frage: Frau Dr. Lindner, immer mehr europäische Städte sperren ihre Zentren für private Pkw. Schreckt das nicht die Kundschaft im Einzelhandel ab?',
      'Dr. Lindner: Diese Sorge hören wir fast bei jedem Projekt, aber Langzeitstudien aus Wien, Freiburg und Utrecht zeigen das Gegenteil. Sobald Straßen ruhiger werden und Platz für Außengastronomie entsteht, verweilen Menschen länger in der Innenstadt — und geben im Schnitt sogar mehr Geld aus. Voraussetzung ist allerdings, dass Busse, Bahnen und barrierefreie Lieferzonen reibungslos funktionieren.',
      'Frage: Was entgegnen Sie Pendlern aus ländlichen Gemeinden, die auf ihr Auto angewiesen sind?',
      'Dr. Lindner: Niemand darf abgeschnitten werden. Deshalb gehören zu jeder autofreien Zone gut ausgebaute Park-and-Ride-Anlagen am Stadtrand mit eng getakteten S-Bahnen. Wer auf dem Land wohnt, soll bequem bis an den Stadtrand fahren und dort ohne Stress umsteigen können. Verbote allein überzeugen niemanden — attraktive Alternativen hingegen schon.',
    ],
    questions: [
      {
        number: 1,
        type: 'mc',
        prompt: 'Was belegen laut Dr. Lindner Langzeitstudien zu autofreien Innenstädten?',
        options: [
          { key: 'a', text: 'Der Umsatz im Einzelhandel sinkt dauerhaft um die Hälfte.' },
          { key: 'b', text: 'Besucher bleiben länger und geben im Durchschnitt mehr Geld aus.' },
          { key: 'c', text: 'Die meisten Geschäfte ziehen an den Stadtrand um.' },
        ],
        correct: 'b',
        explanationDe: 'Sie verweist auf Studien aus Wien, Freiburg und Utrecht mit längerer Verweildauer und höheren Ausgaben.',
        explanationAr: 'تشير الدراسات إلى أن الزوار يبقون وقتاً أطول وينفقون في المتوسط أكثر في المراكز الهادئة.',
      },
      {
        number: 2,
        type: 'mc',
        prompt: 'Welche Lösung schlägt Dr. Lindner speziell für Pendler aus ländlichen Regionen vor?',
        options: [
          { key: 'a', text: 'Höhere Parkgebühren auf dem Land.' },
          { key: 'b', text: 'Park-and-Ride-Plätze am Stadtrand mit häufigen S-Bahn-Verbindungen.' },
          { key: 'c', text: 'Einen verpflichtenden Umzug in die Innenstadt.' },
        ],
        correct: 'b',
        explanationDe: 'Sie nennt explizit gut ausgebaute Park-and-Ride-Anlagen am Stadtrand mit eng getakteten S-Bahnen.',
        explanationAr: 'تقترح مواقف Park-and-Ride على أطراف المدينة مع قطارات متكررة وسهلة الربط.',
      },
      {
        number: 3,
        type: 'rf',
        prompt: 'Dr. Lindner hält reine Fahrverbote ohne gute Alternativen für das wirksamste Mittel.',
        options: [
          { key: 'richtig', text: 'Richtig' },
          { key: 'falsch', text: 'Falsch' },
        ],
        correct: 'falsch',
        explanationDe: 'Sie betont ausdrücklich das Gegenteil: „Verbote allein überzeugen niemanden — attraktive Alternativen hingegen schon.“',
        explanationAr: 'العبارة خاطئة لأنها تقول بوضوح إن المنع وحده لا يقنع أحداً بل البدائل الجذابة.',
      },
    ],
  },
];

/* ============================================================================
 * EXTENDED LISTENING (HÖREN) — Natural Multi-Speaker Scripts & Replay Rules
 * ============================================================================ */
export const EXTENDED_LISTENING_LESSONS: ExtendedListeningLesson[] = [
  {
    id: 'listen-b1-telefon-ausbildung',
    level: 'B1',
    providers: ['goethe', 'telc', 'oesd'],
    genre: 'telefonat',
    title: 'Telefongespräch: Rückfrage zum Vorstellungsgespräch',
    subtitle: 'Alltag & Beruf · Multiple Choice & Richtig/Falsch · Max. 2× abspielbar im Prüfungsmodus',
    durationMinutes: 10,
    maxPlaysExam: 2,
    speakers: [
      { name: 'Frau Hartmann', voice: 'Kore', style: 'Friendly, clear German HR coordinator' },
      { name: 'Karim', voice: 'Puck', style: 'Polite, natural young adult learner speaking clear German' },
    ],
    transcript: [
      { speaker: 'Frau Hartmann', line: 'Personalabteilung Klinikum Süd, Hartmann am Apparat, guten Tag!' },
      { speaker: 'Karim', line: 'Guten Tag Frau Hartmann, hier spricht Karim El Mansouri. Ich habe am Donnerstag um 10 Uhr mein Vorstellungsgespräch für die Ausbildung zum Pflegefachmann.' },
      { speaker: 'Frau Hartmann', line: 'Ah, ja, Herr El Mansouri! Wir freuen uns schon auf das Gespräch. Womit kann ich Ihnen helfen?' },
      { speaker: 'Karim', line: 'Ich wollte kurz fragen, ob ich meine beglaubigten Zeugnisse schon im Original mitbringen muss oder ob zunächst Kopien ausreichen.' },
      { speaker: 'Frau Hartmann', line: 'Für das erste Gespräch genügen einfache Kopien Ihres Schulabschlusses und Ihres B1-Zertifikats. Die Originale prüfen wir erst bei der Vertragsunterschrift.' },
      { speaker: 'Karim', line: 'Das ist sehr hilfreich, vielen Dank! Und noch eine kurze Frage: Ist das Gebäude B direkt vom Haupteingang aus ausgeschildert?' },
      { speaker: 'Frau Hartmann', line: 'Ja, folgen Sie einfach den grünen Schildern Richtung Verwaltung. Rechnen Sie bitte zehn Minuten Puffer für die Anmeldung am Empfang ein.' },
    ],
    questions: [
      {
        number: 1,
        type: 'mc',
        prompt: 'Warum ruft Karim in der Personalabteilung an?',
        options: [
          { key: 'a', text: 'Er möchte seinen Termin auf nächste Woche verschieben.' },
          { key: 'b', text: 'Er möchte wissen, welche Unterlagen er zum Gespräch mitbringen soll.' },
          { key: 'c', text: 'Er sucht die E-Mail-Adresse für seine Bewerbung.' },
        ],
        correct: 'b',
        explanationDe: 'Karim fragt, ob er Originalzeugnisse oder Kopien zum Vorstellungsgespräch mitbringen muss.',
        explanationAr: 'يتصل كريم ليسأل إن كان عليه إحضار الشهادات الأصلية أم تكفي النسخ في المقابلة.',
      },
      {
        number: 2,
        type: 'rf',
        prompt: 'Karim muss seine Originalzeugnisse bereits am Donnerstag zum ersten Gespräch mitbringen.',
        options: [
          { key: 'richtig', text: 'Richtig' },
          { key: 'falsch', text: 'Falsch' },
        ],
        correct: 'falsch',
        explanationDe: 'Frau Hartmann erklärt, dass zunächst einfache Kopien genügen und Originale erst bei der Vertragsunterschrift geprüft werden.',
        explanationAr: 'خطأ: السيدة هارتمان أوضحت أن النسخ العادية تكفي في المقابلة الأولى.',
      },
      {
        number: 3,
        type: 'mc',
        prompt: 'Was empfiehlt Frau Hartmann für die Ankunft am Donnerstag?',
        options: [
          { key: 'a', text: 'Zehn Minuten früher da zu sein wegen der Anmeldung am Empfang.' },
          { key: 'b', text: 'Am Hintereingang zu parken.' },
          { key: 'c', text: 'Vorher noch einmal telefonisch Bescheid zu geben.' },
        ],
        correct: 'a',
        explanationDe: 'Sie rät ihm, zehn Minuten Puffer für die Anmeldung am Empfang einzuplanen.',
        explanationAr: 'تنصحه بالوصول قبل الموعد بـ 10 دقائق لإتمام التسجيل عند الاستقبال.',
      },
    ],
  },
  {
    id: 'listen-b1-durchsagen-bahnhof',
    level: 'B1',
    providers: ['goethe', 'telc', 'oesd'],
    genre: 'durchsage',
    title: 'Alltagsdurchsagen: Bahnhof, Volkshochschule & Bürgeramt',
    subtitle: 'Selektives Verstehen · Informationsentnahme · Max. 2× abspielbar',
    durationMinutes: 8,
    maxPlaysExam: 2,
    speakers: [
      { name: 'Durchsage', voice: 'Charon', style: 'Clear, calm German public announcement voice' },
    ],
    transcript: [
      { speaker: 'Durchsage', line: 'Achtung am Gleis 4: Der Regionalexpress RE 12 nach Frankfurt Hauptbahnhof, planmäßige Abfahrt 14 Uhr 18, fährt heute wegen einer Bauarbeit nicht von Gleis 4, sondern von Gleis 7. Bitte nutzen Sie die Unterführung.' },
      { speaker: 'Durchsage', line: 'Liebe Kursteilnehmende der Volkshochschule: Der Deutschkurs B1 am Mittwochabend findet ab sofort nicht mehr im Raum 204, sondern im neuen Sprachlabor im Erdgeschoss, Raum 012, statt. Die Uhrzeit bleibt unverändert um 18 Uhr 30.' },
      { speaker: 'Durchsage', line: 'Herzlich willkommen beim Bürgeramt Mitte. Für die Anmeldung Ihres Wohnsitzes halten Sie bitte Ihren Reisepass und die Wohnungsgeberbestätigung bereit. Termine ohne Voranmeldung können heute nur bis 12 Uhr vergeben werden.' },
    ],
    questions: [
      {
        number: 1,
        type: 'mc',
        prompt: 'Von welchem Gleis fährt der RE 12 nach Frankfurt heute ab?',
        options: [
          { key: 'a', text: 'Von Gleis 4' },
          { key: 'b', text: 'Von Gleis 7' },
          { key: 'c', text: 'Von Gleis 12' },
        ],
        correct: 'b',
        explanationDe: 'Wegen einer Bauarbeit fährt der Zug heute von Gleis 7 statt Gleis 4.',
        explanationAr: 'بسبب الأشغال ينطلق القطار اليوم من الرصيف 7 بدلاً من الرصيف 4.',
      },
      {
        number: 2,
        type: 'rf',
        prompt: 'Der Deutschkurs B1 am Mittwoch beginnt ab sofort zu einer neuen Uhrzeit.',
        options: [
          { key: 'richtig', text: 'Richtig' },
          { key: 'falsch', text: 'Falsch' },
        ],
        correct: 'falsch',
        explanationDe: 'Nur der Raum wechselt (Raum 012); die Uhrzeit bleibt unverändert um 18:30 Uhr.',
        explanationAr: 'خطأ: تغيّرت القاعة فقط إلى 012 بينما بقي التوقيت كما هو 18:30.',
      },
      {
        number: 3,
        type: 'mc',
        prompt: 'Welche zwei Dokumente braucht man im Bürgeramt für die Wohnsitzanmeldung?',
        options: [
          { key: 'a', text: 'Reisepass und Wohnungsgeberbestätigung' },
          { key: 'b', text: 'Arbeitsvertrag und Führerschein' },
          { key: 'c', text: 'Krankenkassenkarte und Zugticket' },
        ],
        correct: 'a',
        explanationDe: 'Die Ansage nennt ausdrücklich Reisepass und Wohnungsgeberbestätigung.',
        explanationAr: 'الإعلان يذكر بوضوح جواز السفر وشهادة مالك السكن (Wohnungsgeberbestätigung).',
      },
    ],
  },
  {
    id: 'listen-b2-radio-studium-dual',
    level: 'B2',
    providers: ['goethe', 'telc', 'oesd'],
    genre: 'interview',
    title: 'Radiointerview: Duales Studium vs. klassische Universität',
    subtitle: 'Detailverstehen & Meinungen · Prüfungsmodus: 1× (telc B2) bzw. 2× (Goethe/ÖSD)',
    durationMinutes: 12,
    maxPlaysExam: 1,
    speakers: [
      { name: 'Moderatorin', voice: 'Kore', style: 'Articulate German public radio host' },
      { name: 'Prof. Dr. Weber', voice: 'Fenrir', style: 'Thoughtful German university education researcher' },
    ],
    transcript: [
      { speaker: 'Moderatorin', line: 'Willkommen bei Campus Aktuell. Immer mehr junge Menschen interessieren sich für ein duales Studium. Herr Professor Weber, worin liegt der größte Vorteil gegenüber einem klassischen Universitätsstudium?' },
      { speaker: 'Prof. Dr. Weber', line: 'Der offensichtlichste Pluspunkt ist die enge Verzahnung von Theorie und Praxis. Studierende wenden das Wissen aus den Seminaren unmittelbar im Partnerunternehmen an und erhalten zusätzlich ein monatliches Gehalt, was vielen finanzielle Unabhängigkeit ermöglicht.' },
      { speaker: 'Moderatorin', line: 'Klingt ideal — gibt es denn auch Schattenseiten, über die man vor der Bewerbung nachdenken sollte?' },
      { speaker: 'Prof. Dr. Weber', line: 'Unbedingt. Ein duales Studium ist extrem straff organisiert. Es gibt keine langen Semesterferien, sondern regulären Jahresurlaub von meist 25 bis 30 Tagen. Wer sich ein breites, freies Ausprobieren verschiedener Fachrichtungen wünscht oder später in die Grundlagenforschung möchte, ist an einer klassischen Universität oft besser aufgehoben.' },
      { speaker: 'Moderatorin', line: 'Wie schätzen Sie die Übernahmechancen nach dem Abschluss ein?' },
      { speaker: 'Prof. Dr. Weber', line: 'Sehr hoch — über achtzig Prozent der Absolventen bleiben direkt bei ihrem Ausbildungsbetrieb. Allerdings binden manche Verträge die Studierenden für zwei Jahre nach dem Abschluss an das Unternehmen; das Kleingedruckte sollte man also unbedingt genau lesen.' },
    ],
    questions: [
      {
        number: 1,
        type: 'mc',
        prompt: 'Welchen Nachteil nennt Prof. Dr. Weber für das duale Studium?',
        options: [
          { key: 'a', text: 'Die Absolventen finden nach dem Abschluss kaum eine Stelle.' },
          { key: 'b', text: 'Das Studium ist sehr straff organisiert und bietet keine langen Semesterferien.' },
          { key: 'c', text: 'Man erhält während der Praxisphasen keine Bezahlung.' },
        ],
        correct: 'b',
        explanationDe: 'Er betont die straffe Organisation und dass es regulären Jahresurlaub statt langer Semesterferien gibt.',
        explanationAr: 'يذكر البروفيسور أن الدراسة المزدوجة منظّمة بشدة ولا تتضمن عطلات فصلية طويلة.',
      },
      {
        number: 2,
        type: 'mc',
        prompt: 'Für wen empfiehlt Prof. Dr. Weber eher eine klassische Universität?',
        options: [
          { key: 'a', text: 'Für Personen, die sofort finanziell unabhängig sein möchten.' },
          { key: 'b', text: 'Für Personen mit Interesse an Grundlagenforschung und freier Fächerwahl.' },
          { key: 'c', text: 'Für Personen, die keine Prüfungen schreiben möchten.' },
        ],
        correct: 'b',
        explanationDe: 'Er nennt ausdrücklich das freie Ausprobieren verschiedener Fachrichtungen und Grundlagenforschung.',
        explanationAr: 'ينصح بالجامعة الكلاسيكية لمن يرغب في البحث الأساسي وحرية استكشاف التخصصات.',
      },
      {
        number: 3,
        type: 'rf',
        prompt: 'Laut Prof. Dr. Weber bleiben mehr als 80 Prozent der dualen Absolventen direkt bei ihrem Partnerunternehmen.',
        options: [
          { key: 'richtig', text: 'Richtig' },
          { key: 'falsch', text: 'Falsch' },
        ],
        correct: 'richtig',
        explanationDe: 'Er bestätigt: „über achtzig Prozent der Absolventen bleiben direkt bei ihrem Ausbildungsbetrieb“.',
        explanationAr: 'صحيح: أكثر من 80% من الخريجين يستمرون مباشرة في الشركة الشريكة.',
      },
    ],
  },
  {
    id: 'listen-b2-vortrag-nachhaltig-konsum',
    level: 'B2',
    providers: ['goethe', 'oesd', 'telc'],
    genre: 'vortrag',
    title: 'Kurzvortrag: Reparieren statt Wegwerfen — Das Recht auf Reparatur',
    subtitle: 'Vortrag · Hauptaussagen & Absichten erkennen · Max. 2× (Goethe/ÖSD) / 1× (telc)',
    durationMinutes: 10,
    maxPlaysExam: 2,
    speakers: [
      { name: 'Referentin', voice: 'Zephyr', style: 'Engaged, articulate German conference speaker' },
    ],
    transcript: [
      { speaker: 'Referentin', line: 'Guten Abend und herzlich willkommen zu meinem Vortrag über nachhaltigen Konsum. Stellen Sie sich vor, Ihre Waschmaschine oder Ihr Smartphone geht nach zweieinhalb Jahren kaputt — kurz nach Ablauf der Garantie. Oft kostet die Reparatur fast so viel wie ein Neugerät.' },
      { speaker: 'Referentin', line: 'Genau hier setzt das europäische Recht auf Reparatur an. Hersteller sollen künftig verpflichtet werden, Ersatzteile bis zu zehn Jahre lang zu fairen Preisen anzubieten und Geräte so zu bauen, dass Akkus leichter ausgetauscht werden können.' },
      { speaker: 'Referentin', line: 'Kritiker aus der Industrie befürchten zwar höhere Entwicklungskosten. Doch eine aktuelle Verbraucherstudie zeigt, dass fast siebzig Prozent der Kundinnen und Kunden bereit wären, für langlebige und reparierbare Technik einen angemessenen Preis zu zahlen — wenn die Reparatur unkompliziert funktioniert.' },
    ],
    questions: [
      {
        number: 1,
        type: 'mc',
        prompt: 'Was ist ein zentrales Ziel des europäischen Rechts auf Reparatur?',
        options: [
          { key: 'a', text: 'Alle elektronischen Geräte künftig kostenlos abzugeben.' },
          { key: 'b', text: 'Ersatzteile länger anzubieten und Akkus leichter austauschbar zu machen.' },
          { key: 'c', text: 'Den Online-Handel für Haushaltsgeräte zu verbieten.' },
        ],
        correct: 'b',
        explanationDe: 'Hersteller sollen Ersatzteile bis zu zehn Jahre anbieten und Akkus leichter austauschbar bauen.',
        explanationAr: 'الهدف هو إلزام الشركات بتوفير قطع الغيار حتى 10 سنوات وتسهيل استبدال البطاريات.',
      },
      {
        number: 2,
        type: 'rf',
        prompt: 'Die Mehrheit der Befragten in der Verbraucherstudie lehnt reparierbare Geräte wegen des Preises ab.',
        options: [
          { key: 'richtig', text: 'Richtig' },
          { key: 'falsch', text: 'Falsch' },
        ],
        correct: 'falsch',
        explanationDe: 'Im Gegenteil: Fast 70 Prozent wären bereit, für langlebige und reparierbare Technik einen angemessenen Preis zu zahlen.',
        explanationAr: 'خطأ: قرابة 70% مستعدون لدفع سعر مناسب مقابل أجهزة متينة وقابلة للإصلاح.',
      },
    ],
  },
];

/* ============================================================================
 * EXTENDED WRITING TASKS (SCHREIBEN) — B1 & B2 (Goethe / telc / ÖSD)
 * ============================================================================ */
export const WRITING_TASKS: WritingTaskSpec[] = [
  {
    id: 'write-b1-persoenliche-email',
    level: 'B1',
    providers: ['goethe', 'telc', 'oesd'],
    taskCategory: 'Persönliche E-Mail & Einladung',
    title: 'Einladung zur bestandenen Deutschprüfung',
    situation: 'Sie haben nach monatelangem Lernen endlich Ihre Deutschprüfung bestanden und möchten das am Wochenende mit Ihrer Freundin Sara feiern.',
    topic: 'Persönliche E-Mail / Einladung',
    instructions: 'Schreiben Sie eine persönliche E-Mail an Sara. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine passende Anrede und Schlussformel.',
    contentPoints: [
      'Berichten Sie, wie die Prüfung gelaufen ist und wie Sie sich fühlen.',
      'Laden Sie Sara zu einer kleinen Feier am Samstag ein (Uhrzeit & Ort).',
      'Schreiben Sie, was es zu essen und zu trinken geben wird.',
      'Fragen Sie, ob Sara kommen kann und ob sie jemanden mitbringen möchte.',
    ],
    minWords: 80,
    recommendedWords: 'ca. 80–120 Wörter (Goethe/ÖSD B1 Teil 1 · telc B1)',
    durationMinutes: 25,
    register: 'informell',
    redemittel: [
      'Liebe Sara, ich habe tolle Neuigkeiten!',
      'Endlich habe ich … bestanden und bin total erleichtert.',
      'Deshalb möchte ich dich herzlich zu … einladen.',
      'Sag mir bitte kurz Bescheid, ob du Zeit hast.',
    ],
    sampleSolution: `Liebe Sara,

ich hoffe, es geht dir gut! Ich habe wunderbare Neuigkeiten: Ich habe gestern das Ergebnis bekommen und meine B1-Prüfung bestanden! Vor allem vor dem Hörverstehen war ich sehr nervös, aber zum Glück hat alles gut geklappt und ich bin einfach überglücklich.

Das möchte ich natürlich mit dir feiern. Deshalb lade ich dich herzlich am kommenden Samstag ab 18 Uhr zu mir nach Hause ein. Ich koche marokkanische Tajine, mache frischen Minztee und besorge außerdem alkoholfreie Getränke und Kuchen.

Hast du am Samstag Zeit? Wenn du möchtest, kannst du auch gerne deinen Bruder mitbringen. Gib mir bitte bis Donnerstag kurz Bescheid.

Ich freue mich sehr auf dich!
Liebe Grüße
Amina`,
  },
  {
    id: 'write-b1-formelle-entschuldigung',
    level: 'B1',
    providers: ['goethe', 'oesd', 'telc'],
    taskCategory: 'Formelle E-Mail & Entschuldigung',
    title: 'Entschuldigung für Fehlen im Deutschkurs / Terminverschiebung',
    situation: 'Sie besuchen einen B1-Vorbereitungskurs bei der Sprachschule, können aber am kommenden Dienstag wegen eines wichtigen Termins beim Ausländeramt nicht teilnehmen.',
    topic: 'Formelle E-Mail / Entschuldigung & Anfrage',
    instructions: 'Schreiben Sie eine höfliche, formelle E-Mail an Ihren Kursleiter Herrn Schneider.',
    contentPoints: [
      'Entschuldigen Sie sich höflich für Ihre Abwesenheit am Dienstag.',
      'Erklären Sie kurz den Grund (wichtiger Behördentermin).',
      'Fragen Sie nach den Hausaufgaben und Materialien aus dieser Stunde.',
      'Versichern Sie, dass Sie am Donnerstag wieder regulär teilnehmen.',
    ],
    minWords: 60,
    recommendedWords: 'ca. 60–100 Wörter (Goethe/ÖSD B1 Teil 3 · telc B1)',
    durationMinutes: 20,
    register: 'formell',
    redemittel: [
      'Sehr geehrter Herr Schneider,',
      'leider muss ich mich für den kommenden Dienstag entschuldigen, da …',
      'Wäre es möglich, dass Sie mir die Arbeitsblätter per E-Mail zusenden?',
      'Vielen Dank im Voraus für Ihr Verständnis. Mit freundlichen Grüßen',
    ],
    sampleSolution: `Betreff: Entschuldigung für meine Abwesenheit am Dienstag

Sehr geehrter Herr Schneider,

leider muss ich mich für den kommenden Dienstag im B1-Kurs entschuldigen. Ich habe an diesem Vormittag einen wichtigen und nicht verschiebbaren Termin beim Ausländeramt.

Könnten Sie mir bitte kurz schreiben, welche Themen und Hausaufgaben im Unterricht besprochen werden? Ich möchte den Stoff gerne zu Hause nachholen, damit ich nichts verpasse.

Am Donnerstag bin ich selbstverständlich wieder pünktlich im Kurs. Vielen Dank im Voraus für Ihr Verständnis!

Mit freundlichen Grüßen
Omar Benali`,
  },
  {
    id: 'write-b1-forum-online-lernen',
    level: 'B1',
    providers: ['goethe', 'oesd'],
    taskCategory: 'Forumsbeitrag & Stellungnahme',
    title: 'Online-Deutschkurs oder Präsenzunterricht?',
    situation: 'In einem Internetforum diskutieren Lernende darüber, ob man Deutsch besser online von zu Hause oder im Präsenzkurs in einer Sprachschule lernt.',
    topic: 'Forumsbeitrag / Persönliche Meinung (B1)',
    instructions: 'Schreiben Sie Ihren Beitrag für das Forum. Begründen Sie Ihre Meinung nachvollziehbar mit einem eigenen Beispiel.',
    contentPoints: [
      'Äußern Sie klar Ihre persönliche Meinung zum Online-Lernen.',
      'Nennen Sie mindestens einen Vorteil und einen Nachteil von Online-Kursen.',
      'Berichten Sie kurz von Ihren eigenen Lernerfahrungen.',
      'Geben Sie eine Empfehlung für andere Deutschlernende.',
    ],
    minWords: 80,
    recommendedWords: 'ca. 80–110 Wörter (Goethe / ÖSD B1 Teil 2)',
    durationMinutes: 25,
    register: 'halbformell',
    redemittel: [
      'Meiner Meinung nach hat das Online-Lernen viele Vorteile, aber …',
      'Einerseits spart man Zeit, andererseits …',
      'Aus eigener Erfahrung kann ich sagen, dass …',
      'Deshalb empfehle ich eine Kombination aus …',
    ],
    sampleSolution: `Hallo zusammen,

ich finde das Thema sehr spannend, weil ich beide Lernformen kenne. Meiner Meinung nach sind Online-Kurse eine tolle Möglichkeit, besonders wenn man arbeitet oder weit weg von einer Sprachschule wohnt. Ein großer Vorteil ist, dass man keine Zeit für den Weg verliert und Materialien jederzeit wiederholen kann.

Andererseits fehlt manchmal der direkte Kontakt zu anderen Lernenden, und zu Hause wird man leichter abgelenkt. Aus meiner Erfahrung im Kurs bei GoGermany hilft es enorm, online zu üben und regelmäßig mit einem Lehrer aktiv zu sprechen.

Deshalb empfehle ich eine Mischung aus strukturierten Online-Übungen und lebendigem Gesprächstraining.

Viele Grüße
Yasmine`,
  },
  {
    id: 'write-b2-forum-homeoffice',
    level: 'B2',
    providers: ['goethe', 'oesd'],
    taskCategory: 'Forumsbeitrag & Argumentation (Gesellschaft/Beruf)',
    title: 'Sollte jeder Arbeitnehmer ein gesetzliches Recht auf Homeoffice haben?',
    situation: 'Sie schreiben einen Forumsbeitrag auf einer deutschsprachigen Debattenplattform zum Thema „Zukunft der Arbeit: Recht auf Homeoffice“.',
    topic: 'Gesellschaftliche & berufliche Argumentation (B2)',
    instructions: 'Verfassen Sie einen klar strukturierten Forumsbeitrag (Einleitung, Hauptteil mit Argumenten, Schluss) und behandeln Sie alle vier Punkte.',
    contentPoints: [
      'Äußern Sie Ihre begründete Meinung zu einem gesetzlichen Recht auf Homeoffice.',
      'Nennen Sie Gründe, warum Homeoffice in den letzten Jahren so beliebt geworden ist.',
      'Nennen Sie mindestens zwei Nachteile oder Grenzen dieser Arbeitsform.',
      'Schlagen Sie alternative flexible Arbeitsmodelle vor (z. B. Hybridarbeit).',
    ],
    minWords: 150,
    recommendedWords: 'mind. 150–190 Wörter (Goethe B2 Teil 1 · ÖSD B2 Aufgabe 2)',
    durationMinutes: 45,
    register: 'halbformell',
    redemittel: [
      'In der heutigen Arbeitswelt gewinnt das Thema … zunehmend an Bedeutung.',
      'Ein wesentlicher Grund für diese Entwicklung besteht darin, dass …',
      'Dennoch dürfen die Nachteile nicht außer Acht gelassen werden.',
      'Zusammenfassend plädiere ich für ein hybrides Modell, das …',
    ],
    sampleSolution: `In der modernen Arbeitswelt wird zunehmend diskutiert, ob Arbeitnehmerinnen und Arbeitnehmer einen gesetzlichen Anspruch auf Homeoffice erhalten sollten. Meiner Ansicht nach ist flexibles Arbeiten sinnvoll, jedoch sollte kein starres Gesetz für alle Branchen gleichermaßen gelten.

Ein Hauptgrund für die hohe Beliebtheit des Homeoffice liegt in der besseren Vereinbarkeit von Beruf und Familie. Darüber hinaus entfallen lange und kostspielige Pendelwege, was sowohl die Lebensqualität steigert als auch die Umwelt entlastet. Viele Berufstätige berichten zudem, dass sie zu Hause konzentrierter arbeiten können.

Dennoch bringt das dauerhafte Arbeiten von zu Hause erhebliche Nachteile mit sich. Einerseits leidet der informelle Austausch im Team, wodurch neue Mitarbeitende schwerer integriert werden. Andererseits verschwimmen die Grenzen zwischen Arbeitszeit und Freizeit, was langfristig zu Stress führen kann. Zudem ist Homeoffice in Berufen wie Pflege, Handwerk oder Gastronomie schlicht nicht umsetzbar.

Als tragfähige Alternative bietet sich deshalb das hybride Arbeitsmodell an: Zwei bis drei Präsenztage stärken den Teamgeist, während flexible Tage zu Hause Entlastung schaffen. So profitieren sowohl Unternehmen als auch Beschäftigte.`,
  },
  {
    id: 'write-b2-beschwerde-sprachkurs',
    level: 'B2',
    providers: ['telc', 'oesd', 'goethe'],
    taskCategory: 'Formeller Beschwerdebrief (telc / ÖSD B2)',
    title: 'Beschwerde über einen Intensivkurs zur Prüfungsvorbereitung',
    situation: 'Sie haben einen vierwöchigen B2-Prüfungsvorbereitungskurs bei einem privaten Institut gebucht. In der Anzeige wurden kleine Gruppen (max. 8 Personen), tägliches Hörtraining und individuelle Schreibkorrekturen versprochen. In der Realität waren 19 Personen im Raum, die Audiotechnik fiel aus und Texte wurden nicht korrigiert.',
    topic: 'Formelle Beschwerde & Problemlösung (B2)',
    instructions: 'Schreiben Sie einen höflich-bestimmten, formellen Beschwerdebrief an die Institutsleitung (mit Betreff, Anrede, allen 4 Punkten und Schlussformel).',
    contentPoints: [
      'Nennen Sie den Anlass Ihres Schreibens und Ihre Erwartungen laut Kursanzeige.',
      'Beschreiben Sie sachlich mindestens drei konkrete Mängel während des Kurses.',
      'Erklären Sie, welche Folgen diese Mängel für Ihre Prüfungsvorbereitung hatten.',
      'Fordern Sie eine konkrete Lösung (z. B. anteilige Rückerstattung oder kostenlose Nachholtermine) mit Frist.',
    ],
    minWords: 150,
    recommendedWords: 'mind. 150–180 Wörter (telc B2 Schreiben · ÖSD B2 Aufgabe 1)',
    durationMinutes: 30,
    register: 'formell',
    redemittel: [
      'Betreff: Beschwerde über den B2-Intensivkurs (Kursnummer …)',
      'Leider muss ich Ihnen mitteilen, dass der Kurs in wesentlichen Punkten nicht Ihrer Ausschreibung entsprach.',
      'Besonders enttäuschend war für mich, dass …',
      'Ich erwarte daher bis zum … eine schriftliche Stellungnahme sowie eine anteilige Rückerstattung.',
    ],
    sampleSolution: `Betreff: Beschwerde über den B2-Prüfungsvorbereitungskurs (04.05.–29.05.)

Sehr geehrte Damen und Herren,

ich wende mich heute schriftlich an Sie, da der von mir gebuchte B2-Intensivkurs leider in wesentlichen Punkten nicht den Versprechungen Ihrer Kursanzeige entsprach.

In Ihrer Ausschreibung hatten Sie ausdrücklich Kleingruppen mit maximal acht Teilnehmenden, tägliches Hörverstehenstraining sowie individuelle Korrekturen der Schreibaufgaben garantiert. Tatsächlich befanden sich jedoch neunzehn Personen in einem sehr engen Unterrichtsraum, sodass aktives Sprechen kaum möglich war. Darüber hinaus funktionierte die Audioanlage während der gesamten zweiten Woche nicht, weshalb die geplanten Hörübungen ersatzlos entfielen. Auch meine drei eingereichten Übungstexte wurden bis heute nicht korrigiert.

Aufgrund dieser erheblichen Mängel fühle ich mich trotz der hohen Kursgebühr von 680 Euro nicht ausreichend auf meine bevorstehende B2-Prüfung vorbereitet.

Aus diesem Grund bitte ich Sie um eine anteilige Rückerstattung von mindestens 40 Prozent der Kursgebühr oder um kostenlose Einzelstunden zur Korrektur meiner Schreibaufgaben. Ich erwarte Ihre verbindliche Rückmeldung bis zum 15. Juni.

Mit freundlichen Grüßen
Mehdi Tahiri`,
  },
];

/* ============================================================================
 * EXTENDED SPEAKING TASKS (SPRECHEN) — Multi-Phase AI Examiner Simulations
 * ============================================================================ */
export const SPEAKING_TASKS: SpeakingTaskSpec[] = [
  {
    id: 'speak-b1-komplett-planung',
    level: 'B1',
    providers: ['goethe', 'telc', 'oesd'],
    title: 'B1 Mündliche Prüfung: Kennenlernen, Planen & Alltagsthema',
    topic: 'Abschlussfeier des Deutschkurses & Fremdsprachen lernen',
    totalDurationMinutes: 15,
    prepMinutes: 15,
    phases: [
      {
        phaseNumber: 1,
        titleDe: 'Teil 1: Sich vorstellen & Kontaktaufnahme',
        titleAr: 'الجزء 1: التعريف بالنفس وبناء الحوار',
        durationMinutes: 3,
        descriptionDe: 'Stellen Sie sich kurz vor (Name, Herkunft, Sprachlernziel, Ausbildung/Studium, Hobbys) und beantworten Sie Rückfragen.',
        descriptionAr: 'عرّف بنفسك بإيجاز (الاسم، البلد، هدف تعلم الألمانية، الدراسة أو التكوين، الهوايات) وأجب عن أسئلة الممتحن.',
        prompts: [
          'Name, Wohnort / Herkunft (z. B. Marokko)',
          'Warum lernen Sie Deutsch (Ausbildung, Studium, Beruf)?',
          'Wie lernen Sie im Alltag und was machen Sie in Ihrer Freizeit?',
        ],
        examinerOpening:
          'Guten Tag und herzlich willkommen zur mündlichen B1-Prüfung! Ich bin Ihr Prüfer heute. Stellen Sie sich bitte zunächst kurz vor — wer sind Sie, warum lernen Sie Deutsch und welche Pläne haben Sie für Deutschland?',
        redemittel: [
          'Ich heiße … und komme ursprünglich aus …',
          'Ich lerne Deutsch, weil ich in Deutschland eine Ausbildung / ein Studium beginnen möchte.',
          'In meiner Freizeit …',
        ],
      },
      {
        phaseNumber: 2,
        titleDe: 'Teil 2: Gemeinsam etwas planen',
        titleAr: 'الجزء 2: التخطيط المشترك لحدث',
        durationMinutes: 5,
        descriptionDe: 'Sie und Ihr Gesprächspartner möchten eine kleine Abschlussfeier nach der B1-Prüfung organisieren. Machen Sie Vorschläge und reagieren Sie auf Gegenideen.',
        descriptionAr: 'تخطط مع شريكك لحفل صغير بعد النجاح في امتحان B1. قدّم مقترحات وتفاعل مع أفكار الشريك.',
        prompts: [
          'Wann und wo soll die Feier stattfinden?',
          'Wer kümmert sich um Essen, Getränke und Musik?',
          'Welche Einladung oder Überraschung für den Lehrer planen wir?',
        ],
        examinerOpening:
          'Sehr schön! Kommen wir zu Teil 2: Unser Deutschkurs ist nächste Woche zu Ende und wir möchten gemeinsam eine kleine Abschlussfeier planen. Wann hätten Sie Zeit und wo könnten wir feiern?',
        redemittel: [
          'Wie wäre es, wenn wir am Samstag …?',
          'Das ist eine tolle Idee, aber wir sollten auch bedenken, dass …',
          'Ich könnte mich um … kümmern. Was meinst du dazu?',
        ],
      },
      {
        phaseNumber: 3,
        titleDe: 'Teil 3: Kurze Präsentation & Rückfragen',
        titleAr: 'الجزء 3: عرض قصير والإجابة عن الأسئلة',
        durationMinutes: 7,
        descriptionDe: 'Sprechen Sie 2–3 Minuten über das Thema „Wie lernt man heute am besten eine Fremdsprache?“ (eigene Erfahrung, Situation im Heimatland, Vor- und Nachteile, Meinung) und beantworten Sie Rückfragen.',
        descriptionAr: 'قدّم عرضاً قصيراً حول أفضل طرق تعلم اللغات الأجنبية اليوم (تجربتك، الوضع في بلدك، المزايا والعيوب، رأيك) ثم أجب عن الأسئلة.',
        prompts: [
          'Eigene Erfahrungen beim Deutschlernen',
          'Vor- und Nachteile von Apps im Vergleich zu Sprachkursen',
          'Ihre persönliche Empfehlung & Antwort auf Rückfragen',
        ],
        examinerOpening:
          'Vielen Dank! Jetzt starten wir Teil 3: Bitte halten Sie einen kurzen Vortrag zum Thema „Wie lernt man heute am besten eine Fremdsprache?“. Danach stelle ich Ihnen noch ein bis zwei Rückfragen.',
        redemittel: [
          'Mein Thema heute lautet …',
          'Zuerst möchte ich von meinen eigenen Erfahrungen berichten.',
          'Ein Vorteil ist …, aber ein Nachteil ist …',
          'Zusammenfassend kann ich sagen, dass …',
        ],
      },
    ],
  },
  {
    id: 'speak-b2-vortrag-diskussion',
    level: 'B2',
    providers: ['goethe', 'telc', 'oesd'],
    title: 'B2 Mündliche Prüfung: Themenvortrag & Kontroverse Diskussion',
    topic: 'Digitales Lernen vs. Präsenzunterricht & Arbeitszeitmodelle',
    totalDurationMinutes: 15,
    prepMinutes: 15,
    phases: [
      {
        phaseNumber: 1,
        titleDe: 'Teil 1: Strukturierter Kurzvortrag (Präsentation)',
        titleAr: 'الجزء 1: عرض تقديمي منظّم (B2)',
        durationMinutes: 6,
        descriptionDe: 'Halten Sie einen strukturierten Vortrag zum Thema „Weiterbildung im Beruf: Online-Kurse oder Präsenzseminare?“. Beschreiben Sie mehrere Alternativen, nennen Sie Vor- und Nachteile und begründen Sie Ihre Position.',
        descriptionAr: 'قدّم عرضاً منظماً حول التكوين المهني المستمر (الدورات الإلكترونية مقابل الحضورية): قارن البدائل، اذكر المزايا والعيوب وبرّر اختيارك.',
        prompts: [
          'Einleitung und Relevanz des Themas heute',
          'Mindestens zwei Alternativen vorstellen und bewerten',
          'Vor- und Nachteile abwägen, persönliche Empfehlung & Schluss',
        ],
        examinerOpening:
          'Guten Tag und herzlich willkommen zur mündlichen B2-Prüfung! Beginnen wir mit Teil 1: Bitte halten Sie Ihren Kurzvortrag zum Thema „Weiterbildung im Beruf: Online-Kurse oder Präsenzseminare?“. Ich höre aufmerksam zu und stelle Ihnen anschließend Rückfragen.',
        redemittel: [
          'In meinem Kurzvortrag möchte ich auf das Thema … eingehen.',
          'Zunächst stelle ich zwei gängige Möglichkeiten vor …',
          'Für diese Option spricht …, dagegen spricht allerdings …',
          'Abschließend halte ich … für die sinnvollste Lösung, weil …',
        ],
      },
      {
        phaseNumber: 2,
        titleDe: 'Teil 2: Argumentative Diskussion & Gesprächsführung',
        titleAr: 'الجزء 2: نقاش حجاجي وإدارة الحوار',
        durationMinutes: 9,
        descriptionDe: 'Diskutieren Sie kontrovers über die Frage: „Sollte in Deutschland die Vier-Tage-Woche bei vollem Gehalt eingeführt werden?“. Zeigen Sie Zustimmung, begründeten Widerspruch, Rückfragen und Kompromissfähigkeit.',
        descriptionAr: 'ناقش بعمق: هل ينبغي اعتماد أسبوع عمل من 4 أيام بأجر كامل؟ أظهر الموافقة والاعتراض المبرر وطرح الأسئلة والوصول إلى حل توافقي.',
        prompts: [
          'Eigene Position klar vertreten und mit Beispielen stützen',
          'Auf Gegenargumente des Prüfers differenziert eingehen',
          'Rückfragen stellen und gemeinsam einen realistischen Kompromiss suchen',
        ],
        examinerOpening:
          'Ausgezeichnet, kommen wir nun zu Teil 2, der Diskussion. Unser Thema lautet: „Sollte die Vier-Tage-Woche in Deutschland generell eingeführt werden?“. Ich bin da eher skeptisch, besonders wegen des Fachkräftemangels in Pflege und Handwerk. Wie stehen Sie dazu?',
        redemittel: [
          'Da kann ich Ihnen teilweise zustimmen, allerdings sehe ich das etwas anders …',
          'Ein entscheidendes Argument dafür/dagegen ist meiner Ansicht nach …',
          'Wie beurteilen Sie in diesem Zusammenhang die Situation in …?',
          'Könnten wir uns darauf einigen, dass …?',
        ],
      },
    ],
  },
];

export function filterByLevelAndProvider<
  T extends { level: PrepLevel; providers: ExamProvider[] }
>(items: T[], level: PrepLevel, provider: ExamProvider): T[] {
  return items.filter(
    (item) => item.level === level && item.providers.includes(provider)
  );
}
