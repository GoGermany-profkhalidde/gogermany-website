import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_4: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 06 · KRANKENHAUS & ÄRZTEHAUS
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-06',
    setNumber: 6,
    code: 'A2-SET-06',
    titleDe: 'Modellprüfung Set 06 · Krankenhaus & Ärztehaus',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Gesundheit, Arztpraxis & Vorsorge',
    themeAr: 'المستشفى، عيادات الأطباء والصحة والوقاية',
    wegweiserTheme: 'Krankenhaus & Ärztehaus',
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
          'Sie hören fünf Telefonansagen rund um Gesundheit und Arzttermine. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول الصحة ومواعيد الأطباء. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Hausarztpraxis Dr. Lindner',
            noteHeader: 'Telefonnotiz · Blutuntersuchung',
            notePrefix: 'Neuer Termin am Dienstag um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 08:15',
            acceptedAnswers: ['08:15', '8:15', '8.15', '08.15', '8:15 Uhr', '08:15 Uhr'],
            displayAnswer: '08:15',
            transcript: [
              {
                speaker: 'Praxis Dr. Lindner',
                text: 'Guten Tag, hier spricht die Hausarztpraxis Dr. Lindner. Ihr Termin für die Blutuntersuchung am Montag muss leider verschoben werden. Wir haben einen neuen Termin für Sie am Dienstag um 8:15 Uhr reserviert. Bitte kommen Sie nüchtern.',
              },
            ],
            evidenceQuote: 'einen neuen Termin für Sie am Dienstag um 8:15 Uhr reserviert',
            explanationDe: 'Der neue Termin ist am Dienstag um 08:15 Uhr.',
            explanationAr: 'الموعد الجديد يوم الثلاثاء الساعة 08:15 صباحاً.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Rosen-Apotheke',
            noteHeader: 'Telefonnotiz · Bestelltes Medikament',
            notePrefix: 'Die Tropfen kosten zusammen',
            fieldLabel: 'Betrag',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 14,50',
            acceptedAnswers: ['14,50', '14.50', '14,50 Euro', '14,50 €', '14.50 Euro'],
            displayAnswer: '14,50',
            transcript: [
              {
                speaker: 'Rosen-Apotheke',
                text: 'Hallo Herr Mansour, hier ist die Rosen-Apotheke am Marktplatz. Ihre bestellten Augentropfen sind gerade angekommen. Sie können sie heute bis 18:30 Uhr abholen. Der Preis beträgt 14 Euro 50.',
              },
            ],
            evidenceQuote: 'Der Preis beträgt 14 Euro 50.',
            explanationDe: 'Die bestellten Augentropfen kosten 14,50 Euro.',
            explanationAr: 'سعر قطرات العين المطلوبة هو 14,50 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Praxis für Physiotherapie',
            noteHeader: 'Telefonnotiz · Rückentraining',
            notePrefix: 'Die neue Therapeutin heißt Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Kröger',
            acceptedAnswers: ['Kröger', 'Frau Kröger', 'Kroeger'],
            displayAnswer: 'Kröger',
            transcript: [
              {
                speaker: 'Physiotherapie Aktiv',
                text: 'Guten Tag, hier spricht die Physiotherapie Aktiv. Herr Weber ist diese Woche leider krank. Deshalb übernimmt unsere Kollegin Frau Kröger, K-R-Ö-G-E-R, Ihre Behandlung am Donnerstag im Raum 4.',
              },
            ],
            evidenceQuote: 'übernimmt unsere Kollegin Frau Kröger, K-R-Ö-G-E-R, Ihre Behandlung',
            explanationDe: 'Die vertretende Therapeutin heißt Frau Kröger.',
            explanationAr: 'اسم أخصائية العلاج الطبيعي البديلة هو السيدة Kröger.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Zahnklinik Nord',
            noteHeader: 'Telefonnotiz · Zahnreinigung',
            notePrefix: 'Die Behandlung findet im',
            fieldLabel: 'Stockwerk',
            noteSuffix: 'Stock statt',
            placeholder: 'z. B. 3.',
            acceptedAnswers: ['3.', '3', 'dritten', '3. OG', '3. Stock'],
            displayAnswer: '3.',
            transcript: [
              {
                speaker: 'Zahnklinik Nord',
                text: 'Guten Tag Frau Nassar, wir möchten Sie kurz an Ihre professionelle Zahnreinigung morgen um 11 Uhr erinnern. Bitte melden Sie sich direkt an der Anmeldung im dritten Stock und bringen Sie Ihre Gesundheitskarte mit.',
              },
            ],
            evidenceQuote: 'melden Sie sich direkt an der Anmeldung im dritten Stock',
            explanationDe: 'Die Anmeldung für die Zahnreinigung ist im 3. Stock.',
            explanationAr: 'التسجيل لتنظيف الأسنان موجود في الطابق الثالث (3. Stock).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Krankenkasse AOK-Service',
            noteHeader: 'Telefonnotiz · Rückrufnummer',
            notePrefix: 'Kostenlose Service-Nummer:',
            fieldLabel: 'Telefonnummer',
            placeholder: 'z. B. 0800 442290',
            acceptedAnswers: ['0800 442290', '0800-442290', '0800442290'],
            displayAnswer: '0800 442290',
            transcript: [
              {
                speaker: 'Krankenkasse Service',
                text: 'Guten Tag, hier spricht der Kundenservice Ihrer Krankenkasse. Für Ihren Antrag auf Zuschuss zum Sportkurs fehlt noch die Quittung. Bei Fragen rufen Sie uns bitte unter 0800 442290 zurück.',
              },
            ],
            evidenceQuote: 'rufen Sie uns bitte unter 0800 442290 zurück',
            explanationDe: 'Die Rückrufnummer lautet 0800 442290.',
            explanationAr: 'رقم الهاتف المجاني للاتصال هو 0800 442290.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Gesundheit und Stadtleben. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول الصحة والمدينة. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Blutspende-Aktion',
            question: 'Was bekommen die Teilnehmer nach der Blutspende im Bürgerhaus?',
            options: {
              a: 'Einen Gutschein für das Kino.',
              b: 'Ein kostenloses warmes Essen und Getränke.',
              c: 'Eine kostenlose Monatskarte für den Bus.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Stadtradio',
                text: 'Das Rote Kreuz lädt heute von 14 bis 19 Uhr zur Blutspende ins Bürgerhaus ein. Alle gesunden Erwachsenen ab 18 Jahren können helfen. Als Dankeschön warten nach der Spende eine warme Suppe, frisches Obst und Getränke kostenlos auf alle Helfer.',
              },
            ],
            evidenceQuote: 'warten nach der Spende eine warme Suppe, frisches Obst und Getränke kostenlos auf alle Helfer',
            explanationDe: 'Nach der Spende gibt es kostenlos warmes Essen und Getränke.',
            explanationAr: 'يحصل المتبرعون بعد التبرع على طعام دافئ ومشروبات مجاناً.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Apotheken-Notdienst',
            question: 'Welche Apotheke hat heute Nacht geöffnet?',
            options: {
              a: 'Die Bahnhof-Apotheke.',
              b: 'Die Park-Apotheke.',
              c: 'Die Linden-Apotheke.',
            },
            correctKey: 'c',
            transcript: [
              {
                speaker: 'Radiosprecherin',
                text: 'Hier der aktuelle Apotheken-Notdienst für unsere Stadt: Ab 20 Uhr heute Abend bis morgen früh um 8 Uhr ist die Linden-Apotheke in der Hauptstraße 12 für dringende Rezepte durchgehend für Sie da.',
              },
            ],
            evidenceQuote: 'ist die Linden-Apotheke in der Hauptstraße 12 für dringende Rezepte durchgehend für Sie da',
            explanationDe: 'Die Linden-Apotheke übernimmt heute Nacht den Notdienst.',
            explanationAr: 'صيدلية Linden-Apotheke هي المناوبة هذه الليلة.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Sport im Stadtpark',
            question: 'Für wen ist das kostenlose Morgentraining im Park gedacht?',
            options: {
              a: 'Nur für Leistungssportler.',
              b: 'Nur für Kinder unter zwölf Jahren.',
              c: 'Für Anfänger und Fortgeschrittene jeden Alters.',
            },
            correctKey: 'c',
            transcript: [
              {
                speaker: 'Gesundheitstipp',
                text: 'Fit in den Tag starten: Jeden Samstag um 9 Uhr bietet der Sportbund kostenloses Stretching und leichtes Lauftraining auf der großen Parkwiese an. Mitmachen können Anfänger und Fortgeschrittene jeden Alters – eine Anmeldung ist nicht nötig.',
              },
            ],
            evidenceQuote: 'Mitmachen können Anfänger und Fortgeschrittene jeden Alters',
            explanationDe: 'Alle Altersgruppen sowie Anfänger und Fortgeschrittene können mitmachen.',
            explanationAr: 'التدريب مفتوح للمبتدئين والمتقدمين من جميع الأعمار.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Neue Kinderklinik',
            question: 'Was ist in der neuen Kinderabteilung des Krankenhauses besonders?',
            options: {
              a: 'Eltern können im Zimmer ihrer Kinder übernachten.',
              b: 'Es gibt dort keinen Besuch am Wochenende.',
              c: 'Kinder dürfen nur morgens untersucht werden.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Lokalnachrichten',
                text: 'Nach zweijähriger Bauzeit öffnet morgen die neue Kinderklinik am Südring. Alle zwanzig Zimmer sind bunt gestaltet und verfügen über ein zusätzliches Bett, damit Mutter oder Vater direkt bei ihrem Kind übernachten können.',
              },
            ],
            evidenceQuote: 'damit Mutter oder Vater direkt bei ihrem Kind übernachten können',
            explanationDe: 'Eltern können im Zimmer direkt bei ihrem Kind übernachten.',
            explanationAr: 'يمكن للأم أو الأب المبيت مباشرة في غرفة طفلهما في العيادة الجديدة.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Sommerhitze-Hinweis',
            question: 'Was raten Ärzte bei den hohen Temperaturen am Nachmittag?',
            options: {
              a: 'Viel kaltes Eis essen und in der Sonne joggen.',
              b: 'Viel Wasser trinken und schweren Sport auf den Morgen verschieben.',
              c: 'Alle Fenster den ganzen Tag weit öffnen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Wetter & Gesundheit',
                text: 'Morgen steigen die Temperaturen auf bis zu 34 Grad. Hausärzte empfehlen, über den Tag verteilt mindestens zwei Liter Wasser zu trinken und anstrengenden Sport lieber früh am Morgen statt in der Mittagshitze zu machen.',
              },
            ],
            evidenceQuote: 'mindestens zwei Liter Wasser zu trinken und anstrengenden Sport lieber früh am Morgen ... zu machen',
            explanationDe: 'Ärzte empfehlen viel Wasser und Sport lieber am Morgen.',
            explanationAr: 'ينصح الأطباء بشرب الكثير من الماء وممارسة الرياضة الشاقة في الصباح الباكر.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Kolleginnen über Arztbesuche und Gesundheitstipps in ihren Familien. Was macht welche Person? Ordnen Sie (11–15) die passende Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين زميلتين حول مواعيد الأطباء ونصائح الصحة في عائلتيهما. طابق كل شخص (11–15) مع الخيار الصحيح (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Termine im Ärztehaus & Gesundheit im Alltag',
        maxPlays: 2,
        transcript: [
          { speaker: 'Sabine', text: 'Hallo Rania! Du warst gestern gar nicht beim Mittagessen in der Kantine – war alles in Ordnung?' },
          { speaker: 'Rania', text: 'Ja, danke der Nachfrage! Ich musste in der Mittagspause kurz zum Augenarzt, weil ich eine neue Brille zum Lesen brauche.' },
          { speaker: 'Sabine', text: 'Oh, das kenne ich! Und wie geht es deinem Bruder Karim nach seinem Fahrradunfall?' },
          { speaker: 'Rania', text: 'Viel besser! Er geht jetzt zweimal pro Woche zur Physiotherapie für sein Knie.' },
          { speaker: 'Sabine', text: 'Super! Mein Vater Herr Becker hat heute Nachmittag auch einen Termin im Ärztehaus – er lässt sich gegen Grippe impfen.' },
          { speaker: 'Rania', text: 'Das ist sehr vernünftig vor dem Winter. Und macht deine Schwester Julia eigentlich noch Yoga?' },
          { speaker: 'Sabine', text: 'Sie hat gewechselt und geht jetzt dreimal pro Woche im Hallenbad schwimmen, weil das gut für ihren Rücken ist. Nur mein kleiner Sohn Leo muss morgen zur Kontrolle beim Zahnarzt.' },
        ],
        options: [
          { key: 'a', label: 'Eine neue Lesebrille beim Augenarzt holen' },
          { key: 'b', label: 'Zur Physiotherapie für das Knie gehen' },
          { key: 'c', label: 'Sich gegen Grippe impfen lassen' },
          { key: 'd', label: 'Für den Rücken im Hallenbad schwimmen' },
          { key: 'e', label: 'Zur Kontrolle zum Zahnarzt gehen' },
          { key: 'f', label: 'Medikamente in der Apotheke abholen' },
          { key: 'g', label: 'Einen Erste-Hilfe-Kurs besuchen' },
          { key: 'h', label: 'Einen Allergietest machen' },
          { key: 'i', label: 'Einen Termin beim Ohrenarzt verschieben' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Rania',
            correctKey: 'a',
            evidenceQuote: 'Ich musste in der Mittagspause kurz zum Augenarzt, weil ich eine neue Brille zum Lesen brauche.',
            explanationDe: 'Rania geht zum Augenarzt für eine neue Lesebrille.',
            explanationAr: 'تذهب رانيا إلى طبيب العيون للحصول على نظارة قراءة جديدة.',
          },
          {
            number: 12,
            personOrTopic: 'Karim',
            correctKey: 'b',
            evidenceQuote: 'Er geht jetzt zweimal pro Woche zur Physiotherapie für sein Knie.',
            explanationDe: 'Karim geht zur Physiotherapie für sein Knie.',
            explanationAr: 'يذهب كريم إلى جلسات العلاج الطبيعي لركبته.',
          },
          {
            number: 13,
            personOrTopic: 'Herr Becker (Sabines Vater)',
            correctKey: 'c',
            evidenceQuote: 'er lässt sich gegen Grippe impfen.',
            explanationDe: 'Sabines Vater lässt sich gegen Grippe impfen.',
            explanationAr: 'يتلقى والد سابينه لقاح الإنفلونزا.',
          },
          {
            number: 14,
            personOrTopic: 'Julia',
            correctKey: 'd',
            evidenceQuote: 'geht jetzt dreimal pro Woche im Hallenbad schwimmen, weil das gut für ihren Rücken ist.',
            explanationDe: 'Julia schwimmt regelmäßig im Hallenbad für ihren Rücken.',
            explanationAr: 'تسبح يوليا في المسبح المغطى للحفاظ على صحة ظهرها.',
          },
          {
            number: 15,
            personOrTopic: 'Leo',
            correctKey: 'e',
            evidenceQuote: 'mein kleiner Sohn Leo muss morgen zur Kontrolle beim Zahnarzt.',
            explanationDe: 'Leo hat morgen eine Zahnarztkontrolle.',
            explanationAr: 'لدى ليو غداً فحص روتيني عند طبيب الأسنان.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Krankenhaus & Ärztehaus)',
        instructionDe:
          'Sie sind im Krankenhaus & Ärztehaus und lesen den Gebäude-Wegweiser. Wo müssen Sie hin? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في المستشفى ومركز الأطباء وتقرأ لوحة الإرشاد. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'STADTKLINIK & ÄRZTEHAUS – Wegweiser',
        directoryLocationTag: 'Krankenhaus & Ärztehaus',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Röntgen & Radiologie', 'Physiotherapie & Bewegungsbad', 'Umkleiden & Schließfächer'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Information & Patientenaufnahme', 'Notaufnahme (24 Stunden)', 'Klinik-Apotheke & Cafeteria „Grüner Hof“'],
          },
          {
            levelCode: '1. OG (1. Stock)',
            areas: ['Hausarztpraxis & Innere Medizin', 'Blutlabor (Zimmer 108)', 'Kinder- und Jugendmedizin'],
          },
          {
            levelCode: '2. OG (2. Stock)',
            areas: ['Augenarztpraxis', 'Hals-Nasen-Ohren-Arzt (HNO)', 'Zahnmedizin & Kieferorthopädie'],
          },
          {
            levelCode: '3. OG (3. Stock)',
            areas: ['Orthopädie & Sportmedizin', 'Hautarztpraxis (Dermatologie)', 'Ernährungsberatung'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten ein Rezept einlösen und Medikamente in der Klinik-Apotheke kaufen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Klinik-Apotheke & Cafeteria „Grüner Hof“',
            explanationDe: 'Die Klinik-Apotheke liegt im Erdgeschoss.',
            explanationAr: 'صيدلية المستشفى تقع في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Ihr Arzt hat Ihnen eine Blutabnahme im Blutlabor verschrieben.',
            options: {
              a: 'Im Untergeschoss (UG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '1. OG (1. Stock): Blutlabor (Zimmer 108)',
            explanationDe: 'Das Blutlabor befindet sich im 1. Stock (Zimmer 108).',
            explanationAr: 'مختبر الدم (Zimmer 108) يقع في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie haben starke Ohrenschmerzen und brauchen den HNO-Arzt.',
            options: {
              a: 'Im 2. Stock (2. OG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '2. OG (2. Stock): Hals-Nasen-Ohren-Arzt (HNO)',
            explanationDe: 'Die HNO-Praxis liegt im 2. Stock.',
            explanationAr: 'عيادة الأنف والأذن والحنجرة (HNO) في الطابق الثاني (2. OG).',
          },
          {
            number: 4,
            situation: 'Nach einer Sportverletzung am Fuß sollen Sie ein Röntgenbild machen lassen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Röntgen & Radiologie',
            explanationDe: 'Röntgen & Radiologie befinden sich im Untergeschoss (UG), nicht im 1. oder 3. OG – daher c.',
            explanationAr: 'قسم الأشعة (Röntgen) في الطابق السفلي (UG) وليس في الأول أو الثالث، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten sich von einem Hautarzt wegen einer Allergie beraten lassen.',
            options: {
              a: 'Im 2. Stock (2. OG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG (3. Stock): Hautarztpraxis (Dermatologie)',
            explanationDe: 'Die Hautarztpraxis ist im 3. Stock.',
            explanationAr: 'عيادة طبيب الجلدية موجودة في الطابق الثالث (3. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Gesundheits-Magazin · Alltag & Bewegung',
        articleTitle: 'Gesund durch den Alltag: Warum immer mehr Menschen zu Fuß gehen',
        articleParagraphs: [
          'Viele Menschen glauben, dass man für ein gesundes Leben jeden Tag stundenlang im Fitnessstudio trainieren muss. Eine aktuelle Studie der Universität Köln zeigt jedoch, dass schon dreißig Minuten zügiges Gehen pro Tag das Herz deutlich stärken. Besonders für Berufstätige, die lange am Schreibtisch sitzen, ist dieser einfache Ausgleich im Alltag sehr wirksam und tut auch dem Kopf gut.',
          'Deshalb starten in vielen deutschen Städten jetzt kostenlose Gehgruppen für Nachbarn und Kollegen. Jeden Dienstagabend treffen sich zum Beispiel im Stadtpark mehr als vierzig Teilnehmer jeden Alters, um gemeinsam eine Runde von vier Kilometern zu laufen. Das Tempo wird dabei immer an die Gruppe angepasst, damit niemand überfordert ist. Man braucht dafür keine teure Ausrüstung, sondern nur bequeme Schuhe und wetterfeste Kleidung.',
          'Die Teilnehmer berichten nach wenigen Wochen nicht nur von weniger Rückenschmerzen, mehr Energie und besserem Schlaf. Fast alle sagen, dass sie durch die gemeinsamen Spaziergänge neue Freunde im Viertel gefunden haben. Wer Lust hat, es einmal auszuprobieren, kann jederzeit ohne vorherige Anmeldung einfach zum Treffpunkt am Parkeingang kommen.',
        ],
        items: [
          {
            number: 6,
            statement: 'Laut der Studie aus Köln stärkt schon eine halbe Stunde schnelles Gehen am Tag das Herz.',
            correctKey: 'richtig',
            evidenceQuote: 'dass schon dreißig Minuten zügiges Gehen pro Tag das Herz deutlich stärken.',
            explanationDe: 'Der Artikel bestätigt, dass 30 Minuten zügiges Gehen das Herz stärken.',
            explanationAr: 'تؤكد الدراسة أن المشي السريع لمدة 30 دقيقة يومياً يقوّي القلب بوضوح.',
          },
          {
            number: 7,
            statement: 'Die Teilnahme an den neuen Gehgruppen im Stadtpark kostet eine hohe Gebühr.',
            correctKey: 'falsch',
            evidenceQuote: 'starten in vielen deutschen Städten jetzt kostenlose Gehgruppen für Nachbarn und Kollegen.',
            explanationDe: 'Die Gehgruppen sind kostenlos, nicht teuer.',
            explanationAr: 'مجموعات المشي مجانية تماماً ولا تتطلب أي رسوم.',
          },
          {
            number: 8,
            statement: 'Für die Gehgruppe braucht man teure Sportgeräte.',
            correctKey: 'falsch',
            evidenceQuote: 'Man braucht dafür keine teure Ausrüstung, sondern nur bequeme Schuhe und wetterfeste Kleidung.',
            explanationDe: 'Man benötigt keine teure Ausrüstung, nur bequeme Schuhe und passende Kleidung.',
            explanationAr: 'لا حاجة لمعدات باهظة الثمن، يكفي حذاء مريح وملابس مناسبة للطقس.',
          },
          {
            number: 9,
            statement: 'Viele Teilnehmer lernen bei den Spaziergängen neue Menschen aus ihrer Nachbarschaft kennen.',
            correctKey: 'richtig',
            evidenceQuote: 'dass sie durch die gemeinsamen Spaziergänge neue Freunde im Viertel gefunden haben.',
            explanationDe: 'Fast alle Teilnehmer haben dabei neue Freunde im Viertel gefunden.',
            explanationAr: 'يقول أغلب المشاركين إنهم كوّنوا صداقات جديدة في الحي بفضل المشي المشترك.',
          },
          {
            number: 10,
            statement: 'Man muss sich mindestens eine Woche vorher schriftlich für die Gehgruppe anmelden.',
            correctKey: 'falsch',
            evidenceQuote: 'kann jederzeit ohne vorherige Anmeldung einfach zum Treffpunkt am Parkeingang kommen.',
            explanationDe: 'Man kann jederzeit ohne vorherige Anmeldung mitmachen.',
            explanationAr: 'يمكن الانضمام في أي وقت دون تسجيل مسبق.',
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
            title: 'Erste-Hilfe-Kurs am Samstag',
            body: 'Anerkannter Kurs für Führerschein und Betrieb (9 Stunden). Samstags 9–17 Uhr im Rotkreuz-Haus. Gebühr: 45 Euro.',
            meta: 'Online-Anmeldung möglich',
          },
          {
            key: 'b',
            title: 'Optik Klarblick – Brillencheck gratis',
            body: 'Kostenloser Sehtest ohne Termin! Große Auswahl an modernen Brillen und Kontaktlinsen. Schüler und Studenten erhalten 15 % Rabatt.',
            meta: 'Bahnhofstraße 22',
          },
          {
            key: 'c',
            title: 'Kochkurs: Schnell & gesund kochen',
            body: 'Lernen Sie einfache Gerichte mit frischem Gemüse für die Mittagspause. Dienstags ab 18:30 Uhr in der Lehrküche Nord.',
            meta: '4 Abende · 48 Euro',
          },
          {
            key: 'd',
            title: 'Rückenschule für Büro-Angestellte',
            body: 'Gezielte Übungen gegen Nacken- und Rückenschmerzen. Von fast allen Krankenkassen zu 80 % bezuschusst. Donnerstags 17:30 Uhr.',
            meta: 'Gesundheitszentrum West',
          },
          {
            key: 'e',
            title: 'Tierarztpraxis Dr. Sommer',
            body: 'Impfungen, Vorsorge und Notfallhilfe für Hunde, Katzen und Kleintiere. Offene Sprechstunde Mo–Fr 15–18 Uhr.',
            meta: 'Gartenweg 9',
          },
          {
            key: 'f',
            title: 'Pflegedienst „Hand in Hand“',
            body: 'Wir unterstützen ältere Menschen zu Hause beim Einkaufen, bei der Körperpflege und bei Arztfahrten.',
            meta: 'Tel. 030-991122',
          },
          {
            key: 'g',
            title: 'Apotheken-Lieferservice',
            body: 'Sie sind krank und können das Haus nicht verlassen? Wir bringen Ihre Medikamente noch am selben Tag kostenlos zu Ihnen nach Hause.',
            meta: 'Bestellung bis 16 Uhr',
          },
          {
            key: 'h',
            title: 'Gebrauchtes Kinderfahrrad (20 Zoll)',
            body: 'Sehr gut erhalten, mit Licht und Korb, Farbe Blau. Nur an Selbstabholer für 65 Euro.',
            meta: 'Privatverkauf',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie arbeiten viel am Computer, haben Rückenschmerzen und suchen einen Kurs, den die Krankenkasse mitbezahlt.',
            correctKey: 'd',
            evidenceQuote: 'Rückenschule für Büro-Angestellte · Von fast allen Krankenkassen zu 80 % bezuschusst.',
            explanationDe: 'Anzeige d bietet genau eine Rückenschule mit Krankenkassen-Zuschuss.',
            explanationAr: 'الإعلان d يقدم دورة لآلام الظهر لموظفي المكاتب بدعم من التأمين الصحي.',
          },
          {
            number: 12,
            situation: 'Sie haben starkes Fieber und brauchen jemanden, der Ihnen heute Medikamente nach Hause bringt.',
            correctKey: 'g',
            evidenceQuote: 'Apotheken-Lieferservice · Wir bringen Ihre Medikamente noch am selben Tag kostenlos zu Ihnen nach Hause.',
            explanationDe: 'Der Apotheken-Lieferservice (g) liefert Medikamente am selben Tag nach Hause.',
            explanationAr: 'خدمة توصيل الصيدلية (g) توصل الأدوية إلى منزلك في نفس اليوم مجاناً.',
          },
          {
            number: 13,
            situation: 'Ihre Katze frisst schlecht und soll heute Nachmittag ohne Termin untersucht werden.',
            correctKey: 'e',
            evidenceQuote: 'Tierarztpraxis Dr. Sommer · für Hunde, Katzen... Offene Sprechstunde Mo–Fr 15–18 Uhr.',
            explanationDe: 'Die Tierarztpraxis Dr. Sommer (e) hat nachmittags offene Sprechstunde.',
            explanationAr: 'عيادة الطبيبة البيطرية (e) لديها أوقات استقبال مفتوحة بعد الظهر للقطط والحيوانات الأليفة.',
          },
          {
            number: 14,
            situation: 'Sie möchten ohne vorherige Terminvereinbarung prüfen lassen, ob Sie eine neue Brille brauchen.',
            correctKey: 'b',
            evidenceQuote: 'Optik Klarblick · Kostenloser Sehtest ohne Termin!',
            explanationDe: 'Optik Klarblick (b) bietet kostenlose Sehtests ohne Termin an.',
            explanationAr: 'محل النظارات Klarblick (b) يقدم فحص نظر مجانياً بدون موعد مسبق.',
          },
          {
            number: 15,
            situation: 'Sie suchen am Sonntagabend ein Konzert mit klassischer Musik in der Stadthalle.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet ein klassisches Konzert an.',
            explanationDe: 'Keine der acht Anzeigen betrifft ein Konzert. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان عن حفل موسيقي كلاسيكي، لذا الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Patienten-Anmeldebogen ausfüllen)',
        instructionDe:
          'Ihre Bekannte Frau Yasmin Haddad ist neu in der Hausarztpraxis Dr. Lindner. Lesen Sie den Text und ergänzen Sie die 5 fehlenden Angaben (16–20).',
        instructionAr:
          'معرفتك السيدة ياسمين حداد مريضة جديدة في عيادة الدكتور ليندنر. اقرأ النص وأكمل البيانات الخمس الناقصة (16–20).',
        situationText:
          'Frau Yasmin Haddad ist am 12.11.1994 geboren und wohnt in der Lindenstraße 27, 50674 Köln. Sie ist bei der Techniker Krankenkasse (TK) versichert. Sie verträgt leider kein Penicillin (Allergie). Im Notfall soll die Praxis ihren Ehemann Tariq Haddad unter der Nummer 0176 8834120 anrufen.',
        formTitle: 'PATIENTEN-AUFNAHMEBOGEN · Hausarztpraxis Dr. Lindner',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Yasmin Haddad' },
          { label: 'PLZ / Wohnort', value: '50674 Köln' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Geburtsdatum',
            placeholder: 'TT.MM.JJJJ',
            acceptedAnswers: ['12.11.1994', '12.11.94'],
            displayAnswer: '12.11.1994',
            evidenceQuote: 'ist am 12.11.1994 geboren',
            explanationDe: 'Ihr Geburtsdatum ist der 12.11.1994.',
            explanationAr: 'تاريخ الميلاد حسب النص هو 12.11.1994.',
          },
          {
            number: 17,
            fieldLabel: 'Straße und Hausnummer',
            placeholder: 'z. B. Lindenstraße 27',
            acceptedAnswers: ['Lindenstraße 27', 'Lindenstr. 27', 'Lindenstrasse 27'],
            displayAnswer: 'Lindenstraße 27',
            evidenceQuote: 'wohnt in der Lindenstraße 27',
            explanationDe: 'Die Wohnadresse lautet Lindenstraße 27.',
            explanationAr: 'الشارع ورقم المنزل هما Lindenstraße 27.',
          },
          {
            number: 18,
            fieldLabel: 'Krankenkasse',
            placeholder: 'z. B. TK / Techniker Krankenkasse',
            acceptedAnswers: ['Techniker Krankenkasse', 'TK', 'Techniker Krankenkasse (TK)'],
            displayAnswer: 'Techniker Krankenkasse (TK)',
            evidenceQuote: 'bei der Techniker Krankenkasse (TK) versichert',
            explanationDe: 'Ihre Krankenkasse ist die Techniker Krankenkasse (TK).',
            explanationAr: 'شركة التأمين الصحي هي Techniker Krankenkasse (TK).',
          },
          {
            number: 19,
            fieldLabel: 'Bekannte Allergien',
            placeholder: 'z. B. Penicillin',
            acceptedAnswers: ['Penicillin', 'kein Penicillin'],
            displayAnswer: 'Penicillin',
            evidenceQuote: 'Sie verträgt leider kein Penicillin (Allergie).',
            explanationDe: 'Sie hat eine Allergie gegen Penicillin.',
            explanationAr: 'لديها حساسية ضد البنسلين (Penicillin).',
          },
          {
            number: 20,
            fieldLabel: 'Notfall-Telefonnummer',
            placeholder: 'z. B. 0176 8834120',
            acceptedAnswers: ['0176 8834120', '01768834120', '0176-8834120'],
            displayAnswer: '0176 8834120',
            evidenceQuote: 'unter der Nummer 0176 8834120 anrufen',
            explanationDe: 'Die Notfallnummer ihres Mannes lautet 0176 8834120.',
            explanationAr: 'رقم الطوارئ الخاص بزوجها هو 0176 8834120.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Ihr Kollege Herr Braun liegt mit einer Grippe zu Hause. Schreiben Sie ihm eine kurze E-Mail (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'زميلك السيد براون مريض بالإنفلونزا في المنزل. اكتب له رسالة قصيرة (حوالي 30–40 كلمة) تغطي النقاط الثلاث.',
        recipientLabel: 'An: Kollege (Herr Braun)',
        situationDe:
          'Ihr Kollege ist diese Woche krankgeschrieben. Sie möchten ihm gute Besserung wünschen und Ihre Hilfe anbieten.',
        situationAr:
          'زميلك في إجازة مرضية هذا الأسبوع. تريد أن تتمنى له الشفاء العاجل وتعرض عليه المساعدة.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Wünschen Sie ihm gute Besserung und fragen Sie, wie es ihm geht.', ar: 'تمنَّ له الشفاء العاجل واسأله عن حاله.' },
          { de: 'Bieten Sie an, für ihn einzukaufen oder Medikamente zu bringen.', ar: 'اعرض عليه التسوق له أو إحضار الأدوية.' },
          { de: 'Sagen Sie, dass im Büro alles gut läuft.', ar: 'أخبره أن كل شيء يسير على ما يرام في المكتب.' },
        ],
        redemittel: [
          { de: 'Lieber Herr Braun,', ar: 'عزيزي السيد براون،' },
          { de: 'ich wünsche Ihnen von Herzen gute Besserung! Wie geht es Ihnen heute?', ar: 'أتمنى لك من القلب الشفاء العاجل! كيف حالك اليوم؟' },
          { de: 'Soll ich Ihnen heute nach der Arbeit etwas einkaufen oder aus der Apotheke bringen?', ar: 'هل أحضر لك اليوم بعد العمل شيئاً من السوبرماركت أو الصيدلية؟' },
          { de: 'Machen Sie sich keine Sorgen, im Büro läuft alles gut.', ar: 'لا تقلق، كل شيء يسير بشكل جيد في المكتب.' },
          { de: 'Viele Grüße', ar: 'مع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Lieber Herr Braun,\nich habe gehört, dass Sie krank sind, und wünsche Ihnen gute Besserung! Wie geht es Ihnen heute? Soll ich Ihnen nach der Arbeit Medikamente oder Obst vorbeibringen? Machen Sie sich keine Sorgen, im Büro läuft alles gut.\nViele Grüße\nAmir',
        modelSolutionAr:
          'عزيزي السيد براون،\nسمعت أنك مريض وأتمنى لك الشفاء العاجل! كيف حالك اليوم؟ هل أحضر لك بعد العمل أدوية أو فواكه إلى المنزل؟ لا تقلق، فكل شيء يسير على ما يرام في المكتب.\nمع أطيب التحيات\nأمير',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Mariam El-Sayed.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 29 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Tunesien.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie jetzt?', sampleAnswerDe: 'Ich wohne seit einem Jahr in Köln.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Französisch und ein bisschen Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Krankenschwester.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was sind Ihre Hobbys?', sampleAnswerDe: 'Ich koche gern gesund und gehe gern spazieren.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Nachnamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم عائلتك من فضلك؟',
          exampleWord: 'Haddad',
          sampleAnswerDe: 'H – A – D – D – A – D.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Telefonnummer?',
          promptAr: 'ما هو رقم هاتفك؟',
          exampleValue: '0176 8834120',
          sampleAnswerDe: 'Meine Nummer ist null-eins-sieben-sechs, acht-acht-drei-vier-eins-zwei-null.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Gesundheit & Ernährung sowie Sport & Bewegung. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الصحة والتغذية والرياضة والحركة، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Gesundheit & Ernährung',
          themeTitleAr: 'الموضوع A: الصحة والتغذية',
          cards: [
            { word: 'Frühstück', wordAr: 'الإفطار', sampleQuestionDe: 'Was isst du morgens zum Frühstück?', sampleAnswerDe: 'Ich esse gern Vollkornbrot mit Käse, Tomaten und trinke grünen Tee.' },
            { word: 'Krank sein', wordAr: 'المرض', sampleQuestionDe: 'Was machst du, wenn du eine Erkältung hast?', sampleAnswerDe: 'Ich bleibe im Bett, trinke viel Ingwertee und gehe bei Fieber zum Arzt.' },
            { word: 'Wasser trinken', wordAr: 'شرب الماء', sampleQuestionDe: 'Wie viel Wasser trinkst du jeden Tag?', sampleAnswerDe: 'Ich habe immer eine Flasche dabei und trinke ungefähr zwei Liter.' },
            { word: 'Gemüse', wordAr: 'الخضروات', sampleQuestionDe: 'Welches Gemüse isst du am liebsten?', sampleAnswerDe: 'Ich mag Brokkoli, Paprika und frischen Salat sehr gern.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Sport & Bewegung',
          themeTitleAr: 'الموضوع B: الرياضة والحركة',
          cards: [
            { word: 'Spazieren gehen', wordAr: 'المشي / التنزه', sampleQuestionDe: 'Gehst du nach der Arbeit oft spazieren?', sampleAnswerDe: 'Ja, ich laufe jeden Abend mindestens zwanzig Minuten im Park.' },
            { word: 'Fahrrad', wordAr: 'الدراجة الهوائية', sampleQuestionDe: 'Fährst du mit dem Fahrrad zur Arbeit oder zum Kurs?', sampleAnswerDe: 'Bei schönem Wetter fahre ich sehr gern mit dem Fahrrad.' },
            { word: 'Fitnessstudio', wordAr: 'النادي الرياضي', sampleQuestionDe: 'Trainierst du lieber im Fitnessstudio oder draußen?', sampleAnswerDe: 'Ich trainiere lieber draußen an der frischen Luft.' },
            { word: 'Treppen steigen', wordAr: 'صعود الدرج', sampleQuestionDe: 'Nimmst du im Gebäude die Treppe oder den Aufzug?', sampleAnswerDe: 'Bis in den dritten Stock nehme ich fast immer die Treppe.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Ihr gemeinsamer Freund Lukas liegt nach einer kleinen Knie-Operation im Krankenhaus. Finden Sie am Mittwoch eine gemeinsame Zeit für den Besuch und überlegen Sie, was Sie mitbringen.',
        instructionAr:
          'صديقكما المشترك لوكاس في المستشفى بعد عملية بسيطة في الركبة. ابحثا عن وقت مشترك يوم الأربعاء لزيارته وقررا ماذا ستحضران له.',
        taskTitleDe: 'Krankenbesuch im Krankenhaus planen (Mittwoch)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Mittwoch, finden Sie eine gemeinsame Besuchszeit (Besuchszeit im Krankenhaus: 14–19 Uhr) und besprechen Sie das Mitbringsel (Obst, Zeitschriften, Blumen).',
        scenarioAr:
          'قارنا جدولي يوم الأربعاء وحددا وقتاً مشتركاً للزيارة (ساعات الزيارة 14–19) وما ستحضرانه معكما.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Mittwoch', time: '09:00 – 13:30', activity: 'Arbeit / Büro', busy: true },
          { day: 'Mittwoch', time: '14:00 – 15:30', activity: 'Zahnarzttermin', busy: true },
          { day: 'Mittwoch', time: '16:00 – 18:30', activity: 'Frei', busy: false },
          { day: 'Mittwoch', time: '19:00 – 20:30', activity: 'Kochkurs', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Mittwoch', time: '08:30 – 12:30', activity: 'Deutschkurs', busy: true },
          { day: 'Mittwoch', time: '13:00 – 15:00', activity: 'Einkaufen & Kochen', busy: true },
          { day: 'Mittwoch', time: '15:30 – 18:30', activity: 'Frei', busy: false },
          { day: 'Mittwoch', time: '19:00 – 21:00', activity: 'Fußballtraining', busy: true },
        ],
        redemittel: [
          { de: 'Wann hast du am Mittwoch Zeit für den Besuch bei Lukas?', ar: 'متى لديك وقت يوم الأربعاء لزيارة لوكاس؟' },
          { de: 'Um 14 Uhr kann ich leider nicht, da habe ich einen Zahnarzttermin.', ar: 'الساعة 14 لا أستطيع للأسف لأن لدي موعد عند طبيب الأسنان.' },
          { de: 'Wie wäre es um 16:30 Uhr vor dem Haupteingang?', ar: 'ما رأيك في الساعة 16:30 أمام المدخل الرئيسي؟' },
          { de: 'Das passt mir sehr gut! Was sollen wir ihm mitbringen?', ar: 'هذا يناسبني جداً! ماذا يجب أن نحضر له معنا؟' },
          { de: 'Ich bringe frisches Obst mit und du kannst eine Zeitschrift kaufen.', ar: 'سأحضر فواكه طازجة ويمكنك أنت شراء مجلة.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Hallo! Wollen wir Lukas am Mittwoch im Krankenhaus besuchen? Wann hast du Zeit?' },
          { speaker: 'Teilnehmer/in B', text: 'Gern! Ab 15:30 Uhr bin ich frei. Passt dir 15:30 Uhr?' },
          { speaker: 'Teilnehmer/in A', text: 'Um 15:30 Uhr komme ich gerade erst vom Zahnarzt. Geht es auch um 16:15 Uhr?' },
          { speaker: 'Teilnehmer/in B', text: 'Ja, 16:15 Uhr ist perfekt! Wir können uns vor dem Haupteingang treffen. Was bringen wir mit?' },
          { speaker: 'Teilnehmer/in A', text: 'Ich kaufe Äpfel und Trauben, und du bringst vielleicht eine Sportzeitschrift mit?' },
          { speaker: 'Teilnehmer/in B', text: 'Super Idee! Dann bis Mittwoch um 16:15 Uhr!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * SET 07 · SPORT- & FREIZEITBAD
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-07',
    setNumber: 7,
    code: 'A2-SET-07',
    titleDe: 'Modellprüfung Set 07 · Sport- & Freizeitbad',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Sport, Schwimmen & Freizeitaktivitäten',
    themeAr: 'الرياضة، المسبح والأنشطة الترفيهية',
    wegweiserTheme: 'Sport- & Freizeitbad',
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
          'Sie hören fünf Telefonansagen von Sportvereinen und Freizeitanbietern. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية من النوادي الرياضية ومراكز الترفيه. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Schwimmschule Delphin',
            noteHeader: 'Telefonnotiz · Kinderschwimmkurs',
            notePrefix: 'Der Kurs beginnt am',
            fieldLabel: 'Datum',
            placeholder: 'z. B. 14. Mai',
            acceptedAnswers: ['14. Mai', '14.05.', '14.05', '14.5.', '14.5', '14 Mai'],
            displayAnswer: '14. Mai',
            transcript: [
              {
                speaker: 'Schwimmschule Delphin',
                text: 'Guten Tag, hier spricht die Schwimmschule Delphin im Freizeitbad. Wir freuen uns über die Anmeldung Ihrer Tochter. Der Anfängerkurs startet wie geplant am 14. Mai um 15 Uhr im Lehrschwimmbecken.',
              },
            ],
            evidenceQuote: 'Der Anfängerkurs startet wie geplant am 14. Mai um 15 Uhr',
            explanationDe: 'Der Schwimmkurs beginnt am 14. Mai.',
            explanationAr: 'تبدأ دورة السباحة يوم 14 مايو (14. Mai).',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Fitnessstudio FitPlus',
            noteHeader: 'Telefonnotiz · Probetraining',
            notePrefix: 'Treffpunkt mit Trainer Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Neumann',
            acceptedAnswers: ['Neumann', 'Herr Neumann'],
            displayAnswer: 'Neumann',
            transcript: [
              {
                speaker: 'Fitnessstudio FitPlus',
                text: 'Hallo Herr Salim, hier ist das Fitnessstudio FitPlus. Ihr kostenloses Probetraining findet morgen um 18 Uhr statt. Fragen Sie am Empfang bitte nach unserem Trainer Herrn Neumann, N-E-U-M-A-N-N. Bitte bringen Sie saubere Hallenschuhe mit.',
              },
            ],
            evidenceQuote: 'nach unserem Trainer Herrn Neumann, N-E-U-M-A-N-N',
            explanationDe: 'Der Trainer heißt Herr Neumann.',
            explanationAr: 'اسم المدرب هو السيد Neumann.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Tennisclub Grünewald',
            noteHeader: 'Telefonnotiz · Hallenplatz reserviert',
            notePrefix: 'Preis für eine Stunde:',
            fieldLabel: 'Preis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 18',
            acceptedAnswers: ['18', '18 Euro', '18 €', '18,00'],
            displayAnswer: '18',
            transcript: [
              {
                speaker: 'Tennisclub Grünewald',
                text: 'Guten Tag, hier ist der Tennisclub Grünewald. Wegen des Regens haben wir Ihren Termin auf Platz 2 in der Halle verlegt. Die Hallengebühr beträgt 18 Euro pro Stunde und kann direkt vor Ort bezahlt werden.',
              },
            ],
            evidenceQuote: 'Die Hallengebühr beträgt 18 Euro pro Stunde',
            explanationDe: 'Eine Stunde auf dem Hallenplatz kostet 18 Euro.',
            explanationAr: 'تكلفة الساعة الواحدة في الملعب المغطى هي 18 يورو.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Fahrradverleih Am See',
            noteHeader: 'Telefonnotiz · E-Bike-Reservierung',
            notePrefix: 'Abholung spätestens um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 10:30',
            acceptedAnswers: ['10:30', '10.30', '10:30 Uhr', 'halb elf'],
            displayAnswer: '10:30',
            transcript: [
              {
                speaker: 'Fahrradverleih Am See',
                text: 'Hallo, hier spricht der Fahrradverleih am Bootshafen. Ihre zwei E-Bikes für Sonntag sind reserviert. Bitte holen Sie die Räder spätestens bis 10:30 Uhr ab, sonst müssen wir sie weitervermieten.',
              },
            ],
            evidenceQuote: 'holen Sie die Räder spätestens bis 10:30 Uhr ab',
            explanationDe: 'Die Fahrräder müssen bis spätestens 10:30 Uhr abgeholt werden.',
            explanationAr: 'يجب استلام الدراجات الكهربائية في موعد أقصاه الساعة 10:30.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Yoga-Studio Harmonie',
            noteHeader: 'Telefonnotiz · Kursort geändert',
            notePrefix: 'Der Abendkurs findet statt in Raum',
            fieldLabel: 'Raumnummer',
            placeholder: 'z. B. 12',
            acceptedAnswers: ['12', 'Raum 12', 'zwölf'],
            displayAnswer: '12',
            transcript: [
              {
                speaker: 'Yoga-Studio Harmonie',
                text: 'Guten Tag liebe Kursteilnehmer, eine kurze Info für heute Abend: Weil in Raum 5 der Boden repariert wird, findet der Yoga-Kurs um 19 Uhr heute ausnahmsweise im großen Raum 12 statt. Matten liegen bereit.',
              },
            ],
            evidenceQuote: 'findet der Yoga-Kurs um 19 Uhr heute ausnahmsweise im großen Raum 12 statt',
            explanationDe: 'Der Yoga-Kurs findet heute in Raum 12 statt.',
            explanationAr: 'تُعقد حصة اليوغا اليوم استثنائياً في القاعة رقم 12.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen über Sport und Freizeit. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول الرياضة وأوقات الفراغ. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Freibad-Saisonstart',
            question: 'Was gilt am Eröffnungstag im städtischen Freibad?',
            options: {
              a: 'Der Eintritt ist für alle Besucher frei.',
              b: 'Nur Vereinsmitglieder dürfen schwimmen.',
              c: 'Das Bad öffnet erst ab 15 Uhr.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Lokalradio',
                text: 'Endlich Sommer! Morgen um 9 Uhr eröffnet das städtische Freibad die neue Saison. Zur Feier des Tages ist der Eintritt am ganzen Eröffnungstag für alle Kinder und Erwachsenen komplett kostenlos.',
              },
            ],
            evidenceQuote: 'ist der Eintritt am ganzen Eröffnungstag für alle Kinder und Erwachsenen komplett kostenlos',
            explanationDe: 'Am Eröffnungstag ist der Eintritt für alle kostenlos.',
            explanationAr: 'الدخول مجاني تماماً للجميع طوال يوم الافتتاح.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Stadtlauf am Sonntag',
            question: 'Warum sind am Sonntagvormittag einige Straßen in der Innenstadt gesperrt?',
            options: {
              a: 'Wegen einer Baustelle an der Brücke.',
              b: 'Wegen des jährlichen Stadtlaufs.',
              c: 'Wegen eines großen Flohmarkts.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Verkehrsfunk',
                text: 'Hinweis für Autofahrer: Am Sonntag zwischen 8 und 13 Uhr bleiben die Ringstraße und der Marktplatz wegen unseres jährlichen Stadtlaufs für den Autoverkehr gesperrt. Die Straßenbahnen fahren jedoch planmäßig.',
              },
            ],
            evidenceQuote: 'wegen unseres jährlichen Stadtlaufs für den Autoverkehr gesperrt',
            explanationDe: 'Die Straßen sind wegen des Stadtlaufs gesperrt.',
            explanationAr: 'الشوارع مغلقة صباح الأحد بسبب سباق الجري السنوي للمدينة (Stadtlauf).',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Familien-Sonntag im Hallenbad',
            question: 'Was kostet die Familienkarte am Sonntag im Freizeitbad?',
            options: {
              a: '12 Euro für alle zusammen.',
              b: '25 Euro pro Person.',
              c: '5 Euro nur für Kinder.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Freizeittipp',
                text: 'Tipp bei Regenwetter: Im Freizeitbad Aquawelt gibt es jeden Sonntag das Familienticket. Bis zu zwei Erwachsene und drei Kinder zahlen zusammen nur 12 Euro für den gesamten Tag inklusive Rutschenparadies.',
              },
            ],
            evidenceQuote: 'zahlen zusammen nur 12 Euro für den gesamten Tag',
            explanationDe: 'Die Familienkarte kostet zusammen 12 Euro.',
            explanationAr: 'تبلغ تكلفة التذكرة العائلية 12 يورو للجميع معاً طوال اليوم.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Neue Kletterhalle',
            question: 'Was können Besucher in der neuen Kletterhalle vor Ort ausleihen?',
            options: {
              a: 'Fahrräder und Helme.',
              b: 'Kletterschuhe und Sicherheitsgurte.',
              c: 'Badeanzüge und Handtücher.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Sportnachrichten',
                text: 'Hoch hinaus geht es ab Freitag in der neuen Kletterhalle im Gewerbepark. Anfänger müssen keine eigene Ausrüstung kaufen: Kletterschuhe und Sicherheitsgurte kann man direkt an der Kasse günstig ausleihen.',
              },
            ],
            evidenceQuote: 'Kletterschuhe und Sicherheitsgurte kann man direkt an der Kasse günstig ausleihen',
            explanationDe: 'Kletterschuhe und Sicherheitsgurte werden vor Ort verliehen.',
            explanationAr: 'يمكن استئجار أحذية التسلق وأحزمة الأمان مباشرة من شباك التذاكر.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Ausflugswetter am Wochenende',
            question: 'Welcher Tag eignet sich laut Wetterbericht besser für Sport im Freien?',
            options: {
              a: 'Samstag, weil es sonnig und mild bleibt.',
              b: 'Sonntag, weil es besonders warm wird.',
              c: 'Keiner von beiden, es schneit das ganze Wochenende.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Wetterredaktion',
                text: 'Das Wochenendwetter für Sportfans: Der Samstag wird freundlich mit viel Sonne und angenehmen 21 Grad – ideal für eine Radtour. Am Sonntag ziehen dagegen dichte Wolken mit kräftigem Regen auf.',
              },
            ],
            evidenceQuote: 'Der Samstag wird freundlich mit viel Sonne und angenehmen 21 Grad – ideal für eine Radtour.',
            explanationDe: 'Am Samstag ist es sonnig und mild, während es am Sonntag regnet.',
            explanationAr: 'يوم السبت مشمس ولطيف ومثالي للرياضة في الخارج، بينما تمطر يوم الأحد.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden über die Sportpläne ihrer Clique am Wochenende. Welcher Freund macht welchen Sport? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقين حول خططهما الرياضية وخطط أصدقائهما في عطلة نهاية الأسبوع. طابق كل شخص (11–15) مع الرياضة الصحيحة (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Sportpläne unserer Freunde am Wochenende',
        maxPlays: 2,
        transcript: [
          { speaker: 'Tobias', text: 'Hallo Omar! Hast du schon Pläne für das sportliche Wochenende?' },
          { speaker: 'Omar', text: 'Ja klar! Am Samstagmorgen spiele ich mit meinem Bruder Fußball im Stadtpark.' },
          { speaker: 'Tobias', text: 'Cool! Ich fahre am Samstag mit dem Fahrrad dreißig Kilometer rund um den großen See.' },
          { speaker: 'Omar', text: 'Das klingt anstrengend! Kommt unsere Freundin Alina mit?' },
          { speaker: 'Tobias', text: 'Nein, Alina geht lieber ins Sportbad und zieht ihre Bahnen im Schwimmbecken.' },
          { speaker: 'Omar', text: 'Und was machen eigentlich Marco und Selma am Sonntag?' },
          { speaker: 'Tobias', text: 'Marco spielt mit seinem Nachbarn Tennis in der neuen Halle. Und Selma probiert zum ersten Mal einen Kurs in der Kletterhalle aus!' },
        ],
        options: [
          { key: 'a', label: 'Fußball im Stadtpark spielen' },
          { key: 'b', label: 'Eine Fahrradtour um den See machen' },
          { key: 'c', label: 'Im Sportbad schwimmen gehen' },
          { key: 'd', label: 'In der Halle Tennis spielen' },
          { key: 'e', label: 'In der Kletterhalle klettern' },
          { key: 'f', label: 'Einen Tanzkurs besuchen' },
          { key: 'g', label: 'Im Gebirge wandern' },
          { key: 'h', label: 'Tischtennis im Jugendzentrum spielen' },
          { key: 'i', label: 'Im Fitnessstudio Gewichte heben' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Omar',
            correctKey: 'a',
            evidenceQuote: 'Am Samstagmorgen spiele ich mit meinem Bruder Fußball im Stadtpark.',
            explanationDe: 'Omar spielt am Samstagmorgen Fußball im Stadtpark.',
            explanationAr: 'يلعب عمر كرة القدم صباح السبت في الحديقة العامة.',
          },
          {
            number: 12,
            personOrTopic: 'Tobias',
            correctKey: 'b',
            evidenceQuote: 'Ich fahre am Samstag mit dem Fahrrad dreißig Kilometer rund um den großen See.',
            explanationDe: 'Tobias macht eine Fahrradtour um den See.',
            explanationAr: 'يقوم توبياس بجولة بالدراجة حول البحيرة.',
          },
          {
            number: 13,
            personOrTopic: 'Alina',
            correctKey: 'c',
            evidenceQuote: 'Alina geht lieber ins Sportbad und zieht ihre Bahnen im Schwimmbecken.',
            explanationDe: 'Alina geht im Sportbad schwimmen.',
            explanationAr: 'تذهب ألينا للسباحة في المسبح الرياضي.',
          },
          {
            number: 14,
            personOrTopic: 'Marco',
            correctKey: 'd',
            evidenceQuote: 'Marco spielt mit seinem Nachbarn Tennis in der neuen Halle.',
            explanationDe: 'Marco spielt Tennis in der Halle.',
            explanationAr: 'يلعب ماركو التنس في الصالة المغطاة.',
          },
          {
            number: 15,
            personOrTopic: 'Selma',
            correctKey: 'e',
            evidenceQuote: 'Selma probiert zum ersten Mal einen Kurs in der Kletterhalle aus!',
            explanationDe: 'Selma besucht einen Kurs in der Kletterhalle.',
            explanationAr: 'تجرب سلمى دورة في صالة التسلق لأول مرة.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Sport- & Freizeitbad)',
        instructionDe:
          'Sie besuchen das neue Sport- & Freizeitbad und lesen den Wegweiser. Wo finden Sie das passende Angebot? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت تزور مركز السباحة والرياضة وتقرأ لوحة الإرشاد. أين تجد القسم المناسب؟ اختر a أو b أو c.',
        directoryTitle: 'AQUAWELT · SPORT- & FREIZEITBAD – Wegweiser',
        directoryLocationTag: 'Sport- & Freizeitbad',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Kegelbahn & Billard', 'Tischtennis-Halle', 'Geräteverleih & Fahrradkeller'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Kasse & Badeshop (Bademode, Schwimmbrillen)', 'Umkleiden & Duschen', '50-Meter-Sportbecken & Kinder-Planschbecken'],
          },
          {
            levelCode: '1. OG (1. Stock)',
            areas: ['Sauna-Landschaft & Dampfbad (ab 16 Jahren)', 'Massage & Ruheraum', 'Bistro „Welle“ (Snacks & Salate)'],
          },
          {
            levelCode: '2. OG (2. Stock)',
            areas: ['Fitness-Studio & Kursraum (Yoga, Zumba)', 'Badminton- & Squashplätze', 'Büro der Schwimmschule'],
          },
          {
            levelCode: 'Außenbereich (Garten)',
            areas: ['Beachvolleyball-Feld', 'Liegewiese & Spielplatz', 'Eis-Kiosk'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie haben Ihre Schwimmbrille vergessen und möchten schnell eine neue kaufen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Kasse & Badeshop (Bademode, Schwimmbrillen)',
            explanationDe: 'Der Badeshop mit Schwimmbrillen befindet sich im Erdgeschoss.',
            explanationAr: 'متجر مستلزمات السباحة والنظارات موجود في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Nach dem Schwimmen möchten Sie sich in der Sauna entspannen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '1. OG (1. Stock): Sauna-Landschaft & Dampfbad (ab 16 Jahren)',
            explanationDe: 'Die Sauna-Landschaft ist im 1. Stock.',
            explanationAr: 'قسم الساونا وحمام البخار موجود في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie möchten Ihren Sohn persönlich für einen Schwimmkurs anmelden.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG (2. Stock): Büro der Schwimmschule',
            explanationDe: 'Das Büro der Schwimmschule liegt im 2. Stock.',
            explanationAr: 'مكتب مدرسة السباحة يقع في الطابق الثاني (2. OG).',
          },
          {
            number: 4,
            situation: 'Sie möchten mit Freunden bei gutem Wetter Beachvolleyball spielen.',
            options: {
              a: 'Im Untergeschoss (UG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'Außenbereich (Garten): Beachvolleyball-Feld',
            explanationDe: 'Das Beachvolleyball-Feld ist im Außenbereich (Garten) – nicht im UG oder 2. OG, also c.',
            explanationAr: 'ملعب الكرة الطائرة الشاطئية في الساحة الخارجية (Außenbereich) وليس في UG أو الطابق الثاني، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten im Gebäude eine Runde Tischtennis spielen.',
            options: {
              a: 'Im Untergeschoss (UG).',
              b: 'Im Erdgeschoss (EG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'UG (Untergeschoss): Tischtennis-Halle',
            explanationDe: 'Die Tischtennis-Halle befindet sich im Untergeschoss.',
            explanationAr: 'قاعة تنس الطاولة موجودة في الطابق السفلي (UG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Stadtpost · Sport & Freizeit',
        articleTitle: 'Gemeinsam aktiv: Der neue Sportpark am Fluss begeistert alle Generationen',
        articleParagraphs: [
          'Vor einem Jahr war die große Wiese am Flussufer noch kaum genutzt und abends oft menschenleer. Seit diesem Frühling lockt dort jedoch der neue städtische Sportpark täglich hunderte Besucher aus allen Stadtteilen an. Auf dem modernen Gelände gibt es zwei Basketballfelder, eine weiche Laufbahn und stabile Fitnessgeräte im Freien, die jeder rund um die Uhr kostenlos benutzen darf.',
          'Besonders beliebt bei jungen Familien ist der wöchentliche Familientag am Sonntagnachmittag. Dann bringen Trainer aus örtlichen Sportvereinen Bälle, Springseile und Tischtennisschläger mit und zeigen Kindern sowie Eltern neue Bewegungsspiele. Zwischendurch gibt es kurze Pausen im Schatten, und wer nach dem Sport durstig ist, kann sich an drei neuen Trinkwasserbrunnen kostenlos frisches Wasser abfüllen.',
          'Auch an ältere Menschen haben die Planer von Anfang an gedacht: Neben den Sportflächen stehen viele schattige Bänke unter alten Bäumen, und alle Wege sind breit, hell beleuchtet und eben gebaut. Wegen des großen Erfolgs plant die Stadt im kommenden Sommer noch eine kleine Skaterbahn für Jugendliche.',
        ],
        items: [
          {
            number: 6,
            statement: 'Für die Nutzung der Fitnessgeräte im Sportpark muss man Eintritt bezahlen.',
            correctKey: 'falsch',
            evidenceQuote: 'die jeder rund um die Uhr kostenlos benutzen darf.',
            explanationDe: 'Alle Geräte im Sportpark dürfen kostenlos benutzt werden.',
            explanationAr: 'استخدام الأجهزة الرياضية في الحديقة مجاني تماماً على مدار الساعة.',
          },
          {
            number: 7,
            statement: 'Am Sonntagnachmittag zeigen Vereinstrainer Kindern und Eltern Bewegungsspiele.',
            correctKey: 'richtig',
            evidenceQuote: 'Dann bringen Trainer aus örtlichen Sportvereinen Bälle, Springseile und Tischtennisschläger mit und zeigen Kindern sowie Eltern neue Bewegungsspiele.',
            explanationDe: 'Jeden Sonntagnachmittag leiten Vereinstrainer gemeinsame Bewegungsspiele an.',
            explanationAr: 'يقدم مدربو الأندية المحلية بعد ظهر الأحد ألعاباً حركية للأطفال والأهل.',
          },
          {
            number: 8,
            statement: 'Im Sportpark gibt es kostenloses Trinkwasser an Brunnen.',
            correctKey: 'richtig',
            evidenceQuote: 'kann sich an drei neuen Trinkwasserbrunnen kostenlos frisches Wasser abfüllen.',
            explanationDe: 'An drei Trinkwasserbrunnen gibt es kostenlos frisches Wasser.',
            explanationAr: 'تتوفر ثلاث نوافير لمياه الشرب المجانية في الحديقة.',
          },
          {
            number: 9,
            statement: 'Der Park ist nur für junge Leistungssportler geeignet und hat keine Sitzmöglichkeiten.',
            correctKey: 'falsch',
            evidenceQuote: 'Auch an ältere Menschen haben die Planer von Anfang an gedacht: Neben den Sportflächen stehen viele schattige Bänke unter alten Bäumen',
            explanationDe: 'Der Park bietet viele schattige Bänke und ebene Wege speziell auch für ältere Menschen.',
            explanationAr: 'توفر الحديقة مقاعد مظللة وممرات مستوية تناسب كبار السن أيضاً.',
          },
          {
            number: 10,
            statement: 'Im nächsten Sommer soll zusätzlich eine Skaterbahn für Jugendliche gebaut werden.',
            correctKey: 'richtig',
            evidenceQuote: 'plant die Stadt im kommenden Sommer noch eine kleine Skaterbahn für Jugendliche.',
            explanationDe: 'Für den kommenden Sommer ist eine kleine Skaterbahn geplant.',
            explanationAr: 'تخطط المدينة لبناء مضمار تزلج صغير للشباب في الصيف المقبل.',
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
            title: 'Lauftreff für Anfänger',
            body: 'Wir laufen langsam und ohne Leistungsdruck 3 bis 5 Kilometer im Stadtwald. Jeden Mittwoch um 18 Uhr. Teilnahme kostenlos!',
            meta: 'Treffpunkt Waldparkplatz',
          },
          {
            key: 'b',
            title: 'Sport-Secondhand-Börse',
            body: 'Günstige gebrauchte Tennisschläger, Fußballschuhe, Rucksäcke und Sportkleidung für Kinder und Erwachsene.',
            meta: 'Samstag 10–15 Uhr · Turnhalle Mitte',
          },
          {
            key: 'c',
            title: 'Schwimmkurs nur für Frauen',
            body: 'Sicher schwimmen lernen in kleiner Gruppe mit weiblicher Trainerin. Freitags 19–20 Uhr im Hallenbad Süd.',
            meta: '8 Termine · 72 Euro',
          },
          {
            key: 'd',
            title: 'Kanuverleih am Fluss',
            body: 'Mieten Sie Kanus für 2 bis 4 Personen inklusive Schwimmwesten. Ideal für Familienausflüge am Wochenende.',
            meta: 'Täglich Mai–September',
          },
          {
            key: 'e',
            title: 'Fahrrad-Werkstatt Schnellfit',
            body: 'Platter Reifen oder defekte Bremse? Wir reparieren alle Fahrräder innerhalb von 24 Stunden zu fairen Preisen.',
            meta: 'Mühlenweg 14',
          },
          {
            key: 'f',
            title: 'Schachclub Königsspringer',
            body: 'Neue Mitglieder jeden Alters sind herzlich willkommen! Offener Spieleabend jeden Donnerstag ab 18:30 Uhr.',
            meta: 'Bürgerzentrum Raum 3',
          },
          {
            key: 'g',
            title: 'Tischtennis-Partner gesucht',
            body: 'Ich (32) spiele auf mittlerem Niveau und suche jemanden für regelmäßige Matches am Dienstagabend im Freizeitbad.',
            meta: 'Kontakt: dennis.tt@mail.de',
          },
          {
            key: 'h',
            title: 'Kinder-Ferienlager im Sommer',
            body: 'Eine Woche Sport, Basteln und Lagerfeuer für Kinder von 8 bis 13 Jahren in den Sommerferien.',
            meta: 'Anmeldung bis 15. Juni',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Ihre Schwester möchte in einer reinen Frauengruppe schwimmen lernen.',
            correctKey: 'c',
            evidenceQuote: 'Schwimmkurs nur für Frauen · mit weiblicher Trainerin.',
            explanationDe: 'Anzeige c bietet einen Schwimmkurs ausschließlich für Frauen.',
            explanationAr: 'الإعلان c يقدم دورة سباحة مخصصة للنساء فقط مع مدربة.',
          },
          {
            number: 12,
            situation: 'Die Bremse an Ihrem Fahrrad funktioniert nicht mehr und soll schnell repariert werden.',
            correctKey: 'e',
            evidenceQuote: 'Fahrrad-Werkstatt Schnellfit · defekte Bremse? Wir reparieren alle Fahrräder innerhalb von 24 Stunden',
            explanationDe: 'Die Fahrrad-Werkstatt Schnellfit (e) repariert Bremsen innerhalb von 24 Stunden.',
            explanationAr: 'ورشة الدراجات Schnellfit (e) تصلح المكابح خلال 24 ساعة.',
          },
          {
            number: 13,
            situation: 'Sie möchten ohne Kosten in einer Gruppe langsam mit dem Joggen anfangen.',
            correctKey: 'a',
            evidenceQuote: 'Lauftreff für Anfänger · langsam und ohne Leistungsdruck ... Teilnahme kostenlos!',
            explanationDe: 'Der Lauftreff (a) ist speziell für Anfänger und kostenlos.',
            explanationAr: 'مجموعة الجري للمبتدئين (a) مجانية وتناسب المبتدئين بدون ضغط.',
          },
          {
            number: 14,
            situation: 'Sie suchen preiswerte, gebrauchte Fußballschuhe für Ihren zehnjährigen Sohn.',
            correctKey: 'b',
            evidenceQuote: 'Sport-Secondhand-Börse · Günstige gebrauchte Tennisschläger, Fußballschuhe... für Kinder',
            explanationDe: 'Auf der Sport-Secondhand-Börse (b) gibt es günstige gebrauchte Fußballschuhe.',
            explanationAr: 'في سوق المعدات الرياضية المستعملة (b) تتوفر أحذية كرة قدم مستعملة بأسعار مناسبة.',
          },
          {
            number: 15,
            situation: 'Sie möchten einen Skikurs in den Winterferien buchen.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet einen Skikurs im Winter an.',
            explanationDe: 'Es gibt keine Anzeige für einen Skikurs. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان عن دورة تزلج على الجليد، لذلك الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Mitgliedsantrag Sportverein ausfüllen)',
        instructionDe:
          'Ihr Freund Herr Rami Mansour möchte Mitglied im Sportverein „Blau-Weiß“ werden. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'يريد صديقك السيد رامي منصور الانضمام إلى نادي الرياضة «Blau-Weiß». أكمل البيانات الخمس الناقصة (16–20) في الاستمارة.',
        situationText:
          'Herr Rami Mansour ist am 04.07.1998 geboren und wohnt in der Sportplatzstraße 11, 20255 Hamburg. Er möchte ab dem 01.09. in der Abteilung Badminton mitspielen. Als Student zahlt er den ermäßigten Monatsbeitrag von 15 Euro per Bankeinzug. Seine Handynummer ist 0152 6743910.',
        formTitle: 'MITGLIEDSANTRAG · Sportverein Blau-Weiß Hamburg',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Rami Mansour' },
          { label: 'PLZ / Ort', value: '20255 Hamburg' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Geburtsdatum',
            placeholder: 'TT.MM.JJJJ',
            acceptedAnswers: ['04.07.1998', '4.7.1998', '04.07.98'],
            displayAnswer: '04.07.1998',
            evidenceQuote: 'ist am 04.07.1998 geboren',
            explanationDe: 'Geburtsdatum laut Text: 04.07.1998.',
            explanationAr: 'تاريخ الميلاد هو 04.07.1998.',
          },
          {
            number: 17,
            fieldLabel: 'Gewünschte Sportabteilung',
            placeholder: 'z. B. Badminton',
            acceptedAnswers: ['Badminton'],
            displayAnswer: 'Badminton',
            evidenceQuote: 'in der Abteilung Badminton mitspielen',
            explanationDe: 'Er möchte in der Abteilung Badminton spielen.',
            explanationAr: 'يرغب في التسجيل بقسم الريشة الطائرة (Badminton).',
          },
          {
            number: 18,
            fieldLabel: 'Eintrittsdatum (ab wann?)',
            placeholder: 'z. B. 01.09.',
            acceptedAnswers: ['01.09.', '01.09', '1.9.', '1.9', '1. September', '01. September'],
            displayAnswer: '01.09.',
            evidenceQuote: 'möchte ab dem 01.09. in der Abteilung Badminton mitspielen',
            explanationDe: 'Die Mitgliedschaft beginnt am 01.09.',
            explanationAr: 'تبدأ العضوية في تاريخ 01.09.',
          },
          {
            number: 19,
            fieldLabel: 'Monatlicher Beitrag (Student)',
            placeholder: 'z. B. 15 Euro',
            acceptedAnswers: ['15', '15 Euro', '15 €', '15,00', '15,00 Euro'],
            displayAnswer: '15 Euro',
            evidenceQuote: 'den ermäßigten Monatsbeitrag von 15 Euro',
            explanationDe: 'Der ermäßigte Beitrag beträgt 15 Euro.',
            explanationAr: 'الاشتراك الشهري المخفض للطلاب هو 15 يورو.',
          },
          {
            number: 20,
            fieldLabel: 'Handynummer',
            placeholder: 'z. B. 0152 6743910',
            acceptedAnswers: ['0152 6743910', '01526743910', '0152-6743910'],
            displayAnswer: '0152 6743910',
            evidenceQuote: 'Seine Handynummer ist 0152 6743910.',
            explanationDe: 'Seine Handynummer lautet 0152 6743910.',
            explanationAr: 'رقم هاتفه الجوال هو 0152 6743910.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie möchten am Samstag mit Ihrer Freundin Sarah ins Freizeitbad gehen. Schreiben Sie ihr eine kurze Nachricht (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'تريد الذهاب يوم السبت مع صديقتك سارة إلى المسبح الترفيهي. اكتب لها رسالة قصيرة (حوالي 30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Freundin (Sarah)',
        situationDe:
          'Am Samstag ist schönes Wetter und Sie möchten zusammen schwimmen gehen und danach etwas essen.',
        situationAr:
          'الطقس جميل يوم السبت وتريد أن تذهبا للسباحة معاً ثم تتناولا الطعام.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Laden Sie Sarah ins Freizeitbad ein und schlagen Sie eine Uhrzeit vor.', ar: 'ادعُ سارة إلى المسبح واقترح وقتاً محدداً.' },
          { de: 'Schreiben Sie, was sie mitbringen soll.', ar: 'اكتب ماذا يجب أن تحضر معها.' },
          { de: 'Fragen Sie, ob ihr danach zusammen im Bistro essen wollt.', ar: 'اسألها إذا كنتما ستأكلان معاً في المقهى بعد ذلك.' },
        ],
        redemittel: [
          { de: 'Liebe Sarah,', ar: 'عزيزتي سارة،' },
          { de: 'hast du am Samstag um 11 Uhr Lust, mit mir ins Freizeitbad zu gehen?', ar: 'هل لديك رغبة يوم السبت الساعة 11 بالذهاب معي إلى المسبح؟' },
          { de: 'Bring bitte ein Handtuch und deine Schwimmbrille mit.', ar: 'أحضري معك منشفة ونظارة السباحة من فضلك.' },
          { de: 'Wollen wir danach noch zusammen im Bistro etwas essen?', ar: 'هل نأكل شيئاً معاً في المقهى بعد ذلك؟' },
          { de: 'Bis bald!', ar: 'أراك قريباً!' },
        ],
        modelSolutionDe:
          'Liebe Sarah,\nhast du am Samstag Lust, mit mir ins Freizeitbad zu gehen? Wir können uns um 11 Uhr an der Kasse treffen. Bring bitte ein großes Handtuch und Badelatschen mit. Wollen wir danach zusammen im Bistro einen Salat essen?\nLiebe Grüße\nHana',
        modelSolutionAr:
          'عزيزتي سارة،\nهل لديك رغبة يوم السبت في الذهاب معي إلى المسبح الترفيهي؟ يمكننا أن نلتقي الساعة 11 عند شباك التذاكر. أحضري معك منشفة كبيرة ونعل سباحة من فضلك. هل نتناول معاً سلطة في المقهى بعد ذلك؟\nأطيب التحيات\nهناء',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie ist Ihr Name?', sampleAnswerDe: 'Ich heiße Bilal Al-Mansouri.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 26 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Marokko.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne in Hamburg.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Französisch, Englisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was machen Sie beruflich?', sampleAnswerDe: 'Ich bin Mechatroniker.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in Ihrer Freizeit?', sampleAnswerDe: 'Ich spiele gern Fußball und schwimme am Wochenende.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Lieblings-Sport oder Ihre Stadt buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم رياضتك المفضلة أو مدينتك؟',
          exampleWord: 'Hamburg',
          sampleAnswerDe: 'H – A – M – B – U – R – G.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Postleitzahl oder Ihre Hausnummer?',
          promptAr: 'ما هو رمزك البريدي أو رقم منزلك؟',
          exampleValue: '20255 · Nr. 11',
          sampleAnswerDe: 'Meine Postleitzahl ist zwei-null-zwei-fünf-fünf.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Sportarten sowie Wochenende & Natur. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الرياضات وعطلة نهاية الأسبوع والطبيعة، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Sportarten',
          themeTitleAr: 'الموضوع A: أنواع الرياضة',
          cards: [
            { word: 'Schwimmen', wordAr: 'السباحة', sampleQuestionDe: 'Kannst du gut schwimmen?', sampleAnswerDe: 'Ja, ich gehe im Sommer sehr oft ins Freibad.' },
            { word: 'Fußball', wordAr: 'كرة القدم', sampleQuestionDe: 'Siehst du gern Fußball im Fernsehen?', sampleAnswerDe: 'Ja, besonders bei großen Turnieren schaue ich gern mit Freunden.' },
            { word: 'Sportverein', wordAr: 'النادي الرياضي', sampleQuestionDe: 'Bist du Mitglied in einem Sportverein?', sampleAnswerDe: 'Ja, ich spiele einmal in der Woche Badminton im Verein.' },
            { word: 'Sportkleidung', wordAr: 'ملابس رياضية', sampleQuestionDe: 'Was ziehst du beim Sport am liebsten an?', sampleAnswerDe: 'Ein bequemes T-Shirt, eine Sporthose und gute Laufschuhe.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Wochenende & Natur',
          themeTitleAr: 'الموضوع B: عطلة نهاية الأسبوع والطبيعة',
          cards: [
            { word: 'See', wordAr: 'البحيرة', sampleQuestionDe: 'Fährst du am Wochenende manchmal an einen See?', sampleAnswerDe: 'Ja, im Sommer mache ich dort gern Picknick mit meiner Familie.' },
            { word: 'Wald', wordAr: 'الغابة', sampleQuestionDe: 'Gehst du gern im Wald wandern?', sampleAnswerDe: 'Ja, im Wald ist es ruhig und die Luft ist sehr frisch.' },
            { word: 'Picknick', wordAr: 'نزهة طعام', sampleQuestionDe: 'Was nimmst du zu einem Picknick mit?', sampleAnswerDe: 'Ich nehme Sandwiches, frisches Obst und kalten Saft mit.' },
            { word: 'Wetter', wordAr: 'الطقس', sampleQuestionDe: 'Was machst du am Wochenende, wenn es regnet?', sampleAnswerDe: 'Bei Regen gehe ich ins Hallenbad oder schaue zu Hause einen Film.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten am Freitag zusammen im Sport- & Freizeitbad schwimmen oder Tischtennis spielen. Finden Sie einen gemeinsamen Zeitraum im Terminkalender.',
        instructionAr:
          'تريدان يوم الجمعة الذهاب معاً للسباحة أو لعب تنس الطاولة في المركز الرياضي. ابحثا عن وقت مشترك في الجدول.',
        taskTitleDe: 'Gemeinsamer Sportabend am Freitag',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Freitag, einigen Sie sich auf eine Uhrzeit, die Sportart und den Treffpunkt.',
        scenarioAr:
          'قارنا جدولي يوم الجمعة، واتفقا على الساعة ونوع الرياضة ومكان اللقاء.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Freitag', time: '08:00 – 14:00', activity: 'Arbeit', busy: true },
          { day: 'Freitag', time: '14:30 – 16:00', activity: 'Wocheneinkauf', busy: true },
          { day: 'Freitag', time: '16:30 – 19:30', activity: 'Frei', busy: false },
          { day: 'Freitag', time: '20:00 – 22:00', activity: 'Abendessen bei Freunden', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Freitag', time: '09:00 – 15:00', activity: 'Sprachkurs & Lernen', busy: true },
          { day: 'Freitag', time: '15:30 – 17:00', activity: 'Arzttermin', busy: true },
          { day: 'Freitag', time: '17:30 – 20:00', activity: 'Frei', busy: false },
          { day: 'Freitag', time: '20:30 – 22:00', activity: 'Telefonat mit der Familie', busy: true },
        ],
        redemittel: [
          { de: 'Wollen wir am Freitag zusammen Sport machen?', ar: 'هل نمارس الرياضة معاً يوم الجمعة؟' },
          { de: 'Ab 16:30 Uhr habe ich Zeit, aber um 20 Uhr bin ich eingeladen.', ar: 'لدي وقت ابتداءً من 16:30، لكن الساعة 20 أنا مدعو.' },
          { de: 'Passt dir 17:30 Uhr im Freizeitbad?', ar: 'هل تناسبك الساعة 17:30 في المسبح الترفيهي؟' },
          { de: 'Wollen wir lieber schwimmen oder Tischtennis spielen?', ar: 'هل نفضل السباحة أم لعب تنس الطاولة؟' },
          { de: 'Perfekt, wir treffen uns um 17:30 Uhr an der Kasse!', ar: 'ممتاز، نلتقي الساعة 17:30 عند شباك التذاكر!' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Hallo! Hast du am Freitag Zeit, zusammen ins Sportbad zu gehen?' },
          { speaker: 'Teilnehmer/in B', text: 'Ja, sehr gern! Aber ich habe bis 17 Uhr einen Arzttermin. Geht es um 17:30 Uhr?' },
          { speaker: 'Teilnehmer/in A', text: 'Ja, super! Ich habe bis 19:30 Uhr Zeit, dann bleiben uns zwei volle Stunden.' },
          { speaker: 'Teilnehmer/in B', text: 'Wollen wir zuerst eine Stunde schwimmen und dann noch etwas trinken?' },
          { speaker: 'Teilnehmer/in A', text: 'Tolle Idee! Treffen wir uns um 17:30 Uhr vor der Kasse.' },
          { speaker: 'Teilnehmer/in B', text: 'Abgemacht, bis Freitag!' },
        ],
      },
    },
  },
];
