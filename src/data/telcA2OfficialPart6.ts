import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_6: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 10 · FLUGHAFEN & TERMINAL 1
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-10',
    setNumber: 10,
    code: 'A2-SET-10',
    titleDe: 'Modellprüfung Set 10 · Flughafen & Terminal 1',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Fliegen, Flughafen & Internationale Reisen',
    themeAr: 'المطار، الصالة 1 والسفر الدولي',
    wegweiserTheme: 'Flughafen & Terminal 1',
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
          'Sie hören fünf Telefonansagen rund um Flughafen, Flugtickets und Gepäck. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول المطار وتذاكر الطيران والأمتعة. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Fluggesellschaft EuroAir',
            noteHeader: 'Telefonnotiz · Geänderte Abflugzeit',
            notePrefix: 'Flug EA 412 startet neu um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 14:45',
            acceptedAnswers: ['14:45', '14.45', '14:45 Uhr', 'Viertel vor drei'],
            displayAnswer: '14:45',
            transcript: [
              {
                speaker: 'EuroAir Service',
                text: 'Guten Tag, hier spricht der Kundenservice von EuroAir. Eine wichtige Information zu Ihrem Flug EA 412 nach Casablanca morgen: Die Abflugzeit verschiebt sich um eine Stunde. Ihr Flugzeug startet neu um 14:45 Uhr von Gate B18.',
              },
            ],
            evidenceQuote: 'Ihr Flugzeug startet neu um 14:45 Uhr von Gate B18.',
            explanationDe: 'Die neue Abflugzeit ist 14:45 Uhr.',
            explanationAr: 'موعد الإقلاع الجديد هو الساعة 14:45.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Flughafen-Shuttlebus',
            noteHeader: 'Telefonnotiz · Busfahrt zum Terminal',
            notePrefix: 'Einzelfahrt kostet',
            fieldLabel: 'Preis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 11',
            acceptedAnswers: ['11', '11 Euro', '11 €', '11,00'],
            displayAnswer: '11',
            transcript: [
              {
                speaker: 'Airport-Express Bus',
                text: 'Willkommen beim Airport-Express. Unser Direktbus fährt alle zwanzig Minuten vom Hauptbahnhof ohne Zwischenhalt zu Terminal 1. Eine Einzelfahrt kostet 11 Euro, Kinder bis zwölf Jahre fahren gratis mit.',
              },
            ],
            evidenceQuote: 'Eine Einzelfahrt kostet 11 Euro',
            explanationDe: 'Die Einzelfahrt mit dem Shuttlebus kostet 11 Euro.',
            explanationAr: 'تبلغ تكلفة التذكرة الفردية لحافلة المطار 11 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Gepäckservice (Lost & Found)',
            noteHeader: 'Telefonnotiz · Gefundener Koffer',
            notePrefix: 'Zustellung durch Kurier am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Dienstag',
            acceptedAnswers: ['Dienstag', 'am Dienstag'],
            displayAnswer: 'Dienstag',
            transcript: [
              {
                speaker: 'Gepäckermittlung Terminal 1',
                text: 'Guten Tag Herr Darwish, gute Nachricht von der Gepäckermittlung am Flughafen! Ihr blauer Koffer wurde gefunden und ist heute angekommen. Unser Kurierdienst liefert ihn am Dienstag zwischen 10 und 13 Uhr direkt zu Ihrer Adresse.',
              },
            ],
            evidenceQuote: 'Unser Kurierdienst liefert ihn am Dienstag zwischen 10 und 13 Uhr',
            explanationDe: 'Der Koffer wird am Dienstag geliefert.',
            explanationAr: 'سيتم توصيل الحقيبة يوم الثلاثاء (Dienstag).',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Flughafen-Parkhaus',
            noteHeader: 'Telefonnotiz · Parkplatz-Reservierung',
            notePrefix: 'Gebuchter Parkbereich:',
            fieldLabel: 'Parkhaus / Code',
            placeholder: 'z. B. P2',
            acceptedAnswers: ['P2', 'Parkhaus P2', 'P 2'],
            displayAnswer: 'P2',
            transcript: [
              {
                speaker: 'Airport-Parking',
                text: 'Guten Tag, Ihre Online-Parkplatzreservierung für nächste Woche ist bestätigt. Bitte fahren Sie direkt in das überdachte Parkhaus P2 gegenüber von Terminal 1. Ihre Einfahrtskarte erhalten Sie über den QR-Code.',
              },
            ],
            evidenceQuote: 'direkt in das überdachte Parkhaus P2 gegenüber von Terminal 1',
            explanationDe: 'Der reservierte Parkplatz liegt im Parkhaus P2.',
            explanationAr: 'موقف السيارات المحجوز يقع في المرآب المغطى P2.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Reiseversicherung Direkt',
            noteHeader: 'Telefonnotiz · Beratung',
            notePrefix: 'Ihr Berater heißt Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Albrecht',
            acceptedAnswers: ['Albrecht', 'Herr Albrecht'],
            displayAnswer: 'Albrecht',
            transcript: [
              {
                speaker: 'Reiseversicherung Direkt',
                text: 'Guten Tag Frau Zaki, vielen Dank für Ihre Anfrage zur Auslandskrankenversicherung. Ihre Police ist aktiv und gültig. Bei Rückfragen hilft Ihnen Ihr persönlicher Berater Herr Albrecht, A-L-B-R-E-C-H-T, gern weiter.',
              },
            ],
            evidenceQuote: 'Ihr persönlicher Berater Herr Albrecht, A-L-B-R-E-C-H-T',
            explanationDe: 'Der persönliche Berater heißt Herr Albrecht.',
            explanationAr: 'اسم المستشار الشخصي هو السيد Albrecht.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Fliegen und Flughafen. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول الطيران والمطار. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · S-Bahn zum Flughafen',
            question: 'Wie oft fährt die S-Bahn-Linie S8 ab Montag zum Flughafen?',
            options: {
              a: 'Alle fünfzehn Minuten.',
              b: 'Nur einmal pro Stunde.',
              c: 'Alle dreißig Minuten.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Verkehrsinfo',
                text: 'Schneller zum Flieger: Ab Montag verstärkt die Bahn den Takt auf der Linie S8 zum Flughafen. Zwischen 5 Uhr morgens und 23 Uhr abends fahren die Züge jetzt alle fünfzehn Minuten direkt bis unter Terminal 1.',
              },
            ],
            evidenceQuote: 'fahren die Züge jetzt alle fünfzehn Minuten direkt bis unter Terminal 1',
            explanationDe: 'Die S8 fährt alle 15 Minuten zum Flughafen.',
            explanationAr: 'ينطلق قطار S8 كل 15 دقيقة إلى المطار.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Tipps zur Sicherheitskontrolle',
            question: 'Wie viel früher sollten Passagiere bei internationalen Flügen am Flughafen sein?',
            options: {
              a: 'Dreißig Minuten vor Abflug.',
              b: 'Mindestens zwei bis drei Stunden vor Abflug.',
              c: 'Erst zwanzig Minuten vor dem Einsteigen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Reiseservice',
                text: 'Zum Beginn der Schulferien ist viel los an den Terminals. Der Flughafen empfiehlt allen Fluggästen auf internationalen Strecken, mindestens zwei bis drei Stunden vor Abflug einzutreffen und bereits online einzuchecken.',
              },
            ],
            evidenceQuote: 'mindestens zwei bis drei Stunden vor Abflug einzutreffen',
            explanationDe: 'Bei internationalen Flügen sollte man mindestens zwei bis drei Stunden vorher da sein.',
            explanationAr: 'يُوصى بالوصول قبل موعد الإقلاع بساعتين إلى ثلاث ساعات على الأقل للرحلات الدولية.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Familienbereich im Terminal',
            question: 'Was ist neu in Terminal 1 für reisende Familien mit Kindern?',
            options: {
              a: 'Ein kostenloses Spielzimmer nahe den Abfluggates.',
              b: 'Ein Kino mit kostenpflichtigen Tickets.',
              c: 'Ein Schwimmbad im Keller.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Flughafen-News',
                text: 'Warten ohne Langeweile: Hinter der Sicherheitskontrolle in Terminal 1 wurde gestern ein neues, kostenloses Spielzimmer mit Rutsche, Bilderbüchern und Wickelraum für Familien mit Kindern eröffnet.',
              },
            ],
            evidenceQuote: 'ein neues, kostenloses Spielzimmer mit Rutsche, Bilderbüchern und Wickelraum',
            explanationDe: 'Es wurde ein kostenloses Spielzimmer für Kinder eröffnet.',
            explanationAr: 'تم افتتاح غرفة ألعاب مجانية جديدة للأطفال داخل الصالة 1.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Besucherterrasse am Flughafen',
            question: 'Wann können Flugzeugfans die große Besucherterrasse besuchen?',
            options: {
              a: 'Nur sonntags am Nachmittag.',
              b: 'Täglich von 9 bis 20 Uhr bei trockenem Wetter.',
              c: 'Sie ist das ganze Jahr über geschlossen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Freizeittipp',
                text: 'Starts und Landungen ganz nah erleben: Die Panorama-Besucherterrasse auf dem Dach von Terminal 1 ist täglich von 9 bis 20 Uhr geöffnet – allerdings nur bei trockenem Wetter und ohne starken Wind.',
              },
            ],
            evidenceQuote: 'ist täglich von 9 bis 20 Uhr geöffnet – allerdings nur bei trockenem Wetter',
            explanationDe: 'Die Besucherterrasse ist täglich von 9 bis 20 Uhr bei trockenem Wetter geöffnet.',
            explanationAr: 'شرفة الزوار مفتوحة يومياً من 9 صباحاً حتى 8 مساءً في الطقس الجاف.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Handgepäck-Regel',
            question: 'Wie dürfen Flüssigkeiten im Handgepäck mitgenommen werden?',
            options: {
              a: 'In beliebigen Flaschen bis 1 Liter.',
              b: 'In kleinen Behältern bis 100 ml in einem durchsichtigen Beutel.',
              c: 'Flüssigkeiten sind im Handgepäck grundsätzlich verboten.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Reiseratgeber',
                text: 'Denken Sie beim Packen Ihres Handgepäcks an die Sicherheitsregel: Parfüm, Creme und andere Flüssigkeiten dürfen nur in kleinen Fläschchen bis maximal 100 Milliliter und zusammen in einem durchsichtigen Beutel transportiert werden.',
              },
            ],
            evidenceQuote: 'nur in kleinen Fläschchen bis maximal 100 Milliliter und zusammen in einem durchsichtigen Beutel',
            explanationDe: 'Flüssigkeiten dürfen bis 100 ml pro Behälter in einem durchsichtigen Beutel mitgenommen werden.',
            explanationAr: 'يُسمح بالسوائل في عبوات صغيرة حتى 100 مل داخل كيس شفاف.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden am Flughafen über die Reisen ihrer Bekannten. Wohin fliegt welche Person? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقين في المطار حول وجهات سفر معارفهما. طابق كل شخص (11–15) مع وجهته الصحيحة من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Abflug in Terminal 1: Wer fliegt wohin?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Farid', text: 'Hallo Jonas! Was für ein Zufall, dich hier am Flughafen zu treffen! Fliegst du in den Urlaub?' },
          { speaker: 'Jonas', text: 'Hallo Farid! Leider nicht in den Urlaub – ich fliege für meine Firma zwei Tage zu einer Konferenz nach London.' },
          { speaker: 'Farid', text: 'Gute Geschäftsreise! Ich hole gerade meine Mutter ab, aber nächste Woche fliege ich selbst für zehn Tage nach Kairo, um meine Großeltern zu besuchen.' },
          { speaker: 'Jonas', text: 'Wie schön! Übrigens habe ich gerade unsere alte Deutschlehrerin Frau Weber beim Check-in gesehen – sie fliegt nach Rom, um italienische Kunst zu sehen.' },
          { speaker: 'Farid', text: 'Oh, richte ihr liebe Grüße aus! Und weißt du, wo mein Cousin Tariq gerade hinfliegt?' },
          { speaker: 'Jonas', text: 'Nein, erzähl mal!' },
          { speaker: 'Farid', text: 'Tariq macht ein Auslandssemester und fliegt heute nach Madrid. Und seine Schwester Mona fliegt morgen nach Stockholm, weil sie dort ein Praktikum in einem Architekturbüro beginnt.' },
        ],
        options: [
          { key: 'a', label: 'Zu einer Konferenz nach London' },
          { key: 'b', label: 'Zu den Großeltern nach Kairo' },
          { key: 'c', label: 'Für Kunst & Kultur nach Rom' },
          { key: 'd', label: 'Zum Auslandssemester nach Madrid' },
          { key: 'e', label: 'Für ein Architektur-Praktikum nach Stockholm' },
          { key: 'f', label: 'Zum Skifahren in die Schweiz' },
          { key: 'g', label: 'Zu einer Hochzeit nach Athen' },
          { key: 'h', label: 'Für einen Sprachkurs nach Paris' },
          { key: 'i', label: 'Zu einer Messe nach Lissabon' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Jonas',
            correctKey: 'a',
            evidenceQuote: 'ich fliege für meine Firma zwei Tage zu einer Konferenz nach London.',
            explanationDe: 'Jonas fliegt geschäftlich zu einer Konferenz nach London.',
            explanationAr: 'يسافر يوناس لحضور مؤتمر عمل في لندن.',
          },
          {
            number: 12,
            personOrTopic: 'Farid',
            correctKey: 'b',
            evidenceQuote: 'fliege ich selbst für zehn Tage nach Kairo, um meine Großeltern zu besuchen.',
            explanationDe: 'Farid fliegt nach Kairo zu seinen Großeltern.',
            explanationAr: 'يسافر فريد إلى القاهرة لزيارة جديه.',
          },
          {
            number: 13,
            personOrTopic: 'Frau Weber',
            correctKey: 'c',
            evidenceQuote: 'sie fliegt nach Rom, um italienische Kunst zu sehen.',
            explanationDe: 'Frau Weber fliegt nach Rom.',
            explanationAr: 'تسافر السيدة فيبر إلى روما لمشاهدة الفن الإيطالي.',
          },
          {
            number: 14,
            personOrTopic: 'Tariq',
            correctKey: 'd',
            evidenceQuote: 'Tariq macht ein Auslandssemester und fliegt heute nach Madrid.',
            explanationDe: 'Tariq fliegt für ein Auslandssemester nach Madrid.',
            explanationAr: 'يسافر طارق إلى مدريد لقضاء فصل دراسي في الخارج.',
          },
          {
            number: 15,
            personOrTopic: 'Mona',
            correctKey: 'e',
            evidenceQuote: 'fliegt morgen nach Stockholm, weil sie dort ein Praktikum in einem Architekturbüro beginnt.',
            explanationDe: 'Mona fliegt für ein Praktikum nach Stockholm.',
            explanationAr: 'تسافر منى غداً إلى ستوكهولم لبدء تدريب في مكتب هندسة معمارية.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Flughafen & Terminal 1)',
        instructionDe:
          'Sie sind im Flughafen Terminal 1 und lesen den Ebenen-Wegweiser. Auf welche Ebene müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في المطار الصالة 1 وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'FLUGHAFEN · TERMINAL 1 – Wegweiser',
        directoryLocationTag: 'Flughafen & Terminal 1',
        floors: [
          {
            levelCode: 'Ebene -1 (Untergeschoss)',
            areas: ['Flughafen-Bahnhof (S-Bahn & Regionalzüge)', 'Mietwagen-Zentrum', 'Zugang Parkhaus P2'],
          },
          {
            levelCode: 'Ebene 0 (Ankunft)',
            areas: ['Gepäckausgabe (Bänder 1–8)', 'Gepäckermittlung (Lost & Found)', 'Taxistand & Airport-Busse · Geldwechsel'],
          },
          {
            levelCode: 'Ebene 1 (Abflug)',
            areas: ['Check-in-Schalter 101–180 & Gepäckaufgabe', 'Sicherheitskontrolle & Gates A / B', 'Reisebüros & Flugtickets'],
          },
          {
            levelCode: 'Ebene 2 (Service & Gastronomie)',
            areas: ['Flughafen-Apotheke & Arztstation', 'Restaurants & Cafés', 'Gebetsraum & Ruhezone'],
          },
          {
            levelCode: 'Ebene 3 (Dach)',
            areas: ['Besucherterrasse (Start- und Landebahn)', 'Flughafen-Konferenzzentrum', 'Kiosk'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie sind gerade gelandet und Ihr Koffer ist nicht auf dem Gepäckband. Sie suchen Lost & Found.',
            options: {
              a: 'Auf Ebene 0 (Ankunft).',
              b: 'Auf Ebene 1 (Abflug).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'Ebene 0 (Ankunft): Gepäckermittlung (Lost & Found)',
            explanationDe: 'Die Gepäckermittlung (Lost & Found) befindet sich auf Ebene 0.',
            explanationAr: 'مكتب الأمتعة المفقودة (Lost & Found) موجود في الطابق 0 (الوصول).',
          },
          {
            number: 2,
            situation: 'Sie möchten Ihren Koffer vor dem Flug am Check-in-Schalter aufgeben.',
            options: {
              a: 'Auf Ebene 0 (Ankunft).',
              b: 'Auf Ebene 1 (Abflug).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: 'Ebene 1 (Abflug): Check-in-Schalter 101–180 & Gepäckaufgabe',
            explanationDe: 'Check-in und Gepäckaufgabe liegen auf Ebene 1 (Abflug).',
            explanationAr: 'كاونترات تسجيل الوصول وتسليم الحقائب في الطابق 1 (المغادرة).',
          },
          {
            number: 3,
            situation: 'Sie haben plötzlich Kopfschmerzen und brauchen Schmerztabletten aus der Flughafen-Apotheke.',
            options: {
              a: 'Auf Ebene 1 (Abflug).',
              b: 'Auf Ebene 2 (Service & Gastronomie).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: 'Ebene 2 (Service & Gastronomie): Flughafen-Apotheke & Arztstation',
            explanationDe: 'Die Flughafen-Apotheke befindet sich auf Ebene 2.',
            explanationAr: 'صيدلية المطار تقع في الطابق 2 (الخدمات والمطاعم).',
          },
          {
            number: 4,
            situation: 'Sie möchten nach Ihrer Ankunft sofort einen Mietwagen abholen.',
            options: {
              a: 'Auf Ebene 0 (Ankunft).',
              b: 'Auf Ebene 2 (Service & Gastronomie).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'Ebene -1 (Untergeschoss): Mietwagen-Zentrum',
            explanationDe: 'Das Mietwagen-Zentrum ist auf Ebene -1 (Untergeschoss) – nicht auf Ebene 0 oder 2, also c.',
            explanationAr: 'مركز تأجير السيارات في الطابق السفلي -1 وليس في الطابق 0 أو 2، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie haben noch zwei Stunden Zeit und möchten auf der Besucherterrasse Flugzeuge beobachten.',
            options: {
              a: 'Auf Ebene 3 (Dach).',
              b: 'Auf Ebene 1 (Abflug).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'Ebene 3 (Dach): Besucherterrasse (Start- und Landebahn)',
            explanationDe: 'Die Besucherterrasse befindet sich auf Ebene 3 (Dach).',
            explanationAr: 'شرفة الزوار لمراقبة الطائرات تقع في الطابق 3 (السطح).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Reise-Magazin · Gut vorbereitet fliegen',
        articleTitle: 'Entspannt abheben: Was Reisende vor dem Flug beachten sollten',
        articleParagraphs: [
          'Für viele Menschen beginnt der Urlaub erst dann richtig entspannt, wenn sie sicher auf ihrem Platz im Flugzeug sitzen. Damit es schon am Flughafen keinen unnötigen Stress gibt, empfehlen Reiseexperten eine einfache Vorbereitung schon am Abend vor der Abreise. Zuerst sollte man die Gültigkeit von Reisepass oder Personalausweis prüfen und die Bordkarte bequem online auf dem Handy speichern.',
          'Ein häufiger Fehler passiert beim schnellen Packen des Koffers: Wer sein Gepäck zu Hause kurz auf die Personenwaage stellt, vermeidet teure Gebühren für Übergepäck am Schalter. Wichtige Medikamente, Ausweise und das Ladegerät gehören immer ins Handgepäck, falls ein Koffer einmal verspätet ankommt. Außerdem spart eine bunte Kofferbanderole oder ein auffälliges Band später am Gepäckband viel Zeit beim Suchen.',
          'Viele Passagiere wissen zudem noch gar nicht, dass man eine leere Trinkflasche problemlos durch die Sicherheitskontrolle mitnehmen darf. Hinter den Kontrollen stehen an fast allen deutschen Flughäfen kostenlose Wasserspender bereit, an denen man die Flasche vor dem Einsteigen ganz einfach frisch auffüllen kann.',
        ],
        items: [
          {
            number: 6,
            statement: 'Reiseexperten raten dazu, Ausweis und Bordkarte schon am Abend vor dem Flug zu prüfen.',
            correctKey: 'richtig',
            evidenceQuote: 'empfehlen Reiseexperten eine einfache Vorbereitung schon am Abend vor der Abreise. Zuerst sollte man die Gültigkeit von Reisepass oder Personalausweis prüfen und die Bordkarte bequem online auf dem Handy speichern.',
            explanationDe: 'Die Vorbereitung am Vorabend umfasst das Prüfen des Ausweises und der Bordkarte.',
            explanationAr: 'ينصح الخبراء بفحص جواز السفر وحفظ بطاقة الصعود في المساء الذي يسبق السفر.',
          },
          {
            number: 7,
            statement: 'Wichtige Medikamente sollte man am besten in den großen Koffer im Frachtraum packen.',
            correctKey: 'falsch',
            evidenceQuote: 'Wichtige Medikamente, Ausweise und das Ladegerät gehören immer ins Handgepäck',
            explanationDe: 'Wichtige Medikamente gehören unbedingt ins Handgepäck, nicht in den großen Koffer.',
            explanationAr: 'الأدوية المهمة يجب وضعها دائماً في حقيبة اليد وليس في الحقيبة الكبيرة.',
          },
          {
            number: 8,
            statement: 'Wenn man seinen Koffer zu Hause wiegt, kann man hohe Kosten für Übergepäck vermeiden.',
            correctKey: 'richtig',
            evidenceQuote: 'Wer sein Gepäck zu Hause kurz auf die Personenwaage stellt, vermeidet teure Gebühren für Übergepäck am Schalter.',
            explanationDe: 'Das Wiegen zu Hause hilft, teure Übergepäckgebühren zu vermeiden.',
            explanationAr: 'وزن الحقيبة في المنزل يساعد على تجنب رسوم الوزن الزائد المرتفعة.',
          },
          {
            number: 9,
            statement: 'Es ist verboten, eine leere Trinkflasche durch die Sicherheitskontrolle mitzunehmen.',
            correctKey: 'falsch',
            evidenceQuote: 'dass man eine leere Trinkflasche problemlos durch die Sicherheitskontrolle mitnehmen darf.',
            explanationDe: 'Eine leere Trinkflasche darf problemlos durch die Sicherheitskontrolle mitgenommen werden.',
            explanationAr: 'يُسمح بمرور زجاجة شرب فارغة عبر التفتيش الأمني دون أي مشكلة.',
          },
          {
            number: 10,
            statement: 'Hinter der Sicherheitskontrolle kann man an vielen deutschen Flughäfen kostenlos Wasser auffüllen.',
            correctKey: 'richtig',
            evidenceQuote: 'Hinter den Kontrollen stehen an fast allen deutschen Flughäfen kostenlose Wasserspender bereit',
            explanationDe: 'An kostenlosen Wasserspendern hinter den Kontrollen kann man Wasser auffüllen.',
            explanationAr: 'تتوفر موزعات مياه مجانية بعد التفتيش الأمني في معظم المطارات الألمانية.',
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
            title: 'Airport-Taxi Festpreis',
            body: 'Bequeme Abholung von Ihrer Haustür direkt zu Terminal 1 rund um die Uhr. Festpreis innerhalb der Stadt: 35 Euro.',
            meta: 'Buchung per WhatsApp oder Tel.',
          },
          {
            key: 'b',
            title: 'Reise-SIM-Karten & WLAN-Router',
            body: 'Weltweit günstig surfen ohne teure Roaming-Gebühren! Sofort aktivierbare eSIM-Pakete für über 120 Länder.',
            meta: 'Shop Ebene 1 · Abflug',
          },
          {
            key: 'c',
            title: 'Tierpension „Glückliche Pfoten“',
            body: 'Sie fliegen in den Urlaub? Wir betreuen Ihren Hund oder Ihre Katze liebevoll mit großem Garten. Tages- und Wochenpreise.',
            meta: '10 Min. vom Flughafen',
          },
          {
            key: 'd',
            title: 'Flughafen-Hotel „SkySleep“',
            body: 'Früher Abflug? Übernachten Sie direkt gegenüber von Terminal 1. Frühstück ab 4:30 Uhr morgens möglich!',
            meta: 'Einzelzimmer ab 69 €',
          },
          {
            key: 'e',
            title: 'Koffer-Reparatur Express',
            body: 'Rolle abgebrochen oder Reißverschluss klemmt? Wir reparieren Marken- und Reisekoffer oft innerhalb von 2 Stunden.',
            meta: 'Service-Meile Ebene 0',
          },
          {
            key: 'f',
            title: 'Reiseführer & Sprachführer',
            body: 'Aktuelle Reiseführer, Stadtpläne und kleine Wörterbücher für Urlaub und Geschäftsreisen in allen Sprachen.',
            meta: 'Buchhandlung Terminal 1',
          },
          {
            key: 'g',
            title: 'Flugbegleiter (m/w/d) gesucht',
            body: 'Starten Sie Ihre Karriere über den Wolken! Gute Deutsch- und Englischkenntnisse erforderlich. Bezahlte Ausbildung.',
            meta: 'Bewerbung online',
          },
          {
            key: 'h',
            title: 'Geldwechsel ohne Gebühr',
            body: 'Tauschen Sie Euro schnell in Dollar, Dirham, Pfund oder Lira – fairer Tageskurs direkt in der Ankunftshalle.',
            meta: 'Täglich 6–22 Uhr',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Ihr Flug geht schon um 6 Uhr morgens und Sie möchten die Nacht vorher direkt am Flughafen schlafen und früh frühstücken.',
            correctKey: 'd',
            evidenceQuote: 'Flughafen-Hotel „SkySleep“ · direkt gegenüber von Terminal 1. Frühstück ab 4:30 Uhr morgens möglich!',
            explanationDe: 'Das Flughafen-Hotel „SkySleep“ (d) liegt direkt am Terminal und bietet Frühstück ab 4:30 Uhr.',
            explanationAr: 'فندق المطار SkySleep (d) يقع مقابل الصالة 1 مباشرة ويوفر الإفطار منذ الساعة 4:30 صباحاً.',
          },
          {
            number: 12,
            situation: 'Sie fliegen eine Woche weg und suchen eine zuverlässige Betreuung für Ihren Hund.',
            correctKey: 'c',
            evidenceQuote: 'Tierpension „Glückliche Pfoten“ · Wir betreuen Ihren Hund oder Ihre Katze liebevoll',
            explanationDe: 'Die Tierpension (c) betreut Hunde und Katzen während des Urlaubs.',
            explanationAr: 'فندق الحيوانات الأليفة (c) يعتني بالكلاب والقطط أثناء سفرك.',
          },
          {
            number: 13,
            situation: 'Sie möchten schon vor dem Abflug günstiges mobiles Internet für Ihr Zielland im Ausland kaufen.',
            correctKey: 'b',
            evidenceQuote: 'Reise-SIM-Karten & WLAN-Router · Sofort aktivierbare eSIM-Pakete für über 120 Länder.',
            explanationDe: 'Anzeige b verkauft Reise-SIM-Karten und eSIM-Pakete für das Ausland.',
            explanationAr: 'الإعلان b يقدم شرائح إنترنت وباقات eSIM للسفر إلى أكثر من 120 دولة.',
          },
          {
            number: 14,
            situation: 'Eine Rolle an Ihrem Koffer ist kurz vor der Reise abgebrochen und muss schnell repariert werden.',
            correctKey: 'e',
            evidenceQuote: 'Koffer-Reparatur Express · Rolle abgebrochen ... innerhalb von 2 Stunden.',
            explanationDe: 'Die Koffer-Reparatur Express (e) repariert Kofferrollen sehr schnell.',
            explanationAr: 'خدمة إصلاح الحقائب السريعة (e) تصلح عجلات الحقائب خلال ساعتين.',
          },
          {
            number: 15,
            situation: 'Sie möchten am Flughafen ein gebrauchtes Fahrrad kaufen.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet ein gebrauchtes Fahrrad zum Kauf an.',
            explanationDe: 'Keine der acht Anzeigen verkauft Fahrräder. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لبيع دراجة هوائية مستعملة، لذلك الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Gepäckmeldung / Lost & Found ausfüllen)',
        instructionDe:
          'Der Koffer Ihrer Freundin Frau Leila Bennis ist nach dem Flug nicht angekommen. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'لم تصل حقيبة صديقتك السيدة ليلى بنيس بعد رحلة الطيران. أكمل البيانات الخمس الناقصة (16–20) في استمارة المفقودات.',
        situationText:
          'Frau Leila Bennis kam heute mit dem Flug LH 1320 aus Tunis an. Ihr großer Hartschalenkoffer hat die Farbe Rot. Er soll nach dem Auffinden an ihre Adresse Gartenstraße 33, 60596 Frankfurt geliefert werden. Für Rückfragen ist sie telefonisch unter 0171 5590342 erreichbar.',
        formTitle: 'GEPÄCKMELDUNG (LOST & FOUND) · Flughafen Frankfurt Terminal 1',
        staticFields: [
          { label: 'Passagierin (Name)', value: 'Leila Bennis' },
          { label: 'PLZ / Stadt', value: '60596 Frankfurt' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Flugnummer',
            placeholder: 'z. B. LH 1320',
            acceptedAnswers: ['LH 1320', 'LH1320'],
            displayAnswer: 'LH 1320',
            evidenceQuote: 'mit dem Flug LH 1320 aus Tunis an',
            explanationDe: 'Die Flugnummer lautet LH 1320.',
            explanationAr: 'رقم الرحلة الجوية هو LH 1320.',
          },
          {
            number: 17,
            fieldLabel: 'Abflugort',
            placeholder: 'z. B. Tunis',
            acceptedAnswers: ['Tunis'],
            displayAnswer: 'Tunis',
            evidenceQuote: 'Flug LH 1320 aus Tunis',
            explanationDe: 'Der Abflugort ist Tunis.',
            explanationAr: 'مدينة الإقلاع هي تونس (Tunis).',
          },
          {
            number: 18,
            fieldLabel: 'Farbe des Koffers',
            placeholder: 'z. B. Rot',
            acceptedAnswers: ['Rot', 'rot', 'roter Koffer'],
            displayAnswer: 'Rot',
            evidenceQuote: 'Ihr großer Hartschalenkoffer hat die Farbe Rot.',
            explanationDe: 'Der Koffer hat die Farbe Rot.',
            explanationAr: 'لون الحقيبة هو الأحمر (Rot).',
          },
          {
            number: 19,
            fieldLabel: 'Lieferadresse (Straße & Nr.)',
            placeholder: 'z. B. Gartenstraße 33',
            acceptedAnswers: ['Gartenstraße 33', 'Gartenstr. 33', 'Gartenstrasse 33'],
            displayAnswer: 'Gartenstraße 33',
            evidenceQuote: 'an ihre Adresse Gartenstraße 33',
            explanationDe: 'Die Lieferadresse lautet Gartenstraße 33.',
            explanationAr: 'عنوان التوصيل هو Gartenstraße 33.',
          },
          {
            number: 20,
            fieldLabel: 'Telefonnummer',
            placeholder: 'z. B. 0171 5590342',
            acceptedAnswers: ['0171 5590342', '01715590342', '0171-5590342'],
            displayAnswer: '0171 5590342',
            evidenceQuote: 'telefonisch unter 0171 5590342 erreichbar',
            explanationDe: 'Ihre Telefonnummer ist 0171 5590342.',
            explanationAr: 'رقم هاتفها للتواصل هو 0171 5590342.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Ihr Freund Paul holt Sie heute vom Flughafen ab, aber Ihr Flug hat Verspätung. Schreiben Sie ihm eine kurze Nachricht (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'سيستقبلك صديقك باول اليوم من المطار، لكن رحلتك تأخرت. اكتب له رسالة قصيرة (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Freund (Paul)',
        situationDe:
          'Ihr Flug landet leider eine Stunde später als geplant. Informieren Sie Ihren Freund, damit er nicht umsonst wartet.',
        situationAr:
          'ستهبط طائرتك متأخرة ساعة عن الموعد المحدد. أخبر صديقك حتى لا ينتظر دون جدوى.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Schreiben Sie, dass Ihr Flug Verspätung hat, und nennen Sie die neue Ankunftszeit.', ar: 'أخبره أن رحلتك متأخرة واذكر موعد الوصول الجديد.' },
          { de: 'Nennen Sie einen genauen Treffpunkt im Terminal 1.', ar: 'حدد نقطة لقاء دقيقة داخل الصالة 1.' },
          { de: 'Bedanken Sie sich herzlich für das Abholen.', ar: 'اشكره بحرارة على استقبالك.' },
        ],
        redemittel: [
          { de: 'Lieber Paul,', ar: 'عزيزي باول،' },
          { de: 'mein Flug hat leider eine Stunde Verspätung und landet erst um 18:30 Uhr.', ar: 'تأخرت رحلتي ساعة واحدة للأسف وستهبط الساعة 18:30 فقط.' },
          { de: 'Wir können uns am Café in der Ankunftshalle von Terminal 1 treffen.', ar: 'يمكننا أن نلتقي عند المقهى في صالة الوصول بالصالة 1.' },
          { de: 'Vielen Dank schon im Voraus, dass du mich abholst!', ar: 'شكراً جزيلاً لك مقدماً على استقبالي!' },
          { de: 'Bis später!', ar: 'أراك لاحقاً!' },
        ],
        modelSolutionDe:
          'Lieber Paul,\nmein Flug hat leider eine Stunde Verspätung. Ich lande heute erst um 18:30 Uhr in Terminal 1. Lass uns bitte vor dem großen Café in der Ankunftshalle treffen. Vielen lieben Dank, dass du mich abholst!\nViele Grüße\nNour',
        modelSolutionAr:
          'عزيزي باول،\nرحلتي متأخرة ساعة واحدة للأسف. سأهبط اليوم الساعة 18:30 فقط في الصالة 1. دعنا نلتقي أمام المقهى الكبير في صالة الوصول من فضلك. شكراً جزيلاً لك على استقبالي!\nأطيب التحيات\nنور',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Tariq Al-Hassan.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 33 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus dem Libanon.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit drei Jahren in Frankfurt.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch, Französisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich arbeite als Logistik-Mitarbeiter am Flughafen.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich reise gern, lese Romane und treffe Freunde.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihre Heimatstadt oder Ihren Namen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة مدينتك الأم أو اسمك؟',
          exampleWord: 'Frankfurt',
          sampleAnswerDe: 'F – R – A – N – K – F – U – R – T.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Flugnummer oder Ihre Telefonnummer?',
          promptAr: 'ما هو رقم رحلتك أو رقم هاتفك؟',
          exampleValue: 'LH 1320 · Tel. 0171 5590342',
          sampleAnswerDe: 'Meine Flugnummer ist L-H eins-drei-zwei-null.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Reisen & Verkehrsmittel sowie Familie & Besuch empfangen. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي السفر ووسائل النقل واستقبال العائلة والضيوف، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Reisen & Verkehrsmittel',
          themeTitleAr: 'الموضوع A: السفر ووسائل النقل',
          cards: [
            { word: 'Flugzeug', wordAr: 'الطائرة', sampleQuestionDe: 'Fliegst du gern mit dem Flugzeug?', sampleAnswerDe: 'Ja, für weite Strecken ist das Flugzeug sehr schnell und praktisch.' },
            { word: 'Zug', wordAr: 'القطار', sampleQuestionDe: 'Fährst du innerhalb Deutschlands lieber mit dem Zug oder mit dem Auto?', sampleAnswerDe: 'Ich fahre gern mit dem ICE, weil ich während der Fahrt lesen kann.' },
            { word: 'Ticket buchen', wordAr: 'حجز التذكرة', sampleQuestionDe: 'Wo buchst du meistens deine Tickets?', sampleAnswerDe: 'Ich vergleiche die Preise online und buche direkt auf dem Smartphone.' },
            { word: 'Handgepäck', wordAr: 'حقيبة اليد', sampleQuestionDe: 'Reist du für ein Wochenende nur mit Handgepäck?', sampleAnswerDe: 'Ja, für zwei oder drei Tage reicht mir ein kleiner Rucksack völlig aus.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Familie & Besuch empfangen',
          themeTitleAr: 'الموضوع B: العائلة واستقبال الضيوف',
          cards: [
            { word: 'Besuch', wordAr: 'الزيارة / الضيوف', sampleQuestionDe: 'Bekommst du oft Besuch von deiner Familie?', sampleAnswerDe: 'Ja, einmal im Jahr kommen meine Eltern für zwei Wochen nach Deutschland.' },
            { word: 'Kochen', wordAr: 'الطبخ', sampleQuestionDe: 'Was kochst du, wenn Gäste zu dir nach Hause kommen?', sampleAnswerDe: 'Ich koche gern traditionelle Gerichte aus meiner Heimat und backe Kuchen.' },
            { word: 'Stadtrundgang', wordAr: 'جولة في المدينة', sampleQuestionDe: 'Was zeigst du deinen Gästen in deiner Stadt zuerst?', sampleAnswerDe: 'Zuerst zeige ich ihnen die historische Altstadt und den schönen Fluss.' },
            { word: 'Gastgeschenk', wordAr: 'هدية الضيافة', sampleQuestionDe: 'Was bringst du mit, wenn du bei Freunden eingeladen bist?', sampleAnswerDe: 'Meistens bringe ich Blumen, Pralinen oder frisches Gebäck mit.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Ihr gemeinsamer Freund Rami landet am Sonntag aus dem Urlaub am Flughafen. Finden Sie eine gemeinsame Zeit, um ihn abzuholen und danach zusammen Abendessen zu gehen.',
        instructionAr:
          'يصل صديقكما المشترك رامي يوم الأحد من الإجازة في المطار. ابحثا عن وقت مشترك لاستقباله وتناول العشاء معاً بعد ذلك.',
        taskTitleDe: 'Freund am Flughafen abholen & Abendessen planen (Sonntag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Sonntag (Flug landet um 16:00 Uhr), klären Sie die Fahrt zum Flughafen (Auto oder S-Bahn) und wählen Sie ein Restaurant.',
        scenarioAr:
          'قارنا جدولي يوم الأحد (تهبط الطائرة الساعة 16:00)، واتفقا على وسيلة الذهاب للمطار واختيار المطعم.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Sonntag', time: '09:30 – 13:00', activity: 'Familien-Brunch', busy: true },
          { day: 'Sonntag', time: '13:30 – 15:00', activity: 'Wohnung aufräumen', busy: true },
          { day: 'Sonntag', time: '15:30 – 21:00', activity: 'Frei', busy: false },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Sonntag', time: '10:00 – 14:30', activity: 'Ausflug mit Verwandten', busy: true },
          { day: 'Sonntag', time: '15:15 – 20:30', activity: 'Frei', busy: false },
          { day: 'Sonntag', time: '21:00 – 22:00', activity: 'Online-Gespräch mit der Familie', busy: true },
        ],
        redemittel: [
          { de: 'Wollen wir Rami am Sonntag gemeinsam vom Flughafen abholen?', ar: 'هل نستقبل رامي معاً يوم الأحد من المطار؟' },
          { de: 'Sein Flugzeug landet um 16 Uhr – ab 15:30 Uhr habe ich frei.', ar: 'تهبط طائرته الساعة 16، ولدي وقت فراغ ابتداءً من 15:30.' },
          { de: 'Soll ich mein Auto nehmen, damit genug Platz für seine Koffer ist?', ar: 'هل آخذ سيارتي لتكون هناك مساحة كافية لحقائبه؟' },
          { de: 'Ja, super! Und danach gehen wir in ein schönes Restaurant in der Innenstadt.', ar: 'نعم ممتاز! وبعد ذلك نذهب إلى مطعم جميل في وسط المدينة.' },
          { de: 'Ich reserviere direkt einen Tisch für drei Personen um 18 Uhr!', ar: 'سأحجز فوراً طاولة لثلاثة أشخاص الساعة 18!' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Hallo! Rami kommt am Sonntag um 16 Uhr am Flughafen an. Wollen wir ihn zusammen abholen?' },
          { speaker: 'Teilnehmer/in B', text: 'Ja, sehr gern! Ich bin ab 15:15 Uhr frei. Treffen wir uns um 15:30 Uhr?' },
          { speaker: 'Teilnehmer/in A', text: 'Perfekt, ich hole dich um 15:30 Uhr mit dem Auto ab – dann haben wir genug Platz für sein Gepäck.' },
          { speaker: 'Teilnehmer/in B', text: 'Super Idee! Wollen wir danach zusammen essen gehen? Ich habe bis 20:30 Uhr Zeit.' },
          { speaker: 'Teilnehmer/in A', text: 'Gern! Sollen wir in das neue orientalische Restaurant am Marktplatz gehen?' },
          { speaker: 'Teilnehmer/in B', text: 'Klingt lecker! Ich reserviere einen Tisch für 18 Uhr. Bis Sonntag!' },
        ],
      },
    },
  },
];
