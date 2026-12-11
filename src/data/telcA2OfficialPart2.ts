import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_2: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 03 · BAHNHOF & REISEZENTRUM
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-03',
    setNumber: 3,
    code: 'A2-SET-03',
    titleDe: 'Modellprüfung Set 03 · Bahnhof & Reisezentrum',
    subtitleDe: 'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Reisen, Bahnverkehr & Urlaub',
    themeAr: 'المحطة الرئيسية، السفر بالقطار والعطلات',
    wegweiserTheme: 'Bahnhof & Reisezentrum',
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
          'Sie hören fünf Telefonansagen rund um das Thema Reisen. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول السفر. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Hotel Seeblick',
            noteHeader: 'Telefonnotiz · Hotelbuchung',
            notePrefix: 'Check-in im Hotel möglich ab',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 14:30',
            acceptedAnswers: ['14:30', '14.30', '14:30 Uhr', 'halb drei'],
            displayAnswer: '14:30',
            transcript: [
              {
                speaker: 'Hotel Seeblick',
                text: 'Guten Tag, hier spricht die Rezeption vom Hotel Seeblick am Bodensee. Wir freuen uns auf Ihren Besuch am Samstag! Ihr Doppelzimmer mit Balkon ist ab 14:30 Uhr bezugsfertig. Das Frühstück servieren wir ab 7 Uhr.',
              },
            ],
            evidenceQuote: 'Ihr Doppelzimmer mit Balkon ist ab 14:30 Uhr bezugsfertig.',
            explanationDe: 'Das Zimmer ist ab 14:30 Uhr bezugsfertig.',
            explanationAr: 'الغرفة جاهزة لتسجيل الدخول ابتداءً من الساعة 14:30.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Reisebüro Fernweh',
            noteHeader: 'Telefonnotiz · Zugfahrkarte',
            notePrefix: 'Preis für das Sparpreis-Ticket:',
            fieldLabel: 'Preis in Euro',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 39',
            acceptedAnswers: ['39', '39,00', '39 Euro', '39 €'],
            displayAnswer: '39',
            transcript: [
              {
                speaker: 'Reisebüro Fernweh',
                text: 'Hallo Herr Al-Khatib, hier ist das Reisebüro Fernweh. Wir haben für Ihre Fahrt nach München noch ein günstiges Sparpreis-Ticket gefunden. Statt 74 Euro zahlen Sie jetzt nur 39 Euro inklusive Sitzplatzreservierung.',
              },
            ],
            evidenceQuote: 'Statt 74 Euro zahlen Sie jetzt nur 39 Euro',
            explanationDe: 'Das Sparpreis-Ticket kostet 39 Euro.',
            explanationAr: 'سعر تذكرة العرض المخفض هو 39 يورو بدلاً من 74 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Fundbüro Hauptbahnhof',
            noteHeader: 'Telefonnotiz · Vergessener Koffer',
            notePrefix: 'Abholung am Schalter bei Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Berger',
            acceptedAnswers: ['Berger', 'Frau Berger'],
            displayAnswer: 'Berger',
            transcript: [
              {
                speaker: 'Fundbüro Hauptbahnhof',
                text: 'Guten Tag, hier spricht das Fundbüro am Hauptbahnhof. Ihr blauer Koffer aus dem ICE nach Köln wurde bei uns abgegeben. Bitte melden Sie sich morgen zwischen 8 und 16 Uhr bei Frau Berger, B-E-R-G-E-R, im Erdgeschoss.',
              },
            ],
            evidenceQuote: 'melden Sie sich morgen zwischen 8 und 16 Uhr bei Frau Berger, B-E-R-G-E-R',
            explanationDe: 'Die Mitarbeiterin im Fundbüro heißt Frau Berger.',
            explanationAr: 'اسم الموظفة في مكتب المفقودات هو السيدة Berger.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Fernbuslinie Express',
            noteHeader: 'Telefonnotiz · Busabfahrt',
            notePrefix: 'Abfahrt des Busses jetzt an Bussteig',
            fieldLabel: 'Nummer',
            placeholder: 'z. B. 12',
            acceptedAnswers: ['12', 'Bussteig 12', 'zwölf'],
            displayAnswer: '12',
            transcript: [
              {
                speaker: 'Fernbus Express',
                text: 'Achtung, wichtige Information für Ihre Busreise nach Prag am Sonntagmorgen um 8:15 Uhr: Ihr Bus fährt nicht von Bussteig 4, sondern von Bussteig 12 ab. Bitte seien Sie zwanzig Minuten vor Abfahrt dort.',
              },
            ],
            evidenceQuote: 'Ihr Bus fährt nicht von Bussteig 4, sondern von Bussteig 12 ab.',
            explanationDe: 'Der neue Abfahrtsort ist Bussteig 12.',
            explanationAr: 'ينطلق الباص الآن من الرصيف رقم 12 (Bussteig 12).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Autovermietung Mobil',
            noteHeader: 'Telefonnotiz · Mietwagen',
            notePrefix: 'Rückgabe des Autos spätestens am',
            fieldLabel: 'Datum',
            placeholder: 'z. B. 24. Juni',
            acceptedAnswers: ['24. Juni', '24.06.', '24.06', '24 Juni', '24.6.', '24.6'],
            displayAnswer: '24. Juni',
            transcript: [
              {
                speaker: 'Autovermietung Mobil',
                text: 'Guten Tag, hier spricht die Autovermietung Mobil. Wir bestätigen Ihre Verlängerung um zwei Tage. Sie müssen den Kleinwagen nun nicht am 22., sondern erst am 24. Juni bis 17 Uhr am Bahnhof zurückgeben.',
              },
            ],
            evidenceQuote: 'nicht am 22., sondern erst am 24. Juni bis 17 Uhr am Bahnhof zurückgeben',
            explanationDe: 'Das neue Rückgabedatum ist der 24. Juni.',
            explanationAr: 'الموعد الجديد لإرجاع السيارة هو 24 يونيو (24. Juni).',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Reisen und Verkehr. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول السفر والمواصلات. اختر الإجابة الصحيحة (a أو b أو c). يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Bahnverkehr Richtung Norden',
            question: 'Wie lange hat der ICE nach Hamburg Verspätung?',
            options: {
              a: 'Etwa 15 Minuten.',
              b: 'Etwa 30 Minuten.',
              c: 'Der Zug fällt komplett aus.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Verkehrsredaktion',
                text: 'Aktuelle Bahnmeldung: Wegen eines umgestürzten Baumes auf der Strecke kommt es Richtung Hamburg zu Verzögerungen. Der ICE 582 hat derzeit rund 30 Minuten Verspätung. Die Strecke ist aber bereits wieder frei.',
              },
            ],
            evidenceQuote: 'Der ICE 582 hat derzeit rund 30 Minuten Verspätung.',
            explanationDe: 'Der ICE nach Hamburg ist etwa 30 Minuten verspätet.',
            explanationAr: 'يتأخر قطار ICE المتجه إلى هامبورغ حوالي 30 دقيقة.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Reisewetter Alpen',
            question: 'Was rät der Wetterbericht Wanderern in den Bergen?',
            options: {
              a: 'Warme Kleidung und Regenjacken mitzunehmen.',
              b: 'Nur am Nachmittag auf den Berg zu gehen.',
              c: 'Wegen 35 Grad viel Sonnencreme zu benutzen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Wetterstudio',
                text: 'Wer am Wochenende in den Alpen wandern möchte, sollte unbedingt eine warme Jacke und Regenschutz einpacken: Über 1500 Metern sinken die Temperaturen auf acht Grad und ab Mittag ziehen kräftige Regenschauer auf.',
              },
            ],
            evidenceQuote: 'sollte unbedingt eine warme Jacke und Regenschutz einpacken',
            explanationDe: 'Es wird kühl und regnerisch, daher braucht man warme Kleidung und Regenschutz.',
            explanationAr: 'ينصح تقرير الطقس بأخذ ملابس دافئة ومعطف مطر لأن الجو سيكون بارداً وممطراً.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Neues Deutschland-Freizeitticket',
            question: 'Wer darf am Sonntag kostenlos mit dem Regionalzug mitfahren?',
            options: {
              a: 'Alle Berufstätigen.',
              b: 'Kinder bis 14 Jahre mit ihren Eltern.',
              c: 'Nur Senioren über 65 Jahre.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Radiosprecherin',
                text: 'Familientag bei der Regionalbahn: Am kommenden Sonntag fahren Kinder bis 14 Jahre in Begleitung ihrer Eltern oder Großeltern kostenlos in allen Regionalzügen unseres Bundeslandes mit.',
              },
            ],
            evidenceQuote: 'fahren Kinder bis 14 Jahre in Begleitung ihrer Eltern oder Großeltern kostenlos',
            explanationDe: 'Kinder bis 14 Jahre fahren in Begleitung der Eltern gratis mit.',
            explanationAr: 'يسافر الأطفال حتى سن 14 عاماً مجاناً برفقة والديهم.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Flughafen-Hinweis',
            question: 'Wie viel früher sollen Fluggäste heute am Flughafen sein?',
            options: {
              a: 'Eine Stunde vor Abflug.',
              b: 'Zwei Stunden vor Abflug.',
              c: 'Drei Stunden vor Abflug.',
            },
            correctKey: 'c',
            transcript: [
              {
                speaker: 'Flughafen-Info',
                text: 'Wegen des Ferienbeginns rechnen wir heute mit besonders vielen Reisenden an den Sicherheitskontrollen. Der Flughafen bittet daher alle Passagiere, mindestens drei Stunden vor ihrem Abflug im Terminal einzutreffen.',
              },
            ],
            evidenceQuote: 'mindestens drei Stunden vor ihrem Abflug im Terminal einzutreffen',
            explanationDe: 'Wegen des Ferienbeginns sollen Passagiere drei Stunden früher da sein.',
            explanationAr: 'بسبب بداية العطلة يُنصح بالحضور قبل الإقلاع بثلاث ساعات على الأقل.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Schifffahrt auf dem Rhein',
            question: 'Wann startet die Abendfahrt mit Musik auf dem Schiff?',
            options: {
              a: 'Um 17:00 Uhr.',
              b: 'Um 18:30 Uhr.',
              c: 'Um 20:00 Uhr.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Freizeittipp',
                text: 'Ein besonderes Erlebnis am Samstag: Das Ausflugsschiff „Loreley“ legt um 18:30 Uhr am Hauptanleger zur dreistündigen Abendfahrt mit Live-Musik ab. Einlass auf das Schiff ist bereits ab 18 Uhr.',
              },
            ],
            evidenceQuote: 'legt um 18:30 Uhr am Hauptanleger zur dreistündigen Abendfahrt mit Live-Musik ab',
            explanationDe: 'Der Einlass ist um 18 Uhr, aber das Schiff fährt um 18:30 Uhr ab.',
            explanationAr: 'تبدأ الرحلة النهرية الساعة 18:30 (بينما يفتح الصعود الساعة 18:00).',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Kollegen über die Urlaubspläne im Team. Wohin fährt wer oder was macht die Person im Urlaub? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين زميلين حول خطط العطلة في فريق العمل. طابق كل شخص (11–15) مع خطته الصحيحة من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Urlaubspläne der Kollegen',
        maxPlays: 2,
        transcript: [
          { speaker: 'Tobias', text: 'Hallo Aisha! Bald beginnen die Sommerferien. Weißt du schon, was unsere Kollegen machen?' },
          { speaker: 'Aisha', text: 'Ja, wir haben heute in der Mittagspause darüber gesprochen! Martin fährt mit seinem Fahrrad eine ganze Woche entlang der Ostsee.' },
          { speaker: 'Tobias', text: 'Toll! Und was plant Elena? Sie liebt doch große Städte.' },
          { speaker: 'Aisha', text: 'Richtig, Elena fliegt für fünf Tage nach Rom und möchte dort Museen besuchen.' },
          { speaker: 'Tobias', text: 'Und unser Chef, Herr Schulz? Bleibt er wieder in Deutschland?' },
          { speaker: 'Aisha', text: 'Ja, Herr Schulz macht mit seiner Familie Wanderurlaub in den Bergen in Bayern.' },
          { speaker: 'Tobias', text: 'Das klingt entspannend. Und was machst du, Aisha?' },
          { speaker: 'Aisha', text: 'Ich bleibe diesmal zu Hause und renoviere endlich mein Wohnzimmer! Und Jan hat mir erzählt, dass er einen Tauchkurs am Meer in Spanien macht.' },
        ],
        options: [
          { key: 'a', label: 'Eine Radtour an der Ostsee machen' },
          { key: 'b', label: 'Eine Städtereise nach Rom machen' },
          { key: 'c', label: 'In den bayerischen Bergen wandern' },
          { key: 'd', label: 'Zu Hause das Wohnzimmer renovieren' },
          { key: 'e', label: 'Einen Tauchkurs in Spanien besuchen' },
          { key: 'f', label: 'Einen Sprachkurs in London machen' },
          { key: 'g', label: 'Camping im Schwarzwald' },
          { key: 'h', label: 'Eine Kreuzfahrt machen' },
          { key: 'i', label: 'Freunde in Wien besuchen' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Martin',
            correctKey: 'a',
            evidenceQuote: 'Martin fährt mit seinem Fahrrad eine ganze Woche entlang der Ostsee.',
            explanationDe: 'Martin macht eine Radtour an der Ostsee.',
            explanationAr: 'يقوم مارتن بجولة بالدراجة على طول بحر البلطيق.',
          },
          {
            number: 12,
            personOrTopic: 'Elena',
            correctKey: 'b',
            evidenceQuote: 'Elena fliegt für fünf Tage nach Rom und möchte dort Museen besuchen.',
            explanationDe: 'Elena macht eine Städtereise nach Rom.',
            explanationAr: 'تسافر إيلينا في رحلة إلى مدينة روما.',
          },
          {
            number: 13,
            personOrTopic: 'Herr Schulz',
            correctKey: 'c',
            evidenceQuote: 'Herr Schulz macht mit seiner Familie Wanderurlaub in den Bergen in Bayern.',
            explanationDe: 'Herr Schulz wandert in den bayerischen Bergen.',
            explanationAr: 'يمارس السيد شولتس رياضة المشي الجبلي في بافاريا.',
          },
          {
            number: 14,
            personOrTopic: 'Aisha',
            correctKey: 'd',
            evidenceQuote: 'Ich bleibe diesmal zu Hause und renoviere endlich mein Wohnzimmer!',
            explanationDe: 'Aisha bleibt zu Hause und renoviert ihr Wohnzimmer.',
            explanationAr: 'تبقى عائشة في المنزل لتجديد غرفة المعيشة.',
          },
          {
            number: 15,
            personOrTopic: 'Jan',
            correctKey: 'e',
            evidenceQuote: 'Jan hat mir erzählt, dass er einen Tauchkurs am Meer in Spanien macht.',
            explanationDe: 'Jan besucht einen Tauchkurs in Spanien.',
            explanationAr: 'يأخذ يان دورة غوص على البحر في إسبانيا.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Bahnhof & Reisezentrum)',
        instructionDe:
          'Sie sind am Hauptbahnhof und lesen die Übersichtstafel. Wo finden Sie das Gesuchte? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في المحطة الرئيسية وتقرأ لوحة الإرشادات. أين تجد ما تبحث عنه؟ اختر a أو b أو c.',
        directoryTitle: 'HAUPTBAHNHOF & REISEZENTRUM – Wegweiser',
        directoryLocationTag: 'Bahnhof & Reisezentrum',
        floors: [
          {
            levelCode: 'U-Ebene (Untergeschoss)',
            areas: ['U-Bahn Linien U1–U4', 'Schließfächer & Gepäckaufbewahrung', 'WC & Wickelraum', 'Drogerie'],
          },
          {
            levelCode: 'EG (Empfangshalle)',
            areas: ['Reisezentrum & Fahrkartenverkauf', 'DB-Information', 'Bäckerei & Coffee-to-go', 'Zeitschriften & Bücher'],
          },
          {
            levelCode: 'Ebene 1 (Gleisebene)',
            areas: ['Gleise 1–14 (Fern- & Regionalzüge)', 'Bahnhofsmission (bei Gleis 1)', 'Apotheke'],
          },
          {
            levelCode: 'Ebene 2 (Galerie)',
            areas: ['Wartelounge (1. Klasse)', 'Fundbüro', 'Autovermietung & Fahrradverleih', 'Restaurant „Gleisblick“'],
          },
          {
            levelCode: 'Vorplatz (Ausgang Süd)',
            areas: ['Taxistand', 'Fernbus-Terminal', 'Stadtbusse & Straßenbahn'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie haben Ihren Regenschirm im Zug vergessen und möchten fragen, ob er gefunden wurde.',
            options: {
              a: 'Im Erdgeschoss (Empfangshalle).',
              b: 'Auf Ebene 2 (Galerie).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: 'Ebene 2 (Galerie): Fundbüro',
            explanationDe: 'Das Fundbüro liegt auf Ebene 2 (Galerie).',
            explanationAr: 'مكتب المفقودات (Fundbüro) موجود في الطابق الثاني (Ebene 2).',
          },
          {
            number: 2,
            situation: 'Sie müssen zwei Stunden auf Ihren Zug warten und möchten Ihren schweren Koffer sicher einschließen.',
            options: {
              a: 'In der U-Ebene (Untergeschoss).',
              b: 'Auf Ebene 1 (Gleisebene).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'U-Ebene (Untergeschoss): Schließfächer & Gepäckaufbewahrung',
            explanationDe: 'Schließfächer und Gepäckaufbewahrung befinden sich in der U-Ebene.',
            explanationAr: 'خزائن الأمتعة موجودة في الطابق السفلي (U-Ebene).',
          },
          {
            number: 3,
            situation: 'Sie möchten eine persönliche Beratung für eine internationale Zugfahrkarte.',
            options: {
              a: 'Im Erdgeschoss (Empfangshalle).',
              b: 'Auf Ebene 2 (Galerie).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Empfangshalle): Reisezentrum & Fahrkartenverkauf',
            explanationDe: 'Das Reisezentrum mit Fahrkartenverkauf ist im Erdgeschoss.',
            explanationAr: 'مركز السفر وبيع التذاكر في الطابق الأرضي (EG).',
          },
          {
            number: 4,
            situation: 'Sie möchten ein Taxi nehmen, um schnell zu Ihrem Hotel zu fahren.',
            options: {
              a: 'In der U-Ebene (Untergeschoss).',
              b: 'Auf Ebene 1 (Gleisebene).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'Vorplatz (Ausgang Süd): Taxistand',
            explanationDe: 'Der Taxistand befindet sich draußen am Vorplatz (Ausgang Süd), daher ist c richtig.',
            explanationAr: 'موقف سيارات الأجرة في الساحة الأمامية (Vorplatz) وليس في U-Ebene أو Ebene 1، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten vor der Abfahrt schnell ein Medikament gegen Reiseübelkeit kaufen.',
            options: {
              a: 'In der U-Ebene (Untergeschoss).',
              b: 'Auf Ebene 1 (Gleisebene).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: 'Ebene 1 (Gleisebene): Apotheke',
            explanationDe: 'Die Apotheke liegt direkt auf der Gleisebene (Ebene 1).',
            explanationAr: 'توجد الصيدلية في طابق الأرصفة (Ebene 1).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Reisebericht und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ التقرير السياحي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Reisemagazin · Unterwegs',
        articleTitle: 'Mit dem Nachtzug bequem durch Europa',
        articleParagraphs: [
          'Immer mehr Reisende entdecken den Nachtzug als angenehme und umweltfreundliche Alternative zum Flugzeug. Man steigt am späten Abend ganz entspannt am Hauptbahnhof ein, schläft während der Fahrt in einem richtigen Bett und wacht am nächsten Morgen mitten im Zentrum einer anderen europäischen Stadt wieder auf. Lange Wartezeiten am Flughafen, strenge Gepäckkontrollen und teure Transfers ins Zentrum fallen dabei komplett weg.',
          'In den modernen Schlafwagen gibt es verschiedene Kategorien für jedes Budget. Wer besonders günstig reisen möchte, bucht einen einfachen Sitzplatz. Für Familien oder kleine Gruppen von Freunden eignen sich Liegewagen mit vier oder sechs bequemen Betten. Reisende, die mehr Ruhe wünschen, wählen ein kleines Privatabteil mit eigener Dusche und frischem Frühstück am Morgen. Das Frühstück ist im Schlafwagen-Ticket bereits enthalten.',
          'Fachleute raten allerdings dazu, die Fahrkarten möglichst frühzeitig zu reservieren. Besonders in den Sommermonaten und rund um Feiertage sind die beliebten Strecken nach Wien, Zürich oder Venedig oft schon Wochen vorher ausgebucht. Wer zwei Monate früher bucht, spart außerdem viel Geld und bekommt meist noch seinen Wunschplatz.',
        ],
        items: [
          {
            number: 6,
            statement: 'Mit dem Nachtzug kommt man morgens direkt in der Innenstadt an.',
            correctKey: 'richtig',
            evidenceQuote: 'wacht am nächsten Morgen mitten im Zentrum einer anderen europäischen Stadt wieder auf.',
            explanationDe: 'Man wacht morgens direkt im Zentrum der Zielstadt auf.',
            explanationAr: 'يستيقظ المسافر صباحاً مباشرة في وسط المدينة الأوروبية.',
          },
          {
            number: 7,
            statement: 'Im Nachtzug gibt es ausschließlich teure Privatabteile mit Dusche.',
            correctKey: 'falsch',
            evidenceQuote: 'Wer besonders günstig reisen möchte, bucht einen einfachen Sitzplatz.',
            explanationDe: 'Es gibt verschiedene Kategorien: günstige Sitzplätze, Liegewagen und Privatabteile.',
            explanationAr: 'توجد عدة فئات تشمل المقاعد العادية الرخيصة وعربات النوم المشتركة والخاصة.',
          },
          {
            number: 8,
            statement: 'Im Schlafwagen muss man das Frühstück am Morgen immer extra bezahlen.',
            correctKey: 'falsch',
            evidenceQuote: 'Das Frühstück ist im Schlafwagen-Ticket bereits enthalten.',
            explanationDe: 'Das Frühstück ist im Preis des Schlafwagen-Tickets schon inbegriffen.',
            explanationAr: 'الإفطار مشمول بالفعل في سعر تذكرة عربة النوم.',
          },
          {
            number: 9,
            statement: 'Im Sommer sind viele Nachtzug-Strecken schon Wochen vor der Reise voll.',
            correctKey: 'richtig',
            evidenceQuote: 'Besonders in den Sommermonaten und rund um Feiertage sind die beliebten Strecken nach Wien, Zürich oder Venedig oft schon Wochen vorher ausgebucht.',
            explanationDe: 'Im Sommer und an Feiertagen sind beliebte Strecken oft Wochen vorher ausgebucht.',
            explanationAr: 'تُحجز الخطوط الشائعة بالكامل قبل أسابيع في أشهر الصيف والأعياد.',
          },
          {
            number: 10,
            statement: 'Frühzeitiges Buchen hilft dabei, günstigere Tickets zu bekommen.',
            correctKey: 'richtig',
            evidenceQuote: 'Wer zwei Monate früher bucht, spart außerdem viel Geld und bekommt meist noch seinen Wunschplatz.',
            explanationDe: 'Wer zwei Monate vorher bucht, spart deutlich Geld.',
            explanationAr: 'الحجز قبل شهرين يوفر الكثير من المال.',
          },
        ],
      },
      teil3: {
        titleDe: 'Lesen · Teil 3 (Aufgaben 11–15 · Anzeigen a–h oder X)',
        instructionDe:
          'Ordnen Sie den fünf Situationen (11–15) die passende Anzeige (a–h) zu. Für genau eine Situation passt keine Anzeige – wählen Sie dann „X“.',
        instructionAr:
          'طابق المواقف الخمسة (11–15) مع الإعلانات (a–h). لموقف واحد فقط اختر «X».',
        ads: [
          {
            key: 'a',
            title: 'Stadtrundgang „Altstadt entdecken“',
            body: 'Zweistündige Führung zu Fuß durch die historische Altstadt. Täglich um 11 und 15 Uhr ab Hauptbahnhof. 12 Euro pro Person.',
            meta: 'Treffpunkt: Infostand',
          },
          {
            key: 'b',
            title: 'Fahrradverleih „PedalFrei“',
            body: 'Moderne Citybikes und E-Bikes direkt am Bahnhof mieten. Tagestarif ab 14 Euro inkl. Helm und Stadtkarte.',
            meta: 'Ebene 2 · Täglich 8–20 Uhr',
          },
          {
            key: 'c',
            title: 'Familienhotel „Grüne Wiese“',
            body: 'Ruhige Lage am See, großer Spielplatz und Kinder bis 6 Jahre übernachten kostenlos im Zimmer der Eltern. Frühstücksbuffet inklusive.',
            meta: 'www.hotel-gruene-wiese.de',
          },
          {
            key: 'd',
            title: 'Sprachreise nach Wien (1 Woche)',
            body: 'Vormittags Deutschkurs in kleinen Gruppen, nachmittags Kulturprogramm. Unterkunft bei Gastfamilien oder im Wohnheim.',
            meta: 'info@deutsch-wien.at',
          },
          {
            key: 'e',
            title: 'Koffer-Service „LeichtReisen“',
            body: 'Wir holen Ihr Gepäck zu Hause ab und bringen es direkt in Ihr Urlaubshotel in ganz Deutschland. Ab 19 Euro pro Koffer.',
            meta: 'Tel. 0800-332211',
          },
          {
            key: 'f',
            title: 'Bahnhof-Café „Morgenstern“',
            body: 'Frische Brötchen, warmes Frühstück und Kaffeespezialitäten schon ab 5:30 Uhr morgens. Kostenloses WLAN für Reisende.',
            meta: 'Empfangshalle EG',
          },
          {
            key: 'g',
            title: 'Wandergruppe „Bergfreunde“',
            body: 'Jeden Sonntag fahren wir gemeinsam mit dem Regionalzug ins Gebirge. Leichte bis mittlere Touren (10 km). Gäste willkommen!',
            meta: 'www.bergfreunde-verein.de',
          },
          {
            key: 'h',
            title: 'Reiseversicherung „WeltSchutz“',
            body: 'Krankenversicherung und Reiserücktrittsschutz für Einzelpersonen und Familien schon ab 29 Euro im Jahr.',
            meta: 'Online abschließbar',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Ihr Zug fährt sehr früh ab und Sie möchten schon um 6 Uhr morgens frühstücken.',
            correctKey: 'f',
            evidenceQuote: 'warmes Frühstück und Kaffeespezialitäten schon ab 5:30 Uhr morgens.',
            explanationDe: 'Das Bahnhof-Café „Morgenstern“ (f) öffnet bereits ab 5:30 Uhr.',
            explanationAr: 'مقهى المحطة «Morgenstern» (f) يقدم الإفطار منذ الساعة 5:30 صباحاً.',
          },
          {
            number: 12,
            situation: 'Sie können Ihren schweren Koffer nicht selbst im Zug tragen und möchten ihn direkt ins Hotel schicken.',
            correctKey: 'e',
            evidenceQuote: 'Wir holen Ihr Gepäck zu Hause ab und bringen es direkt in Ihr Urlaubshotel',
            explanationDe: 'Der Koffer-Service „LeichtReisen“ (e) liefert Gepäck direkt ins Hotel.',
            explanationAr: 'خدمة الحقائب «LeichtReisen» (e) توصل الأمتعة مباشرة إلى الفندق.',
          },
          {
            number: 13,
            situation: 'Sie möchten am Sonntag in einer Gruppe mit dem Zug in die Berge zum Wandern fahren.',
            correctKey: 'g',
            evidenceQuote: 'Jeden Sonntag fahren wir gemeinsam mit dem Regionalzug ins Gebirge.',
            explanationDe: 'Die Wandergruppe „Bergfreunde“ (g) fährt sonntags gemeinsam mit dem Zug.',
            explanationAr: 'مجموعة المشي الجبلي «Bergfreunde» (g) تنطلق كل أحد بالقطار إلى الجبال.',
          },
          {
            number: 14,
            situation: 'Sie suchen ein Hotel am See, in dem Ihr vierjähriges Kind gratis übernachten kann.',
            correctKey: 'c',
            evidenceQuote: 'Ruhige Lage am See... Kinder bis 6 Jahre übernachten kostenlos',
            explanationDe: 'Im Familienhotel „Grüne Wiese“ (c) übernachten Kinder bis 6 Jahre kostenlos.',
            explanationAr: 'في الفندق العائلي «Grüne Wiese» (c) يقيم الأطفال حتى سن 6 سنوات مجاناً.',
          },
          {
            number: 15,
            situation: 'Sie möchten eine günstige Flugreise nach Ägypten im Dezember buchen.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet Flugreisen nach Ägypten an.',
            explanationDe: 'Keine der acht Anzeigen enthält Flugreisen ins Ausland; deshalb ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لرحلات طيران إلى مصر، لذا الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Hotelreservierung ausfüllen)',
        instructionDe:
          'Ihr Bekannter Herr Omar Al-Masri möchte ein Zimmer im Hotel „Seeblick“ reservieren. Ergänzen Sie die 5 fehlenden Angaben (16–20).',
        instructionAr:
          'يريد معارفك السيد عمر المصري حجز غرفة في فندق «Seeblick». أكمل الخانات الخمس الناقصة (16–20).',
        situationText:
          'Herr Omar Al-Masri reist mit seiner Ehefrau vom 12.07. bis zum 15.07. nach Konstanz. Die beiden möchten ein Doppelzimmer mit Frühstück buchen. Da sie mit dem Auto kommen, brauchen sie einen Parkplatz am Hotel. Seine Telefonnummer für Rückfragen lautet 0152-8841209.',
        formTitle: 'HOTELRESERVIERUNG · Hotel Seeblick Konstanz',
        staticFields: [
          { label: 'Name des Gastes', value: 'Omar Al-Masri' },
          { label: 'Anzahl der Personen', value: '2 Erwachsene' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Anreisedatum',
            placeholder: 'z. B. 12.07.',
            acceptedAnswers: ['12.07.', '12.07', '12. Juli', '12.7.', '12.7'],
            displayAnswer: '12.07.',
            evidenceQuote: 'vom 12.07. bis zum 15.07.',
            explanationDe: 'Das Anreisedatum ist der 12.07.',
            explanationAr: 'تاريخ الوصول هو 12.07.',
          },
          {
            number: 17,
            fieldLabel: 'Abreisedatum',
            placeholder: 'z. B. 15.07.',
            acceptedAnswers: ['15.07.', '15.07', '15. Juli', '15.7.', '15.7'],
            displayAnswer: '15.07.',
            evidenceQuote: 'bis zum 15.07.',
            explanationDe: 'Das Abreisedatum ist der 15.07.',
            explanationAr: 'تاريخ المغادرة هو 15.07.',
          },
          {
            number: 18,
            fieldLabel: 'Zimmertyp (Einzelzimmer / Doppelzimmer)',
            placeholder: 'z. B. Doppelzimmer',
            acceptedAnswers: ['Doppelzimmer', 'DZ'],
            displayAnswer: 'Doppelzimmer',
            evidenceQuote: 'möchten ein Doppelzimmer mit Frühstück buchen',
            explanationDe: 'Sie buchen ein Doppelzimmer.',
            explanationAr: 'يحجزان غرفة مزدوجة (Doppelzimmer).',
          },
          {
            number: 19,
            fieldLabel: 'Parkplatz benötigt? (Ja / Nein)',
            placeholder: 'Ja oder Nein',
            acceptedAnswers: ['Ja'],
            displayAnswer: 'Ja',
            evidenceQuote: 'brauchen sie einen Parkplatz am Hotel',
            explanationDe: 'Da sie mit dem Auto anreisen, brauchen sie einen Parkplatz (Ja).',
            explanationAr: 'يحتاجان إلى موقف سيارة لأنهم يسافرون بالسيارة (Ja).',
          },
          {
            number: 20,
            fieldLabel: 'Telefonnummer',
            placeholder: 'z. B. 0152-8841209',
            acceptedAnswers: ['0152-8841209', '0152 8841209', '01528841209'],
            displayAnswer: '0152-8841209',
            evidenceQuote: 'Seine Telefonnummer für Rückfragen lautet 0152-8841209',
            explanationDe: 'Telefonnummer laut Text: 0152-8841209.',
            explanationAr: 'رقم الهاتف حسب النص: 0152-8841209.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Schreiben Sie eine kurze E-Mail (ca. 30–40 Wörter) an Ihren Freund Daniel. Beachten Sie alle drei Inhaltspunkte.',
        instructionAr:
          'اكتب بريداً إلكترونياً قصيراً (حوالي 30–40 كلمة) لصديقك دانيال متضمناً جميع النقاط الثلاث.',
        recipientLabel: 'An: Daniel (Freund)',
        situationDe:
          'Sie fahren am kommenden Wochenende mit dem Zug in Daniels Stadt und möchten ihn besuchen.',
        situationAr:
          'ستسافر بالقطار في عطلة نهاية الأسبوع القادمة إلى مدينة دانيال وتريد زيارته.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Wann kommt Ihr Zug am Hauptbahnhof an?', ar: 'متى يصل قطارك إلى المحطة الرئيسية؟' },
          { de: 'Bitten Sie Daniel, Sie am Bahnhof abzuholen.', ar: 'اطلب من دانيال استقبالك في المحطة.' },
          { de: 'Was möchten Sie gemeinsam unternehmen?', ar: 'ماذا تريدان أن تفعلا معاً؟' },
        ],
        redemittel: [
          { de: 'Lieber Daniel, ich freue mich auf das Wochenende!', ar: 'عزيزي دانيال، أنا متحمس لعطلة نهاية الأسبوع!' },
          { de: 'Mein Zug kommt am Samstag um ... Uhr an.', ar: 'يصل قطاري يوم السبت الساعة...' },
          { de: 'Kannst du mich am Hauptbahnhof abholen?', ar: 'هل يمكنك استقبالي في المحطة الرئيسية؟' },
          { de: 'Danach können wir die Altstadt besichtigen.', ar: 'بعد ذلك يمكننا زيارة المدينة القديمة.' },
          { de: 'Bis Samstag! Liebe Grüße', ar: 'إلى السبت! أطيب التحيات' },
        ],
        modelSolutionDe:
          'Lieber Daniel,\nam Samstag fahre ich endlich zu dir! Mein Zug kommt um 11:20 Uhr am Hauptbahnhof auf Gleis 5 an. Kannst du mich dort bitte abholen? Danach möchte ich gern mit dir durch die Altstadt spazieren und ein Eis essen.\nViele Grüße\nSami',
        modelSolutionAr:
          'عزيزي دانيال،\nيوم السبت سأسافر إليك أخيراً! يصل قطاري الساعة 11:20 إلى المحطة الرئيسية على الرصيف 5. هل يمكنك استقبالي هناك من فضلك؟ بعد ذلك أود التنزه معك في المدينة القديمة وتناول المثلجات.\nمع أطيب التحيات\nسامي',
      },
    },
    sprechen: {
      durationMinutes: 15,
      maxPoints: 15,
      teil1: {
        titleDe: 'Sprechen · Teil 1 (Sich vorstellen + Buchstabieren & Zahlen)',
        instructionDe:
          'Stellen Sie sich mit den 7 Stichwortkarten vor und antworten Sie auf Fragen zum Buchstabieren und zu Zahlen.',
        instructionAr:
          'قدّم نفسك باستخدام البطاقات السبع، وأجب عن أسئلة التهجئة والأرقام.',
        keywordCards: [
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Rami Haddad.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 26 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Syrien.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne in München.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, etwas Englisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was machen Sie beruflich?', sampleAnswerDe: 'Ich bin Krankenpfleger.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was ist Ihr Hobby?', sampleAnswerDe: 'Ich reise sehr gern mit dem Zug und lese Reiseführer.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Geburtsort oder Ihren Nachnamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة مكان ميلادك أو اسم عائلتك؟',
          exampleWord: 'München',
          sampleAnswerDe: 'M – Ü – N – C – H – E – N.',
        },
        followUpNumbers: {
          promptDe: 'Wann sind Sie geboren oder wie ist Ihre Telefonnummer?',
          promptAr: 'ما تاريخ ميلادك أو رقم هاتفك؟',
          exampleValue: '0152 / 88 41 209',
          sampleAnswerDe: 'Meine Nummer ist null-eins-fünf-zwei, acht-acht, vier-eins, zwei-null-neun.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Stellen Sie sich gegenseitig Fragen zu den zwei Reisethematiken (je 4 Wortkarten).',
        instructionAr:
          'تبادلا الأسئلة والأجوبة حول بطاقات الكلمات في موضوعي السفر والمواصلات.',
        themeA: {
          themeTitleDe: 'Thema A: Urlaub & Reisen',
          themeTitleAr: 'الموضوع A: العطلة والسفر',
          cards: [
            { word: 'Urlaubsziel', wordAr: 'وجهة العطلة', sampleQuestionDe: 'Wohin fährst du im Urlaub am liebsten?', sampleAnswerDe: 'Ich fahre am liebsten ans Meer, weil ich gern schwimme.' },
            { word: 'Hotel / Ferienwohnung', wordAr: 'فندق / شقة عطلات', sampleQuestionDe: 'Übernachtest du lieber im Hotel oder in einer Ferienwohnung?', sampleAnswerDe: 'Mit meiner Familie miete ich lieber eine Ferienwohnung.' },
            { word: 'Koffer', wordAr: 'حقيبة سفر', sampleQuestionDe: 'Was packst du im Urlaub immer in deinen Koffer?', sampleAnswerDe: 'Ich packe bequeme Schuhe, eine Sonnenbrille und meine Kamera ein.' },
            { word: 'Sommer / Winter', wordAr: 'الصيف / الشتاء', sampleQuestionDe: 'Machst du lieber im Sommer oder im Winter Urlaub?', sampleAnswerDe: 'Im Sommer, denn ich mag warmes Wetter und lange Tage.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Verkehrsmittel',
          themeTitleAr: 'الموضوع B: وسائل النقل',
          cards: [
            { word: 'Zug', wordAr: 'القطار', sampleQuestionDe: 'Fährst du gern mit dem Zug?', sampleAnswerDe: 'Ja, im Zug kann man lesen und entspannt aus dem Fenster schauen.' },
            { word: 'Fahrrad', wordAr: 'الدراجة', sampleQuestionDe: 'Benutzt du im Alltag oft ein Fahrrad?', sampleAnswerDe: 'Ja, bei gutem Wetter fahre ich mit dem Fahrrad zur Arbeit.' },
            { word: 'Bus & U-Bahn', wordAr: 'الحافلة والمترو', sampleQuestionDe: 'Wie kommst du normalerweise zum Deutschkurs?', sampleAnswerDe: 'Ich nehme die U-Bahn, das dauert nur zwanzig Minuten.' },
            { word: 'Führerschein', wordAr: 'رخصة القيادة', sampleQuestionDe: 'Hast du einen Führerschein?', sampleAnswerDe: 'Noch nicht, aber ich möchte ihn nächstes Jahr machen.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten zusammen einen Tagesausflug mit dem Regionalzug an den See machen. Vergleichen Sie Ihre Kalender für Sonntag und planen Sie den Ausflug.',
        instructionAr:
          'تريدان القيام برحلة يوم واحد بالقطار الإقليمي إلى البحيرة. قارنا جدول يوم الأحد وخططا للرحلة.',
        taskTitleDe: 'Tagesausflug an den See (Sonntag)',
        scenarioDe:
          'Einigen Sie sich auf eine Abfahrtszeit am Sonntag, klären Sie, was jeder mitbringt, und legen Sie den Treffpunkt am Bahnhof fest.',
        scenarioAr:
          'اتفقا على موعد الانطلاق يوم الأحد، وما سيحضره كل منكما، ومكان اللقاء في المحطة.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Sonntag', time: '08:00 – 09:30', activity: 'Frühstück mit den Eltern', busy: true },
          { day: 'Sonntag', time: '10:00 – 17:30', activity: 'Frei', busy: false },
          { day: 'Sonntag', time: '18:00 – 20:00', activity: 'Telefonat mit der Familie im Ausland', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Sonntag', time: '08:00 – 10:30', activity: 'Ausschlafen & Wohnung aufräumen', busy: true },
          { day: 'Sonntag', time: '11:00 – 18:00', activity: 'Frei', busy: false },
          { day: 'Sonntag', time: '18:30 – 20:30', activity: 'Fußballspiel im Fernsehen', busy: true },
        ],
        redemittel: [
          { de: 'Wollen wir am Sonntag an den See fahren?', ar: 'هل نذهب يوم الأحد إلى البحيرة؟' },
          { de: 'Um 9 Uhr kann ich leider noch nicht.', ar: 'الساعة 9 لا أستطيع بعد للأسف.' },
          { de: 'Fahren wir um 11 Uhr ab?', ar: 'هل ننطلق الساعة 11؟' },
          { de: 'Ich bringe Getränke und Obst mit. Und du?', ar: 'سأحضر المشروبات والفواكه. وأنت؟' },
          { de: 'Treffen wir uns um 10:45 Uhr vor dem Reisezentrum!', ar: 'لنلتقِ الساعة 10:45 أمام مركز السفر!' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Wollen wir am Sonntag mit dem Zug an den See fahren? Ab 10 Uhr habe ich Zeit.' },
          { speaker: 'B', text: 'Sehr gern! Bis 10:30 Uhr muss ich noch aufräumen. Passt dir der Zug um 11:00 Uhr?' },
          { speaker: 'A', text: 'Ja, super! Und wir können um 17 Uhr zurückfahren, weil ich um 18 Uhr telefonieren muss.' },
          { speaker: 'B', text: 'Perfekt! Ich mache belegte Brötchen für das Picknick, und du bringst Wasser mit?' },
          { speaker: 'A', text: 'Gern! Treffen wir uns um 10:45 Uhr in der Empfangshalle vor der Bäckerei.' },
        ],
      },
    },
  },

  /* ==========================================================================
   * SET 04 · VOLKSHOCHSCHULE (VHS) & BILDUNG
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-04',
    setNumber: 4,
    code: 'A2-SET-04',
    titleDe: 'Modellprüfung Set 04 · Volkshochschule & Lernen',
    subtitleDe: 'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Volkshochschule, Kurse & Weiterbildung',
    themeAr: 'مدرسة التعليم الشعبي، الدورات والتعلم المستمر',
    wegweiserTheme: 'Volkshochschule',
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
          'Sie hören fünf Telefonansagen rund um Kurse und Schule. Ergänzen Sie die fehlende Angabe (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول الدورات والدراسة. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Volkshochschule Sekretariat',
            noteHeader: 'Telefonnotiz · Einstufungstest',
            notePrefix: 'Der Einstufungstest findet statt in Raum',
            fieldLabel: 'Raumnummer',
            placeholder: 'z. B. 308',
            acceptedAnswers: ['308', 'Raum 308'],
            displayAnswer: '308',
            transcript: [
              {
                speaker: 'VHS Sekretariat',
                text: 'Guten Tag, hier spricht das Sekretariat der Volkshochschule. Ihr Deutsch-Einstufungstest am Dienstag um 10 Uhr wurde verlegt: Er findet nicht in Raum 102, sondern in Raum 308 im dritten Stock statt. Bitte bringen Sie Ihren Ausweis mit.',
              },
            ],
            evidenceQuote: 'Er findet nicht in Raum 102, sondern in Raum 308 im dritten Stock statt.',
            explanationDe: 'Der neue Raum für den Einstufungstest ist Raum 308.',
            explanationAr: 'القاعة الجديدة لامتحان تحديد المستوى هي القاعة 308.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Computerkurs für Anfänger',
            noteHeader: 'Telefonnotiz · Kursgebühr',
            notePrefix: 'Ermäßigte Kursgebühr:',
            fieldLabel: 'Preis in Euro',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 54',
            acceptedAnswers: ['54', '54,00', '54 Euro', '54 €'],
            displayAnswer: '54',
            transcript: [
              {
                speaker: 'VHS Kursberatung',
                text: 'Hallo Herr Al-Nouri, hier ist die Kursberatung der VHS. Sie haben sich für den Computerkurs am Abend angemeldet. Mit Ihrem Studentenausweis erhalten Sie eine Ermäßigung und zahlen statt 72 Euro nur 54 Euro.',
              },
            ],
            evidenceQuote: 'zahlen statt 72 Euro nur 54 Euro',
            explanationDe: 'Mit Ermäßigung beträgt die Gebühr 54 Euro.',
            explanationAr: 'بعد التخفيض تصبح رسوم الدورة 54 يورو بدلاً من 72 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Kochkurs Mediterran',
            noteHeader: 'Telefonnotiz · Kursleitung',
            notePrefix: 'Ansprechpartnerin ist Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Richter',
            acceptedAnswers: ['Richter', 'Frau Richter'],
            displayAnswer: 'Richter',
            transcript: [
              {
                speaker: 'VHS Küche',
                text: 'Guten Tag, hier spricht die Lehrküche der Volkshochschule. Unser mediterraner Kochkurs startet am Freitag um 18 Uhr. Wenn Sie Lebensmittelallergien haben, melden Sie sich bitte kurz bei unserer Kursleiterin Frau Richter, R-I-C-H-T-E-R.',
              },
            ],
            evidenceQuote: 'melden Sie sich bitte kurz bei unserer Kursleiterin Frau Richter, R-I-C-H-T-E-R',
            explanationDe: 'Die Kursleiterin heißt Frau Richter.',
            explanationAr: 'اسم مدربة الدورة هو السيدة Richter.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Buchhandlung Campus',
            noteHeader: 'Telefonnotiz · Lehrbuch abholen',
            notePrefix: 'Öffnungszeit am Samstag bis',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 16:00',
            acceptedAnswers: ['16:00', '16', '16 Uhr', '16.00', '16:00 Uhr'],
            displayAnswer: '16:00',
            transcript: [
              {
                speaker: 'Buchhandlung Campus',
                text: 'Hallo Frau Mansour, Ihr bestelltes Deutsch-Übungsbuch A2 ist da! Unter der Woche haben wir bis 19 Uhr geöffnet, am Samstag sind wir bis 16:00 Uhr für Sie da.',
              },
            ],
            evidenceQuote: 'am Samstag sind wir bis 16:00 Uhr für Sie da',
            explanationDe: 'Am Samstag schließt die Buchhandlung um 16:00 Uhr.',
            explanationAr: 'يوم السبت تفتح المكتبة حتى الساعة 16:00.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Sprachzertifikat telc',
            noteHeader: 'Telefonnotiz · Prüfungstermin',
            notePrefix: 'Letzter Tag für die Prüfungsanmeldung:',
            fieldLabel: 'Datum',
            placeholder: 'z. B. 8. Oktober',
            acceptedAnswers: ['8. Oktober', '08.10.', '08.10', '8.10.', '8.10', '08. Oktober'],
            displayAnswer: '8. Oktober',
            transcript: [
              {
                speaker: 'Prüfungsamt VHS',
                text: 'Guten Tag, hier spricht das Prüfungsamt. Die nächste telc-Deutsch-A2-Prüfung findet am 5. November statt. Bitte beachten Sie: Der letzte Anmeldetag ist bereits der 8. Oktober. Danach können wir keine Anmeldungen mehr annehmen.',
              },
            ],
            evidenceQuote: 'Der letzte Anmeldetag ist bereits der 8. Oktober.',
            explanationDe: 'Man muss sich spätestens bis zum 8. Oktober anmelden.',
            explanationAr: 'آخر موعد للتسجيل في الامتحان هو 8 أكتوبر (8. Oktober).',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zu Bildung und Freizeit. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول التعليم والأنشطة. اختر الإجابة الصحيحة (a أو b أو c). يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Tag der offenen Tür an der VHS',
            question: 'Was können Besucher am Samstag an der Volkshochschule machen?',
            options: {
              a: 'Kostenlos in verschiedene Kurse hineinschnuppern.',
              b: 'Eine kostenlose Abschlussprüfung ablegen.',
              c: 'Gebrauchte Computer kaufen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Radiosprecher',
                text: 'Die Volkshochschule lädt morgen zum Tag der offenen Tür ein! Zwischen 10 und 16 Uhr können alle Interessierten kostenlos kurze Probestunden in Sprachen, Yoga, Malen und Fotografie ausprobieren.',
              },
            ],
            evidenceQuote: 'kostenlos kurze Probestunden in Sprachen, Yoga, Malen und Fotografie ausprobieren',
            explanationDe: 'Besucher können gratis Probestunden in verschiedenen Kursen testen.',
            explanationAr: 'يمكن للزوار تجربة حصص تجريبية مجانية في عدة دورات.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Stadtbibliothek',
            question: 'Was ist ab nächstem Monat in der Bibliothek neu?',
            options: {
              a: 'Sie bleibt am Sonntag geöffnet.',
              b: 'Die Ausleihe für Kinder wird kostenpflichtig.',
              c: 'Es gibt dort keinen Internetzugang mehr.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Kulturfunk',
                text: 'Tolle Neuigkeit für Lernende und Familien: Ab dem 1. Mai öffnet die Zentralbibliothek zusätzlich auch sonntags von 12 bis 17 Uhr zum Lesen, Lernen und Ausleihen. Für Kinder bleibt der Ausweis weiterhin kostenlos.',
              },
            ],
            evidenceQuote: 'Ab dem 1. Mai öffnet die Zentralbibliothek zusätzlich auch sonntags von 12 bis 17 Uhr',
            explanationDe: 'Ab dem 1. Mai öffnet die Bibliothek auch am Sonntag.',
            explanationAr: 'ابتداءً من الشهر القادم تفتح المكتبة أبوابها يوم الأحد أيضاً.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Lerntipp im Radio',
            question: 'Welchen Tipp gibt die Sprachlehrerin zum Vokabellernen?',
            options: {
              a: 'Einmal pro Woche fünf Stunden am Stück lernen.',
              b: 'Jeden Tag 15 Minuten mit Beispielsätzen üben.',
              c: 'Wörter nur still lesen und nie laut sprechen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Moderatorin',
                text: 'Unser Lerntipp des Tages kommt von Sprachlehrerin Frau Klein: Wer eine neue Sprache lernt, sollte lieber jeden Tag 15 Minuten kurze Beispielsätze laut üben, statt nur einmal pro Woche stundenlang Listen auswendig zu lernen.',
              },
            ],
            evidenceQuote: 'lieber jeden Tag 15 Minuten kurze Beispielsätze laut üben',
            explanationDe: 'Täglich 15 Minuten mit Beispielsätzen ist am effektivsten.',
            explanationAr: 'تنصح المعلمة بالتدرب يومياً لمدة 15 دقيقة باستخدام جمل نموذجية.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Neues Stipendium für Berufskurse',
            question: 'Wo kann man sich über die finanzielle Unterstützung informieren?',
            options: {
              a: 'Im Arbeitsamt und in der Volkshochschule.',
              b: 'Nur telefonisch am Wochenende.',
              c: 'Im Sportverein.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Wirtschaftsinfo',
                text: 'Die Stadt fördert ab sofort berufliche Weiterbildungskurse mit bis zu 500 Euro. Eine kostenlose Beratung dazu erhalten Sie dienstags und donnerstags sowohl im Arbeitsamt als auch direkt in der Volkshochschule.',
              },
            ],
            evidenceQuote: 'sowohl im Arbeitsamt als auch direkt in der Volkshochschule',
            explanationDe: 'Man bekommt die Beratung im Arbeitsamt und in der Volkshochschule.',
            explanationAr: 'يمكن الحصول على الاستشارة في مكتب العمل ومدرسة التعليم الشعبي.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Wetter am Nachmittag',
            question: 'Warum findet der VHS-Joggingkurs heute in der Sporthalle statt?',
            options: {
              a: 'Weil es im Park eine Baustelle gibt.',
              b: 'Weil ein Gewitter angekündigt ist.',
              c: 'Weil die Trainerin krank ist.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Stadtradio',
                text: 'Noch ein kurzer Hinweis für die Teilnehmer des heutigen VHS-Lauftreffs um 18 Uhr: Wegen der Gewitterwarnung treffen sich alle nicht am Parkeingang, sondern trainieren trocken in der Sporthalle Nord.',
              },
            ],
            evidenceQuote: 'Wegen der Gewitterwarnung treffen sich alle... in der Sporthalle Nord',
            explanationDe: 'Wegen eines Gewitters wird in die Sporthalle ausgewichen.',
            explanationAr: 'بسبب التحذير من عاصفة رعدية يُنقل التدريب إلى الصالة الرياضية.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freundinnen über das neue Programm der Volkshochschule. Wer meldet sich für welchen Kurs an? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقتين حول برنامج الدورات الجديد في مدرسة التعليم الشعبي. طابق كل شخص (11–15) مع دورته الصحيحة من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Neue Kurse an der Volkshochschule',
        maxPlays: 2,
        transcript: [
          { speaker: 'Hanna', text: 'Schau mal, das neue Programmheft der Volkshochschule ist da! Hast du schon etwas gefunden, Nadia?' },
          { speaker: 'Nadia', text: 'Ja! Ich melde mich für den Excel-Computerkurs am Dienstagabend an, weil ich das für meinen neuen Job brauche.' },
          { speaker: 'Hanna', text: 'Super! Mein Mann Jonas wollte erst Spanisch lernen, aber der Kurs ist voll. Deshalb macht er jetzt einen Kochkurs für asiatische Küche.' },
          { speaker: 'Nadia', text: 'Lecker! Und was macht deine Schwester Lisa? Sie wollte doch mehr Sport treiben.' },
          { speaker: 'Hanna', text: 'Genau, Lisa hat sich für den Yoga-Kurs am Donnerstagmorgen angemeldet.' },
          { speaker: 'Nadia', text: 'Und du selbst, Hanna? Zeichnest du wieder?' },
          { speaker: 'Hanna', text: 'Ich probiere diesmal etwas Neues aus: Ich besuche den Gitarrenkurs für Anfänger! Und mein Bruder Tariq macht den Vorbereitungskurs für die B1-Deutschprüfung.' },
        ],
        options: [
          { key: 'a', label: 'Excel-Computerkurs' },
          { key: 'b', label: 'Spanisch für Anfänger' },
          { key: 'c', label: 'Asiatischer Kochkurs' },
          { key: 'd', label: 'Yoga-Kurs' },
          { key: 'e', label: 'Malkurs mit Aquarell' },
          { key: 'f', label: 'Gitarrenkurs für Anfänger' },
          { key: 'g', label: 'Deutsch B1-Prüfungsvorbereitung' },
          { key: 'h', label: 'Fotografieren mit dem Handy' },
          { key: 'i', label: 'Nähkurs am Wochenende' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Nadia',
            correctKey: 'a',
            evidenceQuote: 'Ich melde mich für den Excel-Computerkurs am Dienstagabend an',
            explanationDe: 'Nadia besucht den Excel-Computerkurs.',
            explanationAr: 'تسجل نادية في دورة الكمبيوتر (Excel).',
          },
          {
            number: 12,
            personOrTopic: 'Jonas',
            correctKey: 'c',
            evidenceQuote: 'Deshalb macht er jetzt einen Kochkurs für asiatische Küche.',
            explanationDe: 'Spanisch war voll, also macht Jonas den asiatischen Kochkurs.',
            explanationAr: 'دورة الإسبانية ممتلئة، لذلك يلتحق يوناس بدورة الطبخ الآسيوي.',
          },
          {
            number: 13,
            personOrTopic: 'Lisa',
            correctKey: 'd',
            evidenceQuote: 'Lisa hat sich für den Yoga-Kurs am Donnerstagmorgen angemeldet.',
            explanationDe: 'Lisa besucht den Yoga-Kurs.',
            explanationAr: 'سجّلت ليزا في دورة اليوغا.',
          },
          {
            number: 14,
            personOrTopic: 'Hanna',
            correctKey: 'f',
            evidenceQuote: 'Ich besuche den Gitarrenkurs für Anfänger!',
            explanationDe: 'Hanna macht den Gitarrenkurs für Anfänger.',
            explanationAr: 'تلتحق هانا بدورة الجيتار للمبتدئين.',
          },
          {
            number: 15,
            personOrTopic: 'Tariq',
            correctKey: 'g',
            evidenceQuote: 'mein Bruder Tariq macht den Vorbereitungskurs für die B1-Deutschprüfung.',
            explanationDe: 'Tariq nimmt am B1-Prüfungsvorbereitungskurs teil.',
            explanationAr: 'يشارك طارق في دورة التحضير لامتحان الألمانية B1.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser in der Volkshochschule)',
        instructionDe:
          'Sie sind in der Volkshochschule (VHS) und lesen die Übersichtstafel. Wo finden Sie das Gesuchte? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في مدرسة التعليم الشعبي (VHS) وتقرأ لوحة الطوابق. أين تجد ما تبحث عنه؟ اختر a أو b أو c.',
        directoryTitle: 'VOLKSHOCHSCHULE (VHS) – Gebäude-Wegweiser',
        directoryLocationTag: 'Volkshochschule',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Lehrküche (Kochkurse)', 'Werkstatt für Holz & Keramik', 'Fahrradkeller'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Anmeldung & Kasse', 'Sprachberatung & Einstufungstest', 'Cafeteria', 'Großer Vortragssaal'],
          },
          {
            levelCode: '1. OG (1. Stock)',
            areas: ['Deutsch als Fremdsprache (Räume 101–110)', 'Prüfungsbüro (telc & Goethe)'],
          },
          {
            levelCode: '2. OG (2. Stock)',
            areas: ['Fremdsprachen (Englisch, Spanisch, Französisch)', 'Computer- & Medienräume (205–208)'],
          },
          {
            levelCode: '3. OG (3. Stock)',
            areas: ['Gesundheit, Yoga & Gymnastikraum', 'Kunst-, Mal- und Zeichenatelier', 'Lernbibliothek & Selbstlernzentrum'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten sich persönlich für die telc-A2-Prüfung anmelden und Fragen zum Zertifikat stellen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG (1. Stock): Prüfungsbüro (telc & Goethe)',
            explanationDe: 'Das Prüfungsbüro für telc befindet sich im 1. Stock.',
            explanationAr: 'مكتب امتحانات telc موجود في الطابق الأول (1. OG).',
          },
          {
            number: 2,
            situation: 'Sie besuchen heute Abend einen Kochkurs.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im Untergeschoss (UG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: 'UG (Untergeschoss): Lehrküche (Kochkurse)',
            explanationDe: 'Die Lehrküche für Kochkurse liegt im Untergeschoss.',
            explanationAr: 'مطبخ التدريب لدورات الطبخ في الطابق السفلي (UG).',
          },
          {
            number: 3,
            situation: 'Sie möchten am Nachmittag in Ruhe üben und ein Deutsch-Wörterbuch benutzen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: '3. OG (3. Stock): Lernbibliothek & Selbstlernzentrum',
            explanationDe: 'Das Selbstlernzentrum liegt im 3. OG – weder im EG noch im 2. OG (daher c).',
            explanationAr: 'مكتبة التعلم ومركز التعلم الذاتي في الطابق الثالث (3. OG)، لذا الإجابة c.',
          },
          {
            number: 4,
            situation: 'Sie möchten einen Kurs für Office-Programme am PC besuchen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG (2. Stock): Computer- & Medienräume (205–208)',
            explanationDe: 'Die Computerräume sind im 2. Stock.',
            explanationAr: 'قاعات الكمبيوتر موجودة في الطابق الثاني (2. OG).',
          },
          {
            number: 5,
            situation: 'Sie wissen noch nicht, welcher Deutschkurs zu Ihrem Niveau passt, und brauchen eine Beratung.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Sprachberatung & Einstufungstest',
            explanationDe: 'Sprachberatung und Einstufungstest finden im Erdgeschoss statt.',
            explanationAr: 'الاستشارة اللغوية واختبار تحديد المستوى في الطابق الأرضي (EG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Artikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Bildung heute',
        articleTitle: 'Gemeinsam lernt es sich leichter: Das neue Tandem-Projekt',
        articleParagraphs: [
          'Eine fremde Sprache lernt man nicht nur aus Grammatikbüchern, sondern vor allem im echten Gespräch. Deshalb hat die Volkshochschule vor einem Jahr das Projekt „Sprach-Tandem“ gestartet. Die Idee ist ganz einfach: Zwei Menschen mit verschiedenen Muttersprachen treffen sich regelmäßig und helfen sich gegenseitig beim Sprechen.',
          'Ein Beispiel sind Bilal aus Tunesien und Stefan aus Köln. Bilal lernt Deutsch für seine Ausbildung als Mechaniker, während Stefan sich für Arabisch interessiert, weil er bald eine Reise plant. Jeden Mittwoch sitzen die beiden eine Stunde zusammen im Café. Dreißig Minuten sprechen sie nur auf Deutsch, danach dreißig Minuten auf Arabisch.',
          'Die Teilnahme am Tandem-Projekt ist für alle kostenlos. Auf der Internetseite der Volkshochschule füllt man ein kurzes Profil mit seinen Sprachen und Interessen aus. Danach schlägt das Team einen passenden Partner vor. Inzwischen treffen sich bereits über zweihundert Lernpaare in der Stadt, und aus vielen Tandems sind echte Freundschaften geworden.',
        ],
        items: [
          {
            number: 6,
            statement: 'Bei einem Sprach-Tandem helfen sich zwei Personen mit unterschiedlichen Muttersprachen gegenseitig.',
            correctKey: 'richtig',
            evidenceQuote: 'Zwei Menschen mit verschiedenen Muttersprachen treffen sich regelmäßig und helfen sich gegenseitig beim Sprechen.',
            explanationDe: 'Das ist genau das Prinzip des Tandem-Projekts.',
            explanationAr: 'هذا هو بالضبط مبدأ مشروع التبادل اللغوي (Tandem).',
          },
          {
            number: 7,
            statement: 'Bilal und Stefan sprechen bei ihren Treffen die ganze Zeit nur Deutsch.',
            correctKey: 'falsch',
            evidenceQuote: 'Dreißig Minuten sprechen sie nur auf Deutsch, danach dreißig Minuten auf Arabisch.',
            explanationDe: 'Sie teilen die Zeit auf: 30 Minuten Deutsch und 30 Minuten Arabisch.',
            explanationAr: 'يقسمان الساعة إلى 30 دقيقة بالألمانية و30 دقيقة بالعربية.',
          },
          {
            number: 8,
            statement: 'Stefan lernt Arabisch, weil er eine Reise vorhat.',
            correctKey: 'richtig',
            evidenceQuote: 'während Stefan sich für Arabisch interessiert, weil er bald eine Reise plant.',
            explanationDe: 'Stefan plant bald eine Reise und interessiert sich deshalb für Arabisch.',
            explanationAr: 'يهتم شتيفان باللغة العربية لأنه يخطط لرحلة قريباً.',
          },
          {
            number: 9,
            statement: 'Für das Tandem-Projekt muss man eine monatliche Gebühr bezahlen.',
            correctKey: 'falsch',
            evidenceQuote: 'Die Teilnahme am Tandem-Projekt ist für alle kostenlos.',
            explanationDe: 'Die Teilnahme ist völlig kostenlos.',
            explanationAr: 'المشاركة في المشروع مجانية تماماً للجميع.',
          },
          {
            number: 10,
            statement: 'Über zweihundert Lernpaare nehmen inzwischen an dem Projekt teil.',
            correctKey: 'richtig',
            evidenceQuote: 'Inzwischen treffen sich bereits über zweihundert Lernpaare in der Stadt',
            explanationDe: 'Mehr als zweihundert Paare treffen sich bereits.',
            explanationAr: 'يلتقي حالياً أكثر من مئتي ثنائي تعلم في المدينة.',
          },
        ],
      },
      teil3: {
        titleDe: 'Lesen · Teil 3 (Aufgaben 11–15 · Anzeigen a–h oder X)',
        instructionDe:
          'Lesen Sie die fünf Situationen (11–15) und die acht Anzeigen (a–h). Wählen Sie die passende Anzeige oder „X“ (genau einmal).',
        instructionAr:
          'اقرأ المواقف الخمسة (11–15) والإعلانات الثمانية (a–h). اختر الإعلان المناسب أو «X» (مرة واحدة فقط).',
        ads: [
          {
            key: 'a',
            title: 'Deutsch am Abend (A2 intensiv)',
            body: 'Dienstag & Donnerstag, 18:15–20:45 Uhr. Ideal für Berufstätige! Kleine Gruppe, Start am 1. des Monats.',
            meta: 'VHS Raum 104',
          },
          {
            key: 'b',
            title: 'Nachhilfe Mathematik & Physik',
            body: 'Erfahrener Student hilft Schülerinnen und Schülern der Klassen 5–10 bei Klassenarbeiten. Auch online möglich.',
            meta: 'Tel. 0171-334455',
          },
          {
            key: 'c',
            title: 'Bewerbungstraining auf Deutsch',
            body: 'Wir schreiben zusammen Ihren Lebenslauf und üben typische Fragen im Vorstellungsgespräch. Samstag 10–15 Uhr, 18 Euro.',
            meta: 'Berufszentrum Mitte',
          },
          {
            key: 'd',
            title: 'Kinder-Schwimmkurs (ab 5 Jahren)',
            body: 'Spielerisch sicher schwimmen lernen im Lehrschwimmbecken. Immer mittwochs 15–16 Uhr. 10 Termine für 80 Euro.',
            meta: 'Hallenbad Süd',
          },
          {
            key: 'e',
            title: 'Tablet & Smartphone für Senioren',
            body: 'Ohne Stress lernen: Fotos schicken, Bahnverbindungen suchen und sicher im Internet surfen. Montags 10–12 Uhr.',
            meta: 'VHS Raum 206',
          },
          {
            key: 'f',
            title: 'Gebrauchte Lehrbücher tauschen',
            body: 'Tauschregal im Foyer der VHS: Bringen Sie alte Deutsch- oder Wörterbücher mit und nehmen Sie kostenlos ein anderes Buch mit!',
            meta: 'EG neben der Cafeteria',
          },
          {
            key: 'g',
            title: 'Nähkurs „Eigene Taschen nähen“',
            body: 'Nähmaschinen sind vorhanden, Stoff bitte selbst mitbringen. Für Anfänger geeignet. Freitags 17–20 Uhr.',
            meta: 'Atelier Kreativ',
          },
          {
            key: 'h',
            title: 'Erste-Hilfe-Kurs für den Führerschein',
            body: 'Offizielle Bescheinigung für alle Führerscheinklassen an einem Samstag (9–16:30 Uhr). Inklusive Sehtest.',
            meta: 'Rotes Kreuz Zentrum',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie arbeiten tagsüber und suchen einen Deutschkurs A2 am Abend.',
            correctKey: 'a',
            evidenceQuote: 'Deutsch am Abend (A2 intensiv) · Dienstag & Donnerstag, 18:15–20:45 Uhr. Ideal für Berufstätige!',
            explanationDe: 'Anzeige a bietet einen A2-Abendkurs für Berufstätige.',
            explanationAr: 'الإعلان a يقدم دورة A2 مسائية مثالية للعاملين.',
          },
          {
            number: 12,
            situation: 'Sie suchen eine neue Arbeit und brauchen Hilfe beim Lebenslauf und beim Vorstellungsgespräch.',
            correctKey: 'c',
            evidenceQuote: 'Wir schreiben zusammen Ihren Lebenslauf und üben typische Fragen im Vorstellungsgespräch.',
            explanationDe: 'Das Bewerbungstraining (c) hilft genau bei Lebenslauf und Gespräch.',
            explanationAr: 'تدريب التقديم للعمل (c) يساعد في كتابة السيرة الذاتية والتدرب على المقابلة.',
          },
          {
            number: 13,
            situation: 'Ihr Großvater hat ein neues Smartphone und möchte lernen, wie er Fotos schickt.',
            correctKey: 'e',
            evidenceQuote: 'Tablet & Smartphone für Senioren · Fotos schicken, Bahnverbindungen suchen',
            explanationDe: 'Anzeige e ist speziell für Senioren zum Umgang mit Smartphone und Fotos.',
            explanationAr: 'الإعلان e مخصص لكبار السن لتعلم استخدام الهاتف الذكي وإرسال الصور.',
          },
          {
            number: 14,
            situation: 'Sie machen bald den Führerschein und brauchen noch einen Erste-Hilfe-Kurs mit Sehtest.',
            correctKey: 'h',
            evidenceQuote: 'Erste-Hilfe-Kurs für den Führerschein... Inklusive Sehtest.',
            explanationDe: 'Anzeige h bietet den Erste-Hilfe-Kurs inkl. Sehtest für den Führerschein.',
            explanationAr: 'الإعلان h يقدم دورة الإسعافات الأولية مع فحص النظر لرخصة القيادة.',
          },
          {
            number: 15,
            situation: 'Sie möchten am Wochenende eine Wohnung streichen lassen und suchen einen Maler.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet Malerarbeiten für Wohnungen an.',
            explanationDe: 'Keine Anzeige vermittelt Handwerker/Maler. Deshalb ist X richtig.',
            explanationAr: 'لا يوجد إعلان لدهان الشقق أو الحرفيين، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Kursanmeldung ausfüllen)',
        instructionDe:
          'Ihre Freundin Frau Leila Kassem möchte sich für einen Abendkurs an der Volkshochschule anmelden. Ergänzen Sie die 5 fehlenden Angaben (16–20).',
        instructionAr:
          'تريد صديقتك ليلى قاسم التسجيل في دورة مسائية في مدرسة التعليم الشعبي. أكمل البيانات الخمس الناقصة (16–20).',
        situationText:
          'Leila Kassem wohnt in der Mozartstraße 33, 50674 Köln. Sie möchte ab dem 05.09. den Abendkurs „Deutsch A2 intensiv“ (Kurs-Nr. D-412) besuchen. Sie hat einen gültigen Studierendenausweis und bittet daher um den ermäßigten Preis. Ihre Telefonnummer ist 0178-6120944.',
        formTitle: 'KURSANMELDUNG · Volkshochschule Köln',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Leila Kassem' },
          { label: 'Kursname', value: 'Deutsch A2 intensiv' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Kursnummer',
            placeholder: 'z. B. D-412',
            acceptedAnswers: ['D-412', 'D412'],
            displayAnswer: 'D-412',
            evidenceQuote: 'Kurs-Nr. D-412',
            explanationDe: 'Die Kursnummer lautet D-412.',
            explanationAr: 'رقم الدورة هو D-412.',
          },
          {
            number: 17,
            fieldLabel: 'Kursbeginn (Datum)',
            placeholder: 'z. B. 05.09.',
            acceptedAnswers: ['05.09.', '05.09', '5.9.', '5.9', '5. September', '05. September'],
            displayAnswer: '05.09.',
            evidenceQuote: 'ab dem 05.09.',
            explanationDe: 'Der Kurs beginnt am 05.09.',
            explanationAr: 'تبدأ الدورة في 05.09.',
          },
          {
            number: 18,
            fieldLabel: 'Straße und Hausnummer',
            placeholder: 'z. B. Mozartstraße 33',
            acceptedAnswers: ['Mozartstraße 33', 'Mozartstr. 33', 'Mozartstrasse 33'],
            displayAnswer: 'Mozartstraße 33',
            evidenceQuote: 'wohnt in der Mozartstraße 33',
            explanationDe: 'Die Adresse ist Mozartstraße 33.',
            explanationAr: 'اسم الشارع ورقم المنزل: Mozartstraße 33.',
          },
          {
            number: 19,
            fieldLabel: 'Telefonnummer',
            placeholder: 'z. B. 0178-6120944',
            acceptedAnswers: ['0178-6120944', '0178 6120944', '01786120944'],
            displayAnswer: '0178-6120944',
            evidenceQuote: 'Ihre Telefonnummer ist 0178-6120944',
            explanationDe: 'Telefonnummer laut Text: 0178-6120944.',
            explanationAr: 'رقم الهاتف حسب النص: 0178-6120944.',
          },
          {
            number: 20,
            fieldLabel: 'Ermäßigung beantragt? (Ja / Nein)',
            placeholder: 'Ja oder Nein',
            acceptedAnswers: ['Ja'],
            displayAnswer: 'Ja',
            evidenceQuote: 'bittet daher um den ermäßigten Preis',
            explanationDe: 'Sie hat einen Studierendenausweis und bittet um Ermäßigung (Ja).',
            explanationAr: 'لديها بطاقة طالب وتطلب السعر المخفض، لذا الإجابة «Ja».',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Schreiben Sie eine kurze E-Mail (ca. 30–40 Wörter) an Ihre Deutschlehrerin Frau Schneider. Schreiben Sie zu allen drei Punkten.',
        instructionAr:
          'اكتب بريداً إلكترونياً قصيراً (حوالي 30–40 كلمة) لمعلمتك السيدة شنايدر حول النقاط الثلاث.',
        recipientLabel: 'An: Frau Schneider (Deutschlehrerin)',
        situationDe:
          'Sie sind heute leider krank und können nicht in den Deutschkurs an der Volkshochschule kommen.',
        situationAr:
          'أنت مريض اليوم للأسف ولا تستطيع الحضور إلى دورة اللغة الألمانية.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Entschuldigen Sie sich und nennen Sie den Grund.', ar: 'اعتذر واذكر السبب.' },
          { de: 'Fragen Sie nach den Hausaufgaben.', ar: 'اسأل عن الواجبات المنزلية.' },
          { de: 'Wann kommen Sie voraussichtlich wieder in den Kurs?', ar: 'متى تتوقع العودة إلى الدورة؟' },
        ],
        redemittel: [
          { de: 'Sehr geehrte Frau Schneider,', ar: 'السيدة شنايدر المحترمة،' },
          { de: 'es tut mir leid, aber ich kann heute nicht kommen, weil ...', ar: 'أعتذر، لا أستطيع الحضور اليوم لأن...' },
          { de: 'Können Sie mir bitte die Hausaufgaben schicken?', ar: 'هل يمكنك إرسال الواجبات المنزلية لي من فضلك؟' },
          { de: 'Am Donnerstag bin ich wahrscheinlich wieder gesund.', ar: 'يوم الخميس سأكون بصحة جيدة على الأرجح.' },
          { de: 'Mit freundlichen Grüßen', ar: 'مع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Sehr geehrte Frau Schneider,\nes tut mir sehr leid, aber ich kann heute nicht zum Deutschkurs kommen, weil ich Fieber habe und zum Arzt gehe. Können Sie mir bitte schreiben, was die Hausaufgaben sind? Am Donnerstag komme ich wahrscheinlich wieder in den Unterricht.\nMit freundlichen Grüßen\nYoussef Ali',
        modelSolutionAr:
          'السيدة شنايدر المحترمة،\nأعتذر بشدة، لكنني لا أستطيع الحضور اليوم إلى دورة الألمانية لأن لدي حمى وسأذهب إلى الطبيب. هل يمكنكِ إخباري ما هي الواجبات المنزلية من فضلك؟ سأعود إلى الدرس يوم الخميس على الأرجح.\nمع أطيب التحيات\nيوسف علي',
      },
    },
    sprechen: {
      durationMinutes: 15,
      maxPoints: 15,
      teil1: {
        titleDe: 'Sprechen · Teil 1 (Sich vorstellen + Buchstabieren & Zahlen)',
        instructionDe:
          'Stellen Sie sich mit den 7 Stichwortkarten vor und antworten Sie auf zwei kurze Fragen zu Buchstabieren und Zahlen.',
        instructionAr:
          'قدّم نفسك باستخدام البطاقات السبع وأجب عن سؤالي التهجئة والأرقام.',
        keywordCards: [
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Nour Al-Hassan.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 24 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus dem Libanon.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie jetzt?', sampleAnswerDe: 'Ich wohne seit acht Monaten in Köln.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch und lerne Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Informatikstudentin.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was sind Ihre Hobbys?', sampleAnswerDe: 'Ich lese gern Bücher und gehe joggen.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Familiennamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم عائلتك من فضلك؟',
          exampleWord: 'Kassem',
          sampleAnswerDe: 'Ja gern: K – A – S – S – E – M.',
        },
        followUpNumbers: {
          promptDe: 'Wie ist Ihre Kursnummer oder Ihre Postleitzahl?',
          promptAr: 'ما رقم دورتك أو الرمز البريدي؟',
          exampleValue: 'PLZ 50674 · Kurs D-412',
          sampleAnswerDe: 'Meine Postleitzahl ist fünf-null-sechs-sieben-vier.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Führen Sie ein Alltagsgespräch anhand der 2×4 Wortkarten zu Schule, Lernen und Beruf.',
        instructionAr:
          'أجرِ محادثة يومية باستخدام بطاقات الكلمات (2×4) حول التعلم والعمل.',
        themeA: {
          themeTitleDe: 'Thema A: Sprachen lernen & Kurs',
          themeTitleAr: 'الموضوع A: تعلم اللغات والدورة',
          cards: [
            { word: 'Deutschkurs', wordAr: 'دورة الألمانية', sampleQuestionDe: 'Wann hast du deinen Deutschkurs?', sampleAnswerDe: 'Mein Kurs ist von Montag bis Donnerstag am Vormittag.' },
            { word: 'Hausaufgaben', wordAr: 'الواجبات المنزلية', sampleQuestionDe: 'Wann machst du deine Hausaufgaben?', sampleAnswerDe: 'Ich mache sie meistens nachmittags zu Hause am Schreibtisch.' },
            { word: 'Prüfung', wordAr: 'الامتحان', sampleQuestionDe: 'Hast du bald eine Deutschprüfung?', sampleAnswerDe: 'Ja, im nächsten Monat mache ich die telc A2 Prüfung.' },
            { word: 'Wörterbuch', wordAr: 'قاموس', sampleQuestionDe: 'Benutzt du ein Buch oder eine App zum Lernen?', sampleAnswerDe: 'Ich benutze oft eine Wörterbuch-App auf meinem Handy.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Arbeit & Alltag',
          themeTitleAr: 'الموضوع B: العمل والحياة اليومية',
          cards: [
            { word: 'Arbeitszeit', wordAr: 'وقت العمل', sampleQuestionDe: 'Wann beginnst du morgens mit der Arbeit?', sampleAnswerDe: 'Ich beginne um 8 Uhr und arbeite bis 16:30 Uhr.' },
            { word: 'Kollegen', wordAr: 'الزملاء', sampleQuestionDe: 'Wie verstehst du dich mit deinen Kollegen?', sampleAnswerDe: 'Sehr gut, wir essen in der Pause oft zusammen.' },
            { word: 'Pause', wordAr: 'الاستراحة', sampleQuestionDe: 'Was machst du in der Mittagspause?', sampleAnswerDe: 'Ich esse etwas Warmes und gehe kurz an die frische Luft.' },
            { word: 'Computer', wordAr: 'الكمبيوتر', sampleQuestionDe: 'Brauchst du bei der Arbeit einen Computer?', sampleAnswerDe: 'Ja, ich schreibe viele E-Mails und Tabellen am PC.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten sich zusammen auf die telc-Deutsch-A2-Prüfung vorbereiten. Finden Sie einen gemeinsamen Termin am Mittwoch.',
        instructionAr:
          'تريدان التحضير معاً لامتحان telc Deutsch A2. ابحثا عن موعد مشترك يوم الأربعاء.',
        taskTitleDe: 'Gemeinsame Lerngruppe für die A2-Prüfung (Mittwoch)',
        scenarioDe:
          'Vergleichen Sie Ihre Terminkalender für Mittwoch, entscheiden Sie, wo Sie lernen (Bibliothek oder Café), und welche Prüfungsteile Sie üben.',
        scenarioAr:
          'قارنا جدول يوم الأربعاء، وحددا مكان الدراسة (المكتبة أم المقهى) وأي أجزاء من الامتحان ستتدربان عليها.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Mittwoch', time: '09:00 – 12:30', activity: 'Deutschkurs an der VHS', busy: true },
          { day: 'Mittwoch', time: '13:00 – 14:30', activity: 'Mittagspause & Einkaufen', busy: true },
          { day: 'Mittwoch', time: '15:00 – 18:00', activity: 'Frei', busy: false },
          { day: 'Mittwoch', time: '18:30 – 20:00', activity: 'Sportkurs', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Mittwoch', time: '09:00 – 12:30', activity: 'Deutschkurs an der VHS', busy: true },
          { day: 'Mittwoch', time: '13:00 – 15:30', activity: 'Termin beim Bürgerbüro', busy: true },
          { day: 'Mittwoch', time: '16:00 – 19:00', activity: 'Frei', busy: false },
          { day: 'Mittwoch', time: '19:30 – 21:00', activity: 'Kochen für Besuch', busy: true },
        ],
        redemittel: [
          { de: 'Wollen wir am Mittwoch zusammen für die Prüfung lernen?', ar: 'هل ندرس معاً يوم الأربعاء للامتحان؟' },
          { de: 'Um 15 Uhr habe ich leider noch einen Termin.', ar: 'الساعة 15 لدي موعد آخر للأسف.' },
          { de: 'Passt dir 16 Uhr in der Bibliothek?', ar: 'هل يناسبك الساعة 16 في المكتبة؟' },
          { de: 'In der Bibliothek ist es ruhiger als im Café.', ar: 'المكتبة أهدأ من المقهى.' },
          { de: 'Lass uns Hören und Sprechen zusammen üben!', ar: 'لنتدرب معاً على الاستماع والتحدث!' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wollen wir am Mittwoch zusammen für die A2-Prüfung üben? Ich habe ab 15 Uhr Zeit.' },
          { speaker: 'B', text: 'Gute Idee! Bis 15:30 Uhr bin ich beim Bürgerbüro. Geht es um 16:00 Uhr?' },
          { speaker: 'A', text: 'Ja, von 16 bis 18 Uhr habe ich perfekt Zeit! Sollen wir in die Lernbibliothek gehen?' },
          { speaker: 'B', text: 'Super, dort ist es schön ruhig. Wir können erst Lesen und danach Sprechen üben.' },
          { speaker: 'A', text: 'Einverstanden! Ich bringe die Übungsblätter mit. Bis Mittwoch!' },
        ],
      },
    },
  },
];
