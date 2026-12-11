import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_8: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 13 · MUSEUM & KUNSTHALLE
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-13',
    setNumber: 13,
    code: 'A2-SET-13',
    titleDe: 'Modellprüfung Set 13 · Museum & Kunsthalle',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Kunst, Geschichte & Stadtausflüge',
    themeAr: 'المتحف، قاعة الفنون والرحلات الثقافية',
    wegweiserTheme: 'Museum & Kunsthalle',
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
          'Sie hören fünf Telefonansagen rund um Museen, Ausstellungen und Führungen. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول المتاحف والمعارض والجولات. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Museumsführung',
            noteHeader: 'Telefonnotiz · Stadtmuseum Führung',
            notePrefix: 'Treffpunkt im Foyer um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 14:15',
            acceptedAnswers: ['14:15', '14.15', '14:15 Uhr', 'Viertel nach zwei'],
            displayAnswer: '14:15',
            transcript: [
              {
                speaker: 'Kunsthalle Besucherservice',
                text: 'Guten Tag, hier spricht der Besucherservice der Kunsthalle. Vielen Dank für Ihre Anmeldung zur Gruppenführung durch die neue Fotoausstellung am Sonntag. Bitte kommen Sie pünktlich um 14:15 Uhr in das Foyer am Haupteingang.',
              },
            ],
            evidenceQuote: 'Bitte kommen Sie pünktlich um 14:15 Uhr in das Foyer am Haupteingang.',
            explanationDe: 'Die Führung beginnt um 14:15 Uhr im Foyer.',
            explanationAr: 'موعد التجمع للجولة هو الساعة 14:15.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Audioguide-Verleih',
            noteHeader: 'Telefonnotiz · Kopfhörer-Ausleihe',
            notePrefix: 'Gebühr für den Audioguide:',
            fieldLabel: 'Preis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 4',
            acceptedAnswers: ['4', '4 Euro', '4 €', '4,00'],
            displayAnswer: '4',
            transcript: [
              {
                speaker: 'Museum Info-Band',
                text: 'Herzlich willkommen im Historischen Museum. Möchten Sie unsere Ausstellung auf Deutsch, Englisch oder Arabisch entdecken? An der Information im Erdgeschoss erhalten Sie einen Audioguide für nur 4 Euro.',
              },
            ],
            evidenceQuote: 'erhalten Sie einen Audioguide für nur 4 Euro.',
            explanationDe: 'Der Audioguide kostet 4 Euro.',
            explanationAr: 'تكلفة الدليل الصوتي هي 4 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Fotokurs im Museum',
            noteHeader: 'Telefonnotiz · Kursbestätigung',
            notePrefix: 'Der Workshop findet statt am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Samstag',
            acceptedAnswers: ['Samstag', 'am Samstag'],
            displayAnswer: 'Samstag',
            transcript: [
              {
                speaker: 'Kunstschule am Museum',
                text: 'Guten Tag Herr Rahimi, Ihr Platz im Workshop „Architektur fotografieren“ ist fest für Sie reserviert. Wir treffen uns am Samstag von 11 bis 16 Uhr. Bringen Sie bitte Ihre eigene Kamera oder Ihr Smartphone mit.',
              },
            ],
            evidenceQuote: 'Wir treffen uns am Samstag von 11 bis 16 Uhr.',
            explanationDe: 'Der Fotokurs findet am Samstag statt.',
            explanationAr: 'تُقام ورشة التصوير يوم السبت (Samstag).',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Fundbüro der Kunsthalle',
            noteHeader: 'Telefonnotiz · Vergessener Schal',
            notePrefix: 'Abholung an der Kasse in Raum',
            fieldLabel: 'Raum / Nummer',
            placeholder: 'z. B. 12',
            acceptedAnswers: ['12', 'Raum 12', 'Zimmer 12'],
            displayAnswer: '12',
            transcript: [
              {
                speaker: 'Kunsthalle Fundbüro',
                text: 'Guten Tag Frau Yildiz, wir haben eine gute Nachricht für Sie: Ihr roter Wollschal wurde gestern im Museumscafé gefunden. Sie können ihn von Dienstag bis Sonntag zwischen 10 und 17 Uhr im Fundbüro in Raum 12 abholen.',
              },
            ],
            evidenceQuote: 'im Fundbüro in Raum 12 abholen.',
            explanationDe: 'Der vergessene Schal liegt im Fundbüro in Raum 12.',
            explanationAr: 'يمكن استلام الوشاح المفقود من مكتب المفقودات في الغرفة 12.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Museums-Leitung',
            noteHeader: 'Telefonnotiz · Ansprechpartnerin',
            notePrefix: 'Führungen organisiert Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Brandt',
            acceptedAnswers: ['Brandt', 'Frau Brandt'],
            displayAnswer: 'Brandt',
            transcript: [
              {
                speaker: 'Stadtmuseum Sekretariat',
                text: 'Guten Tag, Sie haben wegen einer Schulführung für Ihre Sprachklasse angerufen. Bitte senden Sie uns Ihre Wunschdaten per E-Mail zu Händen von Frau Brandt, B-R-A-N-D-T. Wir melden uns sofort zurück.',
              },
            ],
            evidenceQuote: 'zu Händen von Frau Brandt, B-R-A-N-D-T.',
            explanationDe: 'Die Ansprechpartnerin für Führungen heißt Frau Brandt.',
            explanationAr: 'اسم المسؤولة عن تنظيم الجولات هو السيدة Brandt.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Museen und Kultur. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول المتاحف والثقافة. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Kostenloser Museumssonntag',
            question: 'Wann ist der Eintritt in die städtischen Museen kostenlos?',
            options: {
              a: 'An jedem ersten Sonntag im Monat.',
              b: 'Jeden Montagvormittag.',
              c: 'Nur an Feiertagen im Dezember.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Kulturradio',
                text: 'Kultur für alle ohne Eintrittskarte: Auch in diesem Jahr bleiben alle städtischen Museen und die Kunsthalle an jedem ersten Sonntag im Monat für sämtliche Besucherinnen und Besucher komplett kostenfrei.',
              },
            ],
            evidenceQuote: 'an jedem ersten Sonntag im Monat für sämtliche Besucherinnen und Besucher komplett kostenfrei',
            explanationDe: 'Am ersten Sonntag im Monat ist der Eintritt kostenlos.',
            explanationAr: 'الدخول إلى المتاحف البلدية مجاني في أول يوم أحد من كل شهر.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Sonderausstellung „Alte Städte“',
            question: 'Was kann man in der neuen Sonderausstellung sehen?',
            options: {
              a: 'Moderne Rennwagen und Flugzeuge.',
              b: 'Historische Fotografien und Stadtmodelle aus 200 Jahren.',
              c: 'Nur Gemälde von Tieren.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Ausstellungstipp',
                text: 'Eine Reise in die Vergangenheit: Die neue Sonderausstellung „Alte Städte“ im Stadtmuseum zeigt bis Ende November über dreihundert historische Fotografien und liebevoll gebaute Stadtmodelle aus den letzten zweihundert Jahren.',
              },
            ],
            evidenceQuote: 'über dreihundert historische Fotografien und liebevoll gebaute Stadtmodelle aus den letzten zweihundert Jahren',
            explanationDe: 'Die Ausstellung zeigt historische Fotos und Stadtmodelle.',
            explanationAr: 'يعرض المعرض صوراً تاريخية ومجسمات للمدن من آخر مئتي عام.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Kinder-Atelier am Wochenende',
            question: 'Was brauchen Kinder, die am Mal-Nachmittag im Museum teilnehmen?',
            options: {
              a: 'Sie müssen eigene Pinsel und Leinwände kaufen.',
              b: 'Nichts – Farben und Papier werden gestellt.',
              c: 'Einen eigenen Tisch und Stuhl.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Familienradio',
                text: 'Kleine Künstler ganz groß: Jeden Samstag ab 14 Uhr lädt die Kunsthalle Kinder ab sechs Jahren ins Mal-Atelier ein. Alle Farben, Pinsel und großes Zeichenpapier werden kostenlos vom Museum gestellt.',
              },
            ],
            evidenceQuote: 'Alle Farben, Pinsel und großes Zeichenpapier werden kostenlos vom Museum gestellt.',
            explanationDe: 'Farben, Pinsel und Papier stellt das Museum kostenlos bereit.',
            explanationAr: 'يوفر المتحف الألوان والفرش وورق الرسم مجاناً للأطفال.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Lange Nacht der Museen',
            question: 'Wie kommen Besucher bei der „Langen Nacht der Museen“ von einem Museum zum nächsten?',
            options: {
              a: 'Mit kostenlosen Sonderbussen zwischen allen Museen.',
              b: 'Nur zu Fuß, weil alle Straßen gesperrt sind.',
              c: 'Mit dem eigenen Fahrrad auf der Autobahn.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Event-Tipp',
                text: 'Diesen Samstag feiern wir wieder die Lange Nacht der Museen von 18 bis 1 Uhr nachts. Mit einer einzigen Eintrittskarte besuchen Sie über zwanzig Häuser und fahren bequem mit kostenlosen Sonderbussen im Zehn-Minuten-Takt von Tür zu Tür.',
              },
            ],
            evidenceQuote: 'fahren bequem mit kostenlosen Sonderbussen im Zehn-Minuten-Takt von Tür zu Tür',
            explanationDe: 'Es fahren kostenlose Sonderbusse zwischen den Museen.',
            explanationAr: 'تنطلق حافلات خاصة مجانية بين المتاحف كل عشر دقائق.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Sommerkonzert im Museumshof',
            question: 'Wo findet das Konzert bei starkem Regen statt?',
            options: {
              a: 'Es fällt leider komplett aus.',
              b: 'Im großen Konzertsaal im 2. Stock.',
              c: 'Im Bahnhof gegenüber.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Wochenend-Programm',
                text: 'Musik unter freiem Himmel: Morgen um 19 Uhr spielt das junge Kammerorchester im Garten des Kunstmuseums. Sollte es wider Erwarten stark regnen, ziehen die Musiker einfach in den großen Konzertsaal im zweiten Stock um.',
              },
            ],
            evidenceQuote: 'ziehen die Musiker einfach in den großen Konzertsaal im zweiten Stock um.',
            explanationDe: 'Bei starkem Regen findet das Konzert im Konzertsaal im 2. Stock statt.',
            explanationAr: 'في حال هطول مطر غزير، يُنقل الحفل إلى قاعة الحفلات الكبيرة في الطابق الثاني.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Kolleginnen über die Kulturausflüge ihrer Freunde am letzten Wochenende. Was hat welche Person besucht? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين زميلتين حول الرحلات الثقافية لأصدقائهما في عطلة نهاية الأسبوع. طابق كل شخص (11–15) مع المكان الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Kultur am Wochenende: Wer hat was besucht?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Miriam', text: 'Guten Morgen Clara! Warst du am Wochenende bei der Langen Nacht der Museen?' },
          { speaker: 'Clara', text: 'Hallo Miriam! Ja, es war wunderbar! Ich war zwei Stunden in der neuen Fotoausstellung in der Kunsthalle.' },
          { speaker: 'Miriam', text: 'Ach toll! Und was hat dein Bruder Felix sich angeschaut?' },
          { speaker: 'Clara', text: 'Felix interessiert sich sehr für Geschichte – er hat das alte Schloss am Stadtrand besucht und eine Führung mitgemacht.' },
          { speaker: 'Miriam', text: 'Das gefällt mir auch! Meine Freundin Amina war am Samstagabend übrigens mit ihren Kindern im Naturkundemuseum, um die großen Dinosaurier-Skelette zu sehen.' },
          { speaker: 'Clara', text: 'Die Kinder waren bestimmt begeistert! Und was hat euer Kollege Thomas am Sonntag gemacht?' },
          { speaker: 'Miriam', text: 'Thomas mag Musik lieber als Gemälde, deshalb war er in einem klassischen Klavierkonzert in der Stadthalle. Und seine Frau Sabine hat eine geführte Stadttour durch die Altstadt gemacht.' },
        ],
        options: [
          { key: 'a', label: 'Die Fotoausstellung in der Kunsthalle' },
          { key: 'b', label: 'Das alte Schloss am Stadtrand' },
          { key: 'c', label: 'Das Naturkundemuseum mit Dinosauriern' },
          { key: 'd', label: 'Ein klassisches Klavierkonzert' },
          { key: 'e', label: 'Eine Stadtführung durch die Altstadt' },
          { key: 'f', label: 'Das Technik- und Eisenbahnmuseum' },
          { key: 'g', label: 'Ein Theaterstück im Freien' },
          { key: 'h', label: 'Den Botanischen Garten' },
          { key: 'i', label: 'Eine Ausstellung über moderne Mode' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Clara',
            correctKey: 'a',
            evidenceQuote: 'Ich war zwei Stunden in der neuen Fotoausstellung in der Kunsthalle.',
            explanationDe: 'Clara hat die Fotoausstellung in der Kunsthalle besucht.',
            explanationAr: 'زارت كلارا معرض التصوير الفوتوغرافي في قاعة الفنون.',
          },
          {
            number: 12,
            personOrTopic: 'Felix',
            correctKey: 'b',
            evidenceQuote: 'er hat das alte Schloss am Stadtrand besucht und eine Führung mitgemacht.',
            explanationDe: 'Felix hat das alte Schloss am Stadtrand besucht.',
            explanationAr: 'زار فيليكس القلعة القديمة على أطراف المدينة.',
          },
          {
            number: 13,
            personOrTopic: 'Amina',
            correctKey: 'c',
            evidenceQuote: 'war am Samstagabend übrigens mit ihren Kindern im Naturkundemuseum, um die großen Dinosaurier-Skelette zu sehen.',
            explanationDe: 'Amina war mit ihren Kindern im Naturkundemuseum.',
            explanationAr: 'ذهبت أمينة مع أطفالها إلى متحف التاريخ الطبيعي لمشاهدة الديناصورات.',
          },
          {
            number: 14,
            personOrTopic: 'Thomas',
            correctKey: 'd',
            evidenceQuote: 'deshalb war er in einem klassischen Klavierkonzert in der Stadthalle.',
            explanationDe: 'Thomas hat ein klassisches Klavierkonzert besucht.',
            explanationAr: 'حضر توماس حفلاً موسيقياً كلاسيكياً للبيانو.',
          },
          {
            number: 15,
            personOrTopic: 'Sabine',
            correctKey: 'e',
            evidenceQuote: 'seine Frau Sabine hat eine geführte Stadttour durch die Altstadt gemacht.',
            explanationDe: 'Sabine hat eine Stadtführung durch die Altstadt gemacht.',
            explanationAr: 'شاركت سابينه في جولة سياحية في المدينة القديمة.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Museum & Kunsthalle)',
        instructionDe:
          'Sie besuchen das Stadtmuseum & Kunsthalle und lesen den Stockwerk-Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت تزور المتحف وقاعة الفنون وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'STADTMUSEUM & KUNSTHALLE – Wegweiser',
        directoryLocationTag: 'Museum & Kunsthalle',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Garderobe, Taschen-Schließfächer & Toiletten', 'Kinder-Atelier & Malwerkstatt', 'Fundbüro (Raum 12)'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Kasse, Tickets & Audioguides', 'Treffpunkt für Führungen (Foyer)', 'Museumsshop (Kunstbücher & Postkarten)'],
          },
          {
            levelCode: '1. OG',
            areas: ['Stadtgeschichte (Mittelalter bis heute)', 'Historische Stadtmodelle & alte Landkarten', 'Römer-Abteilung'],
          },
          {
            levelCode: '2. OG',
            areas: ['Klassische Gemälde & Skulpturen', 'Sonderausstellung: Moderne Fotografie', 'Großer Konzertsaal'],
          },
          {
            levelCode: '3. OG',
            areas: ['Museumscafé mit Dachterrasse', 'Blick über die Altstadt', 'Ruhebereich'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten ein Kunstbuch und schöne Postkarten als Andenken kaufen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Museumsshop (Kunstbücher & Postkarten)',
            explanationDe: 'Der Museumsshop befindet sich im Erdgeschoss.',
            explanationAr: 'متجر المتحف للكتب الفنية والبطاقات البريدية في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie möchten historische Stadtmodelle und alte Landkarten ansehen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Historische Stadtmodelle & alte Landkarten',
            explanationDe: 'Stadtmodelle und Landkarten sind im 1. OG.',
            explanationAr: 'مجسمات المدن التاريخية والخرائط القديمة في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie interessieren sich für die Sonderausstellung über moderne Fotografie.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Sonderausstellung: Moderne Fotografie',
            explanationDe: 'Die Sonderausstellung Moderne Fotografie liegt im 2. OG.',
            explanationAr: 'المعرض الخاص للتصوير الفوتوغرافي الحديث في الطابق الثاني (2. OG).',
          },
          {
            number: 4,
            situation: 'Sie müssen Ihre Jacke und Ihren großen Rucksack vor dem Rundgang abgeben.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Garderobe, Taschen-Schließfächer & Toiletten',
            explanationDe: 'Garderobe und Schließfächer sind im Untergeschoss (UG) – nicht im EG oder 3. OG, also c.',
            explanationAr: 'خزانة المعاطف والحقائب في الطابق السفلي (UG) وليس في EG أو 3. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Nach dem Rundgang möchten Sie einen Kaffee trinken und den Blick über die Altstadt genießen.',
            options: {
              a: 'Im 2. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG: Museumscafé mit Dachterrasse · Blick über die Altstadt',
            explanationDe: 'Das Museumscafé mit Dachterrasse ist im 3. OG.',
            explanationAr: 'مقهى المتحف ذو الشرفة والإطلالة على المدينة القديمة في الطابق الثالث (3. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Kultur-Journal · Freizeit & Bildung',
        articleTitle: 'Kunst für alle: Warum immer mehr Familien am Wochenende ins Museum gehen',
        articleParagraphs: [
          'Lange Zeit dachten viele Menschen, dass Museen vor allem für Kunstexperten oder ältere Besucher interessant sind. In den letzten Jahren hat sich das jedoch deutlich geändert. Immer mehr Familien mit Kindern nutzen das Wochenende für einen gemeinsamen Ausflug in ein Museum oder eine Ausstellung, besonders wenn es draußen regnet oder kalt ist.',
          'Der Grund für diesen Erfolg sind neue, lebendige Ideen der Museen. Statt nur lange Texte an den Wänden zu lesen, dürfen Kinder und Erwachsene heute an vielen Stationen selbst etwas anfassen, kurze Filme ansehen oder kleine Rätsel lösen. Familienführungen dauern meist nur eine knappe Stunde, damit niemandem langweilig wird.',
          'Auch die Preise sind familienfreundlicher geworden. In fast allen deutschen Museen haben Kinder und Jugendliche unter achtzehn Jahren freien Eintritt. Viele Häuser bieten außerdem günstige Familientickets an, bei denen Eltern gemeinsam deutlich weniger zahlen als bei einzelnen Eintrittskarten. Nach dem Rundgang laden gemütliche Museumscafés zu Kakao, Kuchen und Gesprächen über die Ausstellung ein.',
        ],
        items: [
          {
            number: 6,
            statement: 'Besonders bei Regen oder kaltem Wetter besuchen viele Familien am Wochenende gern ein Museum.',
            correctKey: 'richtig',
            evidenceQuote: 'Immer mehr Familien mit Kindern nutzen das Wochenende für einen gemeinsamen Ausflug in ein Museum oder eine Ausstellung, besonders wenn es draußen regnet oder kalt ist.',
            explanationDe: 'Gerade bei Regen oder Kälte gehen Familien am Wochenende gern ins Museum.',
            explanationAr: 'تفضل العديد من العائلات زيارة المتحف في عطلة نهاية الأسبوع خاصة عند المطر أو البرد.',
          },
          {
            number: 7,
            statement: 'In modernen Museen darf man heute nur lange Texte an den Wänden lesen.',
            correctKey: 'falsch',
            evidenceQuote: 'Statt nur lange Texte an den Wänden zu lesen, dürfen Kinder und Erwachsene heute an vielen Stationen selbst etwas anfassen, kurze Filme ansehen oder kleine Rätsel lösen.',
            explanationDe: 'Besucher können heute vieles anfassen, Filme schauen oder Rätsel lösen.',
            explanationAr: 'يسمح اليوم للزوار بلمس أشياء ومشاهدة أفلام قصيرة وحل ألغاز بدلاً من القراءة فقط.',
          },
          {
            number: 8,
            statement: 'Familienführungen dauern meistens drei bis vier Stunden.',
            correctKey: 'falsch',
            evidenceQuote: 'Familienführungen dauern meist nur eine knappe Stunde, damit niemandem langweilig wird.',
            explanationDe: 'Familienführungen dauern nur etwa eine knappe Stunde.',
            explanationAr: 'تستغرق الجولات العائلية عادةً قرابة ساعة واحدة فقط.',
          },
          {
            number: 9,
            statement: 'Kinder und Jugendliche unter 18 Jahren zahlen in fast allen deutschen Museen keinen Eintritt.',
            correctKey: 'richtig',
            evidenceQuote: 'In fast allen deutschen Museen haben Kinder und Jugendliche unter achtzehn Jahren freien Eintritt.',
            explanationDe: 'Unter 18 Jahren ist der Eintritt in fast allen deutschen Museen kostenlos.',
            explanationAr: 'الدخول مجاني للأطفال والشباب دون سن 18 عاماً في معظم المتاحف الألمانية.',
          },
          {
            number: 10,
            statement: 'Mit einem Familienticket sparen Eltern Geld im Vergleich zu einzelnen Tickets.',
            correctKey: 'richtig',
            evidenceQuote: 'günstige Familientickets an, bei denen Eltern gemeinsam deutlich weniger zahlen als bei einzelnen Eintrittskarten.',
            explanationDe: 'Familientickets sind günstiger als Einzeltickets.',
            explanationAr: 'تذاكر العائلة أرخص بكثير للوالدين من شراء تذاكر فردية.',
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
            title: 'Stadtführung „Geheime Altstadt“',
            body: 'Entdecken Sie historische Gassen, alte Türme und spannende Geschichten! Jeden Samstag um 15 Uhr, Dauer: 90 Minuten.',
            meta: 'Treffpunkt: Rathausbrunnen · 12 €',
          },
          {
            key: 'b',
            title: 'Foto-Fachgeschäft „Blende 8“',
            body: 'Digitalkameras, Objektive und sofortige Passfotos ohne Termin. Wir entwickeln auch Ihre schönsten Urlaubsfotos auf Papier.',
            meta: 'Bahnhofstraße 11',
          },
          {
            key: 'c',
            title: 'Malkurs für Erwachsene (Anfänger)',
            body: 'Lernen Sie Aquarell- und Acrylmalerei in kleiner Gruppe ohne Vorkenntnisse! Dienstags von 18:30 bis 20:30 Uhr.',
            meta: 'Atelier am Park · 8 Termine',
          },
          {
            key: 'd',
            title: 'Tagesausflug zur Burg Hohenstein',
            body: 'Bequeme Busfahrt am Sonntag inklusive Eintritt zur Burg und Führung. Abfahrt um 9 Uhr am Busbahnhof, Rückkehr um 18 Uhr.',
            meta: 'Komplettpreis: 34 €',
          },
          {
            key: 'e',
            title: 'Rahmen-Werkstatt „Goldkante“',
            body: 'Wir rahmen Ihre Bilder, Urkunden und Fotos nach Maß aus Holz oder Metall. Professionelle Farbberatung inklusive.',
            meta: 'Kunstgasse 3',
          },
          {
            key: 'f',
            title: 'Kultur-Pass für Studierende',
            body: 'Ein Jahr lang freien Eintritt in alle 14 Museen der Stadt plus 50 % Ermäßigung im Stadttheater. Nur gegen Studienausweis.',
            meta: '25 € pro Jahr',
          },
          {
            key: 'g',
            title: 'Schifffahrt auf dem Fluss',
            body: 'Genießen Sie eine entspannte 2-stündige Panorama-Fahrt vorbei an Schlössern und Weinbergen. Kaffee und Kuchen an Bord.',
            meta: 'Täglich um 11 & 14 Uhr',
          },
          {
            key: 'h',
            title: 'Konzertkarten-Vorverkauf',
            body: 'Tickets für Klassik, Pop, Musicals und Kabarett direkt zum Mitnehmen oder als Geschenkgutschein.',
            meta: 'Zentrum-Passage',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie möchten am Dienstagabend ohne Vorkenntnisse lernen, wie man mit Acrylfarben malt.',
            correctKey: 'c',
            evidenceQuote: 'Malkurs für Erwachsene (Anfänger) · Acrylmalerei ... ohne Vorkenntnisse! Dienstags',
            explanationDe: 'Der Malkurs für Anfänger (c) findet dienstags statt und braucht keine Vorkenntnisse.',
            explanationAr: 'دورة الرسم للمبتدئين (c) تُقام يوم الثلاثاء ولا تتطلب خبرة سابقة.',
          },
          {
            number: 12,
            situation: 'Sie brauchen ganz schnell neue Passfotos für Ihren Ausweis ohne vorherigen Termin.',
            correctKey: 'b',
            evidenceQuote: 'Foto-Fachgeschäft „Blende 8“ · sofortige Passfotos ohne Termin.',
            explanationDe: 'Das Fotogeschäft (b) macht sofortige Passfotos ohne Termin.',
            explanationAr: 'محل التصوير (b) يجهز صور جواز السفر فوراً بدون موعد مسبق.',
          },
          {
            number: 13,
            situation: 'Sie haben ein schönes Gemälde geschenkt bekommen und möchten einen passenden Holzrahmen dafür machen lassen.',
            correctKey: 'e',
            evidenceQuote: 'Rahmen-Werkstatt „Goldkante“ · Wir rahmen Ihre Bilder ... nach Maß aus Holz',
            explanationDe: 'Die Rahmen-Werkstatt (e) fertigt Holzrahmen nach Maß an.',
            explanationAr: 'ورشة الإطارات (e) تصنع إطارات خشبية حسب المقاس للوحات.',
          },
          {
            number: 14,
            situation: 'Sie möchten am Sonntag mit dem Bus einen organisierten Tagesausflug zu einer Burg machen.',
            correctKey: 'd',
            evidenceQuote: 'Tagesausflug zur Burg Hohenstein · Bequeme Busfahrt am Sonntag inklusive Eintritt zur Burg',
            explanationDe: 'Anzeige d bietet eine organisierte Busfahrt am Sonntag zur Burg Hohenstein.',
            explanationAr: 'الإعلان d ينظم رحلة يومية بالحافلة يوم الأحد إلى القلعة.',
          },
          {
            number: 15,
            situation: 'Sie suchen eine gebrauchte Gitarre für Ihren Sohn.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige verkauft Musikinstrumente oder Gitarren.',
            explanationDe: 'Keine der acht Anzeigen bietet eine Gitarre an. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لبيع غيتار مستعمل، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Anmeldung zur Museumsführung)',
        instructionDe:
          'Ihre Deutschlehrerin Frau Petra Lindner meldet Ihre Gruppe für eine Museumsführung an. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'تسجّل معلمتك السيدة بيترا ليندنر مجموعتكم لجولة في المتحف. أكمل البيانات الخمس الناقصة (16–20) في الاستمارة.',
        situationText:
          'Frau Petra Lindner von der Sprachschule „Dialog“ möchte für 14 Personen eine Führung zum Thema „Stadtgeschichte“ buchen. Der gewünschte Termin ist der 22.11. um 10:30 Uhr. Die Gruppe benötigt die Führung in einfacher deutscher Sprache. Ihre Telefonnummer ist 089 3410920.',
        formTitle: 'GRUPPENANMELDUNG · STADTMUSEUM MÜNCHEN',
        staticFields: [
          { label: 'Ansprechpartnerin', value: 'Petra Lindner' },
          { label: 'Schule / Institution', value: 'Sprachschule „Dialog“' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Anzahl der Personen',
            placeholder: 'z. B. 14',
            acceptedAnswers: ['14', '14 Personen', 'vierzehn'],
            displayAnswer: '14',
            evidenceQuote: 'für 14 Personen eine Führung',
            explanationDe: 'Die Gruppe besteht aus 14 Personen.',
            explanationAr: 'عدد الأشخاص في المجموعة هو 14.',
          },
          {
            number: 17,
            fieldLabel: 'Gewünschtes Thema',
            placeholder: 'z. B. Stadtgeschichte',
            acceptedAnswers: ['Stadtgeschichte'],
            displayAnswer: 'Stadtgeschichte',
            evidenceQuote: 'eine Führung zum Thema „Stadtgeschichte“',
            explanationDe: 'Das Thema der Führung lautet Stadtgeschichte.',
            explanationAr: 'موضوع الجولة المطلوب هو تاريخ المدينة (Stadtgeschichte).',
          },
          {
            number: 18,
            fieldLabel: 'Wunschdatum',
            placeholder: 'z. B. 22.11.',
            acceptedAnswers: ['22.11.', '22.11', '22. November'],
            displayAnswer: '22.11.',
            evidenceQuote: 'Der gewünschte Termin ist der 22.11.',
            explanationDe: 'Das gewünschte Datum ist der 22.11.',
            explanationAr: 'التاريخ المطلوب هو 22.11.',
          },
          {
            number: 19,
            fieldLabel: 'Uhrzeit',
            placeholder: 'z. B. 10:30',
            acceptedAnswers: ['10:30', '10:30 Uhr', '10.30'],
            displayAnswer: '10:30',
            evidenceQuote: 'am 22.11. um 10:30 Uhr',
            explanationDe: 'Die Führung soll um 10:30 Uhr beginnen.',
            explanationAr: 'الوقت المطلوب هو الساعة 10:30.',
          },
          {
            number: 20,
            fieldLabel: 'Telefonnummer',
            placeholder: 'z. B. 089 3410920',
            acceptedAnswers: ['089 3410920', '0893410920', '089-3410920'],
            displayAnswer: '089 3410920',
            evidenceQuote: 'Ihre Telefonnummer ist 089 3410920.',
            explanationDe: 'Ihre Telefonnummer lautet 089 3410920.',
            explanationAr: 'رقم هاتفها هو 089 3410920.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Am Sonntag ist der Eintritt in die Kunsthalle kostenlos. Sie möchten Ihren Kollegen Daniel einladen, gemeinsam die Fotoausstellung zu besuchen. Schreiben Sie ihm eine kurze E-Mail (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'الدخول إلى قاعة الفنون مجاني يوم الأحد. تريد دعوة زميلك دانيال لزيارة معرض الصور معاً. اكتب له بريداً قصيراً (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Kollege (Daniel)',
        situationDe:
          'Sie wissen, dass Daniel sich sehr für Fotografie interessiert, und möchten am Sonntag gemeinsam ins Museum gehen.',
        situationAr:
          'تعرف أن دانيال مهتم جداً بالتصوير وتريد الذهاب معه إلى المتحف يوم الأحد.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Informieren Sie Daniel über den kostenlosen Eintritt am Sonntag.', ar: 'أخبر دانيال بأن الدخول مجاني يوم الأحد.' },
          { de: 'Schlagen Sie eine Uhrzeit und einen Treffpunkt vor.', ar: 'اقترح وقتاً ونقطة لقاء.' },
          { de: 'Fragen Sie, ob er danach noch Lust auf einen Kaffee hat.', ar: 'اسأله إن كان يرغب بشرب القهوة بعد الزيارة.' },
        ],
        redemittel: [
          { de: 'Hallo Daniel,', ar: 'مرحباً دانيال،' },
          { de: 'am Sonntag ist der Eintritt in die Kunsthalle kostenlos!', ar: 'يوم الأحد الدخول إلى قاعة الفنون مجاني!' },
          { de: 'Hast du Lust, um 11 Uhr vor dem Haupteingang die Fotoausstellung anzusehen?', ar: 'هل ترغب في مشاهدة معرض الصور الساعة 11 أمام المدخل الرئيسي؟' },
          { de: 'Danach könnten wir noch im Museumscafé einen Kaffee trinken.', ar: 'بعد ذلك يمكننا شرب قهوة في مقهى المتحف.' },
          { de: 'Viele Grüße', ar: 'أطيب التحيات' },
        ],
        modelSolutionDe:
          'Hallo Daniel,\nam Sonntag ist der Eintritt in die Kunsthalle kostenlos! Möchtest du mit mir die neue Fotoausstellung besuchen? Wir können uns um 11 Uhr vor dem Haupteingang treffen. Hast du danach auch Lust auf einen Kaffee auf der Dachterrasse?\nViele Grüße\nBilal',
        modelSolutionAr:
          'مرحباً دانيال،\nيوم الأحد الدخول إلى قاعة الفنون مجاني! هل ترغب في زيارة معرض الصور الجديد معي؟ يمكننا الالتقاء الساعة 11 أمام المدخل الرئيسي. وهل ترغب بعد ذلك بشرب قهوة على شرفة السطح؟\nأطيب التحيات\nبلال',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Bilal Al-Masri.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 28 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Ägypten.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit vier Jahren in München.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich arbeite als Grafikdesigner.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich fotografiere gern und besuche Ausstellungen.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Vornamen oder Ihre Stadt buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسمك الأول أو مدينتك؟',
          exampleWord: 'München',
          sampleAnswerDe: 'M – Ü – N – C – H – E – N.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihr Geburtsjahr oder Ihre Telefonnummer?',
          promptAr: 'ما هو عام ميلادك أو رقم هاتفك؟',
          exampleValue: '1998 · Tel. 089 3410920',
          sampleAnswerDe: 'Ich bin neunzehnhundertachtundneunzig geboren.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Kultur & Ausflüge sowie Fotografie & Erinnerungen. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الثقافة والرحلات والتصوير والذكريات، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Kultur & Ausflüge',
          themeTitleAr: 'الموضوع A: الثقافة والرحلات',
          cards: [
            { word: 'Museum', wordAr: 'المتحف', sampleQuestionDe: 'Gehst du gern ins Museum?', sampleAnswerDe: 'Ja, besonders Geschichts- und Technikmuseen finde ich sehr spannend.' },
            { word: 'Konzert', wordAr: 'الحفل الموسيقي', sampleQuestionDe: 'Warst du schon einmal auf einem Live-Konzert?', sampleAnswerDe: 'Ja, im Sommer war ich mit Freunden auf einem Open-Air-Konzert im Park.' },
            { word: 'Altstadt', wordAr: 'المدينة القديمة', sampleQuestionDe: 'Was gefällt dir an der Altstadt in deiner Stadt?', sampleAnswerDe: 'Ich mag die alten Häuser, kleinen Cafés und ruhigen Plätze.' },
            { word: 'Wochenende', wordAr: 'عطلة نهاية الأسبوع', sampleQuestionDe: 'Wohin machst du am Wochenende gern einen Ausflug?', sampleAnswerDe: 'Bei schönem Wetter fahre ich gern mit dem Zug an einen See.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Fotografie & Erinnerungen',
          themeTitleAr: 'الموضوع B: التصوير والذكريات',
          cards: [
            { word: 'Fotos machen', wordAr: 'التقاط الصور', sampleQuestionDe: 'Machst du im Urlaub viele Fotos?', sampleAnswerDe: 'Ja, ich fotografiere gern schöne Gebäude, Natur und gutes Essen.' },
            { word: 'Kamera / Handy', wordAr: 'الكاميرا / الهاتف', sampleQuestionDe: 'Fotografierst du lieber mit dem Handy oder mit einer Kamera?', sampleAnswerDe: 'Meistens benutze ich mein Smartphone, weil ich es immer dabei habe.' },
            { word: 'Fotoalbum', wordAr: 'ألبوم الصور', sampleQuestionDe: 'Druckst du deine schönsten Fotos manchmal aus?', sampleAnswerDe: 'Ja, einmal im Jahr mache ich ein kleines Fotobuch für meine Familie.' },
            { word: 'Andenken', wordAr: 'تذكار', sampleQuestionDe: 'Kaufst du auf Reisen gern Andenken oder Postkarten?', sampleAnswerDe: 'Ich kaufe meistens einen Magneten für den Kühlschrank und Postkarten.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten am Sonntag zusammen mit Ihrem Partner / Ihrer Partnerin das Stadtmuseum besuchen und danach Mittagessen gehen. Finden Sie eine gemeinsame Zeit.',
        instructionAr:
          'تريد زيارة متحف المدينة مع شريكك يوم الأحد وتناول الغداء معاً بعد ذلك. ابحثا عن وقت مشترك.',
        taskTitleDe: 'Museumsbesuch & Mittagessen planen (Sonntag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Sonntag, wählen Sie eine gemeinsame Zeit für den Museumsbesuch und besprechen Sie, wie Sie dorthin fahren.',
        scenarioAr:
          'قارنا جدولي يوم الأحد، واختارا وقتاً مشتركاً لزيارة المتحف واتفقا على وسيلة المواصلات.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Sonntag', time: '09:00 – 10:30', activity: 'Frühstück mit Nachbarn', busy: true },
          { day: 'Sonntag', time: '11:00 – 15:00', activity: 'Frei', busy: false },
          { day: 'Sonntag', time: '16:00 – 18:30', activity: 'Telefonat mit Familie', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Sonntag', time: '09:30 – 11:00', activity: 'Joggen im Park', busy: true },
          { day: 'Sonntag', time: '11:30 – 16:00', activity: 'Frei', busy: false },
        ],
        redemittel: [
          { de: 'Wann können wir am Sonntag ins Stadtmuseum gehen?', ar: 'متى يمكننا الذهاب إلى متحف المدينة يوم الأحد؟' },
          { de: 'Ich gehe morgens joggen, aber ab 11:30 Uhr bin ich frei.', ar: 'أذهب للجري صباحاً، لكنني متفرغ بدءاً من الساعة 11:30.' },
          { de: 'Wunderbar! Sollen wir uns um 11:30 Uhr an der U-Bahn-Station treffen?', ar: 'رائع! هل نلتقي الساعة 11:30 عند محطة المترو؟' },
          { de: 'Und um 13:30 Uhr können wir zusammen im Museumscafé essen.', ar: 'وفي الساعة 13:30 يمكننا تناول الغداء معاً في مقهى المتحف.' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann hast du am Sonntag Zeit für unseren Besuch im Stadtmuseum?' },
          { speaker: 'B', text: 'Bis 11:00 Uhr bin ich im Park joggen. Danach habe ich ab 11:30 Uhr den ganzen Nachmittag frei.' },
          { speaker: 'A', text: 'Super, ich habe bis 15:00 Uhr Zeit! Treffen wir uns um 11:30 Uhr direkt vor dem Museum?' },
          { speaker: 'B', text: 'Ja gern, ich nehme die Straßenbahn Linie 3. Wollen wir nach der Ausstellung zusammen Mittagessen?' },
          { speaker: 'A', text: 'Sehr gute Idee! Ich freue mich schon auf Sonntag.' },
        ],
      },
    },
  },

  /* ==========================================================================
   * SET 14 · ARBEITSAGENTUR & BERUFSZENTRUM
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-14',
    setNumber: 14,
    code: 'A2-SET-14',
    titleDe: 'Modellprüfung Set 14 · Arbeitsagentur & Berufszentrum',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Beruf, Bewerbung & Arbeitsalltag',
    themeAr: 'مكتب العمل، التقديم للوظائف والحياة المهنية',
    wegweiserTheme: 'Arbeitsagentur & Berufszentrum',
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
          'Sie hören fünf Telefonansagen rund um Arbeit, Bewerbung und Kurse. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول العمل والتقديم للوظائف والدورات. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Einladung zum Vorstellungsgespräch',
            noteHeader: 'Telefonnotiz · Firma TechBau GmbH',
            notePrefix: 'Gesprächstermin am Dienstag um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 10:15',
            acceptedAnswers: ['10:15', '10.15', '10:15 Uhr', 'Viertel nach zehn'],
            displayAnswer: '10:15',
            transcript: [
              {
                speaker: 'Personalabteilung TechBau',
                text: 'Guten Tag Herr Nabil, hier spricht die Personalabteilung von TechBau. Vielen Dank für Ihre Bewerbung! Wir möchten Sie gern persönlich kennenlernen und laden Sie am Dienstag um 10:15 Uhr zum Vorstellungsgespräch ein.',
              },
            ],
            evidenceQuote: 'laden Sie am Dienstag um 10:15 Uhr zum Vorstellungsgespräch ein.',
            explanationDe: 'Das Vorstellungsgespräch ist am Dienstag um 10:15 Uhr.',
            explanationAr: 'موعد مقابلة العمل يوم الثلاثاء الساعة 10:15.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Berufssprachkurs',
            noteHeader: 'Telefonnotiz · Kursbeginn B1 Beruf',
            notePrefix: 'Der neue Kurs startet am',
            fieldLabel: 'Datum',
            placeholder: 'z. B. 5. Mai',
            acceptedAnswers: ['5. Mai', '05.05.', '5.5.', 'am 5. Mai'],
            displayAnswer: '5. Mai',
            transcript: [
              {
                speaker: 'Bildungswerk Süd',
                text: 'Guten Tag Frau Farouk, gute Nachricht vom Bildungswerk: Sie haben einen Platz in unserem kostenlosen Berufssprachkurs erhalten. Der Unterricht beginnt am 5. Mai um 9 Uhr im Schulungszentrum. Bitte bringen Sie Ihren Berechtigungsschein mit.',
              },
            ],
            evidenceQuote: 'Der Unterricht beginnt am 5. Mai um 9 Uhr',
            explanationDe: 'Der Berufssprachkurs beginnt am 5. Mai.',
            explanationAr: 'تبدأ دورة اللغة الألمانية المهنية في 5 مايو (5. Mai).',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Fotostudio Bewerbungsfotos',
            noteHeader: 'Telefonnotiz · Fotos abholen',
            notePrefix: 'Preis für das Bewerbungs-Paket:',
            fieldLabel: 'Preis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 29',
            acceptedAnswers: ['29', '29 Euro', '29 €', '29,00'],
            displayAnswer: '29',
            transcript: [
              {
                speaker: 'Fotostudio Fokus',
                text: 'Hallo, hier ist das Fotostudio Fokus. Ihre professionellen Bewerbungsfotos sind fertig bearbeitet und können ab heute Nachmittag abgeholt werden. Das komplette Paket inklusive digitaler Datei kostet 29 Euro.',
              },
            ],
            evidenceQuote: 'Das komplette Paket inklusive digitaler Datei kostet 29 Euro.',
            explanationDe: 'Das Bewerbungsfoto-Paket kostet 29 Euro.',
            explanationAr: 'تبلغ تكلفة باقة صور التقديم للعمل 29 يورو.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Arbeitsagentur Termin',
            noteHeader: 'Telefonnotiz · Beratungsgespräch',
            notePrefix: 'Neues Büro für das Gespräch: Zimmer',
            fieldLabel: 'Zimmernummer',
            placeholder: 'z. B. 214',
            acceptedAnswers: ['214', 'Zimmer 214', 'Raum 214'],
            displayAnswer: '214',
            transcript: [
              {
                speaker: 'Arbeitsagentur Service',
                text: 'Guten Tag Herr Saleh, eine kurze Änderung zu Ihrem Beratungstermin morgen um 11 Uhr: Das Gespräch findet nicht im ersten Stock statt, sondern in Zimmer 214 im zweiten Stock. Bitte bringen Sie Ihren aktuellen Lebenslauf mit.',
              },
            ],
            evidenceQuote: 'sondern in Zimmer 214 im zweiten Stock.',
            explanationDe: 'Der Termin findet in Zimmer 214 statt.',
            explanationAr: 'سيُعقد موعد الاستشارة في الغرفة رقم 214.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Praktikumszusage',
            noteHeader: 'Telefonnotiz · Ansprechpartner',
            notePrefix: 'Am ersten Tag melden bei Herrn',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Richter',
            acceptedAnswers: ['Richter', 'Herrn Richter', 'Herr Richter'],
            displayAnswer: 'Richter',
            transcript: [
              {
                speaker: 'Bäckerei & Café Kron',
                text: 'Guten Tag Frau Said, wir freuen uns, dass Sie am Montag Ihr zweiwöchiges Praktikum bei uns beginnen! Bitte melden Sie sich morgens um 8 Uhr direkt bei unserem Filialleiter Herrn Richter, R-I-C-H-T-E-R.',
              },
            ],
            evidenceQuote: 'direkt bei unserem Filialleiter Herrn Richter, R-I-C-H-T-E-R.',
            explanationDe: 'Sie soll sich bei Herrn Richter melden.',
            explanationAr: 'يجب عليها مراجعة مدير الفرع السيد Richter في اليوم الأول.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Beruf und Arbeit. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول المهنة والعمل. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Regionale Jobmesse',
            question: 'Was können Besucher auf der Jobmesse am Samstag machen?',
            options: {
              a: 'Direkt mit über fünfzig Arbeitgebern sprechen.',
              b: 'Kostenlose Möbel für das Büro mitnehmen.',
              c: 'Nur online von zu Hause teilnehmen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Wirtschaftsnews',
                text: 'Neuen Job gesucht? Diesen Samstag findet im Kongresszentrum die große regionale Jobmesse statt. Von 10 bis 16 Uhr können Besucher ohne Voranmeldung direkt mit über fünfzig Arbeitgebern aus Handwerk, Pflege und IT sprechen.',
              },
            ],
            evidenceQuote: 'direkt mit über fünfzig Arbeitgebern aus Handwerk, Pflege und IT sprechen',
            explanationDe: 'Auf der Jobmesse kann man direkt mit über 50 Arbeitgebern sprechen.',
            explanationAr: 'يمكن للزوار التحدث مباشرة مع أكثر من 50 صاحب عمل في معرض الوظائف.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Kostenloser Bewerbungs-Check',
            question: 'Wann hilft das Berufszentrum kostenlos beim Lebenslauf?',
            options: {
              a: 'Jeden Donnerstagnachmittag.',
              b: 'Nur am Sonntagmorgen.',
              c: 'Einmal im Jahr im Januar.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Karriere-Service',
                text: 'Besser bewerben leicht gemacht: Jeden Donnerstagnachmittag zwischen 14 und 17 Uhr prüfen Experten im Berufszentrum kostenlos Ihren Lebenslauf und geben praktische Tipps für das Anschreiben.',
              },
            ],
            evidenceQuote: 'Jeden Donnerstagnachmittag zwischen 14 und 17 Uhr prüfen Experten im Berufszentrum kostenlos Ihren Lebenslauf',
            explanationDe: 'Jeden Donnerstagnachmittag gibt es den kostenlosen Bewerbungs-Check.',
            explanationAr: 'يتم فحص السيرة الذاتية مجاناً بعد ظهر كل خميس.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Anerkennung von Abschlüssen',
            question: 'Wer hilft bei Fragen zur Anerkennung ausländischer Berufsabschlüsse?',
            options: {
              a: 'Das Finanzamt.',
              b: 'Die spezielle Anerkennungsberatung im Rathaus.',
              c: 'Jede Apotheke in der Stadt.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Bürgerservice',
                text: 'Haben Sie im Ausland studiert oder eine Ausbildung abgeschlossen? Die spezielle Anerkennungsberatung im Rathaus informiert kostenlos über benötigte Übersetzungen und hilft Schritt für Schritt beim Antrag.',
              },
            ],
            evidenceQuote: 'Die spezielle Anerkennungsberatung im Rathaus informiert kostenlos',
            explanationDe: 'Die Anerkennungsberatung im Rathaus hilft kostenlos weiter.',
            explanationAr: 'مكتب استشارات الاعتراف بالشهادات في مبنى البلدية يقدم المساعدة مجاناً.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Jobticket für Pendler',
            question: 'Welchen Vorteil hat das neue Jobticket für Arbeitnehmer?',
            options: {
              a: 'Man darf damit kostenlos fliegen.',
              b: 'Der Arbeitgeber zahlt einen Teil der Bus- und Bahnkosten mit.',
              c: 'Es gilt nur für Autofahrer.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Verkehr & Beruf',
                text: 'Günstiger zur Arbeit fahren: Immer mehr Firmen in unserer Region bieten ihren Mitarbeitern das vergünstigte Jobticket an. Dabei übernimmt der Arbeitgeber mindestens ein Viertel der monatlichen Kosten für Bus und Bahn.',
              },
            ],
            evidenceQuote: 'übernimmt der Arbeitgeber mindestens ein Viertel der monatlichen Kosten für Bus und Bahn',
            explanationDe: 'Beim Jobticket zahlt der Arbeitgeber einen Teil der Fahrtkosten mit.',
            explanationAr: 'يتحمل صاحب العمل جزءاً من التكلفة الشهرية للحافلة والقطار.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Gesunde Pause im Büro',
            question: 'Was empfehlen Arbeitsärzte für die Mittagspause?',
            options: {
              a: 'Am Schreibtisch bleiben und weiter E-Mails lesen.',
              b: 'Kurz an die frische Luft gehen und sich bewegen.',
              c: 'Die Mittagspause ganz ausfallen lassen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Gesund im Job',
                text: 'Wer den ganzen Tag am Bildschirm sitzt, verliert am Nachmittag schnell die Konzentration. Arbeitsärzte raten deshalb, in der Mittagspause mindestens fünfzehn Minuten an die frische Luft zu gehen und den Kopf frei zu bekommen.',
              },
            ],
            evidenceQuote: 'in der Mittagspause mindestens fünfzehn Minuten an die frische Luft zu gehen',
            explanationDe: 'Arbeitsärzte empfehlen einen kurzen Spaziergang an der frischen Luft.',
            explanationAr: 'ينصح الأطباء بالخروج للهواء الطلق والحركة لمدة 15 دقيقة على الأقل في استراحة الغداء.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden über die Berufe und neuen Stellen ihrer ehemaligen Kurskollegen. Wo arbeitet welche Person jetzt? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقين حول الوظائف الجديدة لزملاء دورتهما السابقين. طابق كل شخص (11–15) مع مكان عمله الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Nach dem Deutschkurs: Wo arbeiten unsere Freunde jetzt?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Hassan', text: 'Hallo Elena! Erinnerst du dich noch an unsere alte Deutschklasse? Ich habe gestern viele Neuigkeiten gehört!' },
          { speaker: 'Elena', text: 'Hallo Hassan! Erzähl mal, was macht denn unser Freund Marco jetzt?' },
          { speaker: 'Hassan', text: 'Marco hat endlich seine Traumstelle bekommen – er arbeitet jetzt als Koch in einem italienischen Restaurant.' },
          { speaker: 'Elena', text: 'Das passt perfekt zu ihm! Und weißt du, wo Sara arbeitet?' },
          { speaker: 'Hassan', text: 'Ja, Sara hat eine Ausbildung gemacht und arbeitet seit letztem Monat als Erzieherin in einem Kindergarten.' },
          { speaker: 'Elena', text: 'Wie schön! Und was ist aus Mehmet geworden?' },
          { speaker: 'Hassan', text: 'Mehmet liebt Autos – er arbeitet jetzt als Mechaniker in einer großen Autowerkstatt. Und Dalia arbeitet als Verkäuferin in einer Bäckerei direkt am Bahnhof.' },
          { speaker: 'Elena', text: 'Toll! Und ich habe letzte Woche auch Lukas getroffen – er arbeitet jetzt als Krankenpfleger in der Stadtklinik.' },
        ],
        options: [
          { key: 'a', label: 'Als Koch in einem italienischen Restaurant' },
          { key: 'b', label: 'Als Erzieherin in einem Kindergarten' },
          { key: 'c', label: 'Als Mechaniker in einer Autowerkstatt' },
          { key: 'd', label: 'Als Verkäuferin in einer Bäckerei' },
          { key: 'e', label: 'Als Krankenpfleger in der Stadtklinik' },
          { key: 'f', label: 'Als Busfahrer bei den Stadtwerken' },
          { key: 'g', label: 'Als Informatiker in einer Bank' },
          { key: 'h', label: 'Als Friseurin im Stadtzentrum' },
          { key: 'i', label: 'Als Postbote im Nordviertel' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Marco',
            correctKey: 'a',
            evidenceQuote: 'er arbeitet jetzt als Koch in einem italienischen Restaurant.',
            explanationDe: 'Marco arbeitet als Koch in einem Restaurant.',
            explanationAr: 'يعمل ماركو طباخاً في مطعم إيطالي.',
          },
          {
            number: 12,
            personOrTopic: 'Sara',
            correctKey: 'b',
            evidenceQuote: 'arbeitet seit letztem Monat als Erzieherin in einem Kindergarten.',
            explanationDe: 'Sara arbeitet als Erzieherin im Kindergarten.',
            explanationAr: 'تعمل سارة مربية أطفال في روضة أطفال.',
          },
          {
            number: 13,
            personOrTopic: 'Mehmet',
            correctKey: 'c',
            evidenceQuote: 'er arbeitet jetzt als Mechaniker in einer großen Autowerkstatt.',
            explanationDe: 'Mehmet arbeitet als Mechaniker in einer Autowerkstatt.',
            explanationAr: 'يعمل محمد ميكانيكياً في ورشة سيارات كبيرة.',
          },
          {
            number: 14,
            personOrTopic: 'Dalia',
            correctKey: 'd',
            evidenceQuote: 'Dalia arbeitet als Verkäuferin in einer Bäckerei direkt am Bahnhof.',
            explanationDe: 'Dalia arbeitet als Verkäuferin in einer Bäckerei.',
            explanationAr: 'تعمل داليا بائعة في مخبز قرب المحطة.',
          },
          {
            number: 15,
            personOrTopic: 'Lukas',
            correctKey: 'e',
            evidenceQuote: 'er arbeitet jetzt als Krankenpfleger in der Stadtklinik.',
            explanationDe: 'Lukas arbeitet als Krankenpfleger in der Stadtklinik.',
            explanationAr: 'يعمل لوكاس ممرضاً في مستشفى المدينة.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser in der Arbeitsagentur)',
        instructionDe:
          'Sie sind in der Arbeitsagentur & im Berufszentrum und lesen den Wegweiser. Auf welches Stockwerk müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في مكتب العمل ومركز المهن وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'ARBEITSAGENTUR & BERUFSZENTRUM – Wegweiser',
        directoryLocationTag: 'Arbeitsagentur & Berufszentrum',
        floors: [
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Empfang & Anmeldung für Termine', 'Job-Computer & Stellenanzeigen (Selbstsuche)', 'Kopierer & Bewerbungs-PCs'],
          },
          {
            levelCode: '1. OG',
            areas: ['Arbeitsvermittlung: Handwerk, Industrie & Technik', 'Vermittlung: Gastronomie, Hotel & Verkauf', 'Wartebereich A'],
          },
          {
            levelCode: '2. OG',
            areas: ['Berufsberatung für Jugendliche & Ausbildung', 'Weiterbildung, Umschulung & Berufssprachkurse', 'Zimmer 201–225'],
          },
          {
            levelCode: '3. OG',
            areas: ['Anerkennung ausländischer Zeugnisse & Diplome', 'Bewerbungs-Check (Lebenslauf & Anschreiben)', 'Seminarraum'],
          },
          {
            levelCode: '4. OG',
            areas: ['Anträge: Arbeitslosengeld & Kindergeld-Kasse', 'Arbeitgeber-Service', 'Leitung'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten selbst am Computer nach freien Stellenanzeigen in Ihrer Stadt suchen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Job-Computer & Stellenanzeigen (Selbstsuche)',
            explanationDe: 'Die Job-Computer zur Selbstsuche befinden sich im Erdgeschoss.',
            explanationAr: 'أجهزة الكمبيوتر للبحث الذاتي عن الوظائف في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie möchten sich über einen Berufssprachkurs und eine Weiterbildung informieren.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Weiterbildung, Umschulung & Berufssprachkurse',
            explanationDe: 'Informationen zu Weiterbildung und Berufssprachkursen gibt es im 2. OG.',
            explanationAr: 'معلومات التدريب المهني ودورات اللغة المهنية في الطابق الثاني (2. OG).',
          },
          {
            number: 3,
            situation: 'Sie haben ein Diplom aus Ihrer Heimat und möchten es in Deutschland anerkennen lassen.',
            options: {
              a: 'Im 2. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG: Anerkennung ausländischer Zeugnisse & Diplome',
            explanationDe: 'Die Anerkennung ausländischer Zeugnisse ist im 3. OG.',
            explanationAr: 'قسم الاعتراف بالشهادات الأجنبية في الطابق الثالث (3. OG).',
          },
          {
            number: 4,
            situation: 'Sie möchten einen Antrag bei der Kindergeld-Kasse abgeben.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: '4. OG: Anträge: Arbeitslosengeld & Kindergeld-Kasse',
            explanationDe: 'Die Kindergeld-Kasse befindet sich im 4. OG – nicht im EG oder 3. OG, also c.',
            explanationAr: 'صندوق إعانة الأطفال في الطابق الرابع (4. OG) وليس في EG أو 3. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie suchen eine Stelle als Koch oder Kellner in der Gastronomie.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 4. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Vermittlung: Gastronomie, Hotel & Verkauf',
            explanationDe: 'Die Vermittlung für Gastronomie und Hotel ist im 1. OG.',
            explanationAr: 'التوظيف في قطاع المطاعم والفنادق في الطابق الأول (1. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Beruf & Praxis · Erfolgreich starten',
        articleTitle: 'Erfolgreich im ersten Job: Worauf es beim Start in einer neuen Firma ankommt',
        articleParagraphs: [
          'Der erste Arbeitstag in einer neuen Firma ist für fast jeden Menschen aufregend. Man lernt viele neue Gesichter kennen, muss sich Namen merken und versteht noch nicht alle Abläufe sofort. Personalberater betonen deshalb, dass niemand am ersten Tag alles perfekt wissen muss. Viel wichtiger sind Pünktlichkeit, ein freundliches Auftreten und ehrliches Interesse an der Arbeit.',
          'Ein besonders hilfreicher Tipp für die ersten Wochen ist ein kleines Notizbuch. Wenn Kollegen neue Aufgaben erklären oder wichtige Passwörter und Telefonnummern nennen, kann man sich alles direkt aufschreiben. So muss man nicht dreimal dieselbe Frage stellen. Gleichzeitig sollte man keine Angst haben, höflich nachzufragen, wenn etwas wirklich unklar bleibt.',
          'Auch gemeinsame Pausen helfen beim schnellen Ankommen im Team. Wer in der Mittagspause mit den Kollegen in der Kantine sitzt oder zusammen einen Kaffee trinkt, kommt leicht ins Gespräch und fühlt sich schon nach kurzer Zeit als echter Teil der Firma. Mit Geduld, Neugier und Offenheit gelingt fast jedem ein erfolgreicher Start im neuen Beruf.',
        ],
        items: [
          {
            number: 6,
            statement: 'Laut Personalberatern müssen neue Mitarbeiter schon am ersten Tag alle Abläufe perfekt beherrschen.',
            correctKey: 'falsch',
            evidenceQuote: 'Personalberater betonen deshalb, dass niemand am ersten Tag alles perfekt wissen muss.',
            explanationDe: 'Niemand muss am ersten Arbeitstag schon alles perfekt wissen.',
            explanationAr: 'يؤكد المستشارون أنه لا يُتوقع من أحد معرفة كل شيء بإتقان في اليوم الأول.',
          },
          {
            number: 7,
            statement: 'Pünktlichkeit und ein freundliches Auftreten sind beim Berufsstart sehr wichtig.',
            correctKey: 'richtig',
            evidenceQuote: 'Viel wichtiger sind Pünktlichkeit, ein freundliches Auftreten und ehrliches Interesse an der Arbeit.',
            explanationDe: 'Pünktlichkeit, Freundlichkeit und Interesse werden als besonders wichtig genannt.',
            explanationAr: 'الالتزام بالمواعيد والتعامل الودود والاهتمام الصادق أمور بالغة الأهمية.',
          },
          {
            number: 8,
            statement: 'Ein kleines Notizbuch hilft in den ersten Wochen dabei, wichtige Erklärungen nicht zu vergessen.',
            correctKey: 'richtig',
            evidenceQuote: 'Wenn Kollegen neue Aufgaben erklären oder wichtige Passwörter und Telefonnummern nennen, kann man sich alles direkt aufschreiben.',
            explanationDe: 'Durch Notizen behält man Erklärungen und Daten leichter.',
            explanationAr: 'تساعد المفكرة الصغيرة على تدوين الشروحات والأرقام المهمة وعدم نسيانها.',
          },
          {
            number: 9,
            statement: 'Wenn man etwas nicht versteht, sollte man lieber schweigen und niemals nachfragen.',
            correctKey: 'falsch',
            evidenceQuote: 'Gleichzeitig sollte man keine Angst haben, höflich nachzufragen, wenn etwas wirklich unklar bleibt.',
            explanationDe: 'Man sollte ruhig höflich nachfragen, wenn etwas unklar bleibt.',
            explanationAr: 'يجب عدم الخوف من السؤال بأدب إذا بقي أمر ما غير واضح.',
          },
          {
            number: 10,
            statement: 'Gemeinsame Mittagspausen mit den Kollegen helfen dabei, schneller ins Team zu finden.',
            correctKey: 'richtig',
            evidenceQuote: 'Wer in der Mittagspause mit den Kollegen in der Kantine sitzt oder zusammen einen Kaffee trinkt, kommt leicht ins Gespräch und fühlt sich schon nach kurzer Zeit als echter Teil der Firma.',
            explanationDe: 'Gemeinsame Pausen erleichtern Gespräche und das Ankommen im Team.',
            explanationAr: 'استراحات الغداء المشتركة تساعد على التعارف والاندماج السريع في الفريق.',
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
            title: 'Fahrer (m/w/d) in Teilzeit gesucht',
            body: 'Für unsere Apotheke suchen wir einen zuverlässigen Fahrer (15 Std./Woche, nachmittags) zur Medikamenten-Lieferung. Führerschein Klasse B nötig.',
            meta: 'Sonnen-Apotheke · Tel. 040 551290',
          },
          {
            key: 'b',
            title: 'Computerkurs: Excel & Word für den Beruf',
            body: 'Praxisnaher Abendkurs für Büro-Einsteiger. Lernen Sie Tabellen, Geschäftsbriefe und E-Mail-Organisation. Zertifikat inklusive.',
            meta: 'Di & Do 18–20 Uhr · 6 Wochen',
          },
          {
            key: 'c',
            title: 'Berufskleidung „ProfiWear“',
            body: 'Sicherheitsschuhe, Kochjacken, Pflegekittel und Arbeitshosen in allen Größen. Direkt zum Anprobieren und Mitnehmen.',
            meta: 'Gewerbepark Ost',
          },
          {
            key: 'd',
            title: 'Übersetzungsbüro „LinguaPro“',
            body: 'Beglaubigte Übersetzungen von Zeugnissen, Diplomen und Urkunden (Arabisch, Englisch, Türkisch, Französisch -> Deutsch) in 3 Tagen.',
            meta: 'Rathausplatz 9',
          },
          {
            key: 'e',
            title: 'Aushilfe im Café gesucht (Wochenende)',
            body: 'Freundliches Team sucht Verstärkung für Samstag und Sonntag (10–17 Uhr). Kaffee zubereiten und Gäste bedienen. Gute Bezahlung + Trinkgeld!',
            meta: 'Café Mühle · Bewerbung per WhatsApp',
          },
          {
            key: 'f',
            title: 'Bewerbungscoaching 1-zu-1',
            body: 'Wir trainieren gemeinsam Ihr Vorstellungsgespräch und verbessern Ihren Lebenslauf. Auch auf Deutsch als Zweitsprache spezialisiert.',
            meta: 'Termin nach Vereinbarung',
          },
          {
            key: 'g',
            title: 'Ausbildung zum Elektroniker (m/w/d)',
            body: 'Start im September! Wir bieten eine moderne 3,5-jährige Ausbildung mit Übernahmegarantie und guter Vergütung.',
            meta: 'Elektro-Meisterbetrieb Kurz',
          },
          {
            key: 'h',
            title: 'Kinderbetreuung „Kleine Entdecker“',
            body: 'Flexible Tagesmutter betreut Kinder von 1 bis 5 Jahren montags bis freitags von 7 bis 17 Uhr, ideal für berufstätige Eltern.',
            meta: 'Stadtteil Mitte',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie müssen Ihr Hochschulzeugnis aus dem Arabischen offiziell ins Deutsche übersetzen lassen.',
            correctKey: 'd',
            evidenceQuote: 'Übersetzungsbüro „LinguaPro“ · Beglaubigte Übersetzungen von Zeugnissen, Diplomen ... (Arabisch ... -> Deutsch)',
            explanationDe: 'Das Übersetzungsbüro LinguaPro (d) erstellt beglaubigte Zeugnisübersetzungen.',
            explanationAr: 'مكتب الترجمة (d) يقدم ترجمة معتمدة للشهادات من العربية إلى الألمانية.',
          },
          {
            number: 12,
            situation: 'Sie fangen als Koch an und brauchen noch eine neue Kochjacke und rutschfeste Arbeitsschuhe.',
            correctKey: 'c',
            evidenceQuote: 'Berufskleidung „ProfiWear“ · Sicherheitsschuhe, Kochjacken ... in allen Größen.',
            explanationDe: 'ProfiWear (c) verkauft Kochjacken und Sicherheitsschuhe.',
            explanationAr: 'متجر ملابس العمل (c) يبيع سترات الطهاة وأحذية السلامة.',
          },
          {
            number: 13,
            situation: 'Sie haben nächste Woche ein wichtiges Vorstellungsgespräch und möchten vorher mit einem Coach üben.',
            correctKey: 'f',
            evidenceQuote: 'Bewerbungscoaching 1-zu-1 · Wir trainieren gemeinsam Ihr Vorstellungsgespräch',
            explanationDe: 'Das Bewerbungscoaching (f) trainiert gezielt Vorstellungsgespräche.',
            explanationAr: 'التدريب الفردي للتوظيف (f) يدربك عملياً على مقابلة العمل.',
          },
          {
            number: 14,
            situation: 'Sie haben einen Führerschein und suchen eine Teilzeitstelle am Nachmittag als Fahrer.',
            correctKey: 'a',
            evidenceQuote: 'Fahrer (m/w/d) in Teilzeit gesucht ... (15 Std./Woche, nachmittags) ... Führerschein Klasse B nötig.',
            explanationDe: 'Die Sonnen-Apotheke (a) sucht einen Teilzeitfahrer für den Nachmittag.',
            explanationAr: 'الصيدلية (a) تبحث عن سائق بدوام جزئي في فترة بعد الظهر.',
          },
          {
            number: 15,
            situation: 'Sie möchten ein günstiges gebrauchtes Auto kaufen, um zur Arbeit zu fahren.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet ein gebrauchtes Auto zum Kauf an.',
            explanationDe: 'Keine der acht Anzeigen verkauft Autos. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لبيع سيارة مستعملة، لذلك الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Anmeldung zur Berufsberatung / Jobmesse)',
        instructionDe:
          'Ihr Bekannter Herr Rami Al-Khatib meldet sich für den kostenlosen Bewerbungs-Check im Berufszentrum an. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'يسجل معارفك السيد رامي الخطيب في خدمة فحص السيرة الذاتية المجانية بمركز المهن. أكمل البيانات الخمس الناقصة (16–20) في الاستمارة.',
        situationText:
          'Herr Rami Al-Khatib ist gelernter Kfz-Mechatroniker und sucht eine Vollzeitstelle im Bereich Handwerk & Technik. Er spricht Deutsch auf dem Niveau A2/B1. Er möchte am Donnerstag um 15:00 Uhr zur Beratung kommen. Seine E-Mail-Adresse lautet rami.khatib@gmx.de.',
        formTitle: 'ANMELDUNG · BEWERBUNGS-CHECK IM BERUFSZENTRUM',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Rami Al-Khatib' },
          { label: 'Gebühr', value: 'Kostenlos' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Gelernter Beruf',
            placeholder: 'z. B. Kfz-Mechatroniker',
            acceptedAnswers: ['Kfz-Mechatroniker', 'KFZ-Mechatroniker', 'Mechatroniker'],
            displayAnswer: 'Kfz-Mechatroniker',
            evidenceQuote: 'ist gelernter Kfz-Mechatroniker',
            explanationDe: 'Sein gelernter Beruf ist Kfz-Mechatroniker.',
            explanationAr: 'مهنته هي ميكانيكي سيارات (Kfz-Mechatroniker).',
          },
          {
            number: 17,
            fieldLabel: 'Gesuchte Arbeitszeit',
            placeholder: 'z. B. Vollzeit',
            acceptedAnswers: ['Vollzeit', 'Vollzeitstelle'],
            displayAnswer: 'Vollzeit',
            evidenceQuote: 'sucht eine Vollzeitstelle',
            explanationDe: 'Er sucht eine Stelle in Vollzeit.',
            explanationAr: 'يبحث عن عمل بدوام كامل (Vollzeit).',
          },
          {
            number: 18,
            fieldLabel: 'Deutschkenntnisse (Niveau)',
            placeholder: 'z. B. A2/B1',
            acceptedAnswers: ['A2/B1', 'A2 / B1', 'A2-B1'],
            displayAnswer: 'A2/B1',
            evidenceQuote: 'spricht Deutsch auf dem Niveau A2/B1',
            explanationDe: 'Sein Deutschniveau ist A2/B1.',
            explanationAr: 'مستواه في الألمانية هو A2/B1.',
          },
          {
            number: 19,
            fieldLabel: 'Wunschtermin (Tag & Uhrzeit)',
            placeholder: 'z. B. Donnerstag, 15:00 Uhr',
            acceptedAnswers: ['Donnerstag, 15:00 Uhr', 'Donnerstag 15:00', 'Donnerstag 15:00 Uhr', 'Donnerstag um 15:00 Uhr'],
            displayAnswer: 'Donnerstag, 15:00 Uhr',
            evidenceQuote: 'am Donnerstag um 15:00 Uhr zur Beratung kommen',
            explanationDe: 'Der Wunschtermin ist Donnerstag um 15:00 Uhr.',
            explanationAr: 'الموعد المطلوب هو يوم الخميس الساعة 15:00.',
          },
          {
            number: 20,
            fieldLabel: 'E-Mail-Adresse',
            placeholder: 'z. B. rami.khatib@gmx.de',
            acceptedAnswers: ['rami.khatib@gmx.de'],
            displayAnswer: 'rami.khatib@gmx.de',
            evidenceQuote: 'Seine E-Mail-Adresse lautet rami.khatib@gmx.de.',
            explanationDe: 'Die E-Mail-Adresse ist rami.khatib@gmx.de.',
            explanationAr: 'البريد الإلكتروني هو rami.khatib@gmx.de.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Die Firma „NordLogistik“ hat Sie für Mittwoch um 10 Uhr zu einem Vorstellungsgespräch eingeladen. Schreiben Sie eine kurze, höfliche E-Mail an Frau Becker (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'دعتك شركة NordLogistik لمقابلة عمل يوم الأربعاء الساعة 10. اكتب بريداً قصيراً ومهذباً للسيدة بيكر (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Personalabteilung (Frau Becker)',
        situationDe:
          'Sie freuen sich sehr über die Einladung und möchten den Termin bestätigen.',
        situationAr:
          'أنت سعيد جداً بالدعوة وتريد تأكيد حضورك للموعد.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Bedanken Sie sich für die freundliche Einladung.', ar: 'اشكرها على الدعوة اللطيفة.' },
          { de: 'Bestätigen Sie den Termin am Mittwoch um 10 Uhr.', ar: 'أكّد حضورك يوم الأربعاء الساعة 10.' },
          { de: 'Fragen Sie, welche Unterlagen Sie zum Gespräch mitbringen sollen.', ar: 'اسأل عن الأوراق أو المستندات التي يجب إحضارها معك.' },
        ],
        redemittel: [
          { de: 'Sehr geehrte Frau Becker,', ar: 'السيدة بيكر المحترمة،' },
          { de: 'vielen Dank für Ihre freundliche Einladung zum Vorstellungsgespräch.', ar: 'شكراً جزيلاً على دعوتكم الكريمة لمقابلة العمل.' },
          { de: 'Ich komme sehr gern am Mittwoch um 10 Uhr in Ihre Firma.', ar: 'سأحضر بكل سرور يوم الأربعاء الساعة 10 إلى شركتكم.' },
          { de: 'Welche Unterlagen soll ich bitte zum Gespräch mitbringen?', ar: 'ما هي المستندات التي يجب أن أحضرها معي إلى المقابلة؟' },
          { de: 'Mit freundlichen Grüßen', ar: 'مع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Sehr geehrte Frau Becker,\nvielen Dank für Ihre freundliche Einladung zum Vorstellungsgespräch! Ich bestätige sehr gern den Termin am Mittwoch um 10 Uhr. Könnten Sie mir bitte kurz schreiben, welche Unterlagen ich mitbringen soll?\nMit freundlichen Grüßen\nRami Al-Khatib',
        modelSolutionAr:
          'السيدة بيكر المحترمة،\nشكراً جزيلاً على دعوتكم اللطيفة لمقابلة العمل! أؤكد بكل سرور الموعد يوم الأربعاء الساعة 10. هل يمكنكم إخباري باختصار ما هي المستندات التي يجب أن أحضرها معي؟\nمع أطيب التحيات\nرامي الخطيب',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Rami Al-Khatib.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 31 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Syrien.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit drei Jahren in Stuttgart.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, etwas Englisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Kfz-Mechatroniker von Beruf.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich repariere gern Fahrräder und spiele Fußball.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Beruf oder Ihren Nachnamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة مهنتك أو اسم عائلتك؟',
          exampleWord: 'Khatib',
          sampleAnswerDe: 'K – H – A – T – I – B.',
        },
        followUpNumbers: {
          promptDe: 'Wie viele Stunden arbeiten Sie pro Woche oder wie lautet Ihre Telefonnummer?',
          promptAr: 'كم ساعة تعمل أسبوعياً أو ما هو رقم هاتفك؟',
          exampleValue: '40 Stunden · Tel. 0174 6281903',
          sampleAnswerDe: 'In Vollzeit arbeite ich vierzig Stunden pro Woche.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Arbeit & Beruf sowie Bewerbung & Kollegen. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي العمل والمهنة والتقديم والزملاء، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Arbeit & Beruf',
          themeTitleAr: 'الموضوع A: العمل والمهنة',
          cards: [
            { word: 'Arbeitszeit', wordAr: 'وقت العمل', sampleQuestionDe: 'Wann beginnst du morgens mit der Arbeit?', sampleAnswerDe: 'Ich fange meistens um 8 Uhr an und arbeite bis 16:30 Uhr.' },
            { word: 'Traumberuf', wordAr: 'وظيفة الأحلام', sampleQuestionDe: 'Was war als Kind dein Traumberuf?', sampleAnswerDe: 'Als Kind wollte ich immer Pilot oder Ingenieur werden.' },
            { word: 'Arbeitsweg', wordAr: 'الطريق إلى العمل', sampleQuestionDe: 'Wie kommst du jeden Tag zur Arbeit oder zum Kurs?', sampleAnswerDe: 'Ich fahre zwanzig Minuten mit der Straßenbahn.' },
            { word: 'Urlaub', wordAr: 'الإجازة السنوية', sampleQuestionDe: 'Wie viele Wochen Urlaub hast du im Jahr?', sampleAnswerDe: 'Ich habe dreißig Tage Urlaub im Jahr, das sind sechs Wochen.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Bewerbung & Kollegen',
          themeTitleAr: 'الموضوع B: التقديم للوظيفة والزملاء',
          cards: [
            { word: 'Kollegen', wordAr: 'الزملاء', sampleQuestionDe: 'Was ist dir bei deinen Arbeitskollegen wichtig?', sampleAnswerDe: 'Mir ist wichtig, dass man freundlich ist und sich gegenseitig hilft.' },
            { word: 'Mittagspause', wordAr: 'استراحة الغداء', sampleQuestionDe: 'Wo isst du in der Mittagspause?', sampleAnswerDe: 'Meistens bringe ich mir selbst etwas von zu Hause mit.' },
            { word: 'Lebenslauf', wordAr: 'السيرة الذاتية', sampleQuestionDe: 'Hast du schon einmal einen Lebenslauf auf Deutsch geschrieben?', sampleAnswerDe: 'Ja, im Deutschkurs haben wir gelernt, wie man einen Lebenslauf schreibt.' },
            { word: 'Weiterbildung', wordAr: 'التدريب المستمر', sampleQuestionDe: 'Möchtest du in Zukunft eine Weiterbildung machen?', sampleAnswerDe: 'Ja, ich möchte zuerst B1 machen und dann einen Computerkurs besuchen.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Ihr Partner / Ihre Partnerin hat am Donnerstag ein Vorstellungsgespräch. Sie möchten am Mittwochnachmittag gemeinsam die Bewerbungsunterlagen prüfen und Fragen üben. Finden Sie eine gemeinsame Zeit.',
        instructionAr:
          'لدى شريكك مقابلة عمل يوم الخميس. تريدان الالتقاء بعد ظهر الأربعاء لمراجعة الأوراق والتدرب على أسئلة المقابلة. ابحثا عن وقت مشترك.',
        taskTitleDe: 'Vorstellungsgespräch gemeinsam üben (Mittwoch)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Mittwoch, vereinbaren Sie eine Uhrzeit und entscheiden Sie, wo Sie üben möchten (zu Hause oder im Café).',
        scenarioAr:
          'قارنا جدولي يوم الأربعاء، واتفقا على الموعد ومكان التدريب (في المنزل أم في المقهى).',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Mittwoch', time: '08:30 – 13:00', activity: 'Deutschkurs', busy: true },
          { day: 'Mittwoch', time: '14:00 – 15:30', activity: 'Zahnarzttermin', busy: true },
          { day: 'Mittwoch', time: '16:00 – 20:00', activity: 'Frei', busy: false },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Mittwoch', time: '09:00 – 15:00', activity: 'Praktikum', busy: true },
          { day: 'Mittwoch', time: '15:30 – 19:00', activity: 'Frei', busy: false },
          { day: 'Mittwoch', time: '19:30 – 21:00', activity: 'Sportverein', busy: true },
        ],
        redemittel: [
          { de: 'Wann können wir am Mittwoch für dein Vorstellungsgespräch üben?', ar: 'متى يمكننا التدرب يوم الأربعاء على مقابلة عملك؟' },
          { de: 'Bis 15:30 Uhr bin ich beim Zahnarzt, aber um 16:00 Uhr bin ich frei.', ar: 'أنا عند طبيب الأسنان حتى 15:30، لكنني متفرغ الساعة 16:00.' },
          { de: 'Das passt mir sehr gut! Wollen wir bei mir zu Hause üben, da ist es ruhig?', ar: 'هذا يناسبني جداً! هل نتدرب في منزلي حيث الجو هادئ؟' },
          { de: 'Bring bitte deinen Lebenslauf und die Stellenanzeige mit.', ar: 'أحضر معك سيرتك الذاتية وإعلان الوظيفة من فضلك.' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann sollen wir am Mittwoch zusammen für das Vorstellungsgespräch üben?' },
          { speaker: 'B', text: 'Mein Praktikum endet um 15:00 Uhr. Ab 15:30 Uhr bis 19:00 Uhr habe ich Zeit.' },
          { speaker: 'A', text: 'Ich habe noch bis 15:30 Uhr einen Zahnarzttermin. Passt dir 16:00 Uhr?' },
          { speaker: 'B', text: 'Ja, 16:00 Uhr ist super! Sollen wir bei dir zu Hause lernen? Da können wir in Ruhe sprechen.' },
          { speaker: 'A', text: 'Sehr gern! Ich mache Tee und wir üben alle wichtigen Fragen.' },
        ],
      },
    },
  },
];
