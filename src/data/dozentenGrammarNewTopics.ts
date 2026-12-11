import type {
  CTestExercise,
  GrammarTopic,
  ReadingTextItem,
  VerbListTable,
} from '../types/dozentenGrammarStudio';

export const EXTRA_GRAMMAR_TOPICS: GrammarTopic[] = [
  // 1. A1: Uhrzeit, Datum & Zeitangaben
  {
    id: 'a1-uhrzeit-datum',
    level: 'A1',
    category: '11. Präpositionen',
    title: 'Uhrzeit, Datum & Zeitangaben',
    subtitle: 'Offizielle & inoffizielle Uhrzeit, Ordinalzahlen beim Datum sowie um, am, im, von ... bis',
    summaryDe:
      'Im Deutschen unterscheiden wir zwischen der offiziellen Uhrzeit (24-Stunden-System: 14:30 Uhr = vierzehn Uhr dreißig) und der alltäglichen Uhrzeit (halb drei). Zeitangaben stehen mit festen Präpositionen: um für Uhrzeiten, am für Tage und Daten, im für Monate und Jahreszeiten.',
    summaryAr:
      'في اللغة الألمانية نميّز بين التوقيت الرسمي بنظام 24 ساعة (14:30) والتوقيت اليومي (halb drei). وتُستخدم حروف جر ثابتة للوقت: um للساعات، وam للأيام والتواريخ، وim للأشهر والفصول.',
    rules: [
      {
        headingDe: '1. Offizielle vs. alltägliche Uhrzeit',
        textDe:
          'Auf Fahrplänen und im Radio nennt man zuerst die Stunde und dann die Minuten (15:15 = fünfzehn Uhr fünfzehn). Im Alltag sagt man: Viertel nach drei (15:15), halb vier (15:30 – immer eine Stunde weiter!), Viertel vor vier (15:45).',
        textAr:
          'في المواعيد الرسمية يُذكر رقم الساعة أولاً ثم الدقائق. أما في الحياة اليومية فنقول halb vier للساعة 15:30 (أي نصف ساعة قبل الرابعة).',
      },
      {
        headingDe: '2. Präpositionen der Zeit: um, am, im',
        textDe:
          'Uhrzeiten stehen immer mit „um“ (um 8 Uhr). Wochentage, Tageszeiten und Daten stehen mit „am“ (am Montag, am Vormittag, am 3. Mai – Ausnahme: in der Nacht). Monate und Jahreszeiten stehen mit „im“ (im Juni, im Winter).',
        textAr:
          'تأتي um مع الساعات، وam مع أيام الأسبوع والتواريخ وأوقات النهار (باستثناء in der Nacht)، وim مع الأشهر وفصول السنة.',
      },
      {
        headingDe: '3. Datum mit Ordinalzahlen (der / am)',
        textDe:
          'Nach „Heute ist der ...“ endet die Ordinalzahl auf -te (1.–19.) oder -ste (ab 20.): der erste, der dritte, der zwanzigste Mai. Nach „am“ (Dativ) hängt man immer -n an: am ersten, am dritten, am zwanzigsten Mai.',
        textAr:
          'مع der (حالة الرفع) تنتهي الأعداد الترتيبية بـ -te من 1 إلى 19 وبـ -ste من 20 فما فوق. وبعد am (حالة الجر) نضيف دائماً -n.',
      },
      {
        headingDe: '4. Zeiträume & Häufigkeit',
        textDe:
          'Für Zeiträume nutzt man „von ... bis“ (von 9 bis 13 Uhr) oder „ab“ (ab Montag). Regelmäßige Tage im Alltag bildet man kleingeschrieben mit -s: montags, dienstags, morgens, abends.',
        textAr:
          'لتحديد مدة زمنية نستخدم von ... bis، وللتكرار الأسبوعي نضيف -s ونكتب اليوم بحرف صغير مثل montags (كل إثنين).',
      },
    ],
    mistakes: [
      {
        wrong: 'Es ist halb drei (für 15:30 Uhr).',
        right: 'Es ist halb vier (für 15:30 Uhr).',
        reasonDe: '„Halb“ bezieht sich im Deutschen immer auf die nächste volle Stunde (halb vier = 30 Minuten vor 4).',
        reasonAr: 'كلمة halb تشير دائماً في الألمانية إلى الساعة القادمة، لذا 15:30 هي halb vier وليست halb drei.',
      },
      {
        wrong: 'Mein Kurs beginnt am 8:30 Uhr und in der Montag.',
        right: 'Mein Kurs beginnt um 8:30 Uhr am Montag.',
        reasonDe: 'Vor Uhrzeiten steht immer „um“, vor Wochentagen immer „am“.',
        reasonAr: 'نستخدم um قبل الساعات وam قبل أيام الأسبوع.',
      },
      {
        wrong: 'Ich habe Geburtstag am 15. März (= fünfzehnte).',
        right: 'Ich habe am fünfzehnten März Geburtstag.',
        reasonDe: 'Nach „am“ steht Dativ, deshalb endet die Ordinalzahl immer auf -ten / -sten.',
        reasonAr: 'بعد am تأتي حالة الجر (Dativ) فتنتهي الصيغة الترتيبية دائماً بـ -ten أو -sten.',
      },
    ],
    table: {
      captionDe: 'Zeitpräpositionen, Uhrzeit & Datum im Überblick',
      headers: ['Kategorie', 'Präposition / Muster', 'Beispiel (DE)', 'Arabisch'],
      rows: [
        {
          label: 'Uhrzeit',
          cells: [
            { text: 'um + Uhrzeit', badge: 'art-der' },
            { text: 'Der Unterricht beginnt um 9:00 Uhr.' },
            { text: 'يبدأ الدرس في الساعة التاسعة.' },
          ],
        },
        {
          label: 'Wochentag / Datum',
          cells: [
            { text: 'am + Tag / Ordinalzahl -n', badge: 'art-die' },
            { text: 'Am Montag, am 3. (dritten) Mai.' },
            { text: 'يوم الإثنين، في الثالث من مايو.' },
          ],
        },
        {
          label: 'Monat / Jahreszeit',
          cells: [
            { text: 'im + Monat / Jahreszeit', badge: 'art-das' },
            { text: 'Im Juli ist es im Sommer sehr warm.' },
            { text: 'في يوليو يكون الطقس دافئاً في الصيف.' },
          ],
        },
        {
          label: 'Uhrzeit (Alltag)',
          cells: [
            { text: 'Viertel nach / halb / vor', badge: 'art-pl' },
            { text: '8:15 (Viertel nach acht), 8:30 (halb neun)' },
            { text: 'الثامنة والربع / الثامنة والنصف.' },
          ],
        },
      ],
    },
    examples: [
      {
        de: 'Der Deutschkurs beginnt pünktlich <strong>um 9:00 Uhr</strong> und dauert <strong>bis 13:15 Uhr</strong>.',
        ar: 'تبدأ دورة اللغة الألمانية تماماً في الساعة التاسعة وتستمر حتى الواحدة والربع.',
        note: 'um / bis',
      },
      {
        de: 'Heute ist <strong>der erste Mai</strong>, und wir treffen uns <strong>am Nachmittag</strong>.',
        ar: 'اليوم هو الأول من مايو، وسنلتقي بعد الظهر.',
        note: 'Nominativ / Dativ',
      },
      {
        de: 'Es ist schon <strong>halb acht</strong> (7:30 Uhr) – wir müssen losgehen!',
        ar: 'الساعة الآن السابعة والنصف – يجب أن ننطلق!',
        note: 'Alltagsuhrzeit',
      },
      {
        de: '<strong>Im Herbst</strong> beginnt das neue Semester an der Universität.',
        ar: 'في الخريف يبدأ الفصل الدراسي الجديد في الجامعة.',
        note: 'im + Jahreszeit',
      },
      {
        de: '<strong>Montags</strong> und <strong>mittwochs</strong> trainiere ich im Sportverein.',
        ar: 'كل يوم إثنين وأربعاء أتدرب في النادي الرياضي.',
        note: 'Regelmäßigkeit',
      },
    ],
    clozeExercise: {
      instructionDe: 'Ergänzen Sie die passende Zeitpräposition, Uhrzeit oder Datumsform (15 Aufgaben).',
      instructionAr: 'أكمل بحرف الجر الزمني أو صيغة التاريخ أو الساعة المناسبة.',
      items: [
        { before: '1. Der Zug nach Köln fährt', answer: 'um', after: '10:45 Uhr ab.', hint: 'Uhrzeit' },
        { before: '2.', answer: 'Am', after: 'Dienstag haben wir einen wichtigen Arzttermin.', hint: 'Wochentag' },
        { before: '3.', answer: 'Im', after: 'August machen viele Familien Urlaub am Meer.', hint: 'Monat' },
        { before: '4. Mein Bruder hat am', answer: 'dritten', after: 'Oktober Geburtstag. (3.)', hint: 'am + Dativ' },
        { before: '5. Heute ist der', answer: 'erste', after: 'April. (1.)', hint: 'Nominativ' },
        { before: '6. Das Geschäft ist', answer: 'von', after: 'Montag bis Samstag geöffnet.', hint: 'Zeitraum' },
        { before: '7. Die Apotheke schließt heute', answer: 'um', after: '18:30 Uhr.', hint: 'Uhrzeit' },
        { before: '8.', answer: 'In', after: 'der Nacht ist es auf den Straßen ganz ruhig.', hint: 'Ausnahme: Nacht' },
        { before: '9. Wir arbeiten von 8 Uhr', answer: 'bis', after: '16:30 Uhr.', hint: 'Endpunkt' },
        { before: '10. Es ist 14:30 Uhr, also', answer: 'halb', after: 'drei.', hint: 'Alltagsuhrzeit' },
        { before: '11.', answer: 'Im', after: 'Winter schneit es in den Bergen oft stark.', hint: 'Jahreszeit' },
        { before: '12. Die Prüfung findet am', answer: 'zwanzigsten', after: 'Juni statt. (20.)', hint: 'ab 20: -sten' },
        { before: '13.', answer: 'Am', after: 'Wochenende besuche ich meine Großeltern.', hint: 'Wochenende' },
        { before: '14. Es ist 9:15 Uhr, also', answer: 'Viertel', after: 'nach neun.', hint: '15 Minuten' },
        { before: '15.', answer: 'Ab', after: 'nächster Woche beginnt der neue B1-Kurs.', hint: 'Startzeitpunkt' },
      ],
    },
    transformExercise: {
      instructionDe: 'Formen Sie die Uhrzeiten und Zeitangaben um, ordnen Sie Sätze oder korrigieren Sie Fehler (10 Aufgaben).',
      instructionAr: 'حوّل التوقيت والتواريخ أو رتّب الجمل أو صحّح الأخطاء.',
      items: [
        { kind: 'umformung', promptDe: 'Schreiben Sie als Alltagsuhrzeit (Wörter): 16:30 Uhr → Es ist ...', answer: 'Es ist halb fünf.', acceptedAnswers: ['halb fünf'], hint: 'halb + nächste Stunde' },
        { kind: 'umformung', promptDe: 'Schreiben Sie mit „am“ + Dativ: 1. Mai → Der Kurs startet ...', answer: 'Der Kurs startet am ersten Mai.', acceptedAnswers: ['am ersten Mai'], hint: 'ersten' },
        { kind: 'umformung', promptDe: 'Schreiben Sie mit „am“ + Dativ: 21. Juli → Wir fliegen ...', answer: 'Wir fliegen am einundzwanzigsten Juli.', acceptedAnswers: ['am einundzwanzigsten Juli'], hint: '-sten' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: beginnt / der Unterricht / um 9 Uhr / am Montag', answer: 'Am Montag beginnt der Unterricht um 9 Uhr.', acceptedAnswers: ['Der Unterricht beginnt am Montag um 9 Uhr.'], hint: 'Verb auf Position 2' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: wir / im Sommer / nach Spanien / fahren / im August', answer: 'Im Sommer fahren wir im August nach Spanien.', acceptedAnswers: ['Wir fahren im Sommer im August nach Spanien.'], hint: 'Position 2 = fahren' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Der Film beginnt am 20:15 Uhr.“', answer: 'Der Film beginnt um 20:15 Uhr.', hint: 'um + Uhrzeit' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Am Nacht schlafe ich sehr gut.“', answer: 'In der Nacht schlafe ich sehr gut.', hint: 'in der Nacht' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Heute ist der dritte Juni und wir feiern am dritte Juni.“', answer: 'Heute ist der dritte Juni und wir feiern am dritten Juni.', hint: 'am dritten' },
        { kind: 'umformung', promptDe: 'Machen Sie regelmäßig (mit -s): Jeden Freitag → ... gehe ich schwimmen.', answer: 'Freitags gehe ich schwimmen.', acceptedAnswers: ['freitags'], hint: 'Satzanfang groß' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: geöffnet / von 8 bis 18 Uhr / das Büro / ist', answer: 'Das Büro ist von 8 bis 18 Uhr geöffnet.', hint: 'Verbklammer' },
      ],
    },
    mcExercise: {
      instructionDe: 'Wählen Sie die grammatisch richtige Antwort im Prüfungsformat (5 Aufgaben).',
      items: [
        {
          question: 'Welche Uhrzeit entspricht genau „Viertel vor sieben“?',
          options: ['6:15 Uhr', '6:45 Uhr', '7:15 Uhr', '7:45 Uhr'],
          correctIndex: 1,
          explanationDe: '„Viertel vor sieben“ bedeutet 15 Minuten vor 7:00 Uhr, also 6:45 Uhr.',
          explanationAr: 'Viertel vor sieben تعني السابعة إلا ربعاً، أي 6:45.',
        },
        {
          question: 'Die Bäckerei öffnet ______ 6:00 Uhr und schließt ______ Nachmittag.',
          options: ['am / um', 'um / am', 'im / am', 'um / im'],
          correctIndex: 1,
          explanationDe: 'Uhrzeiten stehen mit „um“, Tageszeiten (außer Nacht) mit „am“.',
          explanationAr: 'نستخدم um قبل الساعة وam قبل أوقات النهار.',
        },
        {
          question: 'Welches Datum ist grammatisch korrekt?',
          options: ['am sieben Mai', 'am siebte Mai', 'am siebten Mai', 'der siebten Mai'],
          correctIndex: 2,
          explanationDe: 'Nach „am“ steht immer die Dativ-Endung -ten (am siebten Mai).',
          explanationAr: 'بعد am تأتي النهاية -ten في حالة الجر.',
        },
        {
          question: '______ Frühling blühen in Deutschland viele Bäume.',
          options: ['Am', 'Um', 'Im', 'Bei'],
          correctIndex: 2,
          explanationDe: 'Monate und Jahreszeiten stehen immer mit „im“.',
          explanationAr: 'الأشهر وفصول السنة تأخذ دائماً حرف الجر im.',
        },
        {
          question: 'Wie sagt man 11:30 Uhr in der Alltagssprache?',
          options: ['halb elf', 'halb zwölf', 'Viertel nach elf', 'dreißig vor zwölf'],
          correctIndex: 1,
          explanationDe: '11:30 Uhr ist „halb zwölf“ (die Hälfte zur zwölften Stunde).',
          explanationAr: 'الساعة 11:30 تُقال halb zwölf لأنها نصف ساعة قبل الثانية عشرة.',
        },
      ],
    },
  },

  // 2. A2: Wortbildung: Nomen aus Verben & Adjektiven (-ung, -heit, -keit)
  {
    id: 'a2-wortbildung-nomen',
    level: 'A2',
    category: '6. Nomen / Substantive',
    title: 'Wortbildung: Nomen aus Verben & Adjektiven (-ung, -heit, -keit)',
    subtitle: 'Systematische Nominalisierung mit sicheren Genus-Regeln (immer feminin: die!)',
    summaryDe:
      'Mit den Suffixen -ung, -heit und -keit bildet man im Deutschen aus Verben und Adjektiven neue Nomen. Der große Vorteil für DaF-Lernende: Alle Nomen auf -ung, -heit, -keit und -schaft sind zu 100 % feminin (Artikel: die, Plural: -en).',
    summaryAr:
      'باستخدام اللواحق -ung و-heit و-keit يمكن اشتقاق أسماء جديدة من الأفعال والصفات. والميزة الكبرى هي أن جميع هذه الأسماء مؤنثة بنسبة 100% وتأخذ الأداة die دائماً وجمعها بـ -en.',
    rules: [
      {
        headingDe: '1. Verbstamm + -ung → immer „die“',
        textDe:
          'Aus vielen Verben entsteht ein Nomen mit -ung: prüfen → die Prüfung, wohnen → die Wohnung, entscheiden → die Entscheidung, einladen → die Einladung. Plural immer mit -en (die Prüfungen).',
        textAr:
          'من جذع الفعل نضيف -ung لتكوين اسم مؤنث دائماً مثل prüfen ← die Prüfung.',
      },
      {
        headingDe: '2. Adjektiv + -heit → immer „die“',
        textDe:
          'Das Suffix -heit steht nach einfachen Adjektiven (oft einsilbig oder auf -en/-er): frei → die Freiheit, gesund → die Gesundheit, sicher → die Sicherheit, zufrieden → die Zufriedenheit.',
        textAr:
          'تُضاف -heit للصفات البسيطة لتكوين أسماء مؤنثة مثل gesund ← die Gesundheit.',
      },
      {
        headingDe: '3. Adjektiv + -keit → immer „die“',
        textDe:
          'Das Suffix -keit folgt fast immer auf Adjektive mit den Endungen -ig, -lich, -sam, -bar oder -el: freundlich → die Freundlichkeit, pünktlich → die Pünktlichkeit, möglich → die Möglichkeit, dankbar → die Dankbarkeit.',
        textAr:
          'تُضاف -keit بعد الصفات المنتهية بـ -ig أو -lich أو -sam أو -bar مثل freundlich ← die Freundlichkeit.',
      },
      {
        headingDe: '4. Sonderform -igkeit & Nominalisierte Infinitive',
        textDe:
          'Manche Adjektive brauchen das Zwischenstück -ig- + -keit: genau → die Genauigkeit, schnell → die Schnelligkeit, süß → die Süßigkeit. Substantivierte Infinitive sind dagegen immer neutrum: das Lesen, das Lernen.',
        textAr:
          'بعض الصفات تحتاج إلى -igkeit مثل schnell ← die Schnelligkeit، أما المصدر المحوّل إلى اسم فيأخذ الأداة das دائماً.',
      },
    ],
    mistakes: [
      {
        wrong: 'Der Wohnung ist sehr groß und das Prüfung war leicht.',
        right: 'Die Wohnung ist sehr groß und die Prüfung war leicht.',
        reasonDe: 'Alle Nomen auf -ung sind ausnahmslos feminin (die).',
        reasonAr: 'كل الأسماء المنتهية بـ -ung مؤنثة بلا استثناء وتأخذ الأداة die.',
      },
      {
        wrong: 'Die Pünktlichheit ist im Beruf wichtig.',
        right: 'Die Pünktlichkeit ist im Beruf wichtig.',
        reasonDe: 'Nach Adjektiven auf -lich steht immer -keit, niemals -heit.',
        reasonAr: 'بعد الصفات المنتهية بـ -lich نستخدم دائماً -keit وليس -heit.',
      },
      {
        wrong: 'Vielen Dank für deine freundlich Einladung.',
        right: 'Vielen Dank für deine freundliche Einladung.',
        reasonDe: 'Einladung ist feminin (die), daher braucht das Adjektiv im Akkusativ die Endung -e.',
        reasonAr: 'كلمة Einladung مؤنثة، لذا تأخذ الصفة في النصب النهاية -e.',
      },
    ],
    table: {
      captionDe: 'Suffix-Regeln für Nomenbildung (-ung, -heit, -keit, -igkeit)',
      headers: ['Suffix', 'Basis', 'Beispiele (immer die!)', 'Plural'],
      rows: [
        {
          label: '-ung',
          cells: [
            { text: 'Verbstamm', badge: 'art-die' },
            { text: 'die Übung, die Erfahrung, die Anmeldung' },
            { text: 'die Übungen (-en)' },
          ],
        },
        {
          label: '-heit',
          cells: [
            { text: 'einfaches Adjektiv', badge: 'art-die' },
            { text: 'die Gesundheit, die Freiheit, die Schönheit' },
            { text: 'die Freiheiten (-en)' },
          ],
        },
        {
          label: '-keit',
          cells: [
            { text: '-ig / -lich / -bar / -sam', badge: 'art-die' },
            { text: 'die Möglichkeit, die Fähigkeit, die Einsamkeit' },
            { text: 'die Möglichkeiten (-en)' },
          ],
        },
        {
          label: '-igkeit',
          cells: [
            { text: 'Adjektiv + ig + keit', badge: 'art-die' },
            { text: 'die Geschwindigkeit, die Müdigkeit, die Neuigkeit' },
            { text: 'die Neuigkeiten (-en)' },
          ],
        },
      ],
    },
    examples: [
      {
        de: 'Herzlichen Dank für <strong>die Einladung</strong> zu deiner Geburtstagsfeier!',
        ar: 'شكراً جزيلاً على الدعوة إلى حفلة عيد ميلادك!',
        note: 'einladen → die Einladung',
      },
      {
        de: '<strong>Die Gesundheit</strong> ist wichtiger als Geld und Karriere.',
        ar: 'الصحة أهم من المال والمسيرة المهنية.',
        note: 'gesund → die Gesundheit',
      },
      {
        de: 'In Deutschland spielt <strong>die Pünktlichkeit</strong> im Berufsleben eine große Rolle.',
        ar: 'في ألمانيا يلعب الالتزام بالمواعيد دوراً كبيراً في الحياة المهنية.',
        note: 'pünktlich → die Pünktlichkeit',
      },
      {
        de: 'Haben Sie schon eine <strong>Entscheidung</strong> für die neue Stelle getroffen?',
        ar: 'هل اتخذت قراراً بالفعل بشأن الوظيفة الجديدة؟',
        note: 'entscheiden → die Entscheidung',
      },
      {
        de: 'Nach dem langen Arbeitstag spüre ich große <strong>Müdigkeit</strong>.',
        ar: 'بعد يوم العمل الطويل أشعر بتعب شديد.',
        note: 'müde → die Müdigkeit',
      },
    ],
    clozeExercise: {
      instructionDe: 'Bilden Sie das passende Nomen mit -ung, -heit, -keit oder -igkeit (15 Aufgaben).',
      instructionAr: 'كوّن الاسم المناسب باستخدام -ung أو -heit أو -keit أو -igkeit.',
      items: [
        { before: '1. Wir suchen eine helle', answer: 'Wohnung', after: 'im Zentrum. (wohnen)', hint: '-ung' },
        { before: '2. Ich wünsche dir viel', answer: 'Gesundheit', after: 'und Glück! (gesund)', hint: '-heit' },
        { before: '3. Gibt es eine', answer: 'Möglichkeit', after: ', den Termin zu verschieben? (möglich)', hint: '-keit' },
        { before: '4. Bitte lesen Sie die', answer: 'Anleitung', after: 'genau durch. (anleiten)', hint: '-ung' },
        { before: '5. Die', answer: 'Pünktlichkeit', after: 'der Züge könnte besser sein. (pünktlich)', hint: '-keit' },
        { before: '6. Nach dem Kurs bekommt man eine', answer: 'Bescheinigung', after: '. (bescheinigen)', hint: '-ung' },
        { before: '7. Die', answer: 'Freiheit', after: 'der Meinung ist ein Grundrecht. (frei)', hint: '-heit' },
        { before: '8. Alle Gäste lobten die', answer: 'Freundlichkeit', after: 'des Personals. (freundlich)', hint: '-keit' },
        { before: '9. Bei dieser', answer: 'Geschwindigkeit', after: 'darf man nicht abbiegen. (geschwind)', hint: '-igkeit' },
        { before: '10. Die', answer: 'Anmeldung', after: 'für die telc-Prüfung endet am Freitag. (anmelden)', hint: '-ung' },
        { before: '11. Er hat eine schwere', answer: 'Krankheit', after: 'überstanden. (krank)', hint: '-heit' },
        { before: '12. Sie arbeitet mit großer', answer: 'Genauigkeit', after: '. (genau)', hint: '-igkeit' },
        { before: '13. Hast du schon die', answer: 'Übung', after: 'auf Seite 12 gemacht? (üben)', hint: '-ung' },
        { before: '14. Die', answer: 'Sicherheit', after: 'im Straßenverkehr hat Priorität. (sicher)', hint: '-heit' },
        { before: '15. Vielen Dank für Ihre', answer: 'Aufmerksamkeit', after: '! (aufmerksam)', hint: '-keit' },
      ],
    },
    transformExercise: {
      instructionDe: 'Bilden Sie Nomen, formen Sie Sätze um oder korrigieren Sie Artikel- und Wortbildungsfehler (10 Aufgaben).',
      instructionAr: 'اشتق الأسماء وحوّل الجمل وصحّح الأخطاء.',
      items: [
        { kind: 'umformung', promptDe: 'Nominalisieren Sie das Verb: Wir reservieren einen Tisch. → Wir machen eine ...', answer: 'Wir machen eine Reservierung.', acceptedAnswers: ['Reservierung'], hint: 'die Reservierung' },
        { kind: 'umformung', promptDe: 'Nominalisieren Sie das Adjektiv: Er ist sehr ehrlich. → Ich schätze seine ...', answer: 'Ich schätze seine Ehrlichkeit.', acceptedAnswers: ['Ehrlichkeit'], hint: '-lich → -keit' },
        { kind: 'umformung', promptDe: 'Nominalisieren Sie das Verb: Sie erklärt die Regel. → Ihre ... ist klar.', answer: 'Ihre Erklärung ist klar.', acceptedAnswers: ['Erklärung'], hint: 'die Erklärung' },
        { kind: 'umformung', promptDe: 'Nominalisieren Sie das Adjektiv: Das Kind ist sehr neugierig. → Die ... des Kindes ist groß.', answer: 'Die Neugierigkeit des Kindes ist groß.', acceptedAnswers: ['Neugierigkeit', 'Neugier'], hint: 'Neugierigkeit' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie den Artikel: „Der Prüfung beginnt um 9 Uhr.“', answer: 'Die Prüfung beginnt um 9 Uhr.', hint: '-ung → die' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie das Suffix: „Die Möglichheit ist sehr gut.“', answer: 'Die Möglichkeit ist sehr gut.', hint: '-lich + -keit' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie das Suffix: „Die Gesundkeit ist wichtig.“', answer: 'Die Gesundheit ist wichtig.', hint: 'Gesundheit' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: die / Anmeldung / bis Montag / erfolgen / muss', answer: 'Die Anmeldung muss bis Montag erfolgen.', hint: 'Modalverb auf Pos. 2' },
        { kind: 'umformung', promptDe: 'Bilden Sie den Plural: die Erfahrung → Er hat viele ...', answer: 'Er hat viele Erfahrungen.', acceptedAnswers: ['Erfahrungen'], hint: 'Plural -en' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: wir / danken / für / Ihre / Freundlichkeit / herzlich', answer: 'Wir danken herzlich für Ihre Freundlichkeit.', acceptedAnswers: ['Wir danken für Ihre Freundlichkeit herzlich.'], hint: 'Hauptsatz' },
      ],
    },
    mcExercise: {
      instructionDe: 'Wählen Sie die korrekte Wortbildung und den richtigen Artikel (5 Aufgaben).',
      items: [
        {
          question: 'Welches Nomen wird korrekt aus dem Adjektiv „höflich“ gebildet?',
          options: ['der Höflichheit', 'die Höflichheit', 'die Höflichkeit', 'das Höflichkeit'],
          correctIndex: 2,
          explanationDe: 'Adjektive auf -lich erhalten -keit und sind immer feminin: die Höflichkeit.',
          explanationAr: 'الصفات المنتهية بـ -lich تأخذ -keit وتكون مؤنثة دائماً: die Höflichkeit.',
        },
        {
          question: 'Welcher Artikel passt zu allen drei Nomen: ___ Zeitung, ___ Wahrheit, ___ Tätigkeit?',
          options: ['der', 'die', 'das', 'verschiedene Artikel'],
          correctIndex: 1,
          explanationDe: 'Alle Suffixe -ung, -heit und -keit verlangen ausnahmslos den Artikel „die“.',
          explanationAr: 'جميع اللواحق -ung و-heit و-keit تأخذ الأداة die بلا استثناء.',
        },
        {
          question: 'Aus dem Verb „bewerben“ entsteht das Nomen:',
          options: ['die Bewerbheit', 'die Bewerbung', 'das Bewerbung', 'die Bewerbkeit'],
          correctIndex: 1,
          explanationDe: 'Verbstamm + -ung → die Bewerbung.',
          explanationAr: 'نضيف -ung إلى جذع الفعل فتصبح die Bewerbung.',
        },
        {
          question: 'Welche Bildung mit -igkeit ist richtig?',
          options: ['die Genauheit', 'die Genaukeit', 'die Genauigkeit', 'die Genauenung'],
          correctIndex: 2,
          explanationDe: 'Das Adjektiv „genau“ bildet das Nomen mit -igkeit: die Genauigkeit.',
          explanationAr: 'الصفة genau تكوّن الاسم بـ -igkeit فتصبح die Genauigkeit.',
        },
        {
          question: 'Wie lautet der Plural von „die Gelegenheit“?',
          options: ['die Gelegenheite', 'die Gelegenheits', 'die Gelegenheiten', 'die Gelegenheiter'],
          correctIndex: 2,
          explanationDe: 'Nomen auf -heit, -keit und -ung bilden den Plural regelmäßig auf -en.',
          explanationAr: 'الأسماء المنتهية بـ -heit و-keit و-ung تُجمع دائماً بإضافة -en.',
        },
      ],
    },
  },

  // 3. A2: Präpositionen mit doppelter Bedeutung & Verschmelzungen
  {
    id: 'a2-praep-doppelbedeutung',
    level: 'A2',
    category: '11. Präpositionen',
    title: 'Präpositionen mit doppelter Bedeutung & Verschmelzungen',
    subtitle: 'Wechselpräpositionen (Wo? Dativ vs. Wohin? Akkusativ), lokal vs. temporal sowie am, im, zum, zur, ins, ans',
    summaryDe:
      'Viele deutsche Präpositionen haben je nach Kontext eine lokale oder temporale Bedeutung (z. B. vor dem Haus vs. vor einer Woche) und verschmelzen im Alltag fest mit dem bestimmten Artikel (in + dem = im, zu + der = zur, in + das = ins).',
    summaryAr:
      'العديد من حروف الجر الألمانية تحمل معنى مكانياً أو زمنياً حسب السياق (مثل vor أمام / قبل)، كما تندمج في الاستعمال اليومي مع أداة التعريف مثل im وzur وins وam.',
    rules: [
      {
        headingDe: '1. Pflicht-Verschmelzungen im Dativ & Akkusativ',
        textDe:
          'Im Standarddeutschen verschmelzen Präposition + bestimmter Artikel regelmäßig: an + dem = am, in + dem = im, bei + dem = beim, von + dem = vom, zu + dem = zum, zu + der = zur, an + das = ans, in + das = ins.',
        textAr:
          'تندمج حروف الجر مع أداة التعريف بشكل قياسي مثل: im (in+dem)، am (an+dem)، zum (zu+dem)، zur (zu+der)، ins (in+das).',
      },
      {
        headingDe: '2. Wann wird NICHT verschmolzen?',
        textDe:
          'Wenn der Artikel stark betont ist oder auf ein ganz bestimmtes Nomen mit Relativsatz verweist, schreibt man die Wörter getrennt: „Wir treffen uns in dem Café, das neu eröffnet hat.“',
        textAr:
          'لا يتم الدمج عندما نريد تأكيد الاسم أو عند وجود جملة صلة (Relativsatz) تحدد الاسم بدقة.',
      },
      {
        headingDe: '3. Doppelte Bedeutung: lokal vs. temporal',
        textDe:
          '„vor“ = lokal (vor dem Bahnhof) / temporal (vor zwei Jahren – immer Dativ!). „nach“ = lokal (nach Berlin) / temporal (nach dem Kurs). „in“ = lokal (in der Stadt) / temporal (in drei Tagen). „an“ = lokal (am Fenster) / temporal (am Montag).',
        textAr:
          'حروف مثل vor وnach وin وan تأتي مكانية وزمنية، وفي المعنى الزمني تأخذ غالباً حالة الجر (Dativ).',
      },
      {
        headingDe: '4. Wechselpräpositionen: Lage (Wo?) vs. Richtung (Wohin?)',
        textDe:
          'Bei in, an, auf, vor, hinter, über, unter, neben, zwischen gilt: Position/Ruhe (Wo? → stehen, liegen, sitzen) verlangt Dativ (im / am); Bewegung/Ziel (Wohin? → stellen, legen, setzen, gehen) verlangt Akkusativ (ins / ans).',
        textAr:
          'مع حروف الجر المتغيرة: السؤال بـ Wo (الموقع الثابت) يأخذ Dativ، والسؤال بـ Wohin (الاتجاه والحركة) يأخذ Akkusativ.',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich gehe heute in dem Kino und danach zu dem Arzt.',
        right: 'Ich gehe heute ins Kino und danach zum Arzt.',
        reasonDe: 'Wohin? (Kino = das) → in + das = ins. Und zu + dem Arzt wird standardmäßig zu „zum Arzt“.',
        reasonAr: 'مع الاتجاه Wohin نستخدم ins (in+das)، ومع الطبيب ندمج zu+dem لتصبح zum.',
      },
      {
        wrong: 'Wir haben uns vor einen Monat kennengelernt.',
        right: 'Wir haben uns vor einem Monat kennengelernt.',
        reasonDe: 'Temporales „vor“ verlangt immer den Dativ (vor einem Monat).',
        reasonAr: 'حرف الجر الزمني vor يأخذ دائماً حالة الجر (Dativ) وليس النصب.',
      },
      {
        wrong: 'Sie arbeitet bei dem großen Krankenhaus in der Nähe.',
        right: 'Sie arbeitet im großen Krankenhaus / beim Bäcker.',
        reasonDe: 'Bei Gebäuden (innen) nutzt man „im“, bei Personen/Firmen „beim“.',
        reasonAr: 'للعمل داخل مبنى نستخدم im، ولدى شخص أو جهة نستخدم beim.',
      },
    ],
    table: {
      captionDe: 'Wichtige Verschmelzungen & Doppelbedeutungen',
      headers: ['Verschmelzung', 'Aufgelöst', 'Lokal (Ort/Richtung)', 'Temporal / Alltag'],
      rows: [
        {
          label: 'im / ins',
          cells: [
            { text: 'in + dem / in + das', badge: 'art-das' },
            { text: 'im Park (Wo?) / ins Kino (Wohin?)' },
            { text: 'im Sommer / im Mai (Wann?)' },
          ],
        },
        {
          label: 'am / ans',
          cells: [
            { text: 'an + dem / an + das', badge: 'art-der' },
            { text: 'am Fenster / ans Meer fahren' },
            { text: 'am Montag / am Morgen' },
          ],
        },
        {
          label: 'zum / zur',
          cells: [
            { text: 'zu + dem / zu + der', badge: 'art-die' },
            { text: 'zum Arzt / zur Schule gehen' },
            { text: 'zum ersten Mal / zur Zeit' },
          ],
        },
        {
          label: 'beim / vom',
          cells: [
            { text: 'bei + dem / von + dem', badge: 'art-pl' },
            { text: 'beim Bäcker / vom Bahnhof kommen' },
            { text: 'beim Lernen / vom 1. bis 5. Mai' },
          ],
        },
      ],
    },
    examples: [
      {
        de: 'Am Abend gehen wir zuerst <strong>ins Restaurant</strong> und später <strong>zum Konzert</strong>.',
        ar: 'في المساء نذهب أولاً إلى المطعم وبعد ذلك إلى الحفل الموسيقي.',
        note: 'ins / zum',
      },
      {
        de: 'Das Auto parkt <strong>vor dem Haus</strong> (lokal), aber der Kurs begann <strong>vor einer Stunde</strong> (temporal).',
        ar: 'تقف السيارة أمام المنزل (مكاني)، لكن الدورة بدأت قبل ساعة (زمني).',
        note: 'vor: lokal vs. temporal',
      },
      {
        de: '<strong>Beim Kochen</strong> höre ich am liebsten deutsche Podcasts.',
        ar: 'أثناء الطبخ أستمع في الغالب إلى البودكاست الألماني.',
        note: 'beim + Infinitiv',
      },
      {
        de: 'Wir fahren im Juli <strong>ans Meer</strong> und bleiben zwei Wochen <strong>am Strand</strong>.',
        ar: 'نسافر في يوليو إلى البحر ونبقى أسبوعين على الشاطئ.',
        note: 'ans (Wohin?) vs. am (Wo?)',
      },
      {
        de: 'Sie kommt gerade <strong>vom Arzt</strong> und fährt direkt <strong>zur Arbeit</strong>.',
        ar: 'إنها عائدة للتو من عند الطبيب وتتوجه مباشرة إلى العمل.',
        note: 'vom / zur',
      },
    ],
    clozeExercise: {
      instructionDe: 'Setzen Sie die passende Verschmelzung (im, ins, am, ans, zum, zur, beim, vom, vors, übers) oder Präposition ein (15 Aufgaben).',
      instructionAr: 'أكمل بصيغة الدمج المناسبة لحرف الجر والأداة.',
      items: [
        { before: '1. Am Samstag gehen wir abends', answer: 'ins', after: 'Kino. (in + das)', hint: 'Wohin?' },
        { before: '2. Die Kinder spielen schon seit einer Stunde', answer: 'im', after: 'Garten. (in + dem)', hint: 'Wo?' },
        { before: '3. Ich muss dringend', answer: 'zum', after: 'Zahnarzt gehen. (zu + dem)', hint: 'zu + Dativ mask.' },
        { before: '4. Fährst du mit dem Bus', answer: 'zur', after: 'Universität? (zu + der)', hint: 'zu + Dativ fem.' },
        { before: '5. Wir fahren im Urlaub gerne', answer: 'ans', after: 'Meer. (an + das)', hint: 'Wohin?' },
        { before: '6. Mein Schreibtisch steht direkt', answer: 'am', after: 'Fenster. (an + dem)', hint: 'Wo?' },
        { before: '7.', answer: 'Beim', after: 'Lernen schalte ich mein Handy immer aus. (bei + dem)', hint: 'Gleichzeitigkeit' },
        { before: '8. Er kommt gerade', answer: 'vom', after: 'Sport nach Hause. (von + dem)', hint: 'Woher?' },
        { before: '9.', answer: 'Vor', after: 'drei Jahren bin ich nach Deutschland gekommen.', hint: 'temporal + Dativ' },
        { before: '10. Wir treffen uns genau', answer: 'vor', after: 'dem Haupteingang.', hint: 'lokal + Dativ' },
        { before: '11. Der Zug fährt', answer: 'in', after: 'zehn Minuten ab.', hint: 'temporal' },
        { before: '12. Sie arbeitet als Ärztin', answer: 'im', after: 'Krankenhaus. (in + dem)', hint: 'Wo?' },
        { before: '13. Nach dem Unterricht gehen wir', answer: 'zur', after: 'Bibliothek. (zu + der)', hint: 'feminin' },
        { before: '14. Stell die Blumen bitte', answer: 'auf', after: 'den Tisch!', hint: 'Wohin? Akkusativ' },
        { before: '15. Die Tasse steht schon', answer: 'auf', after: 'dem Tisch.', hint: 'Wo? Dativ' },
      ],
    },
    transformExercise: {
      instructionDe: 'Verschmelzen Sie Präposition + Artikel, wandeln Sie Wo?/Wohin? um oder korrigieren Sie Fehler (10 Aufgaben).',
      instructionAr: 'ادمج حرف الجر مع الأداة أو حوّل بين الموقع والاتجاه أو صحّح الأخطاء.',
      items: [
        { kind: 'umformung', promptDe: 'Verschmelzen Sie: Ich gehe zu der Post und dann zu dem Bahnhof.', answer: 'Ich gehe zur Post und dann zum Bahnhof.', hint: 'zur / zum' },
        { kind: 'umformung', promptDe: 'Verschmelzen Sie: Wir sitzen an dem Tisch in dem Wohnzimmer.', answer: 'Wir sitzen am Tisch im Wohnzimmer.', hint: 'am / im' },
        { kind: 'umformung', promptDe: 'Ändern Sie von Wo? zu Wohin?: Das Buch liegt im Regal. → Ich lege das Buch ...', answer: 'Ich lege das Buch ins Regal.', acceptedAnswers: ['ins Regal'], hint: 'in + das = ins' },
        { kind: 'umformung', promptDe: 'Ändern Sie von Wohin? zu Wo?: Ich gehe ans Fenster. → Jetzt stehe ich ...', answer: 'Jetzt stehe ich am Fenster.', acceptedAnswers: ['am Fenster'], hint: 'an + dem = am' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Wir fahren morgen im Museum.“', answer: 'Wir fahren morgen ins Museum.', hint: 'Wohin? ins' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich komme gerade von der Bahnhof.“', answer: 'Ich komme gerade vom Bahnhof.', acceptedAnswers: ['Ich komme gerade von dem Bahnhof.'], hint: 'der Bahnhof → vom' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Vor ein Jahr habe ich Deutsch gelernt.“', answer: 'Vor einem Jahr habe ich Deutsch gelernt.', hint: 'vor + Dativ' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: beim / Frühstück / lese / ich / die Zeitung', answer: 'Beim Frühstück lese ich die Zeitung.', acceptedAnswers: ['Ich lese beim Frühstück die Zeitung.'], hint: 'Verb auf Pos. 2' },
        { kind: 'umformung', promptDe: 'Verschmelzen Sie: Bei dem Arzt muss man kurz warten.', answer: 'Beim Arzt muss man kurz warten.', hint: 'Beim' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: wir / am Sonntag / fahren / ans Meer', answer: 'Am Sonntag fahren wir ans Meer.', acceptedAnswers: ['Wir fahren am Sonntag ans Meer.'], hint: 'am / ans' },
      ],
    },
    mcExercise: {
      instructionDe: 'Wählen Sie die passende Verschmelzung oder Präposition (5 Aufgaben).',
      items: [
        {
          question: 'Wohin gehst du? – Ich gehe jetzt ______ Schwimmbad (das).',
          options: ['im', 'ins', 'am', 'zum'],
          correctIndex: 1,
          explanationDe: 'Bei Richtung in ein Gebäude hinein (Wohin?) mit Neutrum steht in + das = ins.',
          explanationAr: 'للدخول إلى مكان محايد (das Schwimmbad) نستخدم ins.',
        },
        {
          question: 'Welche Aussage verwendet „vor“ in temporaler Bedeutung?',
          options: ['Der Bus hält vor der Schule.', 'Vor dem Kino stehen viele Leute.', 'Vor zwei Wochen war ich krank.', 'Stell den Stuhl vor das Fenster!'],
          correctIndex: 2,
          explanationDe: '„Vor zwei Wochen“ gibt einen Zeitpunkt in der Vergangenheit an (temporal).',
          explanationAr: 'Vor zwei Wochen تعبر عن زمن في الماضي (قبل أسبوعين).',
        },
        {
          question: '______ Arbeiten trinkt mein Kollege immer grünen Tee.',
          options: ['Ans', 'Beim', 'Zur', 'Ins'],
          correctIndex: 1,
          explanationDe: '„beim“ + nominalisierter Infinitiv drückt Gleichzeitigkeit aus (während er arbeitet).',
          explanationAr: 'تُستخدم beim مع المصدر المسمّى للتعبير عن التزامن (أثناء العمل).',
        },
        {
          question: 'Sie fährt jeden Morgen mit dem Fahrrad ______ Arbeit.',
          options: ['zum', 'zur', 'ins', 'vom'],
          correctIndex: 1,
          explanationDe: 'Die Arbeit (feminin) → zu + der = zur Arbeit.',
          explanationAr: 'كلمة Arbeit مؤنثة فتندمج zu + der لتصبح zur.',
        },
        {
          question: 'Wann darf man „in dem“ getrennt lassen?',
          options: ['Niemals im Deutschen.', 'Wenn ein bestimmender Relativsatz folgt.', 'Immer vor Jahreszeiten.', 'Immer vor dem Wort Kino.'],
          correctIndex: 1,
          explanationDe: 'Vor einem konkretisierenden Relativsatz bleibt der Artikel demonstrativ getrennt: in dem Hotel, das...',
          explanationAr: 'عندما تتبع الاسم جملة صلة محددة يُفصل حرف الجر عن الأداة للتخصيص.',
        },
      ],
    },
  },

  // 4. B1: Steigerung & Vergleich mit ‚je ..., desto/umso‘ (B1/B2)
  {
    id: 'b1-je-desto',
    level: 'B1',
    category: '8. Adjektive / Deklination',
    title: 'Steigerung & Vergleich mit „je ..., desto / umso“ (B1/B2)',
    subtitle: 'Proportionale Vergleiche mit Komparativ und genauer Verbposition im Neben- und Hauptsatz',
    summaryDe:
      'Mit „je ..., desto ...“ oder „je ..., umso ...“ drücken wir aus, dass zwei Entwicklungen parallel zueinander verlaufen. Beide Teile stehen im Komparativ: Der „je“-Satz ist ein Nebensatz (Verb am Ende), der „desto/umso“-Satz ist ein Hauptsatz (Verb direkt nach dem Komparativ!).',
    summaryAr:
      'نستخدم التركيب «je ..., desto / umso ...» للتعبير عن علاقة طردية (كلما ... كلما ...). يأتي كلا الجزأين في صيغة التفضيل (Komparativ): جملة je جملة جانبية (الفعل في النهاية)، وجملة desto/umso جملة رئيسية (الفعل مباشرة بعد صفة التفضيل).',
    rules: [
      {
        headingDe: '1. Satzbau im „je“-Satz (Nebensatz)',
        textDe:
          'Nach „je“ steht sofort der Komparativ (z. B. je mehr, je schneller, je länger) und das konjugierte Verb steht ganz am Ende des Teilsatzes: „Je mehr ich übe, ...“',
        textAr:
          'بعد je تأتي صفة المقارنة (Komparativ) مباشرة، ويُوضع الفعل المصرف في نهاية الجملة الجانبية.',
      },
      {
        headingDe: '2. Satzbau im „desto/umso“-Satz (Hauptsatz)',
        textDe:
          'Nach dem Komma folgt „desto“ (oder synonym „umso“) + Komparativ + SOFORT das konjugierte Verb (Position 2): „..., desto besser spreche ich Deutsch.“',
        textAr:
          'بعد الفاصلة يأتي desto أو umso ثم صفة المقارنة ثم الفعل المصرف مباشرةً دون تأخير.',
      },
      {
        headingDe: '3. Unregelmäßige Komparative sicher beherrschen',
        textDe:
          'Häufige Prüfungsformen: gut → besser, viel → mehr, gern → lieber, hoch → höher, nah → näher, alt → älter, groß → größer, lang → länger, kurz → kürzer.',
        textAr:
          'احفظ صيغ المقارنة الشاذة المهمة في الامتحان: gut ← besser، viel ← mehr، gern ← lieber، hoch ← höher.',
      },
      {
        headingDe: '4. Komparativ mit Nomen & Kurzformen',
        textDe:
          'Steht ein Nomen beim Komparativ, bleibt die Wortgruppe zusammen vor dem Verb: „Je mehr Zeit wir haben, desto bessere Ergebnisse erzielen wir.“ Im Alltag gibt es auch Kurzformen: „Je früher, desto besser!“',
        textAr:
          'إذا رافق اسمٌ صفةَ المقارنة يبقَيان معاً قبل الفعل المصرف. كما توجد صيغ مختصرة شائعة مثل Je früher, desto besser!',
      },
    ],
    mistakes: [
      {
        wrong: 'Je mehr ich lerne, desto ich spreche besser Deutsch.',
        right: 'Je mehr ich lerne, desto besser spreche ich Deutsch.',
        reasonDe: 'Direkt nach „desto“ steht der Komparativ (besser) und unmittelbar dahinter das Verb (spreche).',
        reasonAr: 'بعد desto تأتي صفة المقارنة أولاً ثم الفعل المصرف مباشرةً قبل الفاعل.',
      },
      {
        wrong: 'Je länger lebe ich in Deutschland, umso wohler fühle ich mich.',
        right: 'Je länger ich in Deutschland lebe, umso wohler fühle ich mich.',
        reasonDe: 'Der „je“-Satz ist ein Nebensatz – das Verb (lebe) muss ans Ende vor das Komma.',
        reasonAr: 'جملة je جملة جانبية يجب أن يقع فيها الفعل المصرف في النهاية قبل الفاصلة.',
      },
      {
        wrong: 'Je gut man schläft, desto viel Energie hat man.',
        right: 'Je besser man schläft, desto mehr Energie hat man.',
        reasonDe: 'Beide Teile verlangen zwingend den Komparativ (besser / mehr), nicht den Positiv.',
        reasonAr: 'يجب استخدام صيغة المقارنة (Komparativ) في كلا الجزأين وليس الصفة الأساسية.',
      },
    ],
    table: {
      captionDe: 'Satzbau-Schema: je + Komparativ ... Verb, desto/umso + Komparativ + Verb',
      headers: ['Teil 1 (Nebensatz)', 'Verb (Ende)', 'Teil 2 (Hauptsatz)', 'Verb (direkt danach)'],
      rows: [
        {
          label: 'Muster 1',
          cells: [
            { text: 'Je mehr man liest,', badge: 'art-der' },
            { text: 'liest (Ende)' },
            { text: 'desto größer wird der Wortschatz.' },
            { text: 'wird (Pos. 2)' },
          ],
        },
        {
          label: 'Muster 2',
          cells: [
            { text: 'Je früher du anfängst,', badge: 'art-die' },
            { text: 'anfängst (Ende)' },
            { text: 'umso schneller bist du fertig.' },
            { text: 'bist (Pos. 2)' },
          ],
        },
        {
          label: 'Muster 3 (Nomen)',
          cells: [
            { text: 'Je längere Pausen wir machen,', badge: 'art-das' },
            { text: 'machen (Ende)' },
            { text: 'desto entspannter arbeiten wir.' },
            { text: 'arbeiten (Pos. 2)' },
          ],
        },
        {
          label: 'Kurzform',
          cells: [
            { text: 'Je eher,', badge: 'art-pl' },
            { text: '—' },
            { text: 'desto besser!' },
            { text: '—' },
          ],
        },
      ],
    },
    examples: [
      {
        de: '<strong>Je häufiger</strong> man Deutsch spricht, <strong>desto sicherer</strong> wird man im Gespräch.',
        ar: 'كلما تحدثت الألمانية أكثر، أصبحت أكثر ثقة في المحادثة.',
        note: 'Standardmuster',
      },
      {
        de: '<strong>Je höher</strong> die Temperaturen steigen, <strong>umso mehr</strong> Wasser sollten wir trinken.',
        ar: 'كلما ارتفعت درجات الحرارة، ينبغي لنا شرب كمية أكبر من الماء.',
        note: 'hoch → höher / umso',
      },
      {
        de: '<strong>Je sorgfältiger</strong> Sie sich vorbereiten, <strong>desto besser</strong> bestehen Sie die B2-Prüfung.',
        ar: 'كلما استعددت بعناية أكبر، اجتزت امتحان B2 بشكل أفضل.',
        note: 'gut → besser',
      },
      {
        de: '<strong>Je weniger</strong> Stress man hat, <strong>desto gesünder</strong> lebt man.',
        ar: 'كلما قلّ التوتر، عاش الإنسان بصحة أفضل.',
        note: 'gesund → gesünder',
      },
      {
        de: 'Wann sollen wir uns treffen? – <strong>Je früher, desto besser!</strong>',
        ar: 'متى نلتقي؟ – كلما كان ذلك أبكر كان أفضل!',
        note: 'Alltags-Kurzform',
      },
    ],
    clozeExercise: {
      instructionDe: 'Ergänzen Sie je, desto/umso oder die richtige Komparativ- bzw. Verbform (15 Aufgaben).',
      instructionAr: 'أكمل بـ je أو desto/umso أو صيغة المقارنة أو الفعل الصحيح.',
      items: [
        { before: '1.', answer: 'Je', after: 'mehr du übst, desto besser verstehst du die Texte.', hint: 'Teil 1' },
        { before: '2. Je früher wir losfahren,', answer: 'desto', after: 'weniger Stau gibt es auf der Autobahn.', hint: 'Teil 2' },
        { before: '3. Je', answer: 'länger', after: 'der Winter dauert, desto teurer wird das Heizen. (lang)', hint: 'Komparativ' },
        { before: '4. Je', answer: 'besser', after: 'du schläfst, umso konzentrierter bist du morgens. (gut)', hint: 'unregelmäßig' },
        { before: '5. Je', answer: 'höher', after: 'der Berg ist, desto kälter ist die Luft. (hoch)', hint: 'unregelmäßig' },
        { before: '6. Je', answer: 'mehr', after: 'Bücher sie liest, desto reicher wird ihr Wortschatz. (viel)', hint: 'unregelmäßig' },
        { before: '7. Je schneller der Zug fährt,', answer: 'umso', after: 'früher erreichen wir München.', hint: 'Synonym zu desto' },
        { before: '8. Je', answer: 'älter', after: 'man wird, desto wichtiger wird die Gesundheit. (alt)', hint: 'Umlaut!' },
        { before: '9. Je', answer: 'lieber', after: 'er kocht, desto öfter lädt er Freunde ein. (gern)', hint: 'unregelmäßig' },
        { before: '10. Je', answer: 'größer', after: 'die Stadt ist, desto schwieriger ist die Wohnungssuche. (groß)', hint: 'Umlaut!' },
        { before: '11. Je', answer: 'näher', after: 'der Prüfungstermin rückt, desto nervöser werden manche. (nah)', hint: 'unregelmäßig' },
        { before: '12. Je kürzer der Arbeitsweg ist, desto', answer: 'mehr', after: 'Freizeit bleibt am Abend. (viel)', hint: 'Komparativ' },
        { before: '13. Je', answer: 'sicherer', after: 'Sie auftreten, desto überzeugender wirkt Ihr Vortrag. (sicher)', hint: 'Komparativ' },
        { before: '14. Je', answer: 'gesünder', after: 'man sich ernährt, umso fitter fühlt man sich. (gesund)', hint: 'Umlaut' },
        { before: '15. Je', answer: 'weniger', after: 'Fehler man macht, desto höher ist die Punktzahl. (wenig)', hint: 'Komparativ' },
      ],
    },
    transformExercise: {
      instructionDe: 'Verbinden Sie die Sätze mit „je ..., desto/umso ...“ oder korrigieren Sie die Wortstellung (10 Aufgaben).',
      instructionAr: 'اربط الجمل باستخدام je ..., desto أو صحّح ترتيب الكلمات.',
      items: [
        { kind: 'umformung', promptDe: 'Verbinden Sie: Man lernt viel. Man spricht gut Deutsch. → Je ..., desto ...', answer: 'Je mehr man lernt, desto besser spricht man Deutsch.', acceptedAnswers: ['Je mehr man lernt, umso besser spricht man Deutsch.'], hint: 'mehr / besser' },
        { kind: 'umformung', promptDe: 'Verbinden Sie: Der Kurs ist intensiv. Wir machen schnell Fortschritte.', answer: 'Je intensiver der Kurs ist, desto schneller machen wir Fortschritte.', acceptedAnswers: ['Je intensiver der Kurs ist, umso schneller machen wir Fortschritte.'], hint: 'Verb nach Komparativ' },
        { kind: 'umformung', promptDe: 'Verbinden Sie: Es wird dunkel. Die Straßen werden leer.', answer: 'Je dunkler es wird, desto leerer werden die Straßen.', acceptedAnswers: ['Je dunkler es wird, umso leerer werden die Straßen.'], hint: 'dunkel → dunkler' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Je mehr arbeite ich, desto müder ich bin.“', answer: 'Je mehr ich arbeite, desto müder bin ich.', hint: 'Verb Ende / Verb Pos. 2' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Je hoch die Miete ist, desto schwer findet man eine Wohnung.“', answer: 'Je höher die Miete ist, desto schwerer findet man eine Wohnung.', hint: 'Komparativ!' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: je / früher / wir / buchen / desto / günstiger / sind / die Tickets', answer: 'Je früher wir buchen, desto günstiger sind die Tickets.', hint: 'Komma beachten' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: je / öfter / du / hörst / Radio / umso / leichter / verstehst / du / Nachrichten', answer: 'Je öfter du Radio hörst, umso leichter verstehst du Nachrichten.', hint: 'Nebensatz + Hauptsatz' },
        { kind: 'umformung', promptDe: 'Kurzform bilden: Wenn du früh kommst, ist es gut. → ...', answer: 'Je früher, desto besser.', acceptedAnswers: ['Je früher, desto besser!', 'Je früher, umso besser.'], hint: 'Kurzform' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Je weniger ich trinke Kaffee, desto besser ich schlafe.“', answer: 'Je weniger Kaffee ich trinke, desto besser schlafe ich.', hint: 'weniger Kaffee zusammen' },
        { kind: 'umformung', promptDe: 'Verbinden Sie: Eine Sprache ist komplex. Man braucht viel Geduld.', answer: 'Je komplexer eine Sprache ist, desto mehr Geduld braucht man.', acceptedAnswers: ['Je komplexer eine Sprache ist, umso mehr Geduld braucht man.'], hint: 'mehr Geduld' },
      ],
    },
    mcExercise: {
      instructionDe: 'Wählen Sie die grammatisch richtige Satzstruktur (5 Aufgaben).',
      items: [
        {
          question: 'Welcher Satz hat die richtige Wortstellung?',
          options: [
            'Je mehr ich lese, desto schneller ich verstehe Texte.',
            'Je mehr lese ich, desto schneller verstehe ich Texte.',
            'Je mehr ich lese, desto schneller verstehe ich Texte.',
            'Je ich mehr lese, desto verstehe ich schneller Texte.',
          ],
          correctIndex: 2,
          explanationDe: 'Nebensatz (Verb am Ende: lese), Hauptsatz (desto + Komparativ + Verb: verstehe).',
          explanationAr: 'في جملة je يأتي الفعل في النهاية، وفي جملة desto يأتي الفعل مباشرة بعد صفة المقارنة.',
        },
        {
          question: 'Je ______ man ein Instrument übt, umso ______ klingt die Musik.',
          options: ['oft / schön', 'öfter / schöner', 'am öftesten / am schönsten', 'öfter / schön'],
          correctIndex: 1,
          explanationDe: 'In beiden Satzteilen steht der Komparativ: öfter / schöner.',
          explanationAr: 'كلا الجزأين يتطلبان صيغة المقارنة (Komparativ).',
        },
        {
          question: 'Womit kann man „desto“ stilistisch gleichwertig ersetzen?',
          options: ['deshalb', 'umso', 'trotzdem', 'obwohl'],
          correctIndex: 1,
          explanationDe: '„desto“ und „umso“ sind in diesem Vergleichssatz vollständige Synonyme.',
          explanationAr: 'كلمتا desto وumso مترادفتان تماماً في هذا التركيب.',
        },
        {
          question: 'Je ______ der Preis steigt, desto ______ Kunden kaufen das Produkt.',
          options: ['hoher / wenig', 'höher / weniger', 'mehr hoch / wenigere', 'höchster / am wenigsten'],
          correctIndex: 1,
          explanationDe: 'Der Komparativ von „hoch“ ist „höher“, von „wenig“ ist „weniger“.',
          explanationAr: 'صيغة المقارنة من hoch هي höher ومن wenig هي weniger.',
        },
        {
          question: 'Welcher Satz mit Nomen im Komparativ ist korrekt?',
          options: [
            'Je mehr wir Erfahrung sammeln, desto bessere Chancen wir haben.',
            'Je mehr Erfahrung wir sammeln, desto bessere Chancen haben wir.',
            'Je Erfahrung mehr wir sammeln, desto Chancen bessere haben wir.',
            'Je mehr Erfahrung sammeln wir, desto haben wir bessere Chancen.',
          ],
          correctIndex: 1,
          explanationDe: '„mehr Erfahrung“ und „bessere Chancen“ bleiben jeweils als Einheit vor Subjekt bzw. Verb.',
          explanationAr: 'تبقى العبارة الاسمية مع صفة المقارنة كوحدة واحدة، ثم يأتي الفعل مباشرة بعد desto + Komparativ + Nomen.',
        },
      ],
    },
  },

  // 5. B1: Zweiteilige Konnektoren
  {
    id: 'b1-zweiteilige-konnektoren',
    level: 'B1',
    category: '16. Satzlehre • Grundlagen',
    title: 'Zweiteilige Konnektoren (entweder ... oder, weder ... noch, sowohl ... als auch)',
    subtitle: 'Doppelkonnektoren für B1/B2-Argumentation: Alternative, doppelte Negation, Aufzählung und Gegensatz',
    summaryDe:
      'Zweiteilige (paarige) Konnektoren verbinden zwei Wörter, Satzteile oder ganze Sätze besonders präzise und gehören zu den wichtigsten Stilmitteln in telc-B1/B2-Prüfungen (Aufsatz & Diskussion): sowohl ... als auch, nicht nur ... sondern auch, entweder ... oder, weder ... noch, zwar ... aber.',
    summaryAr:
      'الروابط المزدوجة تربط كلمتين أو جملتين بدقة وأناقة، وتُعد من أهم أدوات الكتابة والنقاش في امتحانات B1 وB2: مثل sowohl ... als auch (كلاهما) وweder ... noch (لا ... ولا) وzwar ... aber (صحيح ... ولكن).',
    rules: [
      {
        headingDe: '1. Aufzählung: sowohl ... als auch / nicht nur ... sondern auch',
        textDe:
          '„sowohl ... als auch“ verbindet gleichwertige Elemente (kein Komma dazwischen!). „nicht nur ... sondern auch“ steigert die zweite Aussage (immer mit Komma vor „sondern“!).',
        textAr:
          'تُستخدم sowohl ... als auch للجمع المتساوي دون فاصلة، بينما تُبرز nicht nur ... sondern auch العنصر الثاني مع فاصلة قبل sondern.',
      },
      {
        headingDe: '2. Alternative & doppelte Negation: entweder ... oder / weder ... noch',
        textDe:
          '„entweder ... oder“ zeigt eine Wahl zwischen zwei Optionen. „weder ... noch“ verneint beide Teile – ACHTUNG: kein zusätzliches „nicht“ oder „kein“ benutzen!',
        textAr:
          'تُستخدم entweder ... oder للخيار بين أمرين، وweder ... noch لنفي كلا الأمرين معاً دون إضافة nicht أو kein.',
      },
      {
        headingDe: '3. Einschränkung & Gegensatz: zwar ... aber / einerseits ... andererseits',
        textDe:
          '„zwar ... aber“ räumt einen Vorteil ein und nennt dann einen Nachteil: „Die Wohnung ist zwar klein, aber sie liegt zentral.“ „einerseits ... andererseits“ wägt Pro und Contra ab.',
        textAr:
          'تُستخدم zwar ... aber للاستدراك (صحيح أن ... ولكن ...)، وeinerseits ... andererseits للموازنة بين الإيجابيات والسلبيات.',
      },
      {
        headingDe: '4. Verbposition bei Hauptsatz-Verbindungen',
        textDe:
          'Steht „entweder“ oder „weder“ auf Position 1, kann direkt das Verb folgen (Inversion) oder das Subjekt. Nach „aber“ und „oder“ steht Position 0 (Subjekt + Verb), nach „andererseits“ und „noch“ steht das Verb auf Position 2.',
        textAr:
          'بعد aber وoder يأتي الفاعل ثم الفعل (المركز 0)، أما بعد andererseits وnoch فيأتي الفعل المصرف مباشرةً (المركز 2).',
      },
    ],
    mistakes: [
      {
        wrong: 'Er trinkt weder keinen Kaffee noch keinen Tee.',
        right: 'Er trinkt weder Kaffee noch Tee.',
        reasonDe: '„weder ... noch“ enthält bereits die Verneinung – eine doppelte Negation ist falsch.',
        reasonAr: 'التركيب weder ... noch يحمل معنى النفي بحد ذاته، لذا لا نضيف nicht أو kein.',
      },
      {
        wrong: 'Sie spricht sowohl Deutsch, als auch Englisch.',
        right: 'Sie spricht sowohl Deutsch als auch Englisch.',
        reasonDe: 'Vor „als auch“ steht im Deutschen kein Komma.',
        reasonAr: 'لا نضع فاصلة قبل als auch في التركيب sowohl ... als auch.',
      },
      {
        wrong: 'Das Auto ist zwar teuer aber es verbraucht wenig Benzin.',
        right: 'Das Auto ist zwar teuer, aber es verbraucht wenig Benzin.',
        reasonDe: 'Vor „aber“ und vor „sondern“ steht immer ein Komma.',
        reasonAr: 'يجب دائماً وضع فاصلة قبل aber وقبل sondern.',
      },
    ],
    table: {
      captionDe: 'Die 6 wichtigsten zweiteiligen Konnektoren für B1 & B2',
      headers: ['Konnektor', 'Bedeutung', 'Beispiel (DE)', 'Arabisch'],
      rows: [
        {
          label: 'sowohl ... als auch',
          cells: [
            { text: 'Aufzählung (A + B)', badge: 'art-das' },
            { text: 'Er spricht sowohl Arabisch als auch Deutsch.' },
            { text: 'يتحدث كلاً من العربية والألمانية.' },
          ],
        },
        {
          label: 'nicht nur ... sondern auch',
          cells: [
            { text: 'Steigerung (A + mehr B)', badge: 'art-der' },
            { text: 'Der Kurs ist nicht nur günstig, sondern auch effektiv.' },
            { text: 'الدورة ليست رخيصة فحسب، بل فعّالة أيضاً.' },
          ],
        },
        {
          label: 'entweder ... oder',
          cells: [
            { text: 'Alternative (A oder B)', badge: 'art-pl' },
            { text: 'Wir fahren entweder mit dem Zug oder mit dem Bus.' },
            { text: 'نسافر إما بالقطار أو بالحافلة.' },
          ],
        },
        {
          label: 'weder ... noch',
          cells: [
            { text: 'Doppelte Negation', badge: 'art-die' },
            { text: 'Ich habe weder Zeit noch Lust.' },
            { text: 'ليس لديّ لا وقت ولا رغبة.' },
          ],
        },
        {
          label: 'zwar ... aber',
          cells: [
            { text: 'Einschränkung / Kontrast', badge: 'art-der' },
            { text: 'Die Aufgabe ist zwar schwer, aber machbar.' },
            { text: 'المهمة صعبة صحيح، ولكنها ممكنة.' },
          ],
        },
        {
          label: 'einerseits ... andererseits',
          cells: [
            { text: 'Abwägung (Pro/Contra)', badge: 'art-die' },
            { text: 'Einerseits spart Homeoffice Zeit, andererseits fehlen Kollegen.' },
            { text: 'من جهة يوفر العمل عن بُعد الوقت، ومن جهة أخرى يفتقد الزملاء.' },
          ],
        },
      ],
    },
    examples: [
      {
        de: 'Im Kurs trainieren wir <strong>sowohl</strong> das Hörverstehen <strong>als auch</strong> die mündliche Prüfung.',
        ar: 'في الدورة نتدرب على كل من الفهم السماعي والامتحان الشفهي.',
        note: 'Aufzählung',
      },
      {
        de: 'Am Wochenende möchte ich <strong>entweder</strong> ans Meer fahren <strong>oder</strong> meine Familie besuchen.',
        ar: 'في عطلة نهاية الأسبوع أريد إما السفر إلى البحر أو زيارة عائلتي.',
        note: 'Alternative',
      },
      {
        de: 'Nach der Operation darf er <strong>weder</strong> rauchen <strong>noch</strong> schweren Sport treiben.',
        ar: 'بعد العملية لا يُسمح له لا بالتدخين ولا بممارسة الرياضة الشاقة.',
        note: 'Negation',
      },
      {
        de: 'Die Stelle ist <strong>nicht nur</strong> gut bezahlt, <strong>sondern</strong> bietet <strong>auch</strong> flexible Arbeitszeiten.',
        ar: 'الوظيفة ليست جيدة الأجر فحسب، بل توفر أيضاً أوقات عمل مرنة.',
        note: 'Steigerung',
      },
      {
        de: 'Das Leben in der Großstadt ist <strong>zwar</strong> teuer, <strong>aber</strong> es gibt viele Kulturangebote.',
        ar: 'الحياة في المدينة الكبرى باهظة الثمن صحيح، ولكن هناك عروضاً ثقافية كثيرة.',
        note: 'Einschränkung',
      },
    ],
    clozeExercise: {
      instructionDe: 'Ergänzen Sie den passenden Teil des zweiteiligen Konnektors (15 Aufgaben).',
      instructionAr: 'أكمل الجزء الناقص من الرابط المزدوج المناسب.',
      items: [
        { before: '1. Er lernt sowohl Englisch', answer: 'als auch', after: 'Deutsch.', hint: 'sowohl ...' },
        { before: '2. Wir können entweder heute Abend', answer: 'oder', after: 'morgen früh telefonieren.', hint: 'Alternative' },
        { before: '3. Sie isst weder Fleisch', answer: 'noch', after: 'Fisch.', hint: 'weder ...' },
        { before: '4. Der Film war nicht nur spannend,', answer: 'sondern', after: 'auch sehr lehrreich.', hint: 'nicht nur ...' },
        { before: '5. Das Hotel war', answer: 'zwar', after: 'alt, aber sehr sauber und gemütlich.', hint: '... aber' },
        { before: '6. Einerseits möchte ich studieren,', answer: 'andererseits', after: 'will ich bald Geld verdienen.', hint: 'Abwägung' },
        { before: '7.', answer: 'Sowohl', after: 'die Studenten als auch die Dozenten waren zufrieden.', hint: '... als auch' },
        { before: '8.', answer: 'Weder', after: 'mein Bruder noch meine Schwester wohnen in Berlin.', hint: 'keiner von beiden' },
        { before: '9.', answer: 'Entweder', after: 'wir nehmen die S-Bahn oder wir gehen zu Fuß.', hint: 'Wahl' },
        { before: '10. Die Prüfung ist zwar anspruchsvoll,', answer: 'aber', after: 'mit guter Vorbereitung gut zu schaffen.', hint: 'zwar ...' },
        { before: '11. Er beherrscht', answer: 'nicht nur', after: 'die Grammatik, sondern auch die Aussprache perfekt.', hint: '... sondern auch' },
        { before: '12. Sie hat weder ein Auto', answer: 'noch', after: 'einen Führerschein.', hint: 'doppelte Negation' },
        { before: '13.', answer: 'Einerseits', after: 'bietet Digitalisierung Komfort, andererseits entstehen Datenschutzrisiken.', hint: '... andererseits' },
        { before: '14. Der Vortrag war sowohl informativ', answer: 'als auch', after: 'unterhaltsam.', hint: 'A + B' },
        { before: '15. Du kannst', answer: 'entweder', after: 'bar oder mit Karte bezahlen.', hint: 'Alternative' },
      ],
    },
    transformExercise: {
      instructionDe: 'Verbinden Sie die Aussagen mit zweiteiligen Konnektoren oder korrigieren Sie Fehler (10 Aufgaben).',
      instructionAr: 'اربط الجمل بالروابط المزدوجة أو صحّح الأخطاء.',
      items: [
        { kind: 'umformung', promptDe: 'Verbinden Sie mit „weder ... noch“: Er hat keine Zeit. Er hat kein Geld.', answer: 'Er hat weder Zeit noch Geld.', hint: 'ohne kein!' },
        { kind: 'umformung', promptDe: 'Verbinden Sie mit „sowohl ... als auch“: Ich mag Kaffee. Ich mag Tee.', answer: 'Ich mag sowohl Kaffee als auch Tee.', hint: 'kein Komma' },
        { kind: 'umformung', promptDe: 'Verbinden Sie mit „zwar ... aber“: Das Wetter ist kalt. Die Sonne scheint.', answer: 'Das Wetter ist zwar kalt, aber die Sonne scheint.', hint: 'Komma vor aber' },
        { kind: 'umformung', promptDe: 'Verbinden Sie mit „entweder ... oder“: Wir lernen im Park. Wir lernen in der Bibliothek.', answer: 'Wir lernen entweder im Park oder in der Bibliothek.', hint: 'Alternative' },
        { kind: 'umformung', promptDe: 'Verbinden Sie mit „nicht nur ... sondern auch“: Sie ist fleißig. Sie ist kreativ.', answer: 'Sie ist nicht nur fleißig, sondern auch kreativ.', hint: 'Komma vor sondern' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich habe weder nicht geschlafen noch nichts gegessen.“', answer: 'Ich habe weder geschlafen noch gegessen.', hint: 'keine doppelte Negation' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Einerseits der Job ist gut, andererseits er ist stressig.“', answer: 'Einerseits ist der Job gut, andererseits ist er stressig.', hint: 'Verb auf Position 2' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: er / spricht / nicht nur / Deutsch / sondern auch / Französisch', answer: 'Er spricht nicht nur Deutsch, sondern auch Französisch.', hint: 'Steigerung' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: zwar / teuer / die Wohnung / ist / aber / sehr hell', answer: 'Die Wohnung ist zwar teuer, aber sehr hell.', hint: 'zwar ... aber' },
        { kind: 'umformung', promptDe: 'Verbinden Sie mit „einerseits ... andererseits“: Das Auto ist bequem. Es schadet der Umwelt.', answer: 'Einerseits ist das Auto bequem, andererseits schadet es der Umwelt.', hint: 'Verb nach Konnektor' },
      ],
    },
    mcExercise: {
      instructionDe: 'Wählen Sie den passenden zweiteiligen Konnektor (5 Aufgaben).',
      items: [
        {
          question: 'Welcher Satz ist grammatisch korrekt?',
          options: [
            'Ich trinke weder keinen Wein noch kein Bier.',
            'Ich trinke weder Wein noch Bier.',
            'Ich trinke nicht weder Wein noch Bier.',
            'Ich trinke weder Wein oder Bier.',
          ],
          correctIndex: 1,
          explanationDe: '„weder ... noch“ verneint bereits beide Nomen ohne zusätzliches „kein/nicht“.',
          explanationAr: 'التركيب weder ... noch يكفي وحده للنفي ولا يُستخدم معه kein أو nicht.',
        },
        {
          question: '______ das Gehalt ist attraktiv, ______ die Arbeitsatmosphäre überzeugt.',
          options: ['Weder / noch', 'Nicht nur / sondern auch', 'Zwar / noch', 'Einerseits / als auch'],
          correctIndex: 1,
          explanationDe: '„nicht nur ... sondern auch“ verbindet zwei positive Argumente steigernd.',
          explanationAr: 'لربط ميزتين مع إبراز الثانية نستخدم nicht nur ... sondern auch.',
        },
        {
          question: 'Die neue Software ist ______ sehr schnell, ______ sie kostet viel Geld.',
          options: ['entweder / oder', 'sowohl / als auch', 'zwar / aber', 'weder / noch'],
          correctIndex: 2,
          explanationDe: '„zwar ... aber“ drückt einen Gegensatz (Vorteil vs. Nachteil) aus.',
          explanationAr: 'للتعبير عن الاستدراك والتناقض بين ميزة وعيب نستخدم zwar ... aber.',
        },
        {
          question: 'Bei welcher Kombination folgt direkt das konjugierte Verb (Inversion)?',
          options: ['... aber ...', '... oder ...', '... andererseits ...', '... denn ...'],
          correctIndex: 2,
          explanationDe: '„andererseits“ ist ein Konjunktionaladverb auf Position 1, daher folgt das Verb auf Position 2.',
          explanationAr: 'كلمة andererseits ظرف ربط يحتل المركز الأول، لذا يليها الفعل المصرف مباشرةً.',
        },
        {
          question: '______ im Beruf ______ im Privatleben ist Zuverlässigkeit entscheidend.',
          options: ['Sowohl / als auch', 'Zwar / aber', 'Entweder / noch', 'Weder / sondern'],
          correctIndex: 0,
          explanationDe: '„Sowohl ... als auch“ bedeutet „beides zusammen“.',
          explanationAr: 'الرابط sowohl ... als auch يعني كلا الأمرين معاً.',
        },
      ],
    },
  },

  // 6. B2: Funktionsverbgefüge
  {
    id: 'b2-funktionsverbgefuege',
    level: 'B2',
    category: '4. Verbergänzungen',
    title: 'Funktionsverbgefüge (eine Entscheidung treffen, zur Verfügung stellen, in Frage kommen)',
    subtitle: 'Gehobene Nomen-Verb-Verbindungen für telc B2, Goethe B2/C1, Behörden- und Berufssprache',
    summaryDe:
      'Ein Funktionsverbgefüge (FVG) besteht aus einem inhaltsarmen Verb (z. B. treffen, stellen, bringen, kommen) und einem bedeutungstragenden Nomen (z. B. Entscheidung, Verfügung, Frage). Das Nomen trägt den eigentlichen Sinn, das Verb liefert Grammatik, Tempus und oft eine aktive oder passive Perspektive.',
    summaryAr:
      'التركيب الفعلي الاسمي (Funktionsverbgefüge) يتكوّن من فعل مساعد للمعنى (مثل treffen أو stellen) واسم يحمل المعنى الأساسي (مثل Entscheidung أو Verfügung). وهو أساسي جداً في لغة العمل والامتحانات لمستوى B2 وC1.',
    rules: [
      {
        headingDe: '1. Feste Partner: Nomen + genau EIN passendes Verb',
        textDe:
          'Man darf das Verb nicht frei austauschen: Man sagt „eine Entscheidung treffen“ (nicht *machen!), „einen Antrag stellen“, „Kritik üben“, „eine Rolle spielen“ und „Rücksicht nehmen auf“.',
        textAr:
          'لا يمكن تبديل الفعل بحرية؛ فكل اسم له فعل ثابت يرتبط به، مثل eine Entscheidung treffen (يتخذ قراراً) وليس machen.',
      },
      {
        headingDe: '2. Aktiv- vs. Passiv-Bedeutung durch das Funktionsverb',
        textDe:
          'Viele FVG bilden Paare: aktiv mit „stellen/bringen/setzen“ vs. passivisch mit „stehen/kommen/geraten“. Beispiel: „zur Verfügung stellen“ (anbieten) vs. „zur Verfügung stehen“ (verfügbar sein).',
        textAr:
          'تُكوّن العديد من هذه التراكيب أزواجاً بين المبني للمعلوم والمبني للمجهول مثل zur Verfügung stellen (يوفّر) مقابل zur Verfügung stehen (يكون متاحاً).',
      },
      {
        headingDe: '3. Feste Präpositionen & Artikelgebrauch',
        textDe:
          'Bei präpositionalen FVG ist der Artikel oft verschmolzen oder fehlt ganz: „in Frage kommen“ (ohne Artikel), „zur Diskussion stehen“ (zu + der), „zum Abschluss bringen“ (zu + dem).',
        textAr:
          'غالباً ما يُحذف حرف التعريف أو يُدمج مع حرف الجر مثل in Frage kommen وzur Diskussion stehen.',
      },
      {
        headingDe: '4. Satzklammer & Negation im B2-Stil',
        textDe:
          'Das Nomen (oder die Präpositionalgruppe) steht wie ein trennbares Verbpräfix ganz am Ende der Satzklammer: „Wir müssen heute eine wichtige Entscheidung treffen.“ Negiert wird meist mit „kein“ (keine Rolle spielen) oder „nicht“ vor der Präposition (nicht in Frage kommen).',
        textAr:
          'يقع الاسم أو العبارة المجرورة في نهاية الجملة تماماً مثل البادئة المنفصلة، ويُنفى بـ kein قبل الاسم أو nicht قبل حرف الجر.',
      },
    ],
    mistakes: [
      {
        wrong: 'Wir müssen bald eine gute Entscheidung machen.',
        right: 'Wir müssen bald eine gute Entscheidung treffen.',
        reasonDe: 'Das feste Funktionsverb zu „Entscheidung“ lautet immer „treffen“.',
        reasonAr: 'الفعل الثابت مع كلمة Entscheidung هو treffen وليس machen.',
      },
      {
        wrong: 'Das Projekt kommt nicht in die Frage.',
        right: 'Das Projekt kommt nicht in Frage.',
        reasonDe: '„in Frage kommen“ steht immer ohne Artikel.',
        reasonAr: 'التعبير in Frage kommen يُستخدم دائماً بدون أداة تعريف.',
      },
      {
        wrong: 'Der Professor nimmt keine Rücksicht für die Studenten.',
        right: 'Der Professor nimmt keine Rücksicht auf die Studenten.',
        reasonDe: 'Die feste Präposition lautet „Rücksicht nehmen auf + Akkusativ“.',
        reasonAr: 'حرف الجر الثابت مع Rücksicht nehmen هو auf + Akkusativ.',
      },
    ],
    table: {
      captionDe: 'Prüfungsrelevante Funktionsverbgefüge (Aktiv & Passiv-Perspektive)',
      headers: ['Funktionsverbgefüge', 'Einfaches Verb', 'Beispielsatz', 'Arabisch'],
      rows: [
        {
          label: 'eine Entscheidung treffen',
          cells: [
            { text: 'entscheiden', badge: 'art-die' },
            { text: 'Sie traf eine mutige Entscheidung.' },
            { text: 'يتخذ قراراً' },
          ],
        },
        {
          label: 'zur Verfügung stellen / stehen',
          cells: [
            { text: 'anbieten / verfügbar sein', badge: 'art-die' },
            { text: 'Die Firma stellt Material zur Verfügung.' },
            { text: 'يضع تحت التصرف / يكون متاحاً' },
          ],
        },
        {
          label: 'in Frage kommen / stellen',
          cells: [
            { text: 'möglich sein / bezweifeln', badge: 'art-die' },
            { text: 'Diese Lösung kommt nicht in Frage.' },
            { text: 'يُؤخذ بالحسبان / يشكك في' },
          ],
        },
        {
          label: 'einen Antrag stellen',
          cells: [
            { text: 'beantragen', badge: 'art-der' },
            { text: 'Er stellt einen Antrag auf Anerkennung.' },
            { text: 'يقدّم طلباً رسمياً' },
          ],
        },
        {
          label: 'Kritik üben an + Dat.',
          cells: [
            { text: 'kritisieren', badge: 'art-die' },
            { text: 'Viele Bürger üben Kritik an den Preisen.' },
            { text: 'يوجّه نقداً إلى' },
          ],
        },
      ],
    },
    examples: [
      {
        de: 'Nach langen Verhandlungen haben beide Seiten endlich <strong>eine Einigung erzielt</strong>.',
        ar: 'بعد مفاوضات طويلة توصل الطرفان أخيراً إلى اتفاق.',
        note: 'erzielen',
      },
      {
        de: 'Die Universität <strong>stellt</strong> allen Studierenden kostenlose Lernmaterialien <strong>zur Verfügung</strong>.',
        ar: 'تضع الجامعة مواد تعليمية مجانية تحت تصرف جميع الطلاب.',
        note: 'zur Verfügung stellen',
      },
      {
        de: 'Für diese Stelle <strong>kommen</strong> nur Bewerber mit B2-Zertifikat <strong>in Frage</strong>.',
        ar: 'لهذه الوظيفة يُؤخذ بالحسبان فقط المتقدمون الحاصلون على شهادة B2.',
        note: 'in Frage kommen',
      },
      {
        de: 'Im Straßenverkehr muss man stets <strong>Rücksicht auf</strong> schwächere Teilnehmer <strong>nehmen</strong>.',
        ar: 'في حركة المرور يجب دائماً مراعاة المشاركين الأضعف.',
        note: 'Rücksicht nehmen auf',
      },
      {
        de: 'Das neue Gesetz <strong>tritt</strong> am 1. Januar <strong>in Kraft</strong>.',
        ar: 'يدخل القانون الجديد حيّز التنفيذ في الأول من يناير.',
        note: 'in Kraft treten',
      },
    ],
    clozeExercise: {
      instructionDe: 'Ergänzen Sie das passende Funktionsverb oder die richtige Präposition (15 Aufgaben).',
      instructionAr: 'أكمل بالفعل الوظيفي أو حرف الجر المناسب.',
      items: [
        { before: '1. Wir müssen bis morgen eine klare Entscheidung', answer: 'treffen', after: '.', hint: 'entscheiden' },
        { before: '2. Die Schule stellt allen Kursen digitale Tafeln', answer: 'zur', after: 'Verfügung.', hint: 'zu + der' },
        { before: '3. Bei Rückfragen', answer: 'stehe', after: 'ich Ihnen jederzeit gern zur Verfügung.', hint: 'verfügbar sein' },
        { before: '4. Eine Verschiebung der Prüfung kommt leider nicht', answer: 'in', after: 'Frage.', hint: 'ohne Artikel' },
        { before: '5. Sie möchte beim Amt einen Antrag auf Förderung', answer: 'stellen', after: '.', hint: 'beantragen' },
        { before: '6. Der Journalist', answer: 'übte', after: 'scharfe Kritik an der Entscheidung. (Präteritum)', hint: 'kritisieren' },
        { before: '7. Gute Sprachkenntnisse', answer: 'spielen', after: 'im Bewerbungsgespräch eine große Rolle.', hint: 'wichtig sein' },
        { before: '8. Bitte nehmen Sie', answer: 'Rücksicht', after: 'auf die Nachbarn nach 22 Uhr!', hint: 'beachten' },
        { before: '9. Die neuen Regeln treten nächste Woche in', answer: 'Kraft', after: '.', hint: 'gültig werden' },
        { before: '10. Wir sollten dieses Problem unbedingt zur', answer: 'Sprache', after: 'bringen.', hint: 'ansprechen' },
        { before: '11. Der Plan wurde erfolgreich in die Tat', answer: 'umgesetzt', after: '. (Partizip II)', hint: 'realisieren' },
        { before: '12. Durch die Krise geriet das Unternehmen in', answer: 'Schwierigkeiten', after: '.', hint: 'Probleme bekommen' },
        { before: '13. Er hat das Gespräch höflich zum', answer: 'Abschluss', after: 'gebracht.', hint: 'beenden' },
        { before: '14. Die Firma hält mit ihren Kunden engen', answer: 'Kontakt', after: '.', hint: 'verbunden bleiben' },
        { before: '15. Ich möchte Ihnen für Ihre Hilfe meinen Dank', answer: 'aussprechen', after: '.', hint: 'danken' },
      ],
    },
    transformExercise: {
      instructionDe: 'Ersetzen Sie einfache Verben durch Funktionsverbgefüge oder korrigieren Sie typische B2-Fehler (10 Aufgaben).',
      instructionAr: 'استبدل الأفعال البسيطة بتراكيب فعلية اسمية أو صحّح الأخطاء.',
      items: [
        { kind: 'umformung', promptDe: 'Ersetzen Sie durch FVG: Sie entscheidet sich heute. → Sie ... heute eine ...', answer: 'Sie trifft heute eine Entscheidung.', hint: 'eine Entscheidung treffen' },
        { kind: 'umformung', promptDe: 'Ersetzen Sie durch FVG: Er beantragt ein Visum. → Er ... einen ... auf ein Visum.', answer: 'Er stellt einen Antrag auf ein Visum.', hint: 'einen Antrag stellen' },
        { kind: 'umformung', promptDe: 'Ersetzen Sie durch FVG: Die Presse kritisiert das Gesetz. → Die Presse ... Kritik ... dem Gesetz.', answer: 'Die Presse übt Kritik an dem Gesetz.', acceptedAnswers: ['Die Presse übt Kritik am Gesetz.'], hint: 'Kritik üben an' },
        { kind: 'umformung', promptDe: 'Aktiv → Passiv-FVG: Wir stellen Räume zur Verfügung. → Räume ... zur Verfügung.', answer: 'Räume stehen zur Verfügung.', hint: 'stehen' },
        { kind: 'umformung', promptDe: 'Ersetzen Sie durch FVG: Wir sprechen das Thema an. → Wir ... das Thema zur ...', answer: 'Wir bringen das Thema zur Sprache.', hint: 'zur Sprache bringen' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Das Alter spielt keine große Rolle machen.“', answer: 'Das Alter spielt keine große Rolle.', hint: 'eine Rolle spielen' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Diese Lösung kommt nicht in der Frage.“', answer: 'Diese Lösung kommt nicht in Frage.', hint: 'in Frage (ohne Artikel)' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er hat eine wichtige Entscheidung gemacht.“', answer: 'Er hat eine wichtige Entscheidung getroffen.', hint: 'treffen → getroffen' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: das Gesetz / am Montag / tritt / in Kraft', answer: 'Das Gesetz tritt am Montag in Kraft.', acceptedAnswers: ['Am Montag tritt das Gesetz in Kraft.'], hint: 'Satzklammer' },
        { kind: 'umformung', promptDe: 'Ersetzen Sie durch FVG: Wir verabschieden uns von den Gästen. → Wir nehmen ... von den Gästen.', answer: 'Wir nehmen Abschied von den Gästen.', hint: 'Abschied nehmen' },
      ],
    },
    mcExercise: {
      instructionDe: 'Wählen Sie das einzig richtige Funktionsverbgefüge im telc-B2-Format (5 Aufgaben).',
      items: [
        {
          question: 'Welches Verb passt zu „eine Entscheidung“?',
          options: ['machen', 'treffen', 'bauen', 'tun'],
          correctIndex: 1,
          explanationDe: 'Die feste Nomen-Verb-Verbindung lautet „eine Entscheidung treffen“.',
          explanationAr: 'التركيب الصحيح هو eine Entscheidung treffen.',
        },
        {
          question: 'Was bedeutet „etwas in Frage stellen“?',
          options: ['etwas akzeptieren', 'etwas bezweifeln', 'etwas beantragen', 'etwas beenden'],
          correctIndex: 1,
          explanationDe: '„in Frage stellen“ bedeutet anzweifeln; „in Frage kommen“ bedeutet möglich sein.',
          explanationAr: 'تعبير in Frage stellen يعني التشكيك في أمر ما.',
        },
        {
          question: 'Der Vorstand hat den Vorschlag endlich ______.',
          options: ['in die Tat umgesetzt', 'in die Tat gemacht', 'zur Tat gestellt', 'am Tat gebracht'],
          correctIndex: 0,
          explanationDe: '„etwas in die Tat umsetzen“ = etwas realisieren / verwirklichen.',
          explanationAr: 'التعبير الصحيح هو in die Tat umsetzen أي يضع موضع التنفيذ.',
        },
        {
          question: 'Welche Formulierung hat eine passivische Bedeutung?',
          options: ['zur Verfügung stellen', 'zur Diskussion stellen', 'zur Verfügung stehen', 'Kritik üben'],
          correctIndex: 2,
          explanationDe: '„zur Verfügung stehen“ entspricht „verfügbar sein / zur Verfügung gestellt werden“.',
          explanationAr: 'تعبير zur Verfügung stehen يحمل معنى المبني للمجهول (يكون متاحاً).',
        },
        {
          question: 'Die Mitarbeiter haben das Recht, ______ an den Arbeitsbedingungen zu üben.',
          options: ['Antrag', 'Kritik', 'Abschied', 'Rücksicht'],
          correctIndex: 1,
          explanationDe: '„Kritik üben an + Dativ“ = etwas kritisieren.',
          explanationAr: 'نستخدم الفعل üben مع Kritik (Kritik üben an).',
        },
      ],
    },
  },

  // 7. B2: Verben mit Präfixen (durch-, über-, um-, unter-)
  {
    id: 'b2-praefixverben-doppelt',
    level: 'B2',
    category: '1. Verben • Konjugation',
    title: 'Verben mit Präfixen (durch-, über-, um-, unter-: trennbar vs. untrennbar)',
    subtitle: 'Doppelpräfixe mit Bedeutungsunterschied: Betonung entscheidet über Perfekt (ge-) und Satzbau',
    summaryDe:
      'Die Präfixe durch-, über-, um-, unter- (sowie wieder- und wider-) können je nach Bedeutung trennbar ODER untrennbar sein. Ist das Präfix betont, ist das Verb trennbar (meist wörtliche Bedeutung, Perfekt mit -ge-). Ist der Verbstamm betont, ist es untrennbar (meist übertragene Bedeutung, Perfekt OHNE ge-).',
    summaryAr:
      'البادئات durch- وüber- وum- وunter- قد تكون منفصلة أو غير منفصلة حسب المعنى. إذا كان النبر على البادئة فالفعل منفصل (معنى حرفي غالباً، وPerfekt مع -ge-)، وإذا كان النبر على جذع الفعل فغير منفصل (معنى مجازي غالباً، وPerfekt بدون ge-).',
    rules: [
      {
        headingDe: '1. Goldene Betonungsregel',
        textDe:
          'Betontes Präfix = TRENNBAR: ÜBERsetzen (mit der Fähre fahren) → er setzt über, hat übergesetzt. Unbetontes Präfix = UNTRENNBAR: überSETZEN (eine Sprache) → er übersetzt, hat übersetzt.',
        textAr:
          'النبر على البادئة يعني فعلاً منفصلاً (ÜBERsetzen يعبر بالعبّارة)، والنبر على الجذر يعني فعلاً غير منفصل (überSETZEN يترجم).',
      },
      {
        headingDe: '2. Wörtliche vs. übertragene Bedeutung',
        textDe:
          'Trennbar ist oft konkret-räumlich: „UMfahren“ (gegen ein Schild fahren, sodass es umfällt) vs. untrennbar abstrakt/umgehend: „umFAHREN“ (um ein Hindernis herumfahren).',
        textAr:
          'الفعل المنفصل يحمل غالباً معنى حسياً مكانياً، بينما غير المنفصل يحمل معنى مجازياً أو شاملاً.',
      },
      {
        headingDe: '3. Partizip II & Infinitiv mit „zu“',
        textDe:
          'Trennbar: Präfix + ge + Stamm (umgefahren) und Präfix + zu + Infinitiv (umzufahren). Untrennbar: KEIN ge- (umfahren) und „zu“ vor dem gesamten Verb (zu umfahren).',
        textAr:
          'في الفعل المنفصل تقع ge وzu بين البادئة والجذر (umgefahren / umzufahren)، وفي غير المنفصل لا توجد ge وتأتي zu قبل الفعل كاملاً.',
      },
      {
        headingDe: '4. Häufige B2-Prüfungspaare',
        textDe:
          'überlegen (trennbar: eine Decke drüberlegen / untrennbar: nachdenken), unterschreiben (untrennbar: Vertrag signieren), untergehen (trennbar: Sonne sinkt), wiederholen (untrennbar: repetieren / trennbar: zurückholen).',
        textAr:
          'أزواج مهمة لامتحان B2: überlegen (يفكّر - غير منفصل)، unterschreiben (يوقّع - غير منفصل)، wiederholen (يكرّر - غير منفصل).',
      },
    ],
    mistakes: [
      {
        wrong: 'Ich habe den Artikel ins Arabische übergesetzt.',
        right: 'Ich habe den Artikel ins Arabische übersetzt.',
        reasonDe: '„übersetzen“ (= eine Sprache übertragen) ist untrennbar → Partizip II ohne -ge-!',
        reasonAr: 'الفعل übersetzen بمعنى يترجم غير منفصل، لذا يأتي اسم المفعول بدون ge-.',
      },
      {
        wrong: 'Der Fahrer hat den Stau umgefahren (= drum herumgefahren).',
        right: 'Der Fahrer hat den Stau umfahren.',
        reasonDe: '„umFAHREN“ (untrennbar, ohne ge-) = um ein Hindernis herumfahren. „UMgefahren“ bedeutet zerstört/angefahren!',
        reasonAr: 'الفعل umfahren غير المنفصل يعني الالتفاف حول عائق، أما umgefahren المنفصل فيعني الدهس والإسقاط!',
      },
      {
        wrong: 'Er holt die Vokabeln jeden Tag wieder.',
        right: 'Er wiederholt die Vokabeln jeden Tag.',
        reasonDe: '„wiederholen“ im Sinne von „lernen/repetieren“ ist untrennbar.',
        reasonAr: 'الفعل wiederholen بمعنى يراجع أو يكرر غير منفصل.',
      },
    ],
    table: {
      captionDe: 'Doppelpräfixe: Trennbar vs. Untrennbar im direkten Vergleich',
      headers: ['Verb', 'Trennbar (Präfix betont)', 'Untrennbar (Stamm betont)', 'Partizip II'],
      rows: [
        {
          label: 'übersetzen',
          cells: [
            { text: 'ans andere Ufer fahren', badge: 'art-der' },
            { text: 'in eine andere Sprache übertragen' },
            { text: 'übergesetzt / übersetzt' },
          ],
        },
        {
          label: 'umfahren',
          cells: [
            { text: 'anfahren / umstoßen', badge: 'art-die' },
            { text: 'einen Bogen um etwas fahren' },
            { text: 'umgefahren / umfahren' },
          ],
        },
        {
          label: 'durchschauen',
          cells: [
            { text: 'durch ein Fenster blicken', badge: 'art-das' },
            { text: 'einen Trick erkennen' },
            { text: 'durchgeschaut / durchschaut' },
          ],
        },
        {
          label: 'unterstellen',
          cells: [
            { text: 'unter ein Dach stellen', badge: 'art-pl' },
            { text: 'jemandem etwas vorwerfen' },
            { text: 'untergestellt / unterstellt' },
          ],
        },
      ],
    },
    examples: [
      {
        de: 'Die Dolmetscherin <strong>übersetzt</strong> den Vortrag simultan ins Deutsche.',
        ar: 'تترجم المترجمة الفورية المحاضرة بشكل متزامن إلى الألمانية.',
        note: 'untrennbar',
      },
      {
        de: 'Wegen der Baustelle <strong>umfährt</strong> der Bus heute die Innenstadt.',
        ar: 'بسبب أعمال البناء يلتفّ الباص اليوم حول وسط المدينة.',
        note: 'untrennbar (drumherum)',
      },
      {
        de: 'Bei starkem Regen <strong>stellen</strong> wir unsere Fahrräder unter dem Dach <strong>unter</strong>.',
        ar: 'عند المطر الشديد نضع دراجاتنا تحت السقف.',
        note: 'trennbar (wörtlich)',
      },
      {
        de: 'Ich habe deinen Plan sofort <strong>durchschaut</strong>!',
        ar: 'لقد كشفت خطتك على الفور!',
        note: 'untrennbar (übertragen)',
      },
      {
        de: 'Im Sommer <strong>geht</strong> die Sonne erst nach 21 Uhr <strong>unter</strong>.',
        ar: 'في الصيف تغرب الشمس فقط بعد الساعة التاسعة مساءً.',
        note: 'trennbar (untergehen)',
      },
    ],
    clozeExercise: {
      instructionDe: 'Setzen Sie die richtige Präsens-, Perfekt- oder Infinitivform (trennbar vs. untrennbar) ein (15 Aufgaben).',
      instructionAr: 'أكمل بالصيغة الصحيحة للفعل المنفصل أو غير المنفصل.',
      items: [
        { before: '1. Sie hat den gesamten Vertrag ins Deutsche', answer: 'übersetzt', after: '. (übersetzen)', hint: 'untrennbar' },
        { before: '2. Die Fähre', answer: 'setzt', after: 'alle 20 Minuten ans andere Ufer über. (übersetzen)', hint: 'trennbar' },
        { before: '3. Wir haben den Stau geschickt', answer: 'umfahren', after: '. (umfahren = drumherum)', hint: 'untrennbar' },
        { before: '4. Der Wind hat ein Verkehrsschild', answer: 'umgefahren', after: '— nein, ein Lkw hat es umgefahren! (anfahren)', hint: 'trennbar' },
        { before: '5. Bitte', answer: 'wiederholen', after: 'Sie den letzten Satz noch einmal!', hint: 'untrennbar' },
        { before: '6. Er', answer: 'überlegt', after: 'lange, bevor er eine Antwort gibt. (überlegen)', hint: 'untrennbar' },
        { before: '7. Haben Sie das Formular schon', answer: 'unterschrieben', after: '? (unterschreiben)', hint: 'untrennbar' },
        { before: '8. Die Sonne geht heute um 19:45 Uhr', answer: 'unter', after: '. (untergehen)', hint: 'trennbar' },
        { before: '9. Der Arzt hat den Patienten gründlich', answer: 'untersucht', after: '. (untersuchen)', hint: 'untrennbar' },
        { before: '10. Wir müssen den Text noch einmal genau', answer: 'durchlesen', after: '. (trennbar)', hint: 'Infinitiv' },
        { before: '11. Ich habe die E-Mail schon', answer: 'durchgelesen', after: '. (durchlesen)', hint: 'trennbar → -ge-' },
        { before: '12. Sie', answer: 'unterbricht', after: 'ihn mitten im Satz. (unterbrechen)', hint: 'untrennbar' },
        { before: '13. Die Firma', answer: 'übernimmt', after: 'alle Reisekosten. (übernehmen)', hint: 'untrennbar' },
        { before: '14. Der Verein hat das Projekt finanziell', answer: 'unterstützt', after: '. (unterstützen)', hint: 'untrennbar' },
        { before: '15. Vergiss nicht, die Schuhe vor dem Betreten', answer: 'umzuziehen', after: '— bzw. dich umzuziehen! (umziehen)', hint: 'trennbar + zu' },
      ],
    },
    transformExercise: {
      instructionDe: 'Setzen Sie ins Perfekt oder Präsens um und achten Sie auf trennbar vs. untrennbar (10 Aufgaben).',
      instructionAr: 'حوّل إلى الماضي التام أو المضارع مع مراعاة الفعل المنفصل وغير المنفصل.',
      items: [
        { kind: 'umformung', promptDe: 'Ins Perfekt: Er übersetzt den Brief. → Er hat den Brief ...', answer: 'Er hat den Brief übersetzt.', hint: 'untrennbar, ohne ge-' },
        { kind: 'umformung', promptDe: 'Ins Perfekt: Der Bootsführer setzt uns über. → Der Bootsführer hat uns ...', answer: 'Der Bootsführer hat uns übergesetzt.', hint: 'trennbar, mit -ge-' },
        { kind: 'umformung', promptDe: 'Ins Perfekt: Wir umfahren die Baustelle. → Wir haben die Baustelle ...', answer: 'Wir haben die Baustelle umfahren.', hint: 'untrennbar' },
        { kind: 'umformung', promptDe: 'Ins Perfekt: Sie liest die Anleitung durch. → Sie hat die Anleitung ...', answer: 'Sie hat die Anleitung durchgelesen.', hint: 'trennbar' },
        { kind: 'umformung', promptDe: 'Ins Perfekt: Die Direktorin unterschreibt den Vertrag. → Die Direktorin hat den Vertrag ...', answer: 'Die Direktorin hat den Vertrag unterschrieben.', hint: 'untrennbar' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Ich habe die Grammatik gestern wiedergeholt.“', answer: 'Ich habe die Grammatik gestern wiederholt.', hint: 'untrennbar' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Der Chef überlegt sich den Vorschlag nicht über.“', answer: 'Der Chef überlegt sich den Vorschlag nicht.', hint: 'untrennbar' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Das Schiff ist im Sturm untergangen.“', answer: 'Das Schiff ist im Sturm untergegangen.', hint: 'trennbar → untergegangen' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: wir / müssen / das Gesetz / genau / durchsetzen', answer: 'Wir müssen das Gesetz genau durchsetzen.', hint: 'Modalverbklammer' },
        { kind: 'umformung', promptDe: 'Mit „zu“: Es ist wichtig, alle Fehler zu ... (überprüfen)', answer: 'Es ist wichtig, alle Fehler zu überprüfen.', acceptedAnswers: ['zu überprüfen'], hint: 'untrennbar → zu davor' },
      ],
    },
    mcExercise: {
      instructionDe: 'Bestimmen Sie trennbar vs. untrennbar und die passende Bedeutung (5 Aufgaben).',
      items: [
        {
          question: 'Welcher Satz bedeutet, dass der Fahrer einen Bogen um das Hindernis gemacht hat?',
          options: [
            'Er hat das Hindernis umgefahren.',
            'Er hat das Hindernis umfahren.',
            'Er fuhr das Hindernis um.',
            'Er hat das Hindernis geumfahren.',
          ],
          correctIndex: 1,
          explanationDe: 'Untrennbares „umfahren“ (Partizip II: umfahren) bedeutet „drum herumfahren“.',
          explanationAr: 'الفعل غير المنفصل umfahren يعني الالتفاف حول العائق دون الاصطدام به.',
        },
        {
          question: 'Welches Verb bildet das Partizip II MIT „-ge-“?',
          options: ['unterschreiben', 'überraschen', 'durchlesen', 'wiederholen (lernen)'],
          correctIndex: 2,
          explanationDe: '„durchlesen“ ist trennbar → durchgelesen. Die anderen drei sind untrennbar.',
          explanationAr: 'الفعل durchlesen منفصل لذا يأخذ -ge- فتصبح durchgelesen.',
        },
        {
          question: 'Ich versuche, den langen Text bis heute Abend ______.',
          options: ['überzusetzen', 'zu übersetzen', 'übersetzt zu', 'zu überzusetzen'],
          correctIndex: 1,
          explanationDe: 'Bei untrennbaren Verben steht „zu“ immer vor dem gesamten Verb: zu übersetzen.',
          explanationAr: 'مع الأفعال غير المنفصلة تأتي zu دائماً قبل الفعل بالكامل.',
        },
        {
          question: 'Was bedeutet „Er hat seine Lüge sofort durchschaut“?',
          options: [
            'Er hat durch ein Fenster gesehen.',
            'Er hat die Lüge sofort erkannt.',
            'Er hat das Buch fertig gelesen.',
            'Er hat die Straße überquert.',
          ],
          correctIndex: 1,
          explanationDe: 'Untrennbares „durchschauen“ heißt im übertragenen Sinn „eine Absicht/Lüge erkennen“.',
          explanationAr: 'الفعل غير المنفصل durchschauen يعني كشف الحيلة أو الكذبة.',
        },
        {
          question: 'Woran erkennt man im gesprochenen Deutsch, dass ein Doppelpräfix-Verb trennbar ist?',
          options: [
            'Der Verbstamm wird betont.',
            'Das Präfix wird betont.',
            'Das Verb hat immer „sein“ im Perfekt.',
            'Das Verb steht nie im Präteritum.',
          ],
          correctIndex: 1,
          explanationDe: 'Betontes Präfix = trennbar; betonter Stamm = untrennbar.',
          explanationAr: 'إذا وقع النبر الصوتي على البادئة كان الفعل منفصلاً.',
        },
      ],
    },
  },

  // 8. B2: Subjektive Bedeutung der Modalverben
  {
    id: 'b2-subjektive-modalverben',
    level: 'B2',
    category: '1. Verben • Konjugation',
    title: 'Subjektive Bedeutung der Modalverben (Vermutungen & fremde Behauptungen)',
    subtitle: 'müssen, dürfen, können, mögen für Wahrscheinlichkeitsgrade sowie sollen & wollen für Quellenangaben',
    summaryDe:
      'Neben ihrer objektiven Grundbedeutung drücken Modalverben auf B2/C1-Niveau subjektive Einschätzungen aus: wie sicher sich der Sprecher ist (müssen = fast 100 % sicher, dürften = wahrscheinlich, könnten = möglich) oder woher eine Information stammt (sollen = man sagt, wollen = jemand behauptet über sich selbst).',
    summaryAr:
      'بالإضافة إلى معناها الأساسي، تعبّر الأفعال الناقصة في مستوى B2/C1 عن الترجيح والتخمين (müssen شبه مؤكد، dürften محتمل، könnten ممكن) أو نقل أقوال الآخرين (sollen يُقال إنّ، wollen يدّعي عن نفسه).',
    rules: [
      {
        headingDe: '1. Skala der Vermutung (Gegenwart)',
        textDe:
          'Fast sicher (95 %): „Er muss zu Hause sein.“ Wahrscheinlich (75 %): „Er dürfte zu Hause sein.“ (immer Konjunktiv II!). Möglich (50 %): „Er kann/könnte/mag zu Hause sein.“ Unmöglich (0 %): „Er kann nicht zu Hause sein.“',
        textAr:
          'درجات الاحتمال في الحاضر: muss (شبه مؤكد)، dürfte (مرجّح)، kann/könnte (ممكن)، kann nicht (مستحيل).',
      },
      {
        headingDe: '2. Vermutung über die Vergangenheit (Infinitiv Perfekt!)',
        textDe:
          'Für Vermutungen über Vergangenes steht das Modalverb im Präsens/Konjunktiv II + Partizip II + haben/sein: „Er muss den Zug verpasst haben.“ / „Sie dürfte schon angekommen sein.“',
        textAr:
          'للتخمين حول الماضي نستخدم الفعل الناقص + اسم المفعول + haben/sein في النهاية مثل: Er muss den Zug verpasst haben.',
      },
      {
        headingDe: '3. „sollen“ = Hörensagen / fremde Quelle',
        textDe:
          '„sollen“ zeigt an, dass der Sprecher etwas von anderen gehört oder gelesen hat (Gerücht, Medien): „Das neue Restaurant soll ausgezeichnet sein.“ (= Man sagt, dass es ausgezeichnet ist.)',
        textAr:
          'تعبّر sollen عن السماع من الغير أو الإعلام (يُقال إنّ المطعم الجديد ممتاز).',
      },
      {
        headingDe: '4. „wollen“ = zweifelhafte Eigenbehauptung',
        textDe:
          '„wollen“ zeigt an, dass das Subjekt etwas über sich selbst behauptet, der Sprecher aber zweifelt: „Er will in Paris studiert haben.“ (= Er behauptet das, aber ich glaube es nicht ganz.)',
        textAr:
          'تعبّر wollen عن ادّعاء الفاعل أمراً عن نفسه مع شكّ المتكلم في صدقه.',
      },
    ],
    mistakes: [
      {
        wrong: 'Er musste gestern krank gewesen sein. (als Vermutung)',
        right: 'Er muss gestern krank gewesen sein.',
        reasonDe: 'Bei subjektiven Vermutungen über die Vergangenheit bleibt „müssen“ im Präsens (muss + Partizip II + sein/haben).',
        reasonAr: 'في التخمين حول الماضي يبقى الفعل müssen في الحاضر (muss) مع مصدر الماضي في النهاية.',
      },
      {
        wrong: 'Sie darf wahrscheinlich im Büro sein.',
        right: 'Sie dürfte im Büro sein.',
        reasonDe: 'Für Vermutungen verwendet man bei „dürfen“ ausschließlich den Konjunktiv II: dürfte!',
        reasonAr: 'عند التخمين نستخدم صيغة Konjunktiv II فقط من dürfen وهي dürfte.',
      },
      {
        wrong: 'Der Zeuge soll selbst am Tatort gewesen sein (= er behauptet es über sich).',
        right: 'Der Zeuge will den Täter gesehen haben.',
        reasonDe: 'Für Eigenbehauptungen mit Zweifel nutzt man „wollen“, für Gerüchte Dritter „sollen“.',
        reasonAr: 'لادّعاء الشخص عن نفسه نستخدم wollen، ولما يقوله الآخرون نستخدم sollen.',
      },
    ],
    table: {
      captionDe: 'Subjektive Modalverben: Gewissheitsgrade & Quellenangaben',
      headers: ['Modalverb', 'Sicherheitsgrad / Funktion', 'Gegenwart', 'Vergangenheit (Inf. Perf.)'],
      rows: [
        {
          label: 'müssen (Präs.)',
          cells: [
            { text: 'fast 100 % sicher', badge: 'art-das' },
            { text: 'Er muss krank sein.' },
            { text: 'Er muss krank gewesen sein.' },
          ],
        },
        {
          label: 'dürften (Konj. II)',
          cells: [
            { text: 'sehr wahrscheinlich (~75 %)', badge: 'art-der' },
            { text: 'Sie dürfte bald kommen.' },
            { text: 'Sie dürfte angekommen sein.' },
          ],
        },
        {
          label: 'können / könnten',
          cells: [
            { text: 'möglich (~50 %)', badge: 'art-pl' },
            { text: 'Es könnte regnen.' },
            { text: 'Er könnte es vergessen haben.' },
          ],
        },
        {
          label: 'sollen / wollen',
          cells: [
            { text: 'Gerücht / Eigenbehauptung', badge: 'art-die' },
            { text: 'Er soll reich sein. / Er will Arzt sein.' },
            { text: 'Er soll gewonnen haben. / Er will ihn gesehen haben.' },
          ],
        },
      ],
    },
    examples: [
      {
        de: 'Im Büro brennt noch Licht – der Chef <strong>muss</strong> noch dort <strong>sein</strong>.',
        ar: 'ما زال الضوء مشتعلاً في المكتب – لا بد أن المدير ما زال هناك.',
        note: 'fast 100 % sicher',
      },
      {
        de: 'Die Reparatur <strong>dürfte</strong> nicht länger als zwei Tage <strong>dauern</strong>.',
        ar: 'من المرجح ألا يستغرق الإصلاح أكثر من يومين.',
        note: 'dürfte = wahrscheinlich',
      },
      {
        de: 'Amir ist noch nicht da; er <strong>könnte</strong> im Stau <strong>gestanden haben</strong>.',
        ar: 'أمير لم يصل بعد؛ ربما كان عالقاً في الازدحام المروري.',
        note: 'Vermutung Vergangenheit',
      },
      {
        de: 'Der neue Film <strong>soll</strong> sehr beeindruckend <strong>sein</strong>, habe ich gelesen.',
        ar: 'يُقال إن الفيلم الجديد رائع جداً، هذا ما قرأته.',
        note: 'fremde Quelle (sollen)',
      },
      {
        de: 'Der Angeklagte <strong>will</strong> zur Tatzeit geschlafen <strong>haben</strong>.',
        ar: 'يدّعي المتهم أنه كان نائماً وقت وقوع الجريمة.',
        note: 'Eigenbehauptung (wollen)',
      },
    ],
    clozeExercise: {
      instructionDe: 'Ergänzen Sie das passende subjektive Modalverb oder den Infinitiv Perfekt (15 Aufgaben).',
      instructionAr: 'أكمل بالفعل الناقص المناسب للتخمين أو نقل القول.',
      items: [
        { before: '1. Das Licht ist aus und die Tür zu – er', answer: 'muss', after: 'schon gegangen sein. (fast sicher)', hint: '95 % sicher' },
        { before: '2. Die Prüfung', answer: 'dürfte', after: 'für gut vorbereitete Schüler machbar sein. (wahrscheinlich)', hint: 'Konj. II' },
        { before: '3. Diese Nachricht', answer: 'kann', after: 'nicht stimmen – das ist völlig unmöglich!', hint: '0 % sicher' },
        { before: '4. Der neue Sprachkurs', answer: 'soll', after: 'laut vielen Bewertungen hervorragend sein.', hint: 'man sagt' },
        { before: '5. Er', answer: 'will', after: 'früher einmal Profisportler gewesen sein, aber niemand glaubt ihm.', hint: 'Eigenbehauptung' },
        { before: '6. Sie sieht müde aus; sie', answer: 'könnte', after: 'schlecht geschlafen haben. (möglich)', hint: '50 %' },
        { before: '7. Der Zug muss Verspätung gehabt', answer: 'haben', after: '.', hint: 'Infinitiv Perfekt' },
        { before: '8. Die Gäste dürften inzwischen am Bahnhof angekommen', answer: 'sein', after: '.', hint: 'ankommen + sein' },
        { before: '9. Das', answer: 'mag', after: 'zwar stimmen, aber wir brauchen Beweise.', hint: 'Einräumung' },
        { before: '10. Nach Medienberichten', answer: 'soll', after: 'die Firma 200 neue Stellen schaffen.', hint: 'Quelle: Medien' },
        { before: '11. Der Zeuge', answer: 'will', after: 'nichts gehört haben.', hint: 'behauptet über sich' },
        { before: '12. Wo ist mein Schlüssel? Ich', answer: 'muss', after: 'ihn im Auto liegen gelassen haben.', hint: 'sichere Vermutung' },
        { before: '13. Es', answer: 'dürfte', after: 'heute Abend deutlich kälter werden.', hint: 'wahrscheinlich' },
        { before: '14. Das Buch', answer: 'soll', after: 'ein Bestseller gewesen sein.', hint: 'Gerücht' },
        { before: '15. Er kann den Brief unmöglich schon gelesen', answer: 'haben', after: '.', hint: 'Infinitiv Perfekt' },
      ],
    },
    transformExercise: {
      instructionDe: 'Formen Sie Sätze mit subjektiven Modalverben um oder korrigieren Sie Fehler (10 Aufgaben).',
      instructionAr: 'حوّل الجمل باستخدام الأفعال الناقصة الدالة على الترجيح أو نقل القول.',
      items: [
        { kind: 'umformung', promptDe: 'Mit „sollen“: Man sagt, dass der Arzt sehr kompetent ist. → Der Arzt ...', answer: 'Der Arzt soll sehr kompetent sein.', hint: 'sollen + Infinitiv' },
        { kind: 'umformung', promptDe: 'Mit „wollen“: Er behauptet, dass er den Text selbst geschrieben hat. → Er ...', answer: 'Er will den Text selbst geschrieben haben.', hint: 'wollen + Inf. Perf.' },
        { kind: 'umformung', promptDe: 'Mit „müssen“: Ich bin fast sicher, dass sie zu Hause ist. → Sie ...', answer: 'Sie muss zu Hause sein.', hint: 'muss + Infinitiv' },
        { kind: 'umformung', promptDe: 'Mit „dürfte“: Wahrscheinlich hat er den Termin vergessen. → Er ...', answer: 'Er dürfte den Termin vergessen haben.', hint: 'dürfte + Inf. Perf.' },
        { kind: 'umformung', promptDe: 'Mit „könnte“: Vielleicht ist der Bus schon abgefahren. → Der Bus ...', answer: 'Der Bus könnte schon abgefahren sein.', hint: 'abfahren + sein' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Das Projekt darf wahrscheinlich bald fertig sein.“', answer: 'Das Projekt dürfte wahrscheinlich bald fertig sein.', acceptedAnswers: ['Das Projekt dürfte bald fertig sein.'], hint: 'dürfte' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Er muss gestern sehr müde war.“', answer: 'Er muss gestern sehr müde gewesen sein.', hint: 'gewesen sein' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Sie will den Film gestern gesehen hat.“', answer: 'Sie will den Film gestern gesehen haben.', hint: 'Infinitiv haben' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: das Wetter / soll / am Wochenende / besser / werden', answer: 'Das Wetter soll am Wochenende besser werden.', acceptedAnswers: ['Am Wochenende soll das Wetter besser werden.'], hint: 'soll + Infinitiv' },
        { kind: 'umformung', promptDe: 'Mit „kann nicht“: Es ist ausgeschlossen, dass er gelogen hat. → Er ...', answer: 'Er kann nicht gelogen haben.', hint: 'kann nicht + Inf. Perf.' },
      ],
    },
    mcExercise: {
      instructionDe: 'Wählen Sie das richtige subjektive Modalverb im B2/C1-Prüfungsformat (5 Aufgaben).',
      items: [
        {
          question: 'Welcher Satz drückt aus, dass das Subjekt etwas Unglaubwürdiges über SICH SELBST behauptet?',
          options: [
            'Er soll den Preis gewonnen haben.',
            'Er will den Preis gewonnen haben.',
            'Er dürfte den Preis gewonnen haben.',
            'Er muss den Preis gewonnen haben.',
          ],
          correctIndex: 1,
          explanationDe: '„wollen“ signalisiert eine bezweifelte Eigenbehauptung des Subjekts.',
          explanationAr: 'الفعل wollen يعبر عن ادعاء الشخص شيئاً عن نفسه مع شك المتحدث.',
        },
        {
          question: '„Man erzählt sich, die Firma zieht nach München um.“ = Die Firma ______ nach München umziehen.',
          options: ['will', 'soll', 'darf', 'mag'],
          correctIndex: 1,
          explanationDe: 'Für Gerüchte und Berichte Dritter verwendet man „sollen“.',
          explanationAr: 'لنقل الشائعات وما يقال عن الغير نستخدم sollen.',
        },
        {
          question: 'Er ist noch nie zu spät gekommen; heute ______ etwas passiert sein.',
          options: ['muss', 'musste', 'darf', 'will'],
          correctIndex: 0,
          explanationDe: 'Hohe Sicherheit in der Vergangenheit: muss + Partizip II + sein.',
          explanationAr: 'للتخمين شبه المؤكد حول الماضي نستخدم muss مع مصدر الماضي.',
        },
        {
          question: 'Welche Form von „dürfen“ drückt eine wahrscheinliche Vermutung aus?',
          options: ['darf', 'durfte', 'dürfte', 'gedurft'],
          correctIndex: 2,
          explanationDe: 'Nur der Konjunktiv II „dürfte“ hat die subjektive Bedeutung „wahrscheinlich“.',
          explanationAr: 'فقط صيغة dürfte (Konjunktiv II) تفيد الترجيح.',
        },
        {
          question: 'Welcher Infinitiv Perfekt ist korrekt?',
          options: [
            'Sie dürfte den Brief bekommen ist.',
            'Sie dürfte den Brief bekommen hat.',
            'Sie dürfte den Brief bekommen haben.',
            'Sie dürfte den Brief bekam haben.',
          ],
          correctIndex: 2,
          explanationDe: 'Infinitiv Perfekt = Partizip II + Infinitiv „haben“ (bekommen haben).',
          explanationAr: 'مصدر الماضي يتكوّن من اسم المفعول + المصدر haben في النهاية.',
        },
      ],
    },
  },

  // 9. C1: Erweiterte Partizipialattribute
  {
    id: 'c1-erweiterte-partizipialattribute',
    level: 'C1',
    category: '17. C1 • Wissenschafts- & Fachsprache',
    title: 'Erweiterte Partizipialattribute (Linksattribute in Fachtexten)',
    subtitle: 'Kompakte Relativsatz-Kompression mit Partizip I (aktiv/gleichzeitig) & Partizip II (passiv/abgeschlossen)',
    summaryDe:
      'In Zeitungen, Verträgen und wissenschaftlichen C1-Texten werden Relativsätze häufig als erweiterte Partizipialattribute links vor das Nomen gezogen: „der seit Wochen stark steigende Energiepreis“ (= der Energiepreis, der seit Wochen stark steigt). Entscheidend ist die Wahl zwischen Partizip I (aktiv) und Partizip II (passiv/abgeschlossen) sowie die korrekte Adjektivendung.',
    summaryAr:
      'في النصوص الصحفية والعلمية لمستوى C1 تُختصر جمل الصلة وتُوضع كصفات مطوّلة قبل الاسم: يُستخدم Partizip I للمعنى المعلوم المتزامن، وPartizip II للمعنى المجهول أو المكتمل، مع إضافة نهاية الصفة المناسبة للإعراب.',
    rules: [
      {
        headingDe: '1. Klammerprinzip: Artikel + Erweiterungen + Partizip + Endung + Nomen',
        textDe:
          'Alle Angaben aus dem Relativsatz stehen zwischen Artikel und Partizip. Das Partizip steht unmittelbar vor dem Nomen und wird genau wie ein Adjektiv dekliniert: „die [gestern im Parlament verabschiedete] Reform“.',
        textAr:
          'تُوضع جميع تفاصيل جملة الصلة بين الأداة واسم الفاعل/المفعول، ويُصرّف اسم الفاعل/المفعول تماماً كالصفة قبل الاسم مباشرة.',
      },
      {
        headingDe: '2. Partizip I (Infinitiv + -d + Endung) = Aktiv & gleichzeitig',
        textDe:
          'Aktivische Relativsätze im Präsens werden mit Partizip I verkürzt: „Patienten, die lange warten“ → „die lange wartenden Patienten“. Reflexive Verben behalten „sich“: „die sich rasch verändernde Arbeitswelt“.',
        textAr:
          'جملة الصلة المبنية للمعلوم في الحاضر تتحوّل إلى Partizip I (المصدر + d + نهاية الصفة).',
      },
      {
        headingDe: '3. Partizip II (+ Endung) = Passiv oder abgeschlossen (mit „sein“)',
        textDe:
          'Passiv-Relativsätze werden mit Partizip II verkürzt: „eine Studie, die weltweit beachtet wird/wurde“ → „eine weltweit beachtete Studie“. Auch intransitive Verben mit „sein“ nutzen Partizip II: „der gestern angekommene Zug“.',
        textAr:
          'جملة الصلة المبنية للمجهول أو المكتملة مع sein تتحوّل إلى Partizip II مع نهاية الصفة المناسبة.',
      },
      {
        headingDe: '4. Gerundiv (zu + Partizip I) = Passiv + müssen/können',
        textDe:
          'Auf C1-Niveau ersetzt „zu + Partizip I“ ein Passiv mit Modalverb: „ein Problem, das gelöst werden muss/kann“ → „ein zu lösendes Problem“ (die noch zu bearbeitenden Anträge).',
        textAr:
          'في مستوى C1 يُستخدم التركيب zu + Partizip I للتعبير عن المبني للمجهول مع الوجوب أو الإمكانية مثل ein zu lösendes Problem (مشكلة يجب حلها).',
      },
    ],
    mistakes: [
      {
        wrong: 'Der gestern in Berlin geschreibende Bericht war lang.',
        right: 'Der gestern in Berlin geschriebene Bericht war lang.',
        reasonDe: 'Der Bericht wurde geschrieben (Passiv) → Partizip II (geschriebene), nicht Partizip I!',
        reasonAr: 'التقرير «كُتب» (مبني للمجهول)، لذا نستخدم Partizip II (geschriebene) وليس Partizip I.',
      },
      {
        wrong: 'Die seit Jahren lebte Familie in Köln zieht um.',
        right: 'Die seit Jahren in Köln lebende Familie zieht um.',
        reasonDe: 'Die Familie lebt aktiv dort → Partizip I (lebende), und die Ortsangabe steht VOR dem Partizip.',
        reasonAr: 'العائلة تسكن هناك بشكل فاعل (معلوم) فتأخذ Partizip I، وتوضع عبارة المكان قبلها.',
      },
      {
        wrong: 'Ein zu gelöstes Problem bleibt schwierig.',
        right: 'Ein zu lösendes Problem bleibt schwierig.',
        reasonDe: 'Das Gerundiv wird immer mit „zu + Partizip I“ gebildet, niemals mit Partizip II.',
        reasonAr: 'صيغة الوجوب (Gerundiv) تُبنى دائماً من zu + Partizip I وليس Partizip II.',
      },
    ],
    table: {
      captionDe: 'Umwandlung: Relativsatz → Erweitertes Partizipialattribut (C1)',
      headers: ['Typ', 'Relativsatz', 'Erweitertes Linksattribut', 'Funktion'],
      rows: [
        {
          label: 'Partizip I',
          cells: [
            { text: 'der Zug, der pünktlich abfährt', badge: 'art-der' },
            { text: 'der pünktlich abfahrende Zug' },
            { text: 'Aktiv / gleichzeitig' },
          ],
        },
        {
          label: 'Partizip II (Passiv)',
          cells: [
            { text: 'die Daten, die genau geprüft wurden', badge: 'art-pl' },
            { text: 'die genau geprüften Daten' },
            { text: 'Passiv / Resultat' },
          ],
        },
        {
          label: 'Partizip II (sein)',
          cells: [
            { text: 'das Schiff, das gestern gesunken ist', badge: 'art-das' },
            { text: 'das gestern gesunkene Schiff' },
            { text: 'Aktiv / abgeschlossen' },
          ],
        },
        {
          label: 'Gerundiv (zu + P I)',
          cells: [
            { text: 'eine Frage, die geklärt werden muss', badge: 'art-die' },
            { text: 'eine zu klärende Frage' },
            { text: 'Passiv + müssen/können' },
          ],
        },
      ],
    },
    examples: [
      {
        de: 'Die <strong>seit Monaten stark steigenden</strong> Mietpreise belasten viele Haushalte.',
        ar: 'تثقل أسعار الإيجار المرتفعة بشدة منذ أشهر كاهل العديد من الأسر.',
        note: 'Partizip I (aktiv)',
      },
      {
        de: 'Die <strong>vom Ministerium veröffentlichte</strong> Studie zeigt deutliche Fortschritte.',
        ar: 'تُظهر الدراسة المنشورة من قِبل الوزارة تقدماً واضحاً.',
        note: 'Partizip II (passiv)',
      },
      {
        de: 'Die <strong>sich rasant entwickelnde</strong> Künstliche Intelligenz verändert ganze Branchen.',
        ar: 'يغيّر الذكاء الاصطناعي المتطور بسرعة فائقة قطاعات كاملة.',
        note: 'reflexives Partizip I',
      },
      {
        de: 'Wir diskutierten über die <strong>bis Freitag zu erledigenden</strong> Aufgaben.',
        ar: 'ناقشنا المهام الواجب إنجازها حتى يوم الجمعة.',
        note: 'Gerundiv (zu + P I)',
      },
      {
        de: 'Der <strong>gestern Abend aus Kairo eingetroffene</strong> Gast wurde herzlich begrüßt.',
        ar: 'تم الترحيب بحرارة بالضيف الواصل مساء أمس من القاهرة.',
        note: 'Partizip II (sein-Verb)',
      },
    ],
    clozeExercise: {
      instructionDe: 'Bilden Sie das passende Partizip I, Partizip II oder Gerundiv mit korrekter Adjektivendung (15 Aufgaben).',
      instructionAr: 'كوّن الصيغة الصحيحة من Partizip I أو Partizip II أو Gerundiv مع النهاية الإعرابية المناسبة.',
      items: [
        { before: '1. Der laut', answer: 'bellende', after: 'Hund weckte die Nachbarn. (bellen)', hint: 'P I, Nom. mask.' },
        { before: '2. Die gestern', answer: 'unterschriebenen', after: 'Verträge liegen im Archiv. (unterschreiben)', hint: 'P II, Plural' },
        { before: '3. Das seit Wochen', answer: 'diskutierte', after: 'Gesetz wurde verabschiedet. (diskutieren)', hint: 'P II, Nom. neutr.' },
        { before: '4. Die weltweit', answer: 'wachsende', after: 'Nachfrage schafft neue Jobs. (wachsen)', hint: 'P I, Nom. fem.' },
        { before: '5. Ein kaum zu', answer: 'lösendes', after: 'Problem beschäftigte das Team. (lösen)', hint: 'Gerundiv, neutr.' },
        { before: '6. Die vor Kurzem', answer: 'eröffnete', after: 'Ausstellung zieht viele Besucher an. (eröffnen)', hint: 'P II, fem.' },
        { before: '7. Der aus dem Ausland', answer: 'kommende', after: 'Bewerber spricht vier Sprachen. (kommen)', hint: 'P I, mask.' },
        { before: '8. Die vom Gericht', answer: 'getroffene', after: 'Entscheidung ist endgültig. (treffen)', hint: 'P II, fem.' },
        { before: '9. Wir suchen nach einer schnell zu', answer: 'realisierenden', after: 'Lösung. (realisieren)', hint: 'Gerundiv, Dat. fem.' },
        { before: '10. Die im vergangenen Jahr', answer: 'gestiegenen', after: 'Kosten sorgen für Kritik. (steigen)', hint: 'P II (sein), Pl.' },
        { before: '11. Der sich stetig', answer: 'wandelnde', after: 'Arbeitsmarkt verlangt Flexibilität. (wandeln)', hint: 'P I, mask.' },
        { before: '12. Ein sorgfältig', answer: 'vorbereiteter', after: 'Vortrag überzeugt das Publikum. (vorbereiten)', hint: 'P II, unbest. mask.' },
        { before: '13. Die noch zu', answer: 'prüfenden', after: 'Unterlagen liegen auf dem Tisch. (prüfen)', hint: 'Gerundiv, Plural' },
        { before: '14. Das in München', answer: 'entwickelte', after: 'Verfahren spart viel Energie. (entwickeln)', hint: 'P II, neutr.' },
        { before: '15. Die seit Jahren erfolgreich', answer: 'arbeitende', after: 'Forscherin erhielt einen Preis. (arbeiten)', hint: 'P I, fem.' },
      ],
    },
    transformExercise: {
      instructionDe: 'Formen Sie Relativsätze in erweiterte Partizipialattribute um (und umgekehrt) (10 Aufgaben).',
      instructionAr: 'حوّل جمل الصلة إلى صفات مطوّلة والعكس.',
      items: [
        { kind: 'umformung', promptDe: 'In ein Partizipialattribut: der Artikel, der gestern veröffentlicht wurde → ...', answer: 'der gestern veröffentlichte Artikel', hint: 'P II' },
        { kind: 'umformung', promptDe: 'In ein Partizipialattribut: die Preise, die ständig steigen → ...', answer: 'die ständig steigenden Preise', hint: 'P I, Plural' },
        { kind: 'umformung', promptDe: 'In ein Gerundiv: ein Fehler, der vermieden werden muss → ...', answer: 'ein zu vermeidender Fehler', hint: 'zu + P I + -er' },
        { kind: 'umformung', promptDe: 'In ein Partizipialattribut: der Zug, der um 8 Uhr abgefahren ist → ...', answer: 'der um 8 Uhr abgefahrene Zug', hint: 'P II (sein)' },
        { kind: 'umformung', promptDe: 'In einen Relativsatz auflösen: die vom Arzt empfohlene Therapie → die Therapie, ...', answer: 'die Therapie, die vom Arzt empfohlen wurde', acceptedAnswers: ['die Therapie, die vom Arzt empfohlen wird'], hint: 'Passiv' },
        { kind: 'umformung', promptDe: 'In einen Relativsatz auflösen: ein leicht zu bedienendes Gerät → ein Gerät, ...', answer: 'ein Gerät, das leicht bedient werden kann', hint: 'Passiv + können' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Der in Hamburg gebaute gestern Bahnhof ist modern.“', answer: 'Der gestern in Hamburg gebaute Bahnhof ist modern.', hint: 'Partizip direkt vor Nomen' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Die zu beantworteten Fragen stehen auf Seite 3.“', answer: 'Die zu beantwortenden Fragen stehen auf Seite 3.', hint: 'Gerundiv = zu + P I' },
        { kind: 'satzbau', promptDe: 'Ordnen Sie: die / von vielen Experten / gelobte / Studie / erscheint / heute', answer: 'Die von vielen Experten gelobte Studie erscheint heute.', hint: 'Linksattribut + Verb Pos. 2' },
        { kind: 'umformung', promptDe: 'In ein Partizipialattribut: eine Sprache, die sich schnell verändert → ...', answer: 'eine sich schnell verändernde Sprache', hint: 'reflexives P I' },
      ],
    },
    mcExercise: {
      instructionDe: 'Prüfen Sie Ihr C1-Verständnis von Partizipialattributen und Gerundiven (5 Aufgaben).',
      items: [
        {
          question: 'Welche Umformung entspricht „die Studierenden, die aus dem Ausland kommen“?',
          options: [
            'die aus dem Ausland gekommenen Studierenden',
            'die aus dem Ausland kommenden Studierenden',
            'die kommenden aus dem Ausland Studierenden',
            'die zu kommenden Studierenden aus dem Ausland',
          ],
          correctIndex: 1,
          explanationDe: 'Aktiv im Präsens → Partizip I (kommenden), Erweiterung steht zwischen Artikel und Partizip.',
          explanationAr: 'للمبني للمعلوم في الحاضر نستخدم Partizip I وتُوضع الإضافة بين الأداة واسم الفاعل.',
        },
        {
          question: 'Was bedeutet „ein nicht zu unterschätzendes Risiko“?',
          options: [
            'ein Risiko, das bereits unterschätzt wurde',
            'ein Risiko, das man nicht unterschätzen darf/sollte',
            'ein Risiko, das niemanden interessiert',
            'ein Risiko, das nicht existiert',
          ],
          correctIndex: 1,
          explanationDe: '„nicht zu + Partizip I“ (Gerundiv) drückt aus, dass etwas nicht getan werden darf/kann.',
          explanationAr: 'التركيب nicht zu + Partizip I يعني خطراً لا يجوز الاستهانة به.',
        },
        {
          question: 'Welches Attribut ist korrekt für „ein Vertrag, der von beiden Parteien akzeptiert wurde“?',
          options: [
            'ein von beiden Parteien akzeptierender Vertrag',
            'ein von beiden Parteien akzeptierter Vertrag',
            'ein akzeptierter von beiden Parteien Vertrag',
            'ein zu akzeptierender Vertrag von beiden Parteien',
          ],
          correctIndex: 1,
          explanationDe: 'Passiv → Partizip II (akzeptierter) direkt vor dem Nomen „Vertrag“.',
          explanationAr: 'للمبني للمجهول نستخدم Partizip II مباشرةً قبل الاسم.',
        },
        {
          question: 'Bei welchem Verb im Perfekt mit „sein“ darf man das Partizip II aktivisch als Attribut nutzen?',
          options: ['schlafen (geschlafen)', 'arbeiten (gearbeitet)', 'ankommen (angekommen)', 'lernen (gelernt)'],
          correctIndex: 2,
          explanationDe: 'Intransitive Verben der Zustands-/Ortsveränderung mit „sein“ bilden aktive Partizip-II-Attribute (der angekommene Gast).',
          explanationAr: 'الأفعال اللازمة التي تأخذ sein في الماضي التام يمكن استخدام Partizip II منها كصفة للفاعل.',
        },
        {
          question: 'Welche Deklinationsendung braucht: „Wir danken dem unermüdlich arbeitend___ Team.“',
          options: ['-e', '-es', '-en', '-em'],
          correctIndex: 2,
          explanationDe: 'Nach dem bestimmten Artikel im Dativ Neutrum („dem“) erhält das Partizip die schwache Endung -en.',
          explanationAr: 'بعد أداة التعريف dem في حالة الجر تأخذ الصفة/اسم الفاعل النهاية -en.',
        },
      ],
    },
  },

  // 10. C1: Nominalisierung & Verbalisierung komplexer Nebensätze
  {
    id: 'c1-nominalisierung-verbalisierung',
    level: 'C1',
    category: '17. C1 • Wissenschafts- & Fachsprache',
    title: 'Nominalisierung & Verbalisierung komplexer Nebensätze',
    subtitle: 'Stilwechsel zwischen Verbalstil (Nebensatz) und Nominalstil (Präposition + Nomen) für DSH, TestDaF & C1',
    summaryDe:
      'Auf C1-Niveau (TestDaF, DSH, telc C1 Hochschule) müssen Lernende komplexe Nebensätze präzise in kompakte Nominalgruppen umwandeln (Nominalisierung) und umgekehrt dichte Fachtexte in flüssige Nebensätze auflösen (Verbalisierung). Jede Nebensatz-Konjunktion hat feste präpositionale Entsprechungen.',
    summaryAr:
      'في مستوى C1 (مثل TestDaF وDSH وtelc C1) يُعد التحويل بين الأسلوب الفعلي (الجمل الجانبية) والأسلوب الاسمي (حرف جر + اسم) مهارة جوهرية؛ حيث يقابل كل رابط نحوي حرف جر محدد.',
    rules: [
      {
        headingDe: '1. Kausal & Konzessiv: weil/da → wegen/aufgrund · obwohl → trotz',
        textDe:
          '„Weil es stark regnet“ → „Wegen des starken Regens / Aufgrund des starken Regens“ (Genitiv!). „Obwohl die Kosten hoch sind“ → „Trotz der hohen Kosten“ (Genitiv!).',
        textAr:
          'الجملة السببية (weil/da) تتحوّل إلى wegen/aufgrund + Genitiv، وجملة التناقض (obwohl) تتحوّل إلى trotz + Genitiv.',
      },
      {
        headingDe: '2. Temporal: während → während · bevor → vor · nachdem → nach · sobald → bei',
        textDe:
          '„Nachdem er das Studium abgeschlossen hatte“ → „Nach Abschluss des Studiums“. „Bevor die Sitzung beginnt“ → „Vor Beginn der Sitzung“. „Während man lernt“ → „Während des Lernens“.',
        textAr:
          'تتحوّل nachdem إلى nach، وbevor إلى vor، وwährend إلى während + Genitiv، وsobald/wenn إلى bei + Dativ.',
      },
      {
        headingDe: '3. Final, Konditional & Modal: damit → zur/für · wenn → bei · indem → durch',
        textDe:
          '„Damit die Umwelt geschützt wird“ → „Zum Schutz der Umwelt“. „Wenn ein Notfall eintritt“ → „Bei Eintritt eines Notfalls / Im Notfall“. „Indem man regelmäßig übt“ → „Durch regelmäßiges Üben“.',
        textAr:
          'جملة الغاية (damit) تتحوّل إلى zu/zwecks، والشرط (wenn) إلى bei/im Falle، والوسيلة (indem) إلى durch.',
      },
      {
        headingDe: '4. Genitiv-Kette bei der Nominalisierung vermeiden & sauber verbalisieren',
        textDe:
          'Das Subjekt oder Akkusativobjekt des Nebensatzes wird oft zum Genitivattribut: „weil die Firma Stellen abbaut“ → „wegen des Abbaus von Stellen durch die Firma“. Bei der Verbalisierung wandelt man das Nomen wieder in ein konjugiertes Verb zurück.',
        textAr:
          'يتحوّل المفعول أو الفاعل إلى مضاف إليه (Genitiv)، وعند التحويل العكسي نُعيد الاسم إلى فعل مصرف في جملة جانبية واضحة.',
      },
    ],
    mistakes: [
      {
        wrong: 'Trotz der Regen gingen wir spazieren.',
        right: 'Trotz des Regens gingen wir spazieren.',
        reasonDe: '„trotz“ verlangt in der Schriftsprache den Genitiv (des Regens).',
        reasonAr: 'حرف الجر trotz يتطلب حالة المضاف إليه (Genitiv) في اللغة المكتوبة.',
      },
      {
        wrong: 'Wegen weil die Preise steigen, sparen viele Menschen.',
        right: 'Wegen der steigenden Preise sparen viele Menschen. / Weil die Preise steigen, sparen viele Menschen.',
        reasonDe: 'Man darf Präposition (Nominalstil) und Konjunktion (Verbalstil) niemals vermischen!',
        reasonAr: 'لا يجوز أبداً الخلط بين حرف الجر (الأسلوب الاسمي) والرابط النحوي (الأسلوب الفعلي) في نفس العبارة.',
      },
      {
        wrong: 'Durch die Entwicklung der Technik verändert sich Arbeit, sodass ... (ohne Artikel/Kasus)',
        right: 'Durch die Entwicklung der Technik verändert sich die Arbeit.',
        reasonDe: 'Nach „durch“ steht immer Akkusativ, gefolgt vom Genitivattribut („der Technik“).',
        reasonAr: 'بعد durch تأتي حالة النصب (Akkusativ)، ويتبعها المضاف إليه (Genitiv).',
      },
    ],
    table: {
      captionDe: 'Entsprechungen: Verbalstil (Nebensatz) ↔ Nominalstil (Präposition + Kasus)',
      headers: ['Bedeutung', 'Verbal (Nebensatz)', 'Nominal (Präposition + Kasus)', 'Beispiel (Nominal)'],
      rows: [
        {
          label: 'Kausal (Grund)',
          cells: [
            { text: 'weil / da', badge: 'art-der' },
            { text: 'wegen / aufgrund (+ Gen.)' },
            { text: 'aufgrund des hohen Verkehrsaufkommens' },
          ],
        },
        {
          label: 'Konzessiv',
          cells: [
            { text: 'obwohl / obgleich', badge: 'art-die' },
            { text: 'trotz / ungeachtet (+ Gen.)' },
            { text: 'trotz intensiver Vorbereitung' },
          ],
        },
        {
          label: 'Final (Ziel)',
          cells: [
            { text: 'damit / um ... zu', badge: 'art-das' },
            { text: 'zu (+ Dat.) / zwecks (+ Gen.)' },
            { text: 'zur Verbesserung der Lebensqualität' },
          ],
        },
        {
          label: 'Modal / Konditional',
          cells: [
            { text: 'indem / wenn / falls', badge: 'art-pl' },
            { text: 'durch (+ Akk.) / bei (+ Dat.)' },
            { text: 'durch gezielte Förderung / bei Bedarf' },
          ],
        },
      ],
    },
    examples: [
      {
        de: '<strong>Aufgrund der steigenden Nachfrage</strong> erweitert das Unternehmen seine Produktion.',
        ar: 'بسبب الطلب المتزايد توسّع الشركة إنتاجها.',
        note: 'kausal (= weil die Nachfrage steigt)',
      },
      {
        de: '<strong>Trotz strenger Kontrollen</strong> kam es zu Verzögerungen am Flughafen.',
        ar: 'على الرغم من التفتيش الصارم حدثت تأخيرات في المطار.',
        note: 'konzessiv (= obwohl streng kontrolliert wurde)',
      },
      {
        de: '<strong>Nach Abschluss seines Studiums</strong> zog er für ein Forschungsprojekt nach Heidelberg.',
        ar: 'بعد إنهاء دراسته انتقل إلى هايدلبرغ من أجل مشروع بحثي.',
        note: 'temporal (= nachdem er sein Studium abgeschlossen hatte)',
      },
      {
        de: '<strong>Zur Vermeidung von Missverständnissen</strong> wurden alle Punkte schriftlich festgehalten.',
        ar: 'لتجنّب سوء الفهم تم تدوين جميع النقاط كتابياً.',
        note: 'final (= damit Missverständnisse vermieden werden)',
      },
      {
        de: '<strong>Durch den Ausbau erneuerbarer Energien</strong> lassen sich Emissionen senken.',
        ar: 'من خلال توسيع الطاقات المتجددة يمكن خفض الانبعاثات.',
        note: 'modal (= indem man erneuerbare Energien ausbaut)',
      },
    ],
    clozeExercise: {
      instructionDe: 'Ergänzen Sie die passende Präposition oder Konjunktion für den Stilwechsel (15 Aufgaben).',
      instructionAr: 'أكمل بحرف الجر أو الرابط المناسب للتحويل بين الأسلوب الاسمي والفعلي.',
      items: [
        { before: '1.', answer: 'Wegen', after: 'des starken Sturms wurden alle Flüge gestrichen. (= weil es stürmte)', hint: 'kausal + Gen.' },
        { before: '2.', answer: 'Trotz', after: 'seiner Müdigkeit arbeitete er das Projekt zu Ende. (= obwohl)', hint: 'konzessiv + Gen.' },
        { before: '3.', answer: 'Vor', after: 'Beginn der Prüfung müssen alle Handys abgegeben werden. (= bevor)', hint: 'temporal' },
        { before: '4.', answer: 'Nach', after: 'Beendigung der Ausbildung fand sie sofort eine Stelle. (= nachdem)', hint: 'temporal' },
        { before: '5.', answer: 'Durch', after: 'regelmäßiges Training verbessert sich die Ausdauer. (= indem)', hint: 'modal + Akk.' },
        { before: '6.', answer: 'Zur', after: 'Förderung junger Talente vergibt die Stiftung Stipendien. (= um zu)', hint: 'final (zu+der)' },
        { before: '7.', answer: 'Bei', after: 'Rückfragen wenden Sie sich bitte an das Sekretariat. (= wenn)', hint: 'konditional' },
        { before: '8.', answer: 'Während', after: 'des gesamten Vortrags blieb das Publikum still. (= während)', hint: 'temporal + Gen.' },
        { before: '9.', answer: 'Aufgrund', after: 'technischer Probleme startet das System später. (= da)', hint: 'kausal + Gen.' },
        { before: '10.', answer: 'Im', after: 'Falle einer Absage informieren wir Sie rechtzeitig. (= falls)', hint: 'konditional' },
        { before: '11.', answer: 'Obwohl', after: 'die Finanzierung unsicher war, startete das Projekt. (= trotz)', hint: 'verbal konzessiv' },
        { before: '12.', answer: 'Indem', after: 'man Strom spart, schützt man das Klima. (= durch)', hint: 'verbal modal' },
        { before: '13.', answer: 'Zwecks', after: 'besserer Übersicht wurde eine Tabelle erstellt. (= damit)', hint: 'final C1 + Gen.' },
        { before: '14.', answer: 'Ohne', after: 'ausreichende Vorbereitung ist die C1-Prüfung schwer. (= ohne dass)', hint: 'modal negativ' },
        { before: '15.', answer: 'Mangels', after: 'eindeutiger Beweise wurde das Verfahren eingestellt. (= weil Beweise fehlten)', hint: 'kausal C1 + Gen.' },
      ],
    },
    transformExercise: {
      instructionDe: 'Nominalisieren Sie Nebensätze oder verbalisieren Sie Nominalgruppen (10 Aufgaben).',
      instructionAr: 'حوّل الجمل الجانبية إلى أسلوب اسمي أو العكس.',
      items: [
        { kind: 'umformung', promptDe: 'Nominalisieren Sie: Weil das Wetter schlecht ist, bleiben wir zu Hause. → Wegen ...', answer: 'Wegen des schlechten Wetters bleiben wir zu Hause.', hint: 'wegen + Genitiv' },
        { kind: 'umformung', promptDe: 'Nominalisieren Sie: Obwohl er wenig Zeit hat, hilft er uns. → Trotz ...', answer: 'Trotz seiner wenigen Zeit hilft er uns.', acceptedAnswers: ['Trotz der wenigen Zeit hilft er uns.', 'Trotz wenig Zeit hilft er uns.'], hint: 'trotz + Genitiv' },
        { kind: 'umformung', promptDe: 'Nominalisieren Sie: Bevor der Kurs beginnt, machen wir einen Einstufungstest. → Vor ...', answer: 'Vor Beginn des Kurses machen wir einen Einstufungstest.', acceptedAnswers: ['Vor Kursbeginn machen wir einen Einstufungstest.'], hint: 'Vor Beginn + Gen.' },
        { kind: 'umformung', promptDe: 'Nominalisieren Sie: Indem man viel liest, erweitert man den Wortschatz. → Durch ...', answer: 'Durch vieles Lesen erweitert man den Wortschatz.', acceptedAnswers: ['Durch viel Lesen erweitert man den Wortschatz.'], hint: 'Durch + Akk.' },
        { kind: 'umformung', promptDe: 'Nominalisieren Sie: Damit die Kosten sinken, spart die Firma Energie. → Zur ...', answer: 'Zur Senkung der Kosten spart die Firma Energie.', hint: 'Zur Senkung + Gen.' },
        { kind: 'umformung', promptDe: 'Verbalisieren Sie: Nach seiner Ankunft in Berlin suchte er eine Wohnung. → Nachdem ...', answer: 'Nachdem er in Berlin angekommen war, suchte er eine Wohnung.', hint: 'Plusquamperfekt' },
        { kind: 'umformung', promptDe: 'Verbalisieren Sie: Bei Regen findet das Fest im Saal statt. → Wenn ...', answer: 'Wenn es regnet, findet das Fest im Saal statt.', hint: 'Konditionalsatz' },
        { kind: 'umformung', promptDe: 'Verbalisieren Sie: Trotz des hohen Preises kaufte sie das Buch. → Obwohl ...', answer: 'Obwohl der Preis hoch war, kaufte sie das Buch.', acceptedAnswers: ['Obwohl der Preis hoch ist, kaufte sie das Buch.'], hint: 'Konzessivsatz' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Aufgrund weil die Daten fehlen, warten wir.“', answer: 'Aufgrund der fehlenden Daten warten wir.', acceptedAnswers: ['Weil die Daten fehlen, warten wir.'], hint: 'nicht mischen!' },
        { kind: 'fehlerkorrektur', promptDe: 'Korrigieren Sie: „Trotz dem starken Verkehr kamen wir pünktlich.“ (C1-Schriftsprache)', answer: 'Trotz des starken Verkehrs kamen wir pünktlich.', hint: 'Genitiv' },
      ],
    },
    mcExercise: {
      instructionDe: 'Wählen Sie die stilistisch und grammatisch korrekte C1-Entsprechung (5 Aufgaben).',
      items: [
        {
          question: 'Welche Präposition ersetzt den Nebensatz „obwohl es heftige Kritik gab“?',
          options: ['wegen heftiger Kritik', 'trotz heftiger Kritik', 'durch heftige Kritik', 'zur heftigen Kritik'],
          correctIndex: 1,
          explanationDe: 'Konzessive Nebensätze mit „obwohl“ entsprechen im Nominalstil „trotz + Genitiv“.',
          explanationAr: 'تقابل الجملة التناقضية بـ obwohl حرف الجر trotz في الأسلوب الاسمي.',
        },
        {
          question: 'Welche Verbalisierung entspricht „Bei Auftreten von Nebenwirkungen informieren Sie Ihren Arzt“?',
          options: [
            'Obwohl Nebenwirkungen auftreten, informieren Sie Ihren Arzt.',
            'Wenn Nebenwirkungen auftreten, informieren Sie Ihren Arzt.',
            'Damit Nebenwirkungen auftreten, informieren Sie Ihren Arzt.',
            'Bevor Nebenwirkungen auftreten, informieren Sie Ihren Arzt.',
          ],
          correctIndex: 1,
          explanationDe: '„bei + Nomen“ drückt hier eine Bedingung aus (konditional → wenn/falls).',
          explanationAr: 'حرف الجر bei هنا يفيد الشرط ويقابله wenn أو falls.',
        },
        {
          question: '„Durch gezielte Maßnahmen konnte der Verbrauch gesenkt werden.“ Welche Konjunktion passt zur Verbalisierung?',
          options: ['indem', 'obwohl', 'seitdem', 'während'],
          correctIndex: 0,
          explanationDe: '„durch + Nomen“ ist modal/instrumental und entspricht einem Nebensatz mit „indem“.',
          explanationAr: 'حرف الجر durch الدال على الوسيلة يقابله الرابط indem.',
        },
        {
          question: 'Welcher Kasus folgt auf „aufgrund“, „trotz“, „während“ und „mangels“ in der C1-Schriftsprache?',
          options: ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
          correctIndex: 3,
          explanationDe: 'Alle vier gehören zu den zentralen Genitivpräpositionen der gehobenen Schriftsprache.',
          explanationAr: 'جميع هذه الحروف الأربعة تأخذ حالة المضاف إليه (Genitiv) في اللغة الفصيحة.',
        },
        {
          question: 'Welche Nominalisierung entspricht „damit die Sicherheit erhöht wird“?',
          options: [
            'wegen Erhöhung der Sicherheit',
            'zur Erhöhung der Sicherheit',
            'trotz Erhöhung der Sicherheit',
            'vor Erhöhung der Sicherheit',
          ],
          correctIndex: 1,
          explanationDe: 'Finale Nebensätze (damit / um ... zu) werden mit „zu + Dativ“ nominalisiert.',
          explanationAr: 'جملة الغاية (damit) تتحوّل في الأسلوب الاسمي إلى zur + اسم.',
        },
      ],
    },
  },
];

/**
 * 5th Table in Tab 2: Nomen-Verb-Verbindungen / Funktionsverbgefüge (B1–C1)
 */
export const FUNKTIONSVERBGEFUEGE_VERB_LIST: VerbListTable = {
  title: 'Nomen-Verb-Verbindungen / Funktionsverbgefüge (B1–C1)',
  desc: 'Feste Nomen-Verb-Verbindungen für telc B2, Goethe B2/C1, TestDaF & Berufssprache',
  levelBadge: 'B1–C1',
  headers: ['Nomen-Verb-Verbindung', 'Bedeutung (Verb)', 'Kasus / Präp.', 'Beispielsatz', 'Arabisch'],
  rows: [
    ['eine Entscheidung treffen', 'entscheiden', 'Akkusativ', 'Wir müssen heute eine Entscheidung treffen.', 'يتخذ قراراً'],
    ['zur Verfügung stellen', 'anbieten / bereitstellen', 'Dat. (jdm.) + zu', 'Die Firma stellt Laptops zur Verfügung.', 'يضع تحت التصرف'],
    ['zur Verfügung stehen', 'verfügbar / bereit sein', 'Dat. (jdm.) + zu', 'Ich stehe Ihnen jederzeit zur Verfügung.', 'يكون متاحاً / جاهزاً'],
    ['in Frage kommen', 'möglich / geeignet sein', 'in + Akk. (o. Art.)', 'Diese Lösung kommt nicht in Frage.', 'يُؤخذ بالحسبان'],
    ['in Frage stellen', 'bezweifeln / anzweifeln', 'Akk. + in Frage', 'Niemand stellt deine Kompetenz in Frage.', 'يشكك في'],
    ['einen Antrag stellen', 'beantragen', 'auf + Akkusativ', 'Er stellt einen Antrag auf Anerkennung.', 'يقدّم طلباً رسمياً'],
    ['Kritik üben', 'kritisieren', 'an + Dativ', 'Viele Bürger üben Kritik an den Preisen.', 'يوجّه نقداً إلى'],
    ['Rücksicht nehmen', 'beachten / respektieren', 'auf + Akkusativ', 'Nehmen Sie bitte Rücksicht auf andere!', 'يراعي'],
    ['eine Rolle spielen', 'wichtig / relevant sein', 'für / bei', 'Sprachkenntnisse spielen eine große Rolle.', 'يلعب دوراً'],
    ['in Kraft treten', 'gültig werden (Gesetz)', 'in + Akk.', 'Das neue Gesetz tritt im Januar in Kraft.', 'يدخل حيّز التنفيذ'],
    ['außer Kraft setzen', 'abschaffen / ungültig machen', 'Akkusativ', 'Die alte Regel wurde außer Kraft gesetzt.', 'يلغي سريان قانون'],
    ['zur Sprache bringen', 'ansprechen / thematisieren', 'Akk. + zur Sprache', 'Ich möchte ein Problem zur Sprache bringen.', 'يطرح موضوعاً للنقاش'],
    ['zur Diskussion stehen', 'diskutiert werden', 'zur Diskussion', 'Der Vorschlag steht heute zur Diskussion.', 'يكون مطروحاً للنقاش'],
    ['in die Tat umsetzen', 'verwirklichen / realisieren', 'Akkusativ', 'Wir setzen den Plan bald in die Tat um.', 'ينفّذ على أرض الواقع'],
    ['eine Einigung erzielen', 'sich einigen', 'über + Akkusativ', 'Beide Parteien erzielten eine Einigung.', 'يتوصل إلى اتفاق'],
    ['einen Beitrag leisten', 'beitragen / mithelfen', 'zu + Dativ', 'Jeder kann einen Beitrag zum Klimaschutz leisten.', 'يساهم في'],
    ['Einfluss nehmen / haben', 'beeinflussen', 'auf + Akkusativ', 'Medien haben großen Einfluss auf Jugendliche.', 'يؤثر على'],
    ['in Kauf nehmen', 'einen Nachteil akzeptieren', 'Akkusativ', 'Für den Job nimmt er einen langen Weg in Kauf.', 'يتقبّل عيباً/مشقة'],
    ['Verständnis haben / zeigen', 'verstehen / akzeptieren', 'für + Akkusativ', 'Ich habe volles Verständnis für Ihre Lage.', 'يتفهّم'],
    ['Abschied nehmen', 'sich verabschieden', 'von + Dativ', 'Wir nahmen herzlich Abschied von den Gästen.', 'يودّع'],
    ['zum Abschluss bringen', 'beenden / abschließen', 'Akkusativ', 'Sie brachte das Projekt erfolgreich zum Abschluss.', 'يُنهي بنجاح'],
    ['in Schwierigkeiten geraten', 'Probleme bekommen', 'in + Akk.', 'Die Firma geriet durch die Krise in Schwierigkeiten.', 'يقع في صعوبات'],
    ['einen Fehler begehen', 'einen Fehler machen', 'Akkusativ', 'Er hat einen schweren Fehler begangen.', 'يرتكب خطأً'],
    ['Bescheid geben / sagen', 'informieren / benachrichtigen', 'Dativ (jdm.)', 'Gib mir bitte rechtzeitig Bescheid!', 'يُعلم / يُخبر'],
    ['Interesse wecken', 'interessant machen', 'für + Akk. / an + Dat.', 'Der Vortrag weckte großes Interesse am Thema.', 'يثير الاهتمام'],
    ['Verantwortung übernehmen', 'verantwortlich sein', 'für + Akkusativ', 'Sie übernimmt die Verantwortung für das Team.', 'يتحمّل المسؤولية'],
  ],
};

/**
 * 3 additional B2 C-Tests for Tab 4 (appended to existing B1 C-Test & A2 Diktat)
 */
export const EXTRA_B2_C_TESTS: CTestExercise[] = [
  {
    id: 'ctest-b2-digitalisierung',
    level: 'B2',
    title: 'C-Test 2 (B2): Digitalisierung & Homeoffice am Arbeitsplatz',
    instructionDe: 'Ergänzen Sie die fehlenden zweiten Worthälften im B2-Sachtext.',
    segments: [
      { text: 'Durch die fortschreitende Digitalisierung hat sich die Arbeitswelt in den letzten Jahren stark ver' },
      { answer: 'ändert', hint: 'ver...' },
      { text: '. Immer mehr Unternehmen bieten ihren Mitarbeitern die Mög' },
      { answer: 'lichkeit', hint: 'Mög...' },
      { text: ', teilweise von zu Hause aus zu arbeiten. Befürworter schätzen vor allem die fle' },
      { answer: 'xible', hint: 'fle...' },
      { text: ' Zeiteinteilung und den Wegfall langer Pendelstrecken. Kritiker war' },
      { answer: 'nen', hint: 'war...' },
      { text: ' jedoch davor, dass die Grenze zwischen Beruf und Privat' },
      { answer: 'leben', hint: 'Privat...' },
      { text: ' immer weiter verschwimmt und der persönliche Austausch im Team lei' },
      { answer: 'det', hint: 'lei...' },
      { text: '.' },
    ],
  },
  {
    id: 'ctest-b2-klimaschutz',
    level: 'B2',
    title: 'C-Test 3 (B2): Nachhaltige Mobilität & Klimaschutz',
    instructionDe: 'Ergänzen Sie die fehlenden Worthälften im B2-Text zum Thema Umwelt.',
    segments: [
      { text: 'Um die Klimaziele bis zum Jahr 2045 zu err' },
      { answer: 'eichen', hint: 'err...' },
      { text: ', spielt der Verkehrssektor eine ent' },
      { answer: 'scheidende', hint: 'ent...' },
      { text: ' Rolle. Viele deutsche Großstädte investieren des' },
      { answer: 'halb', hint: 'des...' },
      { text: ' massiv in den Ausbau des öffentlichen Nahver' },
      { answer: 'kehrs', hint: 'Nahver...' },
      { text: ' sowie in sichere Fahrradwege. Wer regelmäßig vom Auto auf die Bahn um' },
      { answer: 'steigt', hint: 'um...' },
      { text: ', spart nicht nur CO2, sondern oft auch hohe Park- und Benzinko' },
      { answer: 'sten', hint: 'Benzinko...' },
      { text: '.' },
    ],
  },
  {
    id: 'ctest-b2-studium',
    level: 'B2',
    title: 'C-Test 4 (B2): Studieren & Forschen in Deutschland',
    instructionDe: 'Ergänzen Sie die fehlenden Wortteile im B2-Hochschultext.',
    segments: [
      { text: 'Deutschland gehört weltweit zu den belieb' },
      { answer: 'testen', hint: 'belieb...' },
      { text: ' Zielländern für internationale Studierende. Neben der hohen Qualität der Lehre über' },
      { answer: 'zeugt', hint: 'über...' },
      { text: ' vor allem die Tatsache, dass an staatlichen Hochschulen meist keine Studiengeb' },
      { answer: 'ühren', hint: 'Studiengeb...' },
      { text: ' erhoben werden. Voraussetzung für die Zulassung sind jedoch fund' },
      { answer: 'ierte', hint: 'fund...' },
      { text: ' Sprachkenntnisse, die durch aner' },
      { answer: 'kannte', hint: 'aner...' },
      { text: ' Prüfungen wie TestDaF, DSH oder telc C1 nachge' },
      { answer: 'wiesen', hint: 'nachge...' },
      { text: ' werden müssen.' },
    ],
  },
];

/**
 * 2 additional B2 Reading Texts with DE/AR & Richtig/Falsch for Tab 4
 */
export const EXTRA_B2_READING_TEXTS: ReadingTextItem[] = [
  {
    id: 'lesen-b2-homeoffice',
    level: 'B2',
    title: 'Hybrides Arbeiten: Zwischen Freiheit und neuer Erschöpfung',
    textDe:
      'Seit einigen Jahren hat sich das sogenannte hybride Arbeitsmodell in vielen deutschen Büros fest etabliert: Beschäftigte verbringen zwei bis drei Tage pro Woche im Homeoffice und arbeiten die übrigen Tage vor Ort im Betrieb. Laut einer aktuellen Umfrage des Instituts für Arbeitsforschung geben über 70 Prozent der Befragten an, dass sie durch die eingesparte Pendelzeit Familie und Beruf deutlich besser miteinander vereinbaren können. Gleichzeitig beobachten Arbeitspsychologen jedoch eine neue Herausforderung: Ohne feste Bürozeiten fällt es vielen schwer, abends wirklich abzuschalten und geschäftliche E-Mails unbeantwortet zu lassen. Experten empfehlen daher klare Team-Vereinbarungen über Erreichbarkeitszeiten sowie regelmäßige gemeinsame Präsenztage, damit der kollegiale Zusammenhalt und kreative Ideen nicht verloren gehen.',
    textAr:
      'منذ عدة سنوات ترسّخ نموذج العمل الهجين في كثير من المكاتب الألمانية، حيث يعمل الموظفون يومين إلى ثلاثة أيام أسبوعياً من المنزل وبقية الأيام في مقر الشركة. وبحسب استطلاع حديث لمعهد أبحاث العمل، أفاد أكثر من 70% من المشاركين بأن توفير وقت التنقل يساعدهم على التوفيق بشكل أفضل بين الأسرة والعمل. في المقابل، يحذّر علماء نفس العمل من صعوبة الانفصال عن العمل مساءً وتجاهل رسائل البريد الإلكتروني، ولذلك يوصي الخبراء باتفاقات واضحة حول أوقات التواجد وأيام حضور مشتركة للحفاظ على روح الفريق.',
    questions: [
      {
        stmt: 'Im hybriden Modell arbeiten Beschäftigte das gesamte Jahr ausschließlich von zu Hause.',
        correct: false,
        explanation: 'Falsch – sie arbeiten teils im Homeoffice (2–3 Tage) und teils vor Ort im Betrieb.',
      },
      {
        stmt: 'Mehr als 70 Prozent der Befragten empfinden die Vereinbarkeit von Familie und Beruf als verbessert.',
        correct: true,
        explanation: 'Richtig – das bestätigt die im Text genannte Umfrage des Instituts für Arbeitsforschung.',
      },
      {
        stmt: 'Ein Nachteil besteht darin, dass viele Mitarbeitende abends schwer abschalten können.',
        correct: true,
        explanation: 'Richtig – Arbeitspsychologen nennen das fehlende Abschalten und späte E-Mails als Herausforderung.',
      },
      {
        stmt: 'Experten raten von gemeinsamen Präsenztagen im Büro ab.',
        correct: false,
        explanation: 'Falsch – Experten empfehlen ausdrücklich regelmäßige Präsenztage für Zusammenhalt und Kreativität.',
      },
    ],
  },
  {
    id: 'lesen-b2-ki-bildung',
    level: 'B2',
    title: 'Künstliche Intelligenz im Sprachunterricht: Chance oder Risiko?',
    textDe:
      'Digitale Lernplattformen und KI-gestützte Sprachassistenten verändern zunehmend die Art und Weise, wie Erwachsene eine Fremdsprache erlernen. Innerhalb weniger Sekunden können Programme schriftliche Aufsätze auf Grammatikfehler überprüfen, individuelle Vokabellisten zusammenstellen oder realistische Prüfungsdialoge simulieren. Sprachwissenschaftler betonen, dass solche Werkzeuge insbesondere beim selbstständigen Üben außerhalb des Kursraums eine wertvolle Ergänzung darstellen. Dennoch warnen erfahrene DaF-Dozenten vor einer übermäßigen Abhängigkeit von automatisierten Übersetzern: Wer Texte nur noch kopiert, statt eigene Formulierungen auszuprobieren, verliert die Fähigkeit zum spontanen Sprechen in echten Prüfungssituationen. Erfolgreiches Sprachenlernen bleibt daher auf eine ausgewogene Kombination aus moderner Technik, systematischer Grammatik und menschlicher Kommunikation angewiesen.',
    textAr:
      'تغيّر المنصات التعليمية الرقمية وأدوات الذكاء الاصطناعي بشكل متزايد طريقة تعلّم البالغين للغات الأجنبية؛ إذ تستطيع البرامج خلال ثوانٍ تدقيق النصوص نحوياً وتجهيز قوائم مفردات مخصصة ومحاكاة حوارات الامتحانات. ويؤكد اللغويون أن هذه الأدوات تمثّل إضافة قيّمة للتدرّب الذاتي خارج قاعة الدرس، لكن مدرّسي اللغة الألمانية يحذّرون من الاعتماد المفرط على المترجمات الآلية لأن ذلك يُضعف القدرة على التحدث العفوي في الامتحان الحقيقي. لذلك يظل التعلم الناجح قائماً على التوازن بين التقنية الحديثة والقواعد المنهجية والتواصل الإنساني.',
    questions: [
      {
        stmt: 'KI-Programme können Aufsätze korrigieren und Prüfungsdialoge simulieren.',
        correct: true,
        explanation: 'Richtig – diese Einsatzmöglichkeiten werden im zweiten Satz ausdrücklich beschrieben.',
      },
      {
        stmt: 'Sprachwissenschaftler halten digitale Werkzeuge für das eigenständige Üben für völlig nutzlos.',
        correct: false,
        explanation: 'Falsch – sie sehen sie als „wertvolle Ergänzung“ beim selbstständigen Üben.',
      },
      {
        stmt: 'Eine zu starke Nutzung automatischer Übersetzer kann das spontane Sprechen in Prüfungen schwächen.',
        correct: true,
        explanation: 'Richtig – genau davor warnen erfahrene DaF-Dozenten im Text.',
      },
      {
        stmt: 'Laut dem Text ersetzt moderne Technik den menschlichen Austausch im Unterricht vollständig.',
        correct: false,
        explanation: 'Falsch – erfolgreiches Lernen braucht eine ausgewogene Kombination aus Technik, Grammatik und menschlicher Kommunikation.',
      },
    ],
  },
];
