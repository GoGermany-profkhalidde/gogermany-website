import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_11: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 18 · FAMILIEN- & JUGENDZENTRUM
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-18',
    setNumber: 18,
    code: 'A2-SET-18',
    titleDe: 'Modellprüfung Set 18 · Familien- & Jugendzentrum',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Familie, Kinder & Freizeitangebote',
    themeAr: 'مركز الأسرة، الأطفال والأنشطة الترفيهية',
    wegweiserTheme: 'Familien- & Jugendzentrum',
    writtenMinutes: 70,
    oralMinutes: 15,
    maxPoints: 60,
    passPoints: 36,
    isFreeForGuests: false,
    hoeren: {
      durationMinutes: 20,
      maxPoints: 15,
      teil1: {
        titleDe: 'Hören · Teil 1 (Aufgaben 1–5 · Telefonansagen)',
        instructionDe:
          'Sie hören fünf Telefonansagen rund um Familie, Kindergarten und Freizeitkurse. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول الأسرة وروضة الأطفال والدورات الترفيهية. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Kindergarten Elternabend',
            noteHeader: 'Telefonnotiz · Kita Sonnenschein',
            notePrefix: 'Elternabend beginnt um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 19:00',
            acceptedAnswers: ['19:00', '19', '19 Uhr', '19.00', '19:00 Uhr'],
            displayAnswer: '19:00',
            transcript: [
              {
                speaker: 'Kita Sonnenschein',
                text: 'Guten Tag liebe Eltern, hier spricht die Leitung der Kita Sonnenschein. Wir erinnern Sie an unseren wichtigen Elternabend für den Sommerausflug am Mittwoch. Wir beginnen pünktlich um 19:00 Uhr im Gruppenraum.',
              },
            ],
            evidenceQuote: 'Wir beginnen pünktlich um 19:00 Uhr im Gruppenraum.',
            explanationDe: 'Der Elternabend beginnt um 19:00 Uhr.',
            explanationAr: 'يبدأ اجتماع أولياء الأمور في الساعة 19:00 مساءً.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Kinder-Schwimmkurs',
            noteHeader: 'Telefonnotiz · Kursgebühr',
            notePrefix: 'Kursgebühr für zehn Stunden:',
            fieldLabel: 'Betrag',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 65',
            acceptedAnswers: ['65', '65 Euro', '65 €', '65,00'],
            displayAnswer: '65',
            transcript: [
              {
                speaker: 'Familienzentrum Sport',
                text: 'Hallo Frau Al-Mansoor, gute Nachricht: Ihr Sohn Adam hat einen Platz im Anfängerschwimmkurs am Samstagnachmittag bekommen! Der Kurs umfasst zehn Stunden und kostet zusammen 65 Euro inklusive Eintritt.',
              },
            ],
            evidenceQuote: 'Der Kurs umfasst zehn Stunden und kostet zusammen 65 Euro',
            explanationDe: 'Der Schwimmkurs kostet 65 Euro.',
            explanationAr: 'تبلغ رسوم دورة السباحة للأطفال 65 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Kinderkleider-Basar',
            noteHeader: 'Telefonnotiz · Flohmarkt im Zentrum',
            notePrefix: 'Der Basar findet statt am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Sonntag',
            acceptedAnswers: ['Sonntag', 'am Sonntag'],
            displayAnswer: 'Sonntag',
            transcript: [
              {
                speaker: 'Familien-Treff',
                text: 'Liebe Familien, diesen Sonntag von 10 bis 14 Uhr findet unser großer Kinderkleider- und Spielzeugbasar im großen Saal statt. Es gibt auch eine gemütliche Cafeteria mit selbst gebackenem Kuchen.',
              },
            ],
            evidenceQuote: 'diesen Sonntag von 10 bis 14 Uhr findet unser großer Kinderkleider- und Spielzeugbasar',
            explanationDe: 'Der Kinderkleider-Basar findet am Sonntag statt.',
            explanationAr: 'يُقام بازار ملابس وألعاب الأطفال يوم الأحد (Sonntag).',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Hausaufgabenhilfe',
            noteHeader: 'Telefonnotiz · Raumänderung',
            notePrefix: 'Lernhilfe heute in Raum',
            fieldLabel: 'Raumnummer',
            placeholder: 'z. B. 204',
            acceptedAnswers: ['204', 'Raum 204', 'Zimmer 204'],
            displayAnswer: '204',
            transcript: [
              {
                speaker: 'Jugendzentrum Info',
                text: 'Hallo, eine kurze Durchsage für alle Schülerinnen und Schüler der Hausaufgabenhilfe: Heute Nachmittag von 15 bis 17 Uhr lernen wir nicht im Erdgeschoss, sondern in Raum 204 im zweiten Stock.',
              },
            ],
            evidenceQuote: 'sondern in Raum 204 im zweiten Stock.',
            explanationDe: 'Die Hausaufgabenhilfe findet in Raum 204 statt.',
            explanationAr: 'تُقام مساعدة الواجبات المدرسية في الغرفة رقم 204.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Familienberatung',
            noteHeader: 'Telefonnotiz · Ansprechpartnerin',
            notePrefix: 'Gespräch mit Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Krüger',
            acceptedAnswers: ['Krüger', 'Frau Krüger', 'Krueger'],
            displayAnswer: 'Krüger',
            transcript: [
              {
                speaker: 'Familienberatung Mitte',
                text: 'Guten Tag Herr Nassar, Ihr Beratungstermin zum Thema Schulwechsel und Freizeitangebote ist am Donnerstag um 14 Uhr bestätigt. Unsere Sozialpädagogin Frau Krüger, K-R-Ü-G-E-R, freut sich auf das Gespräch.',
              },
            ],
            evidenceQuote: 'Unsere Sozialpädagogin Frau Krüger, K-R-Ü-G-E-R',
            explanationDe: 'Die Beraterin heißt Frau Krüger.',
            explanationAr: 'اسم الأخصائية الاجتماعية هو السيدة Krüger.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Familie und Kinder. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول الأسرة والأطفال. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Kostenloser Familienpass',
            question: 'Welche Vorteile bietet der neue Familienpass der Stadt?',
            options: {
              a: 'Ermäßigten Eintritt für Zoo, Schwimmbad und Museen.',
              b: 'Kostenlose Flugtickets in den Urlaub.',
              c: 'Er gilt nur für Personen ohne Kinder.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Bürgerradio',
                text: 'Geld sparen am Wochenende: Ab sofort können alle Familien mit Kindern unter 18 Jahren im Rathaus den kostenlosen Familienpass abholen. Damit zahlen Eltern und Kinder im Zoo, im Hallenbad und in allen städtischen Museen nur den halben Preis.',
              },
            ],
            evidenceQuote: 'zahlen Eltern und Kinder im Zoo, im Hallenbad und in allen städtischen Museen nur den halben Preis.',
            explanationDe: 'Der Familienpass bietet ermäßigten Eintritt für Zoo, Schwimmbad und Museen.',
            explanationAr: 'تمنح بطاقة الأسرة خصماً على تذاكر حديقة الحيوان والمسبح والمتاحف.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Spielplatz-Neueröffnung',
            question: 'Was gibt es auf dem neuen Spielplatz im Westpark für Eltern?',
            options: {
              a: 'Schattige Sitzbänke und einen kleinen Trinkwasserbrunnen.',
              b: 'Ein großes Einkaufszentrum.',
              c: 'Einen kostenpflichtigen Parkplatz für Lastwagen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Lokalnews',
                text: 'Endlich fertig: Der große Abenteuer-Spielplatz im Westpark öffnet morgen wieder seine Tore. Neben einer neuen Kletterburg für die Kinder gibt es jetzt auch viele schattige Sitzbänke unter Bäumen und einen kostenlosen Trinkwasserbrunnen für Eltern.',
              },
            ],
            evidenceQuote: 'viele schattige Sitzbänke unter Bäumen und einen kostenlosen Trinkwasserbrunnen',
            explanationDe: 'Es gibt schattige Sitzbänke und einen Trinkwasserbrunnen.',
            explanationAr: 'تتوفر مقاعد مظللة ونافورة مياه شرب مجانية للوالدين.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Sommer-Ferienprogramm',
            question: 'Bis wann müssen Eltern ihre Kinder für die Sommer-Ferienspiele anmelden?',
            options: {
              a: 'Bis zum 15. Juni.',
              b: 'Erst am Tag nach den Ferien.',
              c: 'Eine Anmeldung ist gar nicht möglich.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Familienservice',
                text: 'Basteln, Sport und Ausflüge in den Sommerferien: Das Jugendzentrum bietet im Juli und August wieder eine ganztägige Ferienbetreuung für Grundschulkinder an. Wichtig: Die Online-Anmeldung endet bereits am 15. Juni.',
              },
            ],
            evidenceQuote: 'Die Online-Anmeldung endet bereits am 15. Juni.',
            explanationDe: 'Anmeldeschluss ist der 15. Juni.',
            explanationAr: 'آخر موعد للتسجيل في برنامج العطلة الصيفية هو 15 يونيو.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Eltern-Kind-Café',
            question: 'Wann öffnet das internationale Eltern-Kind-Café im Familienzentrum?',
            options: {
              a: 'Dienstags und donnerstags am Vormittag von 9 bis 12 Uhr.',
              b: 'Nur spät abends ab 21 Uhr.',
              c: 'Jeden Sonntag um 6 Uhr morgens.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Stadttipp',
                text: 'Neue Kontakte knüpfen: Dienstags und donnerstags von 9 bis 12 Uhr öffnet das internationale Eltern-Kind-Café im Familienzentrum. Während die Kleinsten sicher auf Spielmatten krabbeln, können sich Mütter und Väter bei Tee austauschen.',
              },
            ],
            evidenceQuote: 'Dienstags und donnerstags von 9 bis 12 Uhr öffnet das internationale Eltern-Kind-Café',
            explanationDe: 'Das Café ist dienstags und donnerstags von 9 bis 12 Uhr geöffnet.',
            explanationAr: 'يفتح المقهى صباح الثلاثاء والخميس من الساعة 9 حتى 12.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Verkehrstraining für Schulanfänger',
            question: 'Was übt die Polizei in der kommenden Woche mit den Erstklässlern?',
            options: {
              a: 'Sicher über den Zebrastreifen und an der Ampel zu gehen.',
              b: 'Auto zu fahren.',
              c: 'Einen Reisepass zu beantragen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Verkehrsfunk',
                text: 'Sicher zur Schule: In der kommenden Woche besuchen Polizisten alle Grundschulen der Stadt und üben mit den Erstklässlern praktisch vor Ort, wie man sicher über den Zebrastreifen und über grüne Ampeln geht.',
              },
            ],
            evidenceQuote: 'wie man sicher über den Zebrastreifen und über grüne Ampeln geht.',
            explanationDe: 'Die Kinder üben das sichere Überqueren von Zebrastreifen und Ampeln.',
            explanationAr: 'يتدرب الأطفال على عبور ممر المشاة وإشارات المرور بأمان.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Müttern im Familienzentrum über die Nachmittags-Hobbys ihrer Kinder. Welches Kind macht welche Aktivität? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين أمين في مركز الأسرة حول هوايات أطفالهن بعد الظهر. طابق كل طفل (11–15) مع نشاطه الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Nach der Schule: Welches Kind macht welches Hobby?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Samira', text: 'Hallo Katrin! Schön dich zu sehen! Wartest du hier auch auf deine Kinder?' },
          { speaker: 'Katrin', text: 'Hallo Samira! Ja, mein Sohn Noah hat gerade seinen Gitarrenunterricht im ersten Stock.' },
          { speaker: 'Samira', text: 'Wie toll! Meine Tochter Lina malt und bastelt so gern – sie ist gerade in der Malklasse nebenan.' },
          { speaker: 'Katrin', text: 'Ach schön! Und was macht dein großer Sohn Adam heute Nachmittag?' },
          { speaker: 'Samira', text: 'Adam hat so viel Energie – er spielt jeden Mittwoch mit seinen Freunden im Fußballverein.' },
          { speaker: 'Katrin', text: 'Genau wie mein Neffe Paul! Nur dass Paul lieber schwimmt – er trainiert zweimal die Woche im Schwimmkurs. Und meine kleine Tochter Mia macht seit diesem Monat begeistert Kindertanz.' },
        ],
        options: [
          { key: 'a', label: 'Gitarrenunterricht' },
          { key: 'b', label: 'Malklasse und Basteln' },
          { key: 'c', label: 'Fußball im Verein' },
          { key: 'd', label: 'Training im Schwimmkurs' },
          { key: 'e', label: 'Kindertanz' },
          { key: 'f', label: 'Schachclub in der Schule' },
          { key: 'g', label: 'Reiten auf dem Bauernhof' },
          { key: 'h', label: 'Theatergruppe' },
          { key: 'i', label: 'Computer- und Roboterkurs' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Noah',
            correctKey: 'a',
            evidenceQuote: 'mein Sohn Noah hat gerade seinen Gitarrenunterricht im ersten Stock.',
            explanationDe: 'Noah hat Gitarrenunterricht.',
            explanationAr: 'يتعلم نوح العزف على الغيتار.',
          },
          {
            number: 12,
            personOrTopic: 'Lina',
            correctKey: 'b',
            evidenceQuote: 'sie ist gerade in der Malklasse nebenan.',
            explanationDe: 'Lina besucht die Malklasse.',
            explanationAr: 'تحضر لينا حصة الرسم والأشغال اليدوية.',
          },
          {
            number: 13,
            personOrTopic: 'Adam',
            correctKey: 'c',
            evidenceQuote: 'er spielt jeden Mittwoch mit seinen Freunden im Fußballverein.',
            explanationDe: 'Adam spielt Fußball im Verein.',
            explanationAr: 'يلعب آدم كرة القدم في النادي.',
          },
          {
            number: 14,
            personOrTopic: 'Paul',
            correctKey: 'd',
            evidenceQuote: 'er trainiert zweimal die Woche im Schwimmkurs.',
            explanationDe: 'Paul trainiert im Schwimmkurs.',
            explanationAr: 'يتدرب باول مرتين أسبوعياً في دورة السباحة.',
          },
          {
            number: 15,
            personOrTopic: 'Mia',
            correctKey: 'e',
            evidenceQuote: 'meine kleine Tochter Mia macht seit diesem Monat begeistert Kindertanz.',
            explanationDe: 'Mia macht Kindertanz.',
            explanationAr: 'تشارك ميا في دورة رقص الأطفال.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Familien- & Jugendzentrum)',
        instructionDe:
          'Sie sind im Familien- und Jugendzentrum und lesen den Stockwerk-Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في مركز الأسرة والشباب وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'FAMILIEN- & JUGENDZENTRUM – Wegweiser',
        directoryLocationTag: 'Familien- & Jugendzentrum',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Kinderwagen-Parkplatz & Garderobe', 'Tischtennis- und Kickerraum für Jugendliche', 'Fahrrad-Werkstatt'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Information & Anmeldung für Ferienprogramme', 'Eltern-Kind-Café & Spielecke (0–3 Jahre)', 'Großer Saal (Basar & Familienfeste)'],
          },
          {
            levelCode: '1. OG',
            areas: ['Musikräume (Gitarre, Klavier & Singen)', 'Mal- und Bastelwerkstatt', 'Tanz- und Bewegungsraum'],
          },
          {
            levelCode: '2. OG',
            areas: ['Hausaufgabenhilfe & Nachhilfe (Räume 201–206)', 'Jugend-Computerraum & Medienlabor', 'Kinder- und Jugendbücherei'],
          },
          {
            levelCode: '3. OG',
            areas: ['Familien- und Erziehungsberatung (Frau Krüger)', 'Beratung zu Kindergeld, Kita & Schule', 'Ruheraum'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten Ihr Kind für das Sommer-Ferienprogramm anmelden.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Information & Anmeldung für Ferienprogramme',
            explanationDe: 'Die Anmeldung für Ferienprogramme ist im Erdgeschoss.',
            explanationAr: 'التسجيل في برامج العطلات في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Ihre Tochter möchte in der Bastelwerkstatt malen und kleben.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Mal- und Bastelwerkstatt',
            explanationDe: 'Die Mal- und Bastelwerkstatt befindet sich im 1. OG.',
            explanationAr: 'ورشة الرسم والأشغال اليدوية في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie haben Fragen zum Schulwechsel und einen Termin bei der Familienberatung.',
            options: {
              a: 'Im 2. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG: Familien- und Erziehungsberatung (Frau Krüger) · Beratung zu Kindergeld, Kita & Schule',
            explanationDe: 'Die Familien- und Schulberatung ist im 3. OG.',
            explanationAr: 'استشارات الأسرة والمدرسة في الطابق الثالث (3. OG).',
          },
          {
            number: 4,
            situation: 'Ihr 14-jähriger Sohn möchte mit seinen Freunden Tischtennis spielen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Tischtennis- und Kickerraum für Jugendliche',
            explanationDe: 'Der Tischtennisraum ist im Untergeschoss (UG) – nicht im EG oder 2. OG, also c.',
            explanationAr: 'قاعة تنس الطاولة في الطابق السفلي (UG) وليس في EG أو 2. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Ihr Sohn braucht Hilfe bei den Mathematik-Hausaufgaben.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Hausaufgabenhilfe & Nachhilfe (Räume 201–206)',
            explanationDe: 'Die Hausaufgabenhilfe befindet sich im 2. OG.',
            explanationAr: 'مساعدة الواجبات المنزلية في الطابق الثاني (2. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Familien-Blatt · Zusammenleben',
        articleTitle: 'Großeltern auf Zeit: Wie Jung und Alt im Stadtteil einander helfen',
        articleParagraphs: [
          'Viele junge Familien leben heute weit weg von ihren eigenen Eltern und Verwandten. Wenn beide Eltern arbeiten oder einmal einen Arzttermin ohne Kinder haben, fehlt im Alltag oft schnelle Hilfe bei der Kinderbetreuung. Gleichzeitig gibt es in jeder Stadt viele rüstige Rentnerinnen und Rentner, die gern mehr Kontakt zu jungen Familien und Kindern hätten.',
          'Genau diese beiden Gruppen bringt das Projekt „Großeltern auf Zeit“ im Familienzentrum zusammen. Ehrenamtliche Seniorinnen und Senioren besuchen ein- oder zweimal pro Woche eine Familie in der Nachbarschaft, lesen den Kindern Geschichten vor, spielen im Park oder holen sie vom Kindergarten ab. Für die Familien ist das Angebot kostenlos, und es entstehen oft jahrelange enge Freundschaften.',
          'Bevor eine Zusammenarbeit beginnt, lernen sich alle Beteiligten bei einem gemütlichen Kaffee im Familienzentrum in Ruhe kennen. Die Mitarbeiter begleiten den Start und achten darauf, dass beide Seiten gut zueinander passen. So gewinnen Kinder liebevolle Bezugspersonen, und ältere Menschen fühlen sich mitten im Leben gebraucht.',
        ],
        items: [
          {
            number: 6,
            statement: 'Das Projekt „Großeltern auf Zeit“ bringt junge Familien und ältere Menschen zusammen.',
            correctKey: 'richtig',
            evidenceQuote: 'Genau diese beiden Gruppen bringt das Projekt „Großeltern auf Zeit“ im Familienzentrum zusammen.',
            explanationDe: 'Das Projekt verbindet junge Familien mit Seniorinnen und Senioren.',
            explanationAr: 'يجمع المشروع بين العائلات الشابة وكبار السن المتقاعدين.',
          },
          {
            number: 7,
            statement: 'Familien müssen für die Hilfe der ehrenamtlichen Großeltern viel Geld bezahlen.',
            correctKey: 'falsch',
            evidenceQuote: 'Für die Familien ist das Angebot kostenlos',
            explanationDe: 'Das Angebot ist für die Familien kostenlos.',
            explanationAr: 'الخدمة مجانية تماماً للعائلات.',
          },
          {
            number: 8,
            statement: 'Die „Großeltern auf Zeit“ lesen den Kindern zum Beispiel vor oder spielen mit ihnen im Park.',
            correctKey: 'richtig',
            evidenceQuote: 'lesen den Kindern Geschichten vor, spielen im Park oder holen sie vom Kindergarten ab.',
            explanationDe: 'Vorlesen, im Park spielen und Abholen werden als Aktivitäten genannt.',
            explanationAr: 'يقرؤون القصص للأطفال ويلعبون معهم في الحديقة أو يحضرونهم من الروضة.',
          },
          {
            number: 9,
            statement: 'Familien und Senioren treffen sich vor dem Start nicht persönlich.',
            correctKey: 'falsch',
            evidenceQuote: 'Bevor eine Zusammenarbeit beginnt, lernen sich alle Beteiligten bei einem gemütlichen Kaffee im Familienzentrum in Ruhe kennen.',
            explanationDe: 'Alle lernen sich vor dem Start bei Kaffee im Familienzentrum kennen.',
            explanationAr: 'يتعرف الجميع على بعضهم بهدوء على فنجان قهوة قبل بدء التعاون.',
          },
          {
            number: 10,
            statement: 'Durch das Projekt entstehen oft lange Freundschaften zwischen Jung und Alt.',
            correctKey: 'richtig',
            evidenceQuote: 'und es entstehen oft jahrelange enge Freundschaften.',
            explanationDe: 'Es entstehen oft jahrelange enge Freundschaften.',
            explanationAr: 'غالباً ما تنشأ صداقات وثيقة تدوم لسنوات بين الصغار والكبار.',
          },
        ],
      },
      teil3: {
        titleDe: 'Lesen · Teil 3 (Aufgaben 11–15 · Anzeigen a–h oder X)',
        instructionDe:
          'Ordnen Sie jeder Situation (11–15) die passende Anzeige (a–h) zu. Für genau eine Situation passt keine Anzeige – wählen Sie dann „X“.',
        instructionAr:
          'طابق كل موقف (11–15) مع الإعلان المناسب (a–h). لموقف واحد فقط لا يوجد إعلان مناسب، اختر «X».',
        ads: [
          {
            key: 'a',
            title: 'Kinderarztpraxis Dr. Lindemann',
            body: 'Vorsorgeuntersuchungen (U2–U9), Impfungen und akute Sprechstunde für Kinder und Jugendliche. Online-Terminbuchung möglich.',
            meta: 'Parkstraße 18 · Tel. 0221 90123',
          },
          {
            key: 'b',
            title: 'Secondhand-Shop „Kleine Wolke“',
            body: 'Gut erhaltene Kinderkleidung (Größe 56–152), Kinderwagen, Autositze und Holzspielzeug zu kleinen Preisen.',
            meta: 'Lindenallee 9 · Mo–Sa 10–18 Uhr',
          },
          {
            key: 'c',
            title: 'Babysitter-Vermittlung „Vertrauen“',
            body: 'Geprüfte Studenten und Erzieherinnen passen stundenweise abends oder am Wochenende auf Ihre Kinder auf.',
            meta: 'Ab 14 € pro Stunde',
          },
          {
            key: 'd',
            title: 'Fußball-Schnuppertraining (6–12 Jahre)',
            body: 'Komm einfach vorbei! Jeden Dienstag und Donnerstag um 16:30 Uhr auf dem Sportplatz Nord. Erste drei Wochen kostenlos testen.',
            meta: 'SV Grün-Weiß',
          },
          {
            key: 'e',
            title: 'Kindergeburtstag auf dem Bauernhof',
            body: 'Unvergessliche Feiern mit Ponyreiten, Schatzsuche, Tiere füttern und frischen Waffeln. Für 6 bis 12 Kinder.',
            meta: 'Hof Wiesengrund · Anmeldung per Mail',
          },
          {
            key: 'f',
            title: 'Musikschule „Klangwelt“',
            body: 'Früherziehung ab 4 Jahren sowie Einzel- und Gruppenunterricht für Klavier, Gitarre und Geige. Leihinstrumente vorhanden!',
            meta: 'Probestunde gratis',
          },
          {
            key: 'g',
            title: 'Familien-Kochkurs am Samstag',
            body: 'Eltern und Kinder kochen gemeinsam gesunde, schnelle Familiengerichte und essen danach zusammen an einer langen Tafel.',
            meta: 'Bürgerhaus · 12 € pro Familie',
          },
          {
            key: 'h',
            title: 'Fahrradkurs für Kinder',
            body: 'Spielerisch und sicher Fahrrad fahren lernen auf dem geschlossenen Übungsplatz! Samstagvormittag, 4 Termine.',
            meta: 'Helm bitte mitbringen',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie und Ihr Mann möchten am Samstagabend ins Theater gehen und suchen einen zuverlässigen Babysitter.',
            correctKey: 'c',
            evidenceQuote: 'Babysitter-Vermittlung „Vertrauen“ · passen stundenweise abends oder am Wochenende auf Ihre Kinder auf.',
            explanationDe: 'Die Babysitter-Vermittlung (c) vermittelt Babysitter für Abende und Wochenenden.',
            explanationAr: 'وكالة جليسات الأطفال (c) توفر جليسات موثوقات في المساء وعطلة نهاية الأسبوع.',
          },
          {
            number: 12,
            situation: 'Ihr Kind wird bald 8 Jahre alt und wünscht sich eine Geburtstagsfeier mit Tieren im Freien.',
            correctKey: 'e',
            evidenceQuote: 'Kindergeburtstag auf dem Bauernhof · Feiern mit Ponyreiten ... Tiere füttern',
            explanationDe: 'Auf dem Bauernhof Wiesengrund (e) kann man Kindergeburtstage mit Tieren feiern.',
            explanationAr: 'المزرعة (e) تنظم حفلات أعياد ميلاد للأطفال مع الحيوانات وركوب المهر.',
          },
          {
            number: 13,
            situation: 'Sie suchen einen günstigen gebrauchten Kinderwagen und warme Kinderjacken.',
            correctKey: 'b',
            evidenceQuote: 'Secondhand-Shop „Kleine Wolke“ · Gut erhaltene Kinderkleidung ... Kinderwagen ... zu kleinen Preisen.',
            explanationDe: 'Im Secondhand-Shop „Kleine Wolke“ (b) gibt es Kinderkleidung und Kinderwagen.',
            explanationAr: 'متجر المستعمل للأطفال (b) يبيع ملابس الأطفال وعربات الأطفال بأسعار مناسبة.',
          },
          {
            number: 14,
            situation: 'Ihre Tochter möchte Geige lernen, aber Sie haben noch kein eigenes Instrument zu Hause.',
            correctKey: 'f',
            evidenceQuote: 'Musikschule „Klangwelt“ · Klavier, Gitarre und Geige. Leihinstrumente vorhanden!',
            explanationDe: 'Die Musikschule (f) bietet Geigenunterricht und verleiht Instrumente.',
            explanationAr: 'مدرسة الموسيقى (f) تقدم دروس الكمان وتوفر آلات للإعارة.',
          },
          {
            number: 15,
            situation: 'Sie suchen ein Hotelzimmer mit Sauna für ein ruhiges Wochenende zu zweit.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet Hotelzimmer oder Wellness-Aufenthalte an.',
            explanationDe: 'Keine der acht Anzeigen vermietet Hotelzimmer. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لغرفة فندقية أو ساونا، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Anmeldung zum Sommer-Ferienprogramm)',
        instructionDe:
          'Frau Dalia Mansour meldet ihren Sohn Sami für das Ferienprogramm im Jugendzentrum an. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'تسجّل السيدة داليا منصور ابنها سامي في برنامج العطلة الصيفية بمركز الشباب. أكمل البيانات الخمس الناقصة (16–20) في الاستمارة.',
        situationText:
          'Sami Mansour ist 9 Jahre alt und besucht die 3. Klasse. Er möchte in der Woche vom 14.07. bis 18.07. an der Gruppe „Sport & Natur“ teilnehmen. Sami hat keine Allergien, isst aber kein Schweinefleisch. Für Notfälle ist seine Mutter Frau Dalia Mansour unter 0178 6623910 erreichbar.',
        formTitle: 'ANMELDUNG · SOMMER-FERIENPROGRAMM (JUGENDZENTRUM)',
        staticFields: [
          { label: 'Name des Kindes', value: 'Sami Mansour' },
          { label: 'Erziehungsberechtigte', value: 'Dalia Mansour' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Alter des Kindes',
            placeholder: 'z. B. 9',
            acceptedAnswers: ['9', '9 Jahre', 'neun', '9 Jahre alt'],
            displayAnswer: '9 Jahre',
            evidenceQuote: 'Sami Mansour ist 9 Jahre alt',
            explanationDe: 'Sami ist 9 Jahre alt.',
            explanationAr: 'عمر سامي 9 سنوات.',
          },
          {
            number: 17,
            fieldLabel: 'Gewünschte Ferienwoche',
            placeholder: 'z. B. 14.07. – 18.07.',
            acceptedAnswers: ['14.07. – 18.07.', '14.07. bis 18.07.', '14.07.-18.07.', '14.07 - 18.07'],
            displayAnswer: '14.07. – 18.07.',
            evidenceQuote: 'in der Woche vom 14.07. bis 18.07.',
            explanationDe: 'Die gewählte Woche ist vom 14.07. bis 18.07.',
            explanationAr: 'الأسبوع المختار هو من 14.07 حتى 18.07.',
          },
          {
            number: 18,
            fieldLabel: 'Gewählte Gruppe',
            placeholder: 'z. B. Sport & Natur',
            acceptedAnswers: ['Sport & Natur', 'Sport und Natur'],
            displayAnswer: 'Sport & Natur',
            evidenceQuote: 'an der Gruppe „Sport & Natur“ teilnehmen',
            explanationDe: 'Die gewählte Gruppe heißt „Sport & Natur“.',
            explanationAr: 'المجموعة المختارة هي Sport & Natur.',
          },
          {
            number: 19,
            fieldLabel: 'Besonderheiten beim Essen',
            placeholder: 'z. B. kein Schweinefleisch',
            acceptedAnswers: ['kein Schweinefleisch', 'ohne Schweinefleisch'],
            displayAnswer: 'kein Schweinefleisch',
            evidenceQuote: 'isst aber kein Schweinefleisch',
            explanationDe: 'Er isst kein Schweinefleisch.',
            explanationAr: 'الملاحظة الغذائية: لا يأكل لحم الخنزير (kein Schweinefleisch).',
          },
          {
            number: 20,
            fieldLabel: 'Notfall-Telefonnummer',
            placeholder: 'z. B. 0178 6623910',
            acceptedAnswers: ['0178 6623910', '01786623910', '0178-6623910'],
            displayAnswer: '0178 6623910',
            evidenceQuote: 'unter 0178 6623910 erreichbar',
            explanationDe: 'Die Notfallnummer lautet 0178 6623910.',
            explanationAr: 'رقم الطوارئ هو 0178 6623910.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Am Samstag feiert Ihre Tochter ihren 7. Geburtstag im Park. Sie möchten Ihre Nachbarin Frau Kaya mit ihrem Sohn einladen. Schreiben Sie ihr eine freundliche Nachricht (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'تحتفل ابنتك بعيد ميلادها السابع في الحديقة يوم السبت. تريد دعوة جارتك السيدة كايا مع ابنها. اكتب لها رسالة ودودة (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Nachbarin (Frau Kaya)',
        situationDe:
          'Die Kinder spielen oft zusammen im Hof, deshalb möchten Sie beide gern zur kleinen Geburtstagsfeier einladen.',
        situationAr:
          'يلعب الأطفال معاً في الفناء غالباً، لذلك تريد دعوتهما لحفلة عيد الميلاد الصغيرة.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Laden Sie Frau Kaya und ihren Sohn ein und nennen Sie Tag und Uhrzeit.', ar: 'ادعُ السيدة كايا وابنها واذكر اليوم والساعة.' },
          { de: 'Nennen Sie den Ort der Feier (z. B. großer Spielplatz im Park).', ar: 'اذكر مكان الحفلة (مثل ملعب الأطفال في الحديقة).' },
          { de: 'Bitten Sie um eine kurze Rückmeldung, ob sie kommen können.', ar: 'اطلب رداً قصيراً لتأكيد الحضور.' },
        ],
        redemittel: [
          { de: 'Liebe Frau Kaya,', ar: 'عزيزتي السيدة كايا،' },
          { de: 'meine Tochter wird sieben und wir feiern am Samstag ab 15 Uhr.', ar: 'ستكمل ابنتي عامها السابع وسنحتفل يوم السبت بدءاً من الساعة 15.' },
          { de: 'Wir treffen uns am großen Spielplatz im Stadtpark, es gibt Kuchen und Spiele.', ar: 'نلتقي عند الملعب الكبير في حديقة المدينة، وهناك كعك وألعاب.' },
          { de: 'Bitte geben Sie mir kurz Bescheid, ob Sie und Ihr Sohn kommen können!', ar: 'أرجو إخباري قريباً ما إذا كنتِ وابنك تستطيعان الحضور!' },
          { de: 'Viele Grüße', ar: 'أطيب التحيات' },
        ],
        modelSolutionDe:
          'Liebe Frau Kaya,\nmeine Tochter Lina wird sieben Jahre alt! Wir laden Sie und Ihren Sohn herzlich am Samstag von 15 bis 18 Uhr zur Feier am Spielplatz im Stadtpark ein. Bitte schreiben Sie mir kurz, ob Sie kommen können.\nViele Grüße\nDalia Mansour',
        modelSolutionAr:
          'عزيزتي السيدة كايا،\nستكمل ابنتي لينا سبع سنوات! ندعوكِ وابنكِ بحرارة يوم السبت من الساعة 15 حتى 18 للاحتفال عند ملعب الأطفال في حديقة المدينة. أرجو إخباري باختصار إن كنتما تستطيعان الحضور.\nأطيب التحيات\nداليا منصور',
      },
    },
    sprechen: {
      durationMinutes: 15,
      maxPoints: 15,
      teil1: {
        titleDe: 'Sprechen · Teil 1 (Sich vorstellen + Buchstabieren & Zahlen)',
        instructionDe:
          'Stellen Sie sich mithilfe der 7 Stichwortkarten vor und antworten Sie auf zwei Rückfragen zum Buchstabieren und zu Zahlen.',
        instructionAr:
          'قدّم نفسك باستخدام البطاقات السبع، وأجب عن سؤالي التهجئة والأرقام.',
        keywordCards: [
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Dalia Mansour.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 36 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus dem Irak.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit vier Jahren in Düsseldorf.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, etwas Englisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Apothekerin und mache gerade meine Anerkennung.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich gehe gern mit meinen Kindern in den Park und backe Kuchen.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Wohnort buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم مدينتك؟',
          exampleWord: 'Düsseldorf',
          sampleAnswerDe: 'D – Ü – S – S – E – L – D – O – R – F.',
        },
        followUpNumbers: {
          promptDe: 'Wie alt sind Ihre Kinder oder wie lautet Ihre Telefonnummer?',
          promptAr: 'كم عمر أطفالك أو ما هو رقم هاتفك؟',
          exampleValue: '7 und 9 Jahre · 0178 6623910',
          sampleAnswerDe: 'Meine Kinder sind sieben und neun Jahre alt.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Familie & Kinder sowie Freizeit & Schule. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الأسرة والأطفال وأوقات الفراغ والمدرسة، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Familie & Kinder',
          themeTitleAr: 'الموضوع A: الأسرة والأطفال',
          cards: [
            { word: 'Familienfest', wordAr: 'حفل عائلي', sampleQuestionDe: 'Wann feiert deine Familie zusammen große Feste?', sampleAnswerDe: 'Zu Geburtstagen und Feiertagen kochen wir zusammen und essen alle gemeinsam.' },
            { word: 'Großeltern', wordAr: 'الأجداد', sampleQuestionDe: 'Wohnen deine Eltern oder Großeltern in der Nähe?', sampleAnswerDe: 'Leider wohnen sie in meiner Heimat, aber wir telefonieren fast jeden Tag.' },
            { word: 'Spielplatz', wordAr: 'ملعب الأطفال', sampleQuestionDe: 'Was machen Familien am Wochenende gern mit Kindern?', sampleAnswerDe: 'Bei gutem Wetter gehen sie auf den Spielplatz, in den Zoo oder Eis essen.' },
            { word: 'Geschwister', wordAr: 'الإخوة والأخوات', sampleQuestionDe: 'Hast du Geschwister? Wie viele?', sampleAnswerDe: 'Ja, ich habe zwei Brüder und eine jüngere Schwester.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Freizeit & Schule',
          themeTitleAr: 'الموضوع B: أوقات الفراغ والمدرسة',
          cards: [
            { word: 'Lieblingsfach', wordAr: 'المادة المفضلة', sampleQuestionDe: 'Welches Fach mochtest du früher in der Schule am liebsten?', sampleAnswerDe: 'Ich mochte Biologie und Fremdsprachen schon immer sehr gern.' },
            { word: 'Sportverein', wordAr: 'النادي الرياضي', sampleQuestionDe: 'Welchen Sport findest du für Kinder besonders gut?', sampleAnswerDe: 'Schwimmen und Fußball sind super, weil Kinder sich viel bewegen und Freunde finden.' },
            { word: 'Ferien', wordAr: 'العطلة المدرسية', sampleQuestionDe: 'Was hast du früher in den Sommerferien am liebsten gemacht?', sampleAnswerDe: 'Ich bin gern zu meinen Großeltern gefahren und ans Meer gegangen.' },
            { word: 'Hausaufgaben', wordAr: 'الواجبات المدرسية', sampleQuestionDe: 'Wann sollten Kinder am besten ihre Hausaufgaben machen?', sampleAnswerDe: 'Nach dem Mittagessen und einer kurzen Pause können sie am besten lernen.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie und Ihr Partner / Ihre Partnerin möchten am Sonntag mit den Kindern einen gemeinsamen Ausflug in den Zoo machen. Finden Sie eine gemeinsame Zeit und planen Sie die Details.',
        instructionAr:
          'تريدان الذهاب مع الأطفال في رحلة مشتركة إلى حديقة الحيوان يوم الأحد. ابحثا عن وقت مشترك وخططا للتفاصيل.',
        taskTitleDe: 'Familienausflug in den Zoo planen (Sonntag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Sonntag, vereinbaren Sie Uhrzeit und Treffpunkt (U-Bahn oder Auto) und überlegen Sie, was Sie zum Essen mitnehmen.',
        scenarioAr:
          'قارنا جدولي يوم الأحد، واتفقا على الموعد ووسيلة المواصلات وما ستحضرانه من طعام.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Sonntag', time: '09:00 – 10:30', activity: 'Langsames Frühstück zu Hause', busy: true },
          { day: 'Sonntag', time: '11:00 – 16:30', activity: 'Frei', busy: false },
          { day: 'Sonntag', time: '17:30 – 19:00', activity: 'Besuch bei Nachbarn', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Sonntag', time: '10:00 – 11:00', activity: 'Brötchen holen & Packen', busy: true },
          { day: 'Sonntag', time: '11:30 – 17:00', activity: 'Frei', busy: false },
        ],
        redemittel: [
          { de: 'Wann wollen wir am Sonntag zusammen in den Zoo fahren?', ar: 'متى نريد الذهاب معاً إلى حديقة الحيوان يوم الأحد؟' },
          { de: 'Ich bin ab 11:30 Uhr frei. Wollen wir um 11:30 Uhr starten?', ar: 'أنا متفرغ بدءاً من الساعة 11:30. هل ننطلق الساعة 11:30؟' },
          { de: 'Super! Fahren wir mit der U-Bahn direkt bis zum Zoo-Eingang?', ar: 'رائع! هل نذهب بالمترو مباشرة إلى مدخل حديقة الحيوان؟' },
          { de: 'Ich nehme Äpfel, Kekse und Saft für die Kinder mit.', ar: 'سأحضر تفاحاً وبسكويتاً وعصيراً للأطفال.' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann passt es dir am Sonntag für unseren gemeinsamen Ausflug in den Zoo?' },
          { speaker: 'B', text: 'Ab 11:30 Uhr haben wir frei! Wie sieht es bei dir aus?' },
          { speaker: 'A', text: 'Perfekt, ich habe bis 16:30 Uhr Zeit. Sollen wir uns um 11:30 Uhr an der U-Bahn-Station treffen?' },
          { speaker: 'B', text: 'Ja, das ist super bequem mit den Kindern. Ich bringe belegte Brote und Wasser mit.' },
          { speaker: 'A', text: 'Und ich bringe Obst und Kekse mit. Die Kinder werden sich riesig freuen!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * SET 19 · MARKTHALLE & GENUSSZENTRUM
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-19',
    setNumber: 19,
    code: 'A2-SET-19',
    titleDe: 'Modellprüfung Set 19 · Markthalle & Genusszentrum',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Essen, Trinken & Kochen im Alltag',
    themeAr: 'سوق الأغذية، الطبخ والمأكولات',
    wegweiserTheme: 'Markthalle & Genusszentrum',
    writtenMinutes: 70,
    oralMinutes: 15,
    maxPoints: 60,
    passPoints: 36,
    isFreeForGuests: false,
    hoeren: {
      durationMinutes: 20,
      maxPoints: 15,
      teil1: {
        titleDe: 'Hören · Teil 1 (Aufgaben 1–5 · Telefonansagen)',
        instructionDe:
          'Sie hören fünf Telefonansagen rund um Restaurant, Bäckerei und Kochen. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول المطاعم والمخبز والطبخ. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Tischreservierung im Restaurant',
            noteHeader: 'Telefonnotiz · Restaurant Olivenhain',
            notePrefix: 'Tisch reserviert um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 19:30',
            acceptedAnswers: ['19:30', '19.30', '19:30 Uhr', 'halb acht'],
            displayAnswer: '19:30',
            transcript: [
              {
                speaker: 'Restaurant Olivenhain',
                text: 'Guten Tag Herr Salem, vielen Dank für Ihre Reservierung! Wir haben am Samstagabend einen schönen Tisch am Fenster für vier Personen ab 19:30 Uhr für Sie reserviert. Wir freuen uns auf Ihren Besuch!',
              },
            ],
            evidenceQuote: 'einen schönen Tisch am Fenster für vier Personen ab 19:30 Uhr',
            explanationDe: 'Der Tisch ist für 19:30 Uhr reserviert.',
            explanationAr: 'تم حجز الطاولة للساعة 19:30 مساءً.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Geburtstagstorte abholen',
            noteHeader: 'Telefonnotiz · Konditorei Süß',
            notePrefix: 'Preis für die Schokoladentorte:',
            fieldLabel: 'Preis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 32',
            acceptedAnswers: ['32', '32 Euro', '32 €', '32,00'],
            displayAnswer: '32',
            transcript: [
              {
                speaker: 'Konditorei Süß',
                text: 'Hallo Frau Farah, Ihre bestellte Schokoladentorte mit frischen Erdbeeren ist fertig! Sie können sie heute ab 14 Uhr abholen. Der Preis beträgt 32 Euro – Sie können gern bar oder mit Karte zahlen.',
              },
            ],
            evidenceQuote: 'Der Preis beträgt 32 Euro',
            explanationDe: 'Die Torte kostet 32 Euro.',
            explanationAr: 'سعر الكعكة هو 32 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Internationaler Kochkurs',
            noteHeader: 'Telefonnotiz · Kochschule in der Markthalle',
            notePrefix: 'Der Kurs findet statt am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Freitag',
            acceptedAnswers: ['Freitag', 'am Freitag'],
            displayAnswer: 'Freitag',
            transcript: [
              {
                speaker: 'Kochstudio Markthalle',
                text: 'Guten Tag, Ihre Anmeldung für unseren Kochkurs „Schnelle mediterrane Küche“ ist bestätigt. Wir kochen gemeinsam am Freitag von 18 bis 21 Uhr. Schürzen und alle Zutaten stellen wir bereit.',
              },
            ],
            evidenceQuote: 'Wir kochen gemeinsam am Freitag von 18 bis 21 Uhr.',
            explanationDe: 'Der Kochkurs findet am Freitag statt.',
            explanationAr: 'تُقام دورة الطبخ يوم الجمعة (Freitag).',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Abhol-Stand auf dem Markt',
            noteHeader: 'Telefonnotiz · Vorbestellter Käse',
            notePrefix: 'Abholung an Marktstand Nummer',
            fieldLabel: 'Standnummer',
            placeholder: 'z. B. 14',
            acceptedAnswers: ['14', 'Stand 14', 'Nummer 14'],
            displayAnswer: '14',
            transcript: [
              {
                speaker: 'Käserei Bergblick',
                text: 'Grüß Gott Herr Klein, Ihr bestelltes Käse-Paket für die Party liegt morgen ab 9 Uhr frisch verpackt für Sie bereit. Sie finden uns wie immer in der Markthalle an Stand Nummer 14 direkt beim Osteingang.',
              },
            ],
            evidenceQuote: 'in der Markthalle an Stand Nummer 14 direkt beim Osteingang.',
            explanationDe: 'Die Käserei befindet sich an Stand Nummer 14.',
            explanationAr: 'يقع كشك الجبن في الرقم 14 داخل السوق (Stand 14).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Catering-Service',
            noteHeader: 'Telefonnotiz · Küchenchef',
            notePrefix: 'Ihr Ansprechpartner ist Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Vogel',
            acceptedAnswers: ['Vogel', 'Herr Vogel'],
            displayAnswer: 'Vogel',
            transcript: [
              {
                speaker: 'Genuss-Catering',
                text: 'Guten Tag Frau Yasin, vielen Dank für Ihre Anfrage für das kalte Buffet bei Ihrer Firmenfeier. Um das Menü genau zu besprechen, rufen Sie bitte unseren Küchenchef Herrn Vogel, V-O-G-E-L, an.',
              },
            ],
            evidenceQuote: 'unseren Küchenchef Herrn Vogel, V-O-G-E-L',
            explanationDe: 'Der Küchenchef heißt Herr Vogel.',
            explanationAr: 'اسم رئيس الطهاة هو السيد Vogel.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Essen und Trinken. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول الطعام والشراب. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Streetfood-Festival am Marktplatz',
            question: 'Was erwartet Besucher am Wochenende auf dem Streetfood-Festival?',
            options: {
              a: 'Spezialitäten aus über zwanzig Ländern und Live-Musik.',
              b: 'Nur Kaffee und Kuchen.',
              c: 'Der Eintritt kostet 25 Euro pro Person.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Wochenend-Tipp',
                text: 'Appetit auf eine kulinarische Weltreise? Von Freitag bis Sonntag verwandelt sich der Marktplatz in ein buntes Streetfood-Festival. Über vierzig Stände bieten frische Spezialitäten aus mehr als zwanzig Ländern bei freiem Eintritt und Live-Musik.',
              },
            ],
            evidenceQuote: 'frische Spezialitäten aus mehr als zwanzig Ländern bei freiem Eintritt und Live-Musik.',
            explanationDe: 'Es gibt Spezialitäten aus über 20 Ländern und Live-Musik.',
            explanationAr: 'تتوفر أكلات من أكثر من 20 دولة وموسيقى حية مع دخول مجاني.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Lebensmittel retten per App',
            question: 'Wie funktionieren „Lebensmittel-Retter-Apps“ bei Bäckereien?',
            options: {
              a: 'Kurz vor Ladenschluss bekommt man übrig gebliebenes Brot viel günstiger.',
              b: 'Man bestellt dort nur teure Getränke.',
              c: 'Die Bäckerei liefert morgens um 5 Uhr kostenlos nach Hause.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Nachhaltig leben',
                text: 'Gegen Lebensmittelverschwendung: Immer mehr Bäckereien und Cafés machen bei sogenannten Retter-Apps mit. Kurz vor Ladenschluss können Kunden eine Überraschungstüte mit frischem Brot und Brötchen für nur drei bis vier Euro abholen.',
              },
            ],
            evidenceQuote: 'Kurz vor Ladenschluss können Kunden eine Überraschungstüte mit frischem Brot und Brötchen für nur drei bis vier Euro abholen.',
            explanationDe: 'Man bekommt kurz vor Ladenschluss übrig gebliebene Backwaren viel günstiger.',
            explanationAr: 'يحصل الزبائن قبيل الإغلاق على المخبوزات المتبقية بسعر أرخص بكثير.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Mehrwegbecher für Kaffee',
            question: 'Welchen Vorteil haben Kunden, die ihren eigenen Kaffeebecher mitbringen?',
            options: {
              a: 'In vielen Cafés zahlen sie 30 bis 50 Cent weniger für ihren Kaffee.',
              b: 'Sie dürfen keinen Zucker nehmen.',
              c: 'Sie müssen länger an der Kasse warten.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Umwelt-Info',
                text: 'Gut für die Umwelt und den Geldbeutel: Wer morgens seinen eigenen Mehrwegbecher mit in die Bäckerei bringt, spart Abfall und zahlt in vielen teilnehmenden Cafés unserer Stadt automatisch dreißig bis fünfzig Cent weniger pro Kaffee.',
              },
            ],
            evidenceQuote: 'zahlt in vielen teilnehmenden Cafés unserer Stadt automatisch dreißig bis fünfzig Cent weniger pro Kaffee.',
            explanationDe: 'Mit eigenem Becher spart man oft 30 bis 50 Cent.',
            explanationAr: 'عند إحضار كوبك الخاص توفر عادة 30 إلى 50 سنتاً في العديد من المقاهي.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Neuer Wochenmarkt am Nachmittag',
            question: 'Warum findet der neue Feierabend-Markt mittwochs erst ab 15 Uhr statt?',
            options: {
              a: 'Damit auch Berufstätige nach der Arbeit frisch einkaufen können.',
              b: 'Weil die Händler morgens keine Lust haben.',
              c: 'Weil der Platz vormittags ein Parkplatz für Flugzeuge ist.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Stadtmagazin',
                text: 'Neu ab diesem Monat: Jeden Mittwoch von 15 bis 20 Uhr öffnet der Feierabend-Markt vor der Markthalle. Die späte Zeit wurde extra gewählt, damit auch Berufstätige nach der Arbeit noch entspannt frisches Gemüse, Brot und Käse kaufen können.',
              },
            ],
            evidenceQuote: 'damit auch Berufstätige nach der Arbeit noch entspannt frisches Gemüse, Brot und Käse kaufen können.',
            explanationDe: 'Berufstätige können so nach der Arbeit frisch einkaufen.',
            explanationAr: 'ليتمكن الموظفون بعد انتهاء عملهم من شراء الخضار والخبز الطازج بارتياح.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Ernährungstipp im Sommer',
            question: 'Was empfehlen Ernährungsberater bei heißem Wetter besonders?',
            options: {
              a: 'Viel Wasser trinken und leichte Gerichte wie Salate oder Obst essen.',
              b: 'Sehr fettes Fleisch und kaum Wasser.',
              c: 'Den ganzen Tag nichts essen und nichts trinken.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Gesundheitstipp',
                text: 'Wenn die Temperaturen über dreißig Grad steigen, braucht der Körper viel Flüssigkeit. Ernährungsberater raten dazu, über den Tag verteilt mindestens zwei Liter Wasser oder ungesüßten Tee zu trinken und leichte Speisen wie Salate und Melonen zu essen.',
              },
            ],
            evidenceQuote: 'mindestens zwei Liter Wasser oder ungesüßten Tee zu trinken und leichte Speisen wie Salate und Melonen zu essen.',
            explanationDe: 'Bei Hitze sollte man viel Wasser trinken und leichte Kost essen.',
            explanationAr: 'في الطقس الحار يُنصح بشرب الكثير من الماء وتناول وجبات خفيفة مثل السلطات والفواكه.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden in der Markthalle über das Lieblingsessen ihrer Freunde. Was isst welche Person am liebsten? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقين في سوق الأغذية حول الطعام المفضل لأصدقائهما. طابق كل شخص (11–15) مع وجبته المفضلة من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'In der Markthalle: Was isst wer am liebsten?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Rania', text: 'Hallo Jonas! Es riecht hier in der Markthalle so lecker! Wir planen doch am Samstag unser gemeinsames Abendessen – weißt du, was alle gern essen?' },
          { speaker: 'Jonas', text: 'Hallo Rania! Also ich esse am allerliebsten knusprige Falafel mit Hummus und frischem Salat.' },
          { speaker: 'Rania', text: 'Wunderbar, die kann ich super selbst machen! Und unsere Freundin Laura ist doch Vegetarierin, oder?' },
          { speaker: 'Jonas', text: 'Genau, Laura liebt italienische Pasta mit Tomaten-Basilikum-Soße über alles.' },
          { speaker: 'Rania', text: 'Okay, notiert! Was mag mein Bruder Hassan am liebsten? Gegrillten Fisch mit Zitrone und Reis, das weiß ich genau!' },
          { speaker: 'Jonas', text: 'Stimmt! Und unsere Kollegin Julia schwärmt immer von warmer Linsensuppe mit frischem Fladenbrot.' },
          { speaker: 'Rania', text: 'Und zum Schluss noch Daniel: Er hat mir gestern verraten, dass sein absolutes Lieblingsessen hausgemachte Pizza mit Gemüse ist.' },
        ],
        options: [
          { key: 'a', label: 'Falafel mit Hummus und Salat' },
          { key: 'b', label: 'Italienische Pasta mit Tomatensoße' },
          { key: 'c', label: 'Gegrillten Fisch mit Reis' },
          { key: 'd', label: 'Warme Linsensuppe mit Fladenbrot' },
          { key: 'e', label: 'Hausgemachte Pizza mit Gemüse' },
          { key: 'f', label: 'Kartoffelsalat mit Würstchen' },
          { key: 'g', label: 'Sushi mit Lachs' },
          { key: 'h', label: 'Apfelkuchen mit Sahne' },
          { key: 'i', label: 'Braten mit Klößen' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Jonas',
            correctKey: 'a',
            evidenceQuote: 'ich esse am allerliebsten knusprige Falafel mit Hummus und frischem Salat.',
            explanationDe: 'Jonas isst am liebsten Falafel mit Hummus und Salat.',
            explanationAr: 'يفضل يوناس الفلافل مع الحمص والسلطة.',
          },
          {
            number: 12,
            personOrTopic: 'Laura',
            correctKey: 'b',
            evidenceQuote: 'Laura liebt italienische Pasta mit Tomaten-Basilikum-Soße über alles.',
            explanationDe: 'Lauras Lieblingsessen ist italienische Pasta.',
            explanationAr: 'تحب لاورا المعكرونة الإيطالية بصلصة الطماطم.',
          },
          {
            number: 13,
            personOrTopic: 'Hassan',
            correctKey: 'c',
            evidenceQuote: 'Gegrillten Fisch mit Zitrone und Reis, das weiß ich genau!',
            explanationDe: 'Hassan mag gegrillten Fisch mit Reis am liebsten.',
            explanationAr: 'يفضل حسن السمك المشوي مع الأرز.',
          },
          {
            number: 14,
            personOrTopic: 'Julia',
            correctKey: 'd',
            evidenceQuote: 'unsere Kollegin Julia schwärmt immer von warmer Linsensuppe mit frischem Fladenbrot.',
            explanationDe: 'Julia liebt warme Linsensuppe mit Fladenbrot.',
            explanationAr: 'تحب جوليا شوربة العدس الساخنة مع الخبز الطازج.',
          },
          {
            number: 15,
            personOrTopic: 'Daniel',
            correctKey: 'e',
            evidenceQuote: 'dass sein absolutes Lieblingsessen hausgemachte Pizza mit Gemüse ist.',
            explanationDe: 'Daniel isst am liebsten hausgemachte Gemüsepizza.',
            explanationAr: 'طعام دانيال المفضل هو البيتزا المنزلية بالخضروات.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser in der Markthalle & Genusszentrum)',
        instructionDe:
          'Sie sind in der zentralen Markthalle und lesen den Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في سوق الأغذية المركزي وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'ZENTRALE MARKTHALLE & GENUSSZENTRUM – Wegweiser',
        directoryLocationTag: 'Markthalle & Genusszentrum',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Supermarkt & Getränkemarkt (Pfand-Automat)', 'Tiefgarage & Fahrrad-Stellplätze', 'Kundentoiletten'],
          },
          {
            levelCode: 'EG (Erdgeschoss · Markthalle)',
            areas: ['Frisches Obst, Gemüse & Blumen (Stände 1–10)', 'Bäckerei, Konditorei & Käserei (Stände 11–18)', 'Fisch-, Fleisch- & Gewürzstände (Stände 19–28)'],
          },
          {
            levelCode: '1. OG (Genuss-Galerie)',
            areas: ['Internationale Imbisse & Streetfood-Theken', 'Vegetarisches Bistro & Salatbar', 'Kaffeerösterei & Eiscafé'],
          },
          {
            levelCode: '2. OG (Kochen & Küche)',
            areas: ['Kochstudio & Kochkurse', 'Fachgeschäft für Töpfe, Messer & Backformen', 'Kochbuch-Ecke'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten frische Äpfel, Brot und Bergkäse an Stand 14 kaufen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss · Markthalle): Frisches Obst, Gemüse ... Bäckerei, Konditorei & Käserei (Stände 11–18)',
            explanationDe: 'Obst, Brot und Käse finden Sie im Erdgeschoss.',
            explanationAr: 'الفواكه والخبز والجبن موجودة في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie haben Hunger und möchten in einem vegetarischen Bistro zu Mittag essen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '1. OG (Genuss-Galerie): Vegetarisches Bistro & Salatbar',
            explanationDe: 'Das vegetarische Bistro liegt im 1. OG.',
            explanationAr: 'المطعم النباتي وبار السلطات في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie möchten eine neue Kuchen-Backform kaufen und am Kochkurs teilnehmen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG (Kochen & Küche): Kochstudio & Kochkurse · Fachgeschäft für Töpfe, Messer & Backformen',
            explanationDe: 'Kochstudio und Backformen sind im 2. OG.',
            explanationAr: 'استوديو الطبخ وقوالب الخبز في الطابق الثاني (2. OG).',
          },
          {
            number: 4,
            situation: 'Sie haben leere Pfandflaschen dabei und möchten sie am Pfand-Automaten abgeben.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Supermarkt & Getränkemarkt (Pfand-Automat)',
            explanationDe: 'Der Pfand-Automat befindet sich im Untergeschoss (UG) – nicht im EG oder 2. OG, also c.',
            explanationAr: 'جهاز إرجاع الزجاجات (Pfand-Automat) في الطابق السفلي (UG) وليس في EG أو 2. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten nach dem Einkaufen einen frischen Espresso aus der Kaffeerösterei trinken.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG (Genuss-Galerie): Kaffeerösterei & Eiscafé',
            explanationDe: 'Die Kaffeerösterei ist im 1. OG.',
            explanationAr: 'محمصة القهوة والمقهى في الطابق الأول (1. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Genuss & Alltag · Gesunde Küche',
        articleTitle: 'Selbst kochen liegt wieder im Trend: Schnell, gesund und günstig essen',
        articleParagraphs: [
          'Nach einem langen Arbeitstag bestellen viele Menschen schnell eine Pizza oder kaufen fertige Gerichte im Supermarkt. Doch immer mehr Berufstätige und Studierende entdecken das eigene Kochen zu Hause neu. Der Grund ist einfach: Wer frisch kocht, weiß genau, welche Zutaten im Essen sind, und spart im Monat oft über hundert Euro gegenüber täglichen Restaurantbesuchen.',
          'Viele denken zunächst, dass Kochen sehr viel Zeit kostet. Moderne Rezepte beweisen aber das Gegenteil: Eine leckere Gemüsepfanne, eine warme Suppe oder Nudeln mit frischer Soße stehen oft schon in zwanzig Minuten auf dem Tisch. Besonders praktisch ist das sogenannte Vorkochen am Sonntag, bei dem man gleich eine größere Portion zubereitet und den Rest in Dosen für die Mittagspause im Büro mitnimmt.',
          'Außerdem macht Kochen in Gesellschaft besonders viel Freude. Wenn Freunde oder Familienmitglieder zusammen Gemüse schneiden, neue Gewürze ausprobieren und gemeinsam essen, wird der Abend zu einer echten Pause vom Alltagsstress. So verbindet gutes Essen nicht nur Gesundheit, sondern auch Geselligkeit.',
        ],
        items: [
          {
            number: 6,
            statement: 'Wer regelmäßig selbst kocht, spart oft viel Geld im Vergleich zu täglichen Restaurantbesuchen.',
            correctKey: 'richtig',
            evidenceQuote: 'und spart im Monat oft über hundert Euro gegenüber täglichen Restaurantbesuchen.',
            explanationDe: 'Selbst zu kochen spart oft über 100 Euro im Monat.',
            explanationAr: 'الطبخ في المنزل يوفر غالباً أكثر من مئة يورو شهرياً مقارنة بالمطاعم.',
          },
          {
            number: 7,
            statement: 'Ein frisches warmes Essen zu Hause dauert immer mindestens zwei Stunden.',
            correctKey: 'falsch',
            evidenceQuote: 'Eine leckere Gemüsepfanne, eine warme Suppe oder Nudeln mit frischer Soße stehen oft schon in zwanzig Minuten auf dem Tisch.',
            explanationDe: 'Viele frische Gerichte sind schon in zwanzig Minuten fertig.',
            explanationAr: 'العديد من الوجبات الطازجة تكون جاهزة خلال عشرين دقيقة فقط.',
          },
          {
            number: 8,
            statement: 'Beim Vorkochen am Sonntag bereitet man mehr Essen zu, um es später mit ins Büro zu nehmen.',
            correctKey: 'richtig',
            evidenceQuote: 'Vorkochen am Sonntag, bei dem man gleich eine größere Portion zubereitet und den Rest in Dosen für die Mittagspause im Büro mitnimmt.',
            explanationDe: 'Reste vom Vorkochen nimmt man praktisch in Dosen mit ins Büro.',
            explanationAr: 'عند الطبخ المسبق يوم الأحد تُحفظ الكمية الإضافية في علب لأخذها إلى المكتب.',
          },
          {
            number: 9,
            statement: 'Beim eigenen Kochen weiß man nicht, welche Zutaten im Essen enthalten sind.',
            correctKey: 'falsch',
            evidenceQuote: 'Wer frisch kocht, weiß genau, welche Zutaten im Essen sind',
            explanationDe: 'Wer selbst frisch kocht, kennt alle Zutaten genau.',
            explanationAr: 'من يطبخ طازجاً بنفسه يعرف بدقة كل المكونات الموجودة في طعامه.',
          },
          {
            number: 10,
            statement: 'Gemeinsames Kochen mit Freunden oder der Familie hilft beim Entspannen vom Alltag.',
            correctKey: 'richtig',
            evidenceQuote: 'Wenn Freunde oder Familienmitglieder zusammen Gemüse schneiden, neue Gewürze ausprobieren und gemeinsam essen, wird der Abend zu einer echten Pause vom Alltagsstress.',
            explanationDe: 'Zusammen kochen und essen ist eine entspannte Pause vom Alltag.',
            explanationAr: 'الطبخ المشترك مع الأصدقاء أو العائلة يمثل استراحة ممتعة من ضغوط الحياة اليومية.',
          },
        ],
      },
      teil3: {
        titleDe: 'Lesen · Teil 3 (Aufgaben 11–15 · Anzeigen a–h oder X)',
        instructionDe:
          'Ordnen Sie jeder Situation (11–15) die passende Anzeige (a–h) zu. Für genau eine Situation passt keine Anzeige – wählen Sie dann „X“.',
        instructionAr:
          'طابق كل موقف (11–15) مع الإعلان المناسب (a–h). لموقف واحد فقط لا يوجد إعلان مناسب، اختر «X».',
        ads: [
          {
            key: 'a',
            title: 'Bäckerei „Goldkorn“ (Sonntags offen!)',
            body: 'Jeden Tag ab 6:30 Uhr ofenfrische Brötchen, Vollkornbrot und Croissants. Auch sonntags bis 12 Uhr für Sie geöffnet!',
            meta: 'Ecke Gartenstraße / Markt',
          },
          {
            key: 'b',
            title: 'Orient-Supermarkt „Al-Baraka“',
            body: 'Frisches Fladenbrot, Oliven, Gewürze, Datteln, Tee und Halal-Fleisch in bester Qualität. Jeden Dienstag frisches Gemüse!',
            meta: 'Bahnhofstraße 52',
          },
          {
            key: 'c',
            title: 'Kochkurs für Anfänger',
            body: 'Sie haben noch nie selbst gekocht? Wir lernen Schritt für Schritt 10 einfache Alltagsgerichte. Montags 18–20 Uhr, 4 Abende.',
            meta: 'VHS Lehrküche · 45 €',
          },
          {
            key: 'd',
            title: 'Mittagstisch-Lieferservice „Warm & Frisch“',
            body: 'Täglich wechselnde warme Mittagsmenüs (auch vegetarisch) direkt an Ihren Arbeitsplatz oder nach Hause geliefert. Ab 8,50 €.',
            meta: 'Bestellung bis 10 Uhr',
          },
          {
            key: 'e',
            title: 'Café „Süße Pause“',
            body: 'Hausgemachte Torten, Apfelstrudel und frisch gerösteter Kaffee auf unserer sonnigen Terrasse. Auch glutenfreie Kuchen!',
            meta: 'Altstadtplatz 6',
          },
          {
            key: 'f',
            title: 'Party-Service „Festtafel“',
            body: 'Wir liefern kalte und warme Buffets für Hochzeiten, Geburtstage und Firmenfeiern ab 20 Personen – inklusive Geschirr!',
            meta: 'Kostenloses Angebot anfordern',
          },
          {
            key: 'g',
            title: 'Wein- und Saftladen „Traube“',
            body: 'Regionale Direktsäfte (Apfel, Birne, Traube), alkoholfreie Schorlen und Geschenk-Körbe für besondere Anlässe.',
            meta: 'Marktgasse 12',
          },
          {
            key: 'h',
            title: 'Ernährungsberatung Frau Dr. Klein',
            body: 'Individuelle Tipps bei Lebensmittel-Allergien, Laktoseintoleranz und gesunder Ernährung. Krankenkassen übernehmen oft einen Teil.',
            meta: 'Termine: 030 441820',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie möchten am Sonntagmorgen ganz früh frische Brötchen für das Familienfrühstück kaufen.',
            correctKey: 'a',
            evidenceQuote: 'Bäckerei „Goldkorn“ (Sonntags offen!) · Auch sonntags bis 12 Uhr für Sie geöffnet!',
            explanationDe: 'Die Bäckerei Goldkorn (a) hat sonntags bis 12 Uhr geöffnet.',
            explanationAr: 'مخبز Goldkorn (a) مفتوح يوم الأحد صباحاً حتى الساعة 12.',
          },
          {
            number: 12,
            situation: 'Sie organisieren eine große Geburtstagsfeier für 35 Gäste und möchten ein warmes Buffet bestellen.',
            correctKey: 'f',
            evidenceQuote: 'Party-Service „Festtafel“ · kalte und warme Buffets für ... Geburtstage ... ab 20 Personen',
            explanationDe: 'Der Party-Service Festtafel (f) liefert Buffets ab 20 Personen.',
            explanationAr: 'خدمة الحفلات (f) توفر بوفيهات ساخنة وباردة لأكثر من 20 شخصاً.',
          },
          {
            number: 13,
            situation: 'Sie sind gerade in Ihre erste Wohnung gezogen und möchten als absoluter Anfänger lernen zu kochen.',
            correctKey: 'c',
            evidenceQuote: 'Kochkurs für Anfänger · Sie haben noch nie selbst gekocht? Wir lernen Schritt für Schritt 10 einfache Alltagsgerichte.',
            explanationDe: 'Der VHS-Kochkurs (c) richtet sich speziell an Anfänger.',
            explanationAr: 'دورة الطبخ للمبتدئين (c) تعلمك خطوة بخطوة تحضير 10 أطباق يومية بسيطة.',
          },
          {
            number: 14,
            situation: 'Ihre Freundin hat eine Gluten-Allergie und Sie möchten am Nachmittag zusammen Kuchen essen gehen.',
            correctKey: 'e',
            evidenceQuote: 'Café „Süße Pause“ · Hausgemachte Torten ... Auch glutenfreie Kuchen!',
            explanationDe: 'Das Café Süße Pause (e) bietet auch glutenfreie Kuchen an.',
            explanationAr: 'مقهى Süße Pause (e) يقدم أيضاً كعكاً خالياً من الغلوتين.',
          },
          {
            number: 15,
            situation: 'Sie suchen eine günstige Reinigungsfirma für Ihre Wohnung.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet Wohnungsreinigung an.',
            explanationDe: 'Keine der acht Anzeigen bietet Wohnungsreinigung an. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لشركة تنظيف شقق، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Tischreservierung im Restaurant)',
        instructionDe:
          'Ihr Kollege Herr Walid Haddad reserviert für das Abendessen seiner Gruppe einen Tisch im Restaurant „Olivenhain“. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'يحجز زميلك السيد وليد حداد طاولة لعشاء مجموعته في مطعم Olivenhain. أكمل البيانات الخمس الناقصة (16–20) في استمارة الحجز.',
        situationText:
          'Herr Walid Haddad reserviert für insgesamt 6 Personen am Freitag, den 24.10., um 19:00 Uhr. Die Gruppe möchte gern draußen auf der Terrasse sitzen (bei Regen drinnen). Zwei Gäste wünschen vegetarisches Essen. Seine Telefonnummer lautet 0170 9914230.',
        formTitle: 'TISCHRESERVIERUNG · RESTAURANT OLIVENHAIN',
        staticFields: [
          { label: 'Name', value: 'Walid Haddad' },
          { label: 'Anlass', value: 'Abendessen mit Kollegen' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Anzahl der Personen',
            placeholder: 'z. B. 6',
            acceptedAnswers: ['6', '6 Personen', 'sechs'],
            displayAnswer: '6',
            evidenceQuote: 'für insgesamt 6 Personen',
            explanationDe: 'Die Reservierung gilt für 6 Personen.',
            explanationAr: 'عدد الأشخاص هو 6.',
          },
          {
            number: 17,
            fieldLabel: 'Datum',
            placeholder: 'z. B. 24.10.',
            acceptedAnswers: ['24.10.', '24.10', '24. Oktober', 'Freitag, 24.10.'],
            displayAnswer: '24.10.',
            evidenceQuote: 'am Freitag, den 24.10.',
            explanationDe: 'Das Datum ist der 24.10.',
            explanationAr: 'تاريخ الحجز هو 24.10.',
          },
          {
            number: 18,
            fieldLabel: 'Uhrzeit',
            placeholder: 'z. B. 19:00',
            acceptedAnswers: ['19:00', '19:00 Uhr', '19 Uhr', '19.00'],
            displayAnswer: '19:00',
            evidenceQuote: 'um 19:00 Uhr',
            explanationDe: 'Die Uhrzeit ist 19:00 Uhr.',
            explanationAr: 'الساعة هي 19:00.',
          },
          {
            number: 19,
            fieldLabel: 'Sitzplatzwunsch',
            placeholder: 'z. B. Terrasse',
            acceptedAnswers: ['Terrasse', 'draußen auf der Terrasse', 'auf der Terrasse'],
            displayAnswer: 'Terrasse',
            evidenceQuote: 'gern draußen auf der Terrasse sitzen',
            explanationDe: 'Die Gruppe möchte auf der Terrasse sitzen.',
            explanationAr: 'المكان المطلوب هو الشرفة الخارجية (Terrasse).',
          },
          {
            number: 20,
            fieldLabel: 'Telefonnummer',
            placeholder: 'z. B. 0170 9914230',
            acceptedAnswers: ['0170 9914230', '01709914230', '0170-9914230'],
            displayAnswer: '0170 9914230',
            evidenceQuote: 'Seine Telefonnummer lautet 0170 9914230.',
            explanationDe: 'Seine Telefonnummer ist 0170 9914230.',
            explanationAr: 'رقم الهاتف هو 0170 9914230.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie möchten Ihre Freundin Sara am Sonntag zum Abendessen zu sich nach Hause einladen. Schreiben Sie ihr eine kurze Nachricht (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'تريد دعوة صديقتك سارة يوم الأحد لتناول العشاء في منزلك. اكتب لها رسالة قصيرة (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Freundin (Sara)',
        situationDe:
          'Sie haben ein neues Gericht aus Ihrer Heimat ausprobiert und möchten es für Sara kochen.',
        situationAr:
          'جربت طبقاً جديداً من بلدك وتريد طبخه لصديقتك سارة.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Laden Sie Sara für Sonntag ein und nennen Sie die Uhrzeit.', ar: 'ادعُ سارة يوم الأحد وحدد الساعة.' },
          { de: 'Schreiben Sie, was Sie kochen möchten.', ar: 'اكتب ماذا ستطبخ.' },
          { de: 'Fragen Sie, ob sie alles isst oder ob es etwas gibt, das sie nicht mag.', ar: 'اسألها إن كانت تأكل كل شيء أم أن هناك طعاماً لا تحبه.' },
        ],
        redemittel: [
          { de: 'Liebe Sara,', ar: 'عزيزتي سارة،' },
          { de: 'hast du am Sonntag um 18 Uhr Lust, zum Abendessen zu mir zu kommen?', ar: 'هل ترغبين بالمجيء لتناول العشاء عندي يوم الأحد الساعة 18؟' },
          { de: 'Ich möchte gern Reis mit gegrilltem Gemüse und eine leckere Suppe kochen.', ar: 'أريد طبخ أرز مع خضار مشوية وشوربة لذيذة.' },
          { de: 'Isst du alles gern oder gibt es etwas, das du nicht magst?', ar: 'هل تأكلين كل شيء أم هناك شيء لا تحبينه؟' },
          { de: 'Liebe Grüße', ar: 'أطيب التحيات' },
        ],
        modelSolutionDe:
          'Liebe Sara,\nhast du am Sonntag um 18 Uhr Zeit? Ich möchte dich sehr gern zum Abendessen zu mir nach Hause einladen! Ich koche Linsensuppe, Falafel und frischen Salat. Isst du das gern oder hast du eine Allergie?\nLiebe Grüße\nRania',
        modelSolutionAr:
          'عزيزتي سارة،\nهل لديكِ وقت يوم الأحد الساعة 18؟ أود دعوتكِ بكل سرور لتناول العشاء في منزلي! سأطبخ شوربة عدس وفلافل وسلطة طازجة. هل تحبين هذا الطعام أم لديكِ أي حساسية؟\nأطيب التحيات\nرانيا',
      },
    },
    sprechen: {
      durationMinutes: 15,
      maxPoints: 15,
      teil1: {
        titleDe: 'Sprechen · Teil 1 (Sich vorstellen + Buchstabieren & Zahlen)',
        instructionDe:
          'Stellen Sie sich mithilfe der 7 Stichwortkarten vor und antworten Sie auf zwei Rückfragen zum Buchstabieren und zu Zahlen.',
        instructionAr:
          'قدّم نفسك باستخدام البطاقات السبع، وأجب عن سؤالي التهجئة والأرقام.',
        keywordCards: [
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Walid Haddad.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 32 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus dem Libanon.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit drei Jahren in Berlin.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich arbeite als Koch in einem Restaurant.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich probiere gern neue Rezepte aus und gehe schwimmen.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Vornamen oder Nachnamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسمك الأول أو اسم عائلتك؟',
          exampleWord: 'Haddad',
          sampleAnswerDe: 'H – A – D – D – A – D.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Telefonnummer oder Ihre Hausnummer?',
          promptAr: 'ما هو رقم هاتفك أو رقم منزلك؟',
          exampleValue: '0170 9914230 · Hausnummer 18',
          sampleAnswerDe: 'Meine Hausnummer ist achtzehn.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Essen & Kochen sowie Restaurant & Einladungen. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الطعام والطبخ والمطاعم والدعوات، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Essen & Kochen',
          themeTitleAr: 'الموضوع A: الطعام والطبخ',
          cards: [
            { word: 'Frühstück', wordAr: 'الفطور', sampleQuestionDe: 'Was isst und trinkst du morgens zum Frühstück?', sampleAnswerDe: 'Meistens esse ich Brot mit Käse und Oliven und trinke dazu warmen Tee.' },
            { word: 'Lieblingsgericht', wordAr: 'الطبق المفضل', sampleQuestionDe: 'Was ist dein absolutes Lieblingsgericht?', sampleAnswerDe: 'Ich esse am liebsten Reis mit Hähnchen und viel gegrilltem Gemüse.' },
            { word: 'Kochen', wordAr: 'الطبخ', sampleQuestionDe: 'Kochst du oft selbst oder isst du lieber auswärts?', sampleAnswerDe: 'Unter der Woche koche ich fast jeden Abend selbst, das ist gesünder.' },
            { word: 'Süßigkeiten', wordAr: 'الحلويات', sampleQuestionDe: 'Magst du lieber Schokolade oder frisches Obst?', sampleAnswerDe: 'Im Sommer esse ich am liebsten Wassermelone, im Winter manchmal Schokolade.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Restaurant & Einladungen',
          themeTitleAr: 'الموضوع B: المطعم والدعوات',
          cards: [
            { word: 'Restaurant', wordAr: 'المطعم', sampleQuestionDe: 'Gehst du gern ins Restaurant? Welches magst du?', sampleAnswerDe: 'Ja, am Wochenende gehe ich gern mit Freunden in ein mediterranes Restaurant.' },
            { word: 'Getränk', wordAr: 'المشروب', sampleQuestionDe: 'Was bestellst du im Café am liebsten?', sampleAnswerDe: 'Ich bestelle fast immer einen Cappuccino oder einen frischen Minztee.' },
            { word: 'Trinkgeld', wordAr: 'الإكرامية / البقشيش', sampleQuestionDe: 'Gibst du im Restaurant Trinkgeld, wenn der Service gut war?', sampleAnswerDe: 'Ja, wenn das Essen und der Service gut waren, gebe ich etwa zehn Prozent.' },
            { word: 'Einladung', wordAr: 'الدعوة', sampleQuestionDe: 'Kochst du gern, wenn Freunde dich besuchen?', sampleAnswerDe: 'Ja, ich liebe es, für Gäste mehrere kleine Vorspeisen vorzubereiten.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten zusammen mit Ihrem Partner / Ihrer Partnerin am Samstag ein internationales Abendessen kochen. Finden Sie eine gemeinsame Zeit zum Einkaufen und Kochen.',
        instructionAr:
          'تريد طبخ عشاء عالمي مع شريكك يوم السبت. ابحثا عن وقت مشترك للتسوق والطبخ معاً.',
        taskTitleDe: 'Gemeinsam einkaufen & Abendessen kochen (Samstag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Samstag, einigen Sie sich auf das Menü (Vorspeise, Hauptgericht, Dessert) und legen Sie die Uhrzeit fürs Einkaufen fest.',
        scenarioAr:
          'قارنا جدولي يوم السبت، واتفقا على قائمة الطعام وموعد التسوق والطبخ.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Samstag', time: '09:00 – 12:30', activity: 'Sport & Duschen', busy: true },
          { day: 'Samstag', time: '13:00 – 15:00', activity: 'Besuch bei Tante', busy: true },
          { day: 'Samstag', time: '15:30 – 22:00', activity: 'Frei', busy: false },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Samstag', time: '10:00 – 14:30', activity: 'Arbeit im Café', busy: true },
          { day: 'Samstag', time: '15:30 – 21:30', activity: 'Frei', busy: false },
        ],
        redemittel: [
          { de: 'Wann können wir am Samstag zusammen einkaufen und kochen?', ar: 'متى يمكننا التسوق والطبخ معاً يوم السبت؟' },
          { de: 'Ich arbeite bis 14:30 Uhr, aber ab 15:30 Uhr bin ich frei.', ar: 'أعمل حتى الساعة 14:30، لكنني متفرغ من الساعة 15:30.' },
          { de: 'Super! Gehen wir um 15:30 Uhr in die Markthalle und kochen um 17 Uhr bei mir?', ar: 'رائع! هل نذهب الساعة 15:30 إلى السوق ونطبخ الساعة 17 عندي؟' },
          { de: 'Wollen wir gegrilltes Gemüse, Reis und einen frischen Obstsalat machen?', ar: 'هل نحضّر خضاراً مشوية وأرزاً وسلطة فواكه طازجة؟' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann hast du am Samstag Zeit für unseren gemeinsamen Kochabend?' },
          { speaker: 'B', text: 'Ich muss bis 14:30 Uhr im Café arbeiten. Ab 15:30 Uhr habe ich den ganzen Abend frei!' },
          { speaker: 'A', text: 'Passt perfekt! Ich bin auch ab 15:30 Uhr frei. Sollen wir zuerst zusammen in der Markthalle einkaufen?' },
          { speaker: 'B', text: 'Sehr gute Idee! Was wollen wir kochen? Vielleicht Pasta mit frischem Gemüse und Tiramisu?' },
          { speaker: 'A', text: 'Klingt köstlich! Dann treffen wir uns um 15:30 Uhr am Eingang der Markthalle.' },
        ],
      },
    },
  },
];
