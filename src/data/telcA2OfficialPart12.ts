import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_12: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 20 · MUSIK- & THEATERHAUS
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-20',
    setNumber: 20,
    code: 'A2-SET-20',
    titleDe: 'Modellprüfung Set 20 · Musik- & Theaterhaus',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Musik, Theater & Feste feiern',
    themeAr: 'دار الموسيقى، المسرح والاحتفالات',
    wegweiserTheme: 'Musik- & Theaterhaus',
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
          'Sie hören fünf Telefonansagen rund um Konzerte, Theater und Musikschule. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول الحفلات الموسيقية والمسرح ومدرسة الموسيقى. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Theaterkasse Ticket-Abholung',
            noteHeader: 'Telefonnotiz · Reservierte Karten',
            notePrefix: 'Vorstellung beginnt um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 20:00',
            acceptedAnswers: ['20:00', '20', '20 Uhr', '20.00', '20:00 Uhr'],
            displayAnswer: '20:00',
            transcript: [
              {
                speaker: 'Stadttheater Kasse',
                text: 'Guten Tag Frau Nabil, Ihre zwei reservierten Eintrittskarten für das Theaterstück am Samstag liegen an der Abendkasse bereit. Die Vorstellung beginnt um 20:00 Uhr – bitte holen Sie die Tickets bis 19:30 Uhr ab.',
              },
            ],
            evidenceQuote: 'Die Vorstellung beginnt um 20:00 Uhr',
            explanationDe: 'Die Theatervorstellung beginnt um 20:00 Uhr.',
            explanationAr: 'يبدأ العرض المسرحي في الساعة 20:00 مساءً.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Konzertticket-Preis',
            noteHeader: 'Telefonnotiz · Sommerkonzert',
            notePrefix: 'Ermäßigte Karte für Studierende:',
            fieldLabel: 'Preis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 12',
            acceptedAnswers: ['12', '12 Euro', '12 €', '12,00'],
            displayAnswer: '12',
            transcript: [
              {
                speaker: 'Musik- & Theaterhaus',
                text: 'Willkommen beim Ticket-Telefon des Musikhauses. Für das große Orchesterkonzert am Freitag gibt es noch freie Plätze. Normale Karten kosten 22 Euro, ermäßigte Karten für Schüler und Studierende kosten nur 12 Euro.',
              },
            ],
            evidenceQuote: 'ermäßigte Karten für Schüler und Studierende kosten nur 12 Euro.',
            explanationDe: 'Die ermäßigte Eintrittskarte kostet 12 Euro.',
            explanationAr: 'سعر التذكرة المخفضة للطلاب هو 12 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Chorprobe verschoben',
            noteHeader: 'Telefonnotiz · Stadtchor',
            notePrefix: 'Nächste Probe ausnahmsweise am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Donnerstag',
            acceptedAnswers: ['Donnerstag', 'am Donnerstag'],
            displayAnswer: 'Donnerstag',
            transcript: [
              {
                speaker: 'Chorleitung',
                text: 'Hallo liebe Sängerinnen und Sänger, eine wichtige Durchsage: Wegen eines Konzerts im großen Saal fällt unsere normale Chorprobe am Dienstag aus. Wir proben diese Woche ausnahmsweise am Donnerstag um 19 Uhr.',
              },
            ],
            evidenceQuote: 'Wir proben diese Woche ausnahmsweise am Donnerstag um 19 Uhr.',
            explanationDe: 'Die Chorprobe findet diese Woche am Donnerstag statt.',
            explanationAr: 'تُقام بروفة الكورال استثنائياً يوم الخميس (Donnerstag).',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Musikschule Probestunde',
            noteHeader: 'Telefonnotiz · Klavierunterricht',
            notePrefix: 'Unterricht findet statt in Saal',
            fieldLabel: 'Raum / Saal',
            placeholder: 'z. B. B3',
            acceptedAnswers: ['B3', 'Saal B3', 'Raum B3', 'B 3'],
            displayAnswer: 'B3',
            transcript: [
              {
                speaker: 'Musikschule Büro',
                text: 'Guten Tag Herr Rami, wir freuen uns auf Ihre kostenlose Klavier-Probestunde morgen Nachmittag um 16 Uhr. Bitte gehen Sie im ersten Stock direkt in Saal B3 am Ende des Flurs.',
              },
            ],
            evidenceQuote: 'im ersten Stock direkt in Saal B3 am Ende des Flurs.',
            explanationDe: 'Die Probestunde findet in Saal B3 statt.',
            explanationAr: 'تُعقد الحصة التجريبية للبيانو في القاعة B3.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Instrumenten-Verleih',
            noteHeader: 'Telefonnotiz · Ansprechpartner',
            notePrefix: 'Zuständig für Leihinstrumente ist Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Schumann',
            acceptedAnswers: ['Schumann', 'Herr Schumann'],
            displayAnswer: 'Schumann',
            transcript: [
              {
                speaker: 'Musikhaus Werkstatt',
                text: 'Guten Tag Frau Said, die gewünschte Konzertgitarre zur Miete ist ab morgen abholbereit. Bitte melden Sie sich im Untergeschoss bei unserem Mitarbeiter Herrn Schumann, S-C-H-U-M-A-N-N.',
              },
            ],
            evidenceQuote: 'bei unserem Mitarbeiter Herrn Schumann, S-C-H-U-M-A-N-N.',
            explanationDe: 'Der Mitarbeiter für Leihinstrumente heißt Herr Schumann.',
            explanationAr: 'اسم المسؤول عن إعارة الآلات الموسيقية هو السيد Schumann.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Musik, Theater und Feste. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول الموسيقى والمسرح والاحتفالات. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Kostenloses Stadtfest',
            question: 'Was findet am kommenden Wochenende auf drei Bühnen in der Altstadt statt?',
            options: {
              a: 'Das jährliche Musik- und Stadtfest mit Bands aus der Region.',
              b: 'Eine Messe für neue Autos.',
              c: 'Ein Marathon-Wettbewerb ohne Zuschauer.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Kulturradio',
                text: 'Feiern unter freiem Himmel: Von Freitagabend bis Sonntag verwandelt sich die gesamte Altstadt in eine große Partymeile. Beim jährlichen Musik- und Stadtfest spielen auf drei Bühnen über dreißig Bands aus unserer Region bei freiem Eintritt.',
              },
            ],
            evidenceQuote: 'Beim jährlichen Musik- und Stadtfest spielen auf drei Bühnen über dreißig Bands aus unserer Region',
            explanationDe: 'Es findet das jährliche Musik- und Stadtfest statt.',
            explanationAr: 'يُقام مهرجان المدينة والموسيقى السنوي بمشاركة أكثر من 30 فرقة محلية.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Tag der offenen Tür im Theater',
            question: 'Was können Besucher beim „Tag der offenen Tür“ im Theaterhaus entdecken?',
            options: {
              a: 'Sie dürfen hinter die Bühne schauen und die Kostümwerkstatt besichtigen.',
              b: 'Sie müssen alle Eintrittskarten für das ganze Jahr bezahlen.',
              c: 'Nur Kinder unter fünf Jahren dürfen hinein.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Theater-Tipp',
                text: 'Einmal selbst auf der großen Bühne stehen: Am Sonntag öffnet das Stadttheater von 11 bis 17 Uhr kostenlos seine Türen. Besucher können hinter die Kulissen blicken, die bunte Kostümwerkstatt besichtigen und bei einer echten Probe zuschauen.',
              },
            ],
            evidenceQuote: 'können hinter die Kulissen blicken, die bunte Kostümwerkstatt besichtigen',
            explanationDe: 'Besucher dürfen hinter die Bühne und in die Kostümwerkstatt schauen.',
            explanationAr: 'يمكن للزوار الدخول خلف الكواليس وزيارة ورشة الأزياء المسرحية مجاناً.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Kombi-Ticket für Bus und Konzert',
            question: 'Was ist in jeder Eintrittskarte des Musik- und Theaterhauses automatisch enthalten?',
            options: {
              a: 'Die kostenlose Hin- und Rückfahrt mit Bus und Straßenbahn in der Stadt.',
              b: 'Ein kostenloses Drei-Gänge-Menü im Hotel.',
              c: 'Ein Taxigutschein für 100 Kilometer.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Verkehrsservice',
                text: 'Lassen Sie das Auto abends einfach stehen! Jede Eintrittskarte für Konzerte und Theaterstücke im Musikhaus gilt ab drei Stunden vor Beginn gleichzeitig als kostenloses Fahrtticket für alle Busse und Straßenbahnen im Stadtgebiet.',
              },
            ],
            evidenceQuote: 'gilt ab drei Stunden vor Beginn gleichzeitig als kostenloses Fahrtticket für alle Busse und Straßenbahnen',
            explanationDe: 'Die Eintrittskarte gilt gleichzeitig als Ticket für Bus und Straßenbahn.',
            explanationAr: 'تشمل تذكرة الدخول مجاناً التنقل بالحافلات والترام داخل المدينة.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Sommerkino im Park',
            question: 'Wann starten die Filme beim Freiluft-Sommerkino im Stadtpark?',
            options: {
              a: 'Sobald es dunkel wird, gegen 21:30 Uhr.',
              b: 'Schon um 12 Uhr mittags.',
              c: 'Nur bei starkem Sturm.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Freizeittipp',
                text: 'Kino unter Sternen: Im Juli und August lädt der Stadtpark wieder jeden Freitag und Samstag zum beliebten Open-Air-Kino ein. Einlass ist ab 20 Uhr mit Snacks und Musik, der Hauptfilm startet bei Dunkelheit gegen 21:30 Uhr.',
              },
            ],
            evidenceQuote: 'der Hauptfilm startet bei Dunkelheit gegen 21:30 Uhr.',
            explanationDe: 'Die Filme beginnen bei Dunkelheit gegen 21:30 Uhr.',
            explanationAr: 'تبدأ الأفلام عند حلول الظلام حوالي الساعة 21:30.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Internationaler Chor sucht Mitglieder',
            question: 'Wer darf im neuen internationalen Chor „Stimmen der Welt“ mitsingen?',
            options: {
              a: 'Alle Menschen ab 16 Jahren, auch ohne Notenkenntnisse.',
              b: 'Nur professionelle Opernsänger.',
              c: 'Man muss eine schwere Aufnahmeprüfung bestehen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Kultur-Aktuell',
                text: 'Singen verbindet Kulturen: Der neue Chor „Stimmen der Welt“ singt Lieder auf Deutsch, Arabisch, Spanisch und Englisch. Mitmachen können alle Menschen ab sechzehn Jahren – Freude am Singen genügt, Notenkenntnisse sind nicht nötig!',
              },
            ],
            evidenceQuote: 'Mitmachen können alle Menschen ab sechzehn Jahren – Freude am Singen genügt, Notenkenntnisse sind nicht nötig!',
            explanationDe: 'Alle ab 16 Jahren dürfen ohne Notenkenntnisse mitsingen.',
            explanationAr: 'يمكن للجميع من عمر 16 عاماً المشاركة دون الحاجة لمعرفة النوتة الموسيقية.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden über die musikalischen Hobbys ihrer Bekannten. Was macht welche Person in der Musik? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقين حول الهوايات الموسيقية لمعارفهما. طابق كل شخص (11–15) مع نشاطه الموسيقي الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Musik im Alltag: Welches Instrument oder Hobby hat wer?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Amir', text: 'Hallo Sophie! Das Konzert im Musikhaus war fantastisch! Spielst du eigentlich selbst ein Instrument?' },
          { speaker: 'Sophie', text: 'Hallo Amir! Ja, ich spiele schon seit zehn Jahren leidenschaftlich gern Klavier.' },
          { speaker: 'Amir', text: 'Beeindruckend! Ich kann leider kein Instrument spielen, aber ich singe jede Woche im internationalen Chor mit.' },
          { speaker: 'Sophie', text: 'Das ist doch genauso wunderbar! Und dein Bruder Tarek? Spielt er immer noch in einer Rockband?' },
          { speaker: 'Amir', text: 'Genau, Tarek spielt Schlagzeug in einer kleinen Band mit seinen Studienfreunden. Und unsere Nachbarin Frau Weber spielt wunderbar Geige im Stadtorchester.' },
          { speaker: 'Sophie', text: 'Wie schön! Und mein Cousin Ben hat gerade angefangen, Akustikgitarre zu lernen, damit er am Lagerfeuer Lieder begleiten kann.' },
        ],
        options: [
          { key: 'a', label: 'Spielt seit Jahren Klavier' },
          { key: 'b', label: 'Singt im internationalen Chor' },
          { key: 'c', label: 'Spielt Schlagzeug in einer Band' },
          { key: 'd', label: 'Spielt Geige im Stadtorchester' },
          { key: 'e', label: 'Lernt gerade Akustikgitarre' },
          { key: 'f', label: 'Spielt Trompete im Musikverein' },
          { key: 'g', label: 'Tanzt Ballett im Theater' },
          { key: 'h', label: 'Schreibt Theaterstücke' },
          { key: 'i', label: 'Sammelt alte Schallplatten' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Sophie',
            correctKey: 'a',
            evidenceQuote: 'ich spiele schon seit zehn Jahren leidenschaftlich gern Klavier.',
            explanationDe: 'Sophie spielt Klavier.',
            explanationAr: 'تعزف صوفي على البيانو منذ عشر سنوات.',
          },
          {
            number: 12,
            personOrTopic: 'Amir',
            correctKey: 'b',
            evidenceQuote: 'ich singe jede Woche im internationalen Chor mit.',
            explanationDe: 'Amir singt im internationalen Chor.',
            explanationAr: 'يغني أمير كل أسبوع في الكورال الدولي.',
          },
          {
            number: 13,
            personOrTopic: 'Tarek',
            correctKey: 'c',
            evidenceQuote: 'Tarek spielt Schlagzeug in einer kleinen Band',
            explanationDe: 'Tarek spielt Schlagzeug in einer Band.',
            explanationAr: 'يعزف طارق على الطبول (Schlagzeug) في فرقة موسيقية.',
          },
          {
            number: 14,
            personOrTopic: 'Frau Weber',
            correctKey: 'd',
            evidenceQuote: 'Frau Weber spielt wunderbar Geige im Stadtorchester.',
            explanationDe: 'Frau Weber spielt Geige im Stadtorchester.',
            explanationAr: 'تعزف السيدة فيبر الكمان في أوركسترا المدينة.',
          },
          {
            number: 15,
            personOrTopic: 'Ben',
            correctKey: 'e',
            evidenceQuote: 'mein Cousin Ben hat gerade angefangen, Akustikgitarre zu lernen',
            explanationDe: 'Ben lernt gerade Akustikgitarre.',
            explanationAr: 'بدأ بن للتو بتعلم العزف على الغيتار.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Musik- & Theaterhaus)',
        instructionDe:
          'Sie sind im Musik- und Theaterhaus und lesen den Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في دار الموسيقى والمسرح وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'MUSIK- & THEATERHAUS – Wegweiser',
        directoryLocationTag: 'Musik- & Theaterhaus',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Garderobe (Jacken & Taschen) & Toiletten', 'Instrumenten-Verleih & Werkstatt (Herr Schumann)', 'Künstlereingang'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Tages- und Abendkasse · Ticket-Abholung', 'Foyer & Theater-Bar (Pausengetränke)', 'Zugang Großer Konzertsaal (Parkett)'],
          },
          {
            levelCode: '1. OG',
            areas: ['Großer Konzertsaal (Balkon & Logen)', 'Musikschule: Unterrichtsräume B1–B8', 'Noten- und CD-Shop'],
          },
          {
            levelCode: '2. OG',
            areas: ['Studiobühne (Kleines Theater & Kabarett)', 'Chor- und Orchester-Probesaal', 'Kostüm-Ausstellung'],
          },
          {
            levelCode: '3. OG',
            areas: ['Theater-Restaurant mit Balkon', 'Verwaltung & Pressebüro'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie haben Karten reserviert und möchten sie vor der Vorstellung an der Abendkasse abholen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Tages- und Abendkasse · Ticket-Abholung',
            explanationDe: 'Abendkasse und Ticket-Abholung sind im Erdgeschoss.',
            explanationAr: 'شباك التذاكر المسائي واستلام التذاكر في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie suchen Notenhefte für Ihren Klavierunterricht.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Noten- und CD-Shop',
            explanationDe: 'Den Noten- und CD-Shop finden Sie im 1. OG.',
            explanationAr: 'متجر النوتات الموسيقية والأقراص في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie möchten ein kleines Theaterstück auf der Studiobühne ansehen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Studiobühne (Kleines Theater & Kabarett)',
            explanationDe: 'Die Studiobühne liegt im 2. OG.',
            explanationAr: 'المسرح الصغير (Studiobühne) في الطابق الثاني (2. OG).',
          },
          {
            number: 4,
            situation: 'Sie möchten eine Miet-Gitarre beim Instrumenten-Verleih abholen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Instrumenten-Verleih & Werkstatt (Herr Schumann)',
            explanationDe: 'Der Instrumenten-Verleih liegt im Untergeschoss (UG) – nicht im EG oder 1. OG, also c.',
            explanationAr: 'قسم إعارة الآلات في الطابق السفلي (UG) وليس في EG أو 1. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Vor dem Konzert möchten Sie noch im Theater-Restaurant zu Abend essen.',
            options: {
              a: 'Im 2. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG: Theater-Restaurant mit Balkon',
            explanationDe: 'Das Theater-Restaurant befindet sich im 3. OG.',
            explanationAr: 'مطعم المسرح يقع في الطابق الثالث (3. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Kultur & Freizeit · Musik im Alltag',
        articleTitle: 'Musik macht glücklich: Warum immer mehr Erwachsene noch ein Instrument lernen',
        articleParagraphs: [
          'Viele Erwachsene glauben, dass man ein Musikinstrument nur als kleines Kind lernen kann. Musikschulen in ganz Deutschland beobachten jedoch genau das Gegenteil: Immer mehr Berufstätige zwischen dreißig und sechzig Jahren melden sich erstmals für Gitarren-, Klavier- oder Gesangsunterricht an, weil sie nach der Arbeit einen kreativen Ausgleich suchen.',
          'Der Unterricht für Erwachsene unterscheidet sich deutlich vom klassischen Schulunterricht. Es gibt keinen Druck durch Noten oder Prüfungen, sondern die Schüler wählen selbst aus, welche Lieder sie spielen möchten – von moderner Popmusik bis zu bekannten Filmmusiken. Schon nach wenigen Wochen gelingen die ersten einfachen Melodien, was viel Freude macht und das Selbstvertrauen stärkt.',
          'Wissenschaftler bestätigen außerdem, dass regelmäßiges Musizieren das Gedächtnis trainiert und Stress abbaut. Wer nicht allein zu Hause üben möchte, findet in vielen Musikschulen kleine Gruppen oder Chöre für Anfänger. Dort entstehen ganz nebenbei nette neue Freundschaften, und der Feierabend wird zum schönsten Teil der Woche.',
        ],
        items: [
          {
            number: 6,
            statement: 'Immer mehr Erwachsene zwischen 30 und 60 Jahren beginnen erstmals ein Musikinstrument zu lernen.',
            correctKey: 'richtig',
            evidenceQuote: 'Immer mehr Berufstätige zwischen dreißig und sechzig Jahren melden sich erstmals für Gitarren-, Klavier- oder Gesangsunterricht an',
            explanationDe: 'Berufstätige zwischen 30 und 60 melden sich immer öfter erstmals an.',
            explanationAr: 'يسجل المزيد من البالغين بين 30 و60 عاماً لأول مرة لتعلم آلة موسيقية.',
          },
          {
            number: 7,
            statement: 'Im Musikunterricht für Erwachsene müssen alle Teilnehmer schwere Prüfungen schreiben.',
            correctKey: 'falsch',
            evidenceQuote: 'Es gibt keinen Druck durch Noten oder Prüfungen',
            explanationDe: 'Es gibt keinen Druck durch Noten oder Prüfungen.',
            explanationAr: 'لا يوجد ضغط امتحانات أو درجات في دروس الموسيقى للبالغين.',
          },
          {
            number: 8,
            statement: 'Erwachsene Schüler dürfen selbst mitbestimmen, welche Lieder sie im Unterricht spielen möchten.',
            correctKey: 'richtig',
            evidenceQuote: 'die Schüler wählen selbst aus, welche Lieder sie spielen möchten',
            explanationDe: 'Die Schüler suchen ihre Lieblingslieder selbst aus.',
            explanationAr: 'يختار الطلاب بأنفسهم الأغاني التي يرغبون في عزفها.',
          },
          {
            number: 9,
            statement: 'Musizieren hilft laut Wissenschaftlern dabei, das Gedächtnis zu trainieren und Stress abzubauen.',
            correctKey: 'richtig',
            evidenceQuote: 'Wissenschaftler bestätigen außerdem, dass regelmäßiges Musizieren das Gedächtnis trainiert und Stress abbaut.',
            explanationDe: 'Musizieren trainiert das Gedächtnis und baut Stress ab.',
            explanationAr: 'تؤكد الدراسات أن العزف المنتظم ينشط الذاكرة ويخفف التوتر.',
          },
          {
            number: 10,
            statement: 'Für erwachsene Anfänger gibt es in Musikschulen keine Gruppen oder Chöre.',
            correctKey: 'falsch',
            evidenceQuote: 'findet in vielen Musikschulen kleine Gruppen oder Chöre für Anfänger.',
            explanationDe: 'Viele Musikschulen bieten kleine Gruppen und Chöre für Anfänger an.',
            explanationAr: 'توفر العديد من مدارس الموسيقى مجموعات صغيرة وكورالات للمبتدئين.',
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
            title: 'Musikladen „Saitenklang“',
            body: 'Gitarren, Keyboards, Notenständer und Ersatzsaiten für Anfänger und Profis. Auch günstige Miete ab 15 € pro Monat!',
            meta: 'Theaterstraße 21',
          },
          {
            key: 'b',
            title: 'Tanzschule „Rhythmus“',
            body: 'Paartanz, Salsa und moderne Gruppen-Tänze für Anfänger. Jeden Freitagabend entspannte Tanzparty für alle Kursteilnehmer.',
            meta: 'Neuer Kurs ab 1. Mai',
          },
          {
            key: 'c',
            title: 'Freilicht-Theater im Schlossgarten',
            body: 'Komödien und Familien-Theaterstücke unter freiem Himmel im Juli und August. Picknickdecken erlaubt! Tickets ab 14 €.',
            meta: 'Fr–So ab 19:30 Uhr',
          },
          {
            key: 'd',
            title: 'DJ & Musik für Ihre Feier',
            body: 'Professionelle Musik- und Lichtanlage für Hochzeiten, Geburtstage und Vereinsfeste. Internationale Musikwünsche willkommen!',
            meta: 'Tel. 0162 8834011',
          },
          {
            key: 'e',
            title: 'Klavierstimmer Meister Berg',
            body: 'Ihr Klavier klingt verstimmt? Fachgerechtes Stimmen und kleine Reparaturen direkt bei Ihnen zu Hause zum Festpreis.',
            meta: 'Seit 20 Jahren Erfahrung',
          },
          {
            key: 'f',
            title: 'Programmkino „Lichtblick“',
            body: 'Internationale Filme im Original mit deutschen Untertiteln! Jeden Dienstag Kinotag: alle Plätze nur 6,50 €.',
            meta: 'Passage am Markt',
          },
          {
            key: 'g',
            title: 'Festsaal „Harmonie“ zu vermieten',
            body: 'Heller Veranstaltungssaal für 40 bis 120 Gäste inklusive Küche, Tischen und Stühlen. Ideal für Familienfeste und Jubiläen.',
            meta: 'Freie Termine am Wochenende',
          },
          {
            key: 'h',
            title: 'Gesangsunterricht für Erwachsene',
            body: 'Entdecken Sie Ihre Stimme ohne Leistungsdruck! Einzelunterricht für Pop, Klassik oder Chor-Vorbereitung. Erste Stunde gratis.',
            meta: 'Atelier Musikbrücke',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie möchten einen internationalen Film in Originalsprache mit deutschen Untertiteln günstig im Kino sehen.',
            correctKey: 'f',
            evidenceQuote: 'Programmkino „Lichtblick“ · Internationale Filme im Original mit deutschen Untertiteln! ... nur 6,50 €.',
            explanationDe: 'Das Programmkino Lichtblick (f) zeigt Filme im Original mit deutschen Untertiteln.',
            explanationAr: 'سينما Lichtblick (f) تعرض أفلاماً عالمية باللغة الأصلية مع ترجمة ألمانية.',
          },
          {
            number: 12,
            situation: 'Sie planen eine große Familienfeier mit 80 Gästen und suchen einen schönen Saal mit Küche.',
            correctKey: 'g',
            evidenceQuote: 'Festsaal „Harmonie“ zu vermieten · für 40 bis 120 Gäste inklusive Küche',
            explanationDe: 'Der Festsaal Harmonie (g) bietet Platz für 40 bis 120 Gäste inklusive Küche.',
            explanationAr: 'قاعة الاحتفالات Harmonie (g) تتسع من 40 إلى 120 ضيفاً وتشمل مطبخاً.',
          },
          {
            number: 13,
            situation: 'Sie möchten Salsa tanzen lernen und neue Leute treffen.',
            correctKey: 'b',
            evidenceQuote: 'Tanzschule „Rhythmus“ · Paartanz, Salsa ... für Anfänger.',
            explanationDe: 'Die Tanzschule Rhythmus (b) bietet Salsa-Kurse für Anfänger an.',
            explanationAr: 'مدرسة الرقص (b) تقدم دورات السالسا للمبتدئين.',
          },
          {
            number: 14,
            situation: 'Sie möchten für Ihre Hochzeit einen DJ buchen, der internationale Musik spielt.',
            correctKey: 'd',
            evidenceQuote: 'DJ & Musik für Ihre Feier · für Hochzeiten ... Internationale Musikwünsche willkommen!',
            explanationDe: 'Anzeige d bietet einen DJ für Hochzeiten mit internationalen Musikwünschen.',
            explanationAr: 'الإعلان d يوفر DJ لحفلات الزفاف مع موسيقى عالمية حسب الطلب.',
          },
          {
            number: 15,
            situation: 'Sie suchen einen Zahnarzt, der am Samstag geöffnet hat.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet eine Zahnarztpraxis an.',
            explanationDe: 'Keine der acht Anzeigen ist von einer Zahnarztpraxis. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لعيادة طبيب أسنان، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Anmeldung für den Musikunterricht)',
        instructionDe:
          'Ihr Freund Herr Farid Nassar möchte sich in der Musikschule für Gitarrenunterricht anmelden. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'يريد صديقك السيد فريد نصار التسجيل في مدرسة الموسيقى لدروس الغيتار. أكمل البيانات الخمس الناقصة (16–20) في الاستمارة.',
        situationText:
          'Herr Farid Nassar wohnt in der Mozartstraße 19, 04109 Leipzig. Er ist Anfänger und möchte das Instrument Gitarre in einer kleinen Gruppe lernen. Am besten passt ihm der Unterricht am Mittwochabend ab 18:00 Uhr. Er braucht noch kein eigenes Instrument, deshalb möchte er eine Leihgitarre mieten. Seine E-Mail lautet farid.nassar@web.de.',
        formTitle: 'ANMELDUNG · STÄDTISCHE MUSIKSCHULE LEIPZIG',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Farid Nassar' },
          { label: 'PLZ / Stadt', value: '04109 Leipzig' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Straße & Hausnummer',
            placeholder: 'z. B. Mozartstraße 19',
            acceptedAnswers: ['Mozartstraße 19', 'Mozartstr. 19', 'Mozartstrasse 19'],
            displayAnswer: 'Mozartstraße 19',
            evidenceQuote: 'wohnt in der Mozartstraße 19',
            explanationDe: 'Seine Adresse lautet Mozartstraße 19.',
            explanationAr: 'العنوان هو Mozartstraße 19.',
          },
          {
            number: 17,
            fieldLabel: 'Gewünschtes Instrument',
            placeholder: 'z. B. Gitarre',
            acceptedAnswers: ['Gitarre'],
            displayAnswer: 'Gitarre',
            evidenceQuote: 'das Instrument Gitarre in einer kleinen Gruppe lernen',
            explanationDe: 'Er möchte Gitarre lernen.',
            explanationAr: 'الآلة الموسيقية المختارة هي الغيتار (Gitarre).',
          },
          {
            number: 18,
            fieldLabel: 'Wunschtermin (Tag & Uhrzeit)',
            placeholder: 'z. B. Mittwoch, 18:00 Uhr',
            acceptedAnswers: ['Mittwoch, 18:00 Uhr', 'Mittwochabend ab 18:00 Uhr', 'Mittwoch 18:00', 'Mittwoch 18:00 Uhr'],
            displayAnswer: 'Mittwoch, 18:00 Uhr',
            evidenceQuote: 'am Mittwochabend ab 18:00 Uhr',
            explanationDe: 'Sein Wunschtermin ist Mittwoch ab 18:00 Uhr.',
            explanationAr: 'الموعد المفضل هو مساء الأربعاء بدءاً من الساعة 18:00.',
          },
          {
            number: 19,
            fieldLabel: 'Leihinstrument benötigt? (Ja / Nein)',
            placeholder: 'z. B. Ja',
            acceptedAnswers: ['Ja', 'ja', 'Ja, Leihgitarre'],
            displayAnswer: 'Ja',
            evidenceQuote: 'deshalb möchte er eine Leihgitarre mieten',
            explanationDe: 'Er benötigt ein Leihinstrument (Ja).',
            explanationAr: 'نعم، يحتاج إلى استئجار غيتار (Ja).',
          },
          {
            number: 20,
            fieldLabel: 'E-Mail-Adresse',
            placeholder: 'z. B. farid.nassar@web.de',
            acceptedAnswers: ['farid.nassar@web.de'],
            displayAnswer: 'farid.nassar@web.de',
            evidenceQuote: 'Seine E-Mail lautet farid.nassar@web.de.',
            explanationDe: 'Seine E-Mail-Adresse ist farid.nassar@web.de.',
            explanationAr: 'بريده الإلكتروني هو farid.nassar@web.de.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie haben zwei Karten für ein tolles Sommerkonzert am Freitagabend gewonnen und möchten Ihren Freund Tim fragen, ob er mitkommen möchte. Schreiben Sie ihm eine kurze E-Mail (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'ربحت تذكرتين لحفل موسيقي صيفي رائع مساء الجمعة وتريد سؤال صديقك تيم إن كان يرغب بالذهاب معك. اكتب له بريداً قصيراً (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Freund (Tim)',
        situationDe:
          'Sie freuen sich sehr über die gewonnenen Tickets und möchten das Konzert nicht allein besuchen.',
        situationAr:
          'أنت سعيد جداً بفوزك بالتذاكر ولا تريد حضور الحفل وحدك.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Erzählen Sie von den zwei gewonnenen Konzertkarten und laden Sie Tim ein.', ar: 'أخبره بفوزك بالتذكرتين وادعه للحضور معك.' },
          { de: 'Nennen Sie Ort und Beginn des Konzerts am Freitag.', ar: 'اذكر مكان ووقت بداية الحفل يوم الجمعة.' },
          { de: 'Bitten Sie ihn, Ihnen bald zu antworten.', ar: 'اطلب منه أن يرد عليك قريباً.' },
        ],
        redemittel: [
          { de: 'Lieber Tim,', ar: 'عزيزي تيم،' },
          { de: 'stell dir vor: Ich habe zwei Karten für das Sommerkonzert gewonnen!', ar: 'تخيّل: لقد ربحت تذكرتين للحفل الموسيقي الصيفي!' },
          { de: 'Das Konzert ist am Freitag um 20 Uhr im Musik- und Theaterhaus.', ar: 'الحفل يوم الجمعة الساعة 20 في دار الموسيقى والمسرح.' },
          { de: 'Hast du Zeit und Lust mitzukommen? Schreib mir bitte bald!', ar: 'هل لديك وقت ورغبة بالمجيء معي؟ اكتب لي قريباً من فضلك!' },
          { de: 'Viele Grüße', ar: 'أطيب التحيات' },
        ],
        modelSolutionDe:
          'Lieber Tim,\nich habe tolle Neuigkeiten: Ich habe zwei Karten für das große Sommerkonzert gewonnen und möchte dich einladen! Das Konzert beginnt am Freitag um 20 Uhr im Musikhaus. Hast du Lust mitzukommen? Antworte mir bitte bald!\nViele Grüße\nFarid',
        modelSolutionAr:
          'عزيزي تيم،\nلدي أخبار رائعة: ربحت تذكرتين للحفل الصيفي الكبير وأود دعوتك معي! يبدأ الحفل يوم الجمعة الساعة 20 في دار الموسيقى. هل ترغب بالمجيء معي؟ رد عليّ قريباً من فضلك!\nأطيب التحيات\nفريد',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Farid Nassar.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 30 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Marokko.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit zwei Jahren in Leipzig.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Französisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich arbeite als Kundenberater.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich höre gern Musik, gehe ins Kino und treffe Freunde.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Wohnort oder Ihre Straße buchstabieren?',
          promptAr: 'هل يمكنك تهجئة مدينتك أو اسم شارعك؟',
          exampleWord: 'Leipzig',
          sampleAnswerDe: 'L – E – I – P – Z – I – G.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Postleitzahl oder Ihre Hausnummer?',
          promptAr: 'ما هو رمزك البريدي أو رقم منزلك؟',
          exampleValue: '04109 · Mozartstraße 19',
          sampleAnswerDe: 'Meine Postleitzahl ist null-vier-eins-null-neun.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Musik & Theater sowie Feste & Feiern. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الموسيقى والمسرح والحفلات والمناسبات، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Musik & Theater',
          themeTitleAr: 'الموضوع A: الموسيقى والمسرح',
          cards: [
            { word: 'Lieblingsmusik', wordAr: 'الموسيقى المفضلة', sampleQuestionDe: 'Welche Musik hörst du am liebsten?', sampleAnswerDe: 'Ich höre sehr gern ruhige Popmusik, arabische Musik und manchmal Klassik.' },
            { word: 'Instrument', wordAr: 'الآلة الموسيقية', sampleQuestionDe: 'Welches Instrument würdest du gern lernen?', sampleAnswerDe: 'Ich würde sehr gern Klavier oder Gitarre spielen lernen.' },
            { word: 'Kino / Theater', wordAr: 'السينما / المسرح', sampleQuestionDe: 'Gehst du lieber ins Kino oder ins Theater?', sampleAnswerDe: 'Ich gehe häufiger ins Kino, aber ein gutes Theaterstück mag ich auch sehr.' },
            { word: 'Konzert', wordAr: 'الحفل الموسيقي', sampleQuestionDe: 'Magst du große Konzerte mit vielen Menschen?', sampleAnswerDe: 'Im Sommer mag ich Open-Air-Konzerte im Park besonders gern.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Feste & Feiern',
          themeTitleAr: 'الموضوع B: الحفلات والمناسبات',
          cards: [
            { word: 'Geburtstag', wordAr: 'عيد الميلاد', sampleQuestionDe: 'Wie feierst du deinen Geburtstag am liebsten?', sampleAnswerDe: 'Am liebsten lade ich meine besten Freunde zum Essen und Musikhören ein.' },
            { word: 'Geschenk', wordAr: 'الهدية', sampleQuestionDe: 'Über welche Geschenke freust du dich besonders?', sampleAnswerDe: 'Ich freue mich über Bücher, Parfüm oder eine gemeinsame Unternehmung.' },
            { word: 'Hochzeit', wordAr: 'حفل الزفاف', sampleQuestionDe: 'Wie feiert man in deiner Heimat eine Hochzeit?', sampleAnswerDe: 'Mit der ganzen Familie, sehr viel gutem Essen, Musik und traditionellem Tanz.' },
            { word: 'Stadtfest', wordAr: 'مهرجان المدينة', sampleQuestionDe: 'Gehst du im Sommer gern auf Stadtfeste?', sampleAnswerDe: 'Ja, dort trifft man viele Bekannte und kann leckeres Essen probieren.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Ihr Deutschkurs ist bald zu Ende und Sie möchten am Freitagabend gemeinsam mit der Klasse eine kleine Abschlussfeier mit Musik und Essen organisieren. Planen Sie das Fest.',
        instructionAr:
          'توشك دورتك في اللغة الألمانية على الانتهاء وتريدان تنظيم حفلة تخرج صغيرة يوم الجمعة مساءً بالموسيقى والطعام مع الصف. خططا للحفل معاً.',
        taskTitleDe: 'Abschlussfeier für den Deutschkurs organisieren (Freitag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Freitag, legen Sie Uhrzeit und Ort fest und klären Sie, wer Musik, Getränke und ein kleines Geschenk für die Lehrerin besorgt.',
        scenarioAr:
          'قارنا جدولي يوم الجمعة، واتفقا على الموعد والمكان ومن سيتولى الموسيقى والمشروبات وهدية صغيرة للمعلمة.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Freitag', time: '09:00 – 13:00', activity: 'Letzter Tag Deutschkurs', busy: true },
          { day: 'Freitag', time: '14:00 – 16:30', activity: 'Einkaufen & Kochen', busy: true },
          { day: 'Freitag', time: '17:30 – 22:00', activity: 'Frei', busy: false },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Freitag', time: '09:00 – 13:00', activity: 'Letzter Tag Deutschkurs', busy: true },
          { day: 'Freitag', time: '14:00 – 17:00', activity: 'Kuchen backen & Geschenk kaufen', busy: true },
          { day: 'Freitag', time: '17:30 – 22:30', activity: 'Frei', busy: false },
        ],
        redemittel: [
          { de: 'Wann sollen wir am Freitag unsere Abschlussfeier starten?', ar: 'متى نبدأ حفلة التخرج يوم الجمعة؟' },
          { de: 'Ab 17:30 Uhr haben wir beide frei – wollen wir um 18:00 Uhr beginnen?', ar: 'كلانا متفرغ من الساعة 17:30 – هل نبدأ الساعة 18:00؟' },
          { de: 'Super! Ich bringe meine Bluetooth-Box für internationale Musik und Getränke mit.', ar: 'رائع! سأحضر مكبر الصوت للموسيقى العالمية والمشروبات معي.' },
          { de: 'Und ich kaufe einen schönen Blumenstrauß für unsere Lehrerin!', ar: 'وأنا سأشتري باقة زهور جميلة لمعلمتنا!' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann beginnen wir am Freitag mit der Abschlussfeier für unsere A2-Klasse?' },
          { speaker: 'B', text: 'Nachmittags backe ich noch einen Kuchen. Ab 17:30 Uhr bin ich fertig. Passt dir 18:00 Uhr?' },
          { speaker: 'A', text: 'Ja, 18:00 Uhr ist perfekt! Sollen wir im Garten vom Bürgerhaus feiern?' },
          { speaker: 'B', text: 'Wunderbar! Ich kaufe auch noch Blumen für unsere Lehrerin. Wer kümmert sich um die Musik?' },
          { speaker: 'A', text: 'Ich bringe meine Musikbox und kalte Getränke mit. Das wird ein tolles Fest!' },
        ],
      },
    },
  },
];
