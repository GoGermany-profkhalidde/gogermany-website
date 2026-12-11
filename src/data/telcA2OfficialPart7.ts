import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_7: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 11 · STADTBIBLIOTHEK & MEDIENHAUS
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-11',
    setNumber: 11,
    code: 'A2-SET-11',
    titleDe: 'Modellprüfung Set 11 · Stadtbibliothek & Medienhaus',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Bücher, Medien & Lernen in der Freizeit',
    themeAr: 'المكتبة العامة، الكتب والوسائط الرقمية',
    wegweiserTheme: 'Stadtbibliothek & Medienhaus',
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
          'Sie hören fünf Telefonansagen rund um die Stadtbibliothek und Medienangebote. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول المكتبة العامة والوسائط. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Stadtbibliothek Ausleihe',
            noteHeader: 'Telefonnotiz · Vorbestelltes Buch',
            notePrefix: 'Abholung möglich bis',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Donnerstag',
            acceptedAnswers: ['Donnerstag', 'bis Donnerstag'],
            displayAnswer: 'Donnerstag',
            transcript: [
              {
                speaker: 'Stadtbibliothek Service',
                text: 'Guten Tag Frau Nassar, hier spricht die Stadtbibliothek am Markt. Ihr vorbestelltes Lehrbuch „Deutsch im Beruf“ ist heute angekommen und liegt an der Ausleihtheke für Sie bereit. Bitte holen Sie es bis Donnerstag ab.',
              },
            ],
            evidenceQuote: 'Bitte holen Sie es bis Donnerstag ab.',
            explanationDe: 'Das vorbestellte Buch kann bis Donnerstag abgeholt werden.',
            explanationAr: 'يمكن استلام الكتاب المحجوز حتى يوم الخميس (Donnerstag).',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Kinder-Vorleseabend',
            noteHeader: 'Telefonnotiz · Familienveranstaltung',
            notePrefix: 'Der Vorleseabend beginnt um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 16:30',
            acceptedAnswers: ['16:30', '16.30', '16:30 Uhr', 'halb fünf'],
            displayAnswer: '16:30',
            transcript: [
              {
                speaker: 'Kinderbibliothek',
                text: 'Hallo, hier ist die Kinderbibliothek im Medienhaus. Am Freitag findet wieder unser beliebter Vorleseabend für Kinder von fünf bis neun Jahren statt. Die Geschichte beginnt pünktlich um 16:30 Uhr im Lesesaal. Der Eintritt ist frei.',
              },
            ],
            evidenceQuote: 'Die Geschichte beginnt pünktlich um 16:30 Uhr im Lesesaal.',
            explanationDe: 'Der Vorleseabend startet um 16:30 Uhr.',
            explanationAr: 'تبدأ أمسية القراءة للأطفال في الساعة 16:30.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Jahresausweis verlängern',
            noteHeader: 'Telefonnotiz · Bibliotheksgebühr',
            notePrefix: 'Jahresgebühr für Erwachsene:',
            fieldLabel: 'Betrag',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 18',
            acceptedAnswers: ['18', '18 Euro', '18 €', '18,00'],
            displayAnswer: '18',
            transcript: [
              {
                speaker: 'Mitgliederservice',
                text: 'Guten Tag Herr Karimi, Ihr Bibliotheksausweis läuft Ende des Monats ab. Wenn Sie ihn für ein weiteres Jahr verlängern möchten, überweisen Sie bitte einfach die Jahresgebühr von 18 Euro oder zahlen Sie direkt an der Kasse.',
              },
            ],
            evidenceQuote: 'die Jahresgebühr von 18 Euro',
            explanationDe: 'Die Jahresgebühr für den Bibliotheksausweis beträgt 18 Euro.',
            explanationAr: 'تبلغ الرسوم السنوية لبطاقة المكتبة 18 يورو.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Bücherflohmarkt',
            noteHeader: 'Telefonnotiz · Sonderverkauf',
            notePrefix: 'Flohmarkt findet statt im',
            fieldLabel: 'Ort / Raum',
            placeholder: 'z. B. Innenhof',
            acceptedAnswers: ['Innenhof', 'im Innenhof'],
            displayAnswer: 'Innenhof',
            transcript: [
              {
                speaker: 'Medienhaus Events',
                text: 'Liebe Bücherfreunde, am Samstag von 10 bis 15 Uhr veranstalten wir wieder unseren großen Bücherflohmarkt. Romane, Bilderbücher und Hörbücher kosten nur einen Euro. Bei schönem Wetter stehen alle Tische im Innenhof.',
              },
            ],
            evidenceQuote: 'Bei schönem Wetter stehen alle Tische im Innenhof.',
            explanationDe: 'Der Bücherflohmarkt findet im Innenhof statt.',
            explanationAr: 'يُقام سوق الكتب المستعملة في الفناء الداخلي (Innenhof).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Digital-Sprechstunde',
            noteHeader: 'Telefonnotiz · Ansprechpartnerin',
            notePrefix: 'Kurse leitet Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Lorenz',
            acceptedAnswers: ['Lorenz', 'Frau Lorenz'],
            displayAnswer: 'Lorenz',
            transcript: [
              {
                speaker: 'Medienwerkstatt',
                text: 'Guten Tag, Sie sind mit der Medienwerkstatt verbunden. Für unsere kostenlose Tablet- und E-Book-Sprechstunde am Dienstagnachmittag ist Ihre Anmeldung bestätigt. Unsere Mitarbeiterin Frau Lorenz, L-O-R-E-N-Z, erwartet Sie im Computerraum.',
              },
            ],
            evidenceQuote: 'Unsere Mitarbeiterin Frau Lorenz, L-O-R-E-N-Z, erwartet Sie im Computerraum.',
            explanationDe: 'Die Leiterin der Sprechstunde heißt Frau Lorenz.',
            explanationAr: 'اسم المشرفة على الاستشارة الرقمية هو السيدة Lorenz.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Lesen und Medien. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول القراءة والوسائط. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Längere Öffnungszeiten',
            question: 'Wie lange bleibt die Stadtbibliothek ab nächster Woche donnerstags geöffnet?',
            options: {
              a: 'Bis 17 Uhr.',
              b: 'Bis 21 Uhr.',
              c: 'Sie bleibt donnerstags geschlossen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Stadtradio',
                text: 'Gute Nachrichten für Berufstätige und Studierende: Ab nächster Woche verlängert die zentrale Stadtbibliothek ihre Öffnungszeiten. Jeden Donnerstag bleiben Lesesaal und Ausleihe jetzt bis 21 Uhr abends geöffnet.',
              },
            ],
            evidenceQuote: 'Jeden Donnerstag bleiben Lesesaal und Ausleihe jetzt bis 21 Uhr abends geöffnet.',
            explanationDe: 'Donnerstags ist die Bibliothek bis 21 Uhr geöffnet.',
            explanationAr: 'تظل المكتبة مفتوحة كل خميس حتى الساعة 21 مساءً.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Neue E-Book-App',
            question: 'Was braucht man, um zu Hause kostenlos E-Books auszuleihen?',
            options: {
              a: 'Einen gültigen Bibliotheksausweis.',
              b: 'Ein teures Zusatz-Abo für 30 Euro im Monat.',
              c: 'Man muss die Bücher immer persönlich abholen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Medien-Tipp',
                text: 'Lesen rund um die Uhr: Mit der neuen Online-Bibliothek können Sie am Wochenende bequem E-Books, Hörbücher und Zeitungen herunterladen. Dafür benötigen Sie lediglich einen gültigen Bibliotheksausweis – Zusatzkosten gibt es nicht.',
              },
            ],
            evidenceQuote: 'Dafür benötigen Sie lediglich einen gültigen Bibliotheksausweis',
            explanationDe: 'Für die kostenlose E-Book-Ausleihe reicht ein gültiger Bibliotheksausweis.',
            explanationAr: 'تحتاج فقط إلى بطاقة مكتبة سارية المفعول لاستعارة الكتب الإلكترونية مجاناً.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Das Bücherbus-Angebot',
            question: 'Wann hält der Bücherbus auf dem Rathausplatz im Westviertel?',
            options: {
              a: 'Jeden Montagvormittag.',
              b: 'Jeden Mittwochnachmittag.',
              c: 'Nur im Sommerurlaub.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Lokalnachrichten',
                text: 'Die Bibliothek auf Rädern ist wieder unterwegs: Jeden Mittwochnachmittag zwischen 14 und 18 Uhr parkt der blaue Bücherbus auf dem Rathausplatz im Westviertel mit über dreitausend Büchern und Filmen an Bord.',
              },
            ],
            evidenceQuote: 'Jeden Mittwochnachmittag zwischen 14 und 18 Uhr parkt der blaue Bücherbus auf dem Rathausplatz',
            explanationDe: 'Der Bücherbus hält jeden Mittwochnachmittag auf dem Rathausplatz.',
            explanationAr: 'تتوقف حافلة الكتب بعد ظهر كل أربعاء في ساحة البلدية.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Schreibwerkstatt für Jugendliche',
            question: 'Was machen die Teilnehmer in der Ferien-Schreibwerkstatt?',
            options: {
              a: 'Sie reparieren alte Computer.',
              b: 'Sie schreiben eigene Kurzgeschichten mit einem Autor.',
              c: 'Sie lernen eine neue Fremdsprache.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Jugendkultur',
                text: 'Kreativ in den Herbstferien: Das Medienhaus lädt Jugendliche ab zwölf Jahren zu einer kostenlosen Schreibwerkstatt ein. Gemeinsam mit dem Kinderbuchautor Tim Bergmann entwickeln die Teilnehmer drei Tage lang eigene Kurzgeschichten.',
              },
            ],
            evidenceQuote: 'entwickeln die Teilnehmer drei Tage lang eigene Kurzgeschichten',
            explanationDe: 'In der Werkstatt schreiben die Jugendlichen eigene Kurzgeschichten.',
            explanationAr: 'يكتب المشاركون قصصاً قصيرة خاصة بهم مع كاتب محترف.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Lesecafé im Medienhaus',
            question: 'Was gibt es im neuen Lesecafé im Erdgeschoss?',
            options: {
              a: 'Kaffee, Kuchen und kostenlose Tageszeitungen.',
              b: 'Nur Getränke aus dem Automaten.',
              c: 'Dort darf man weder sprechen noch essen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Kultur-Aktuell',
                text: 'Pause vom Lernen gefällig? Im Erdgeschoss der Stadtbibliothek hat diese Woche ein helles Lesecafé eröffnet. Besucher bekommen dort frischen Kaffee und hausgemachten Kuchen und können dabei kostenlos aktuelle Tageszeitungen lesen.',
              },
            ],
            evidenceQuote: 'bekommen dort frischen Kaffee und hausgemachten Kuchen und können dabei kostenlos aktuelle Tageszeitungen lesen',
            explanationDe: 'Im Lesecafé gibt es Kaffee, Kuchen und kostenlose Tageszeitungen.',
            explanationAr: 'يتوفر في مقهى القراءة قهوة وكعك وصحف يومية مجانية.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden in der Stadtbibliothek. Was leihen ihre Freunde und Familienmitglieder am liebsten aus? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقين في المكتبة العامة حول ما يحب أصدقاؤهما استعارته. طابق كل شخص (11–15) مع الإجابة الصحيحة من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'In der Stadtbibliothek: Wer leiht was am liebsten aus?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Salma', text: 'Hallo Leon! Schau mal, ich habe einen ganzen Stapel Medien für meine Familie und Freunde ausgesucht.' },
          { speaker: 'Leon', text: 'Hallo Salma! Was hast du denn für deinen Bruder Youssef dabei? Liest er immer noch gern Krimis?' },
          { speaker: 'Salma', text: 'Nein, zurzeit interessiert er sich total für fremde Länder – deshalb nehme ich für Youssef zwei neue Reiseführer über Japan mit.' },
          { speaker: 'Leon', text: 'Cool! Und was braucht deine Mutter?' },
          { speaker: 'Salma', text: 'Meine Mutter liebt Backen und Kochen – sie hat mich um moderne Kochbücher mit schnellen Rezepten gebeten.' },
          { speaker: 'Leon', text: 'Typisch! Und was leihst du für unsere Freundin Hannah aus?' },
          { speaker: 'Salma', text: 'Hannah fährt jeden Tag lange mit der Bahn zur Arbeit, darum leihe ich ihr spannende Hörbücher aus. Und für ihren kleinen Sohn Ben habe ich lustige Bilderbücher über Tiere gefunden.' },
          { speaker: 'Leon', text: 'Und für dich selbst? Wieder ein Roman?' },
          { speaker: 'Salma', text: 'Diesmal nicht! Ich lerne gerade Spanisch und nehme mir ein Übungsbuch mit Audio-CD zum Sprachenlernen mit.' },
        ],
        options: [
          { key: 'a', label: 'Reiseführer über fremde Länder' },
          { key: 'b', label: 'Kochbücher mit schnellen Rezepten' },
          { key: 'c', label: 'Spannende Hörbücher für die Bahnfahrt' },
          { key: 'd', label: 'Bilderbücher über Tiere' },
          { key: 'e', label: 'Sprachlernbuch für Spanisch' },
          { key: 'f', label: 'Notenhefte für Klavier' },
          { key: 'g', label: 'Computerspiele für die Konsole' },
          { key: 'h', label: 'Gartenzeitschriften' },
          { key: 'i', label: 'Alte Dokumentarfilme auf DVD' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Youssef',
            correctKey: 'a',
            evidenceQuote: 'deshalb nehme ich für Youssef zwei neue Reiseführer über Japan mit.',
            explanationDe: 'Für Youssef leiht Salma Reiseführer aus.',
            explanationAr: 'تستعير سلمى ليوسف أدلة سياحية عن الدول الأجنبية.',
          },
          {
            number: 12,
            personOrTopic: 'Salmas Mutter',
            correctKey: 'b',
            evidenceQuote: 'sie hat mich um moderne Kochbücher mit schnellen Rezepten gebeten.',
            explanationDe: 'Salmas Mutter möchte moderne Kochbücher.',
            explanationAr: 'طلبت والدة سلمى كتب طبخ بوصفات سريعة.',
          },
          {
            number: 13,
            personOrTopic: 'Hannah',
            correctKey: 'c',
            evidenceQuote: 'darum leihe ich ihr spannende Hörbücher aus.',
            explanationDe: 'Für Hannah leiht sie spannende Hörbücher für die Bahnfahrt aus.',
            explanationAr: 'تستعير لهانا كتباً صوتية مشوقة لرحلتها بالقطار.',
          },
          {
            number: 14,
            personOrTopic: 'Ben',
            correctKey: 'd',
            evidenceQuote: 'für ihren kleinen Sohn Ben habe ich lustige Bilderbücher über Tiere gefunden.',
            explanationDe: 'Ben bekommt Bilderbücher über Tiere.',
            explanationAr: 'يحصل الطفل بن على كتب مصورة عن الحيوانات.',
          },
          {
            number: 15,
            personOrTopic: 'Salma',
            correctKey: 'e',
            evidenceQuote: 'Ich lerne gerade Spanisch und nehme mir ein Übungsbuch mit Audio-CD zum Sprachenlernen mit.',
            explanationDe: 'Salma leiht sich ein Sprachlernbuch für Spanisch aus.',
            explanationAr: 'تستعير سلمى لنفسها كتاباً لتعلم اللغة الإسبانية.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser in der Stadtbibliothek)',
        instructionDe:
          'Sie sind in der Stadtbibliothek und lesen den Stockwerk-Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في المكتبة العامة وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'STADTBIBLIOTHEK & MEDIENHAUS – Wegweiser',
        directoryLocationTag: 'Stadtbibliothek & Medienhaus',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Schließfächer & Garderobe', 'Bücherflohmarkt-Raum', 'Toiletten & Wickelraum'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Anmeldung & Bibliotheksausweise', 'Buchrückgabe & Ausleihtheke', 'Lesecafé & aktuelle Tageszeitungen'],
          },
          {
            levelCode: '1. OG',
            areas: ['Kinder- und Jugendbibliothek', 'Bilderbücher, Comics & Gesellschaftsspiele', 'Vorlese-Ecke'],
          },
          {
            levelCode: '2. OG',
            areas: ['Romane, Krimis & Biografien', 'Fremdsprachen & Deutsch-Lernmaterial (A1–C1)', 'Hörbücher & Filme'],
          },
          {
            levelCode: '3. OG',
            areas: ['Ruhiger Lesesaal & Lernkabinen', 'Computer-Arbeitsplätze, Drucker & Scanner', 'Gruppenräume (Reservierung)'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie sind zum ersten Mal hier und möchten einen neuen Bibliotheksausweis beantragen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Anmeldung & Bibliotheksausweise',
            explanationDe: 'Anmeldung und Bibliotheksausweise befinden sich im Erdgeschoss.',
            explanationAr: 'التسجيل واستخراج بطاقة المكتبة في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie suchen Übungsbücher für Ihre Deutschprüfung A2 und B1.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Fremdsprachen & Deutsch-Lernmaterial (A1–C1)',
            explanationDe: 'Deutsch-Lernmaterial finden Sie im 2. OG.',
            explanationAr: 'تجد مواد تعلم اللغة الألمانية في الطابق الثاني (2. OG).',
          },
          {
            number: 3,
            situation: 'Sie müssen ein Dokument ausdrucken und in Ruhe am Computer lernen.',
            options: {
              a: 'Im 2. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG: Computer-Arbeitsplätze, Drucker & Scanner',
            explanationDe: 'Computer-Arbeitsplätze und Drucker sind im 3. OG.',
            explanationAr: 'أجهزة الكمبيوتر والطابعة وغرفة الدراسة الهادئة في الطابق الثالث (3. OG).',
          },
          {
            number: 4,
            situation: 'Sie haben einen schweren Rucksack dabei und möchten ihn vor dem Lernen einschließen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Schließfächer & Garderobe',
            explanationDe: 'Die Schließfächer befinden sich im Untergeschoss (UG) – nicht im EG oder 1. OG, also c.',
            explanationAr: 'الخزائن المغلقة موجودة في الطابق السفلي (UG) وليس في EG أو 1. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten für Ihre kleine Tochter ein Bilderbuch und ein Brettspiel ausleihen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Bilderbücher, Comics & Gesellschaftsspiele',
            explanationDe: 'Bilderbücher und Gesellschaftsspiele gibt es im 1. OG.',
            explanationAr: 'الكتب المصورة وألعاب الطاولة موجودة في الطابق الأول (1. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Kultur-Anzeiger · Bildung & Alltag',
        articleTitle: 'Bibliotheken der Zukunft: Mehr als nur Bücher ausleihen',
        articleParagraphs: [
          'Früher galt eine Stadtbibliothek vor allem als sehr leiser Raum voller hoher Bücherregale, in dem man kaum flüstern durfte. Heute hat sich das Bild moderner Bibliotheken stark verändert. Sie sind zu offenen Treffpunkten mitten in der Stadt geworden, in denen Menschen jeden Alters kostenlos lernen, arbeiten und neue Medien entdecken können.',
          'Neben klassischen Romanen, Zeitungen und Kinderbüchern bieten viele Häuser mittlerweile eine sogenannte „Bibliothek der Dinge“ an. Dort kann man mit dem ganz normalen Ausweis praktische Alltagsgegenstände wie Nähmaschinen, Musikinstrumente, Werkzeuge oder sogar Brettspiele für zwei Wochen ausleihen. Besonders Familien und Studierende sparen dadurch viel Geld und Platz in kleinen Wohnungen.',
          'Gleichzeitig wächst die Nachfrage nach ruhigen Lernplätzen mit schnellem WLAN. In fast allen größeren Städten öffnen die Bibliotheken deshalb auch am Samstag und bieten regelmäßig kostenlose Sprachcafés an. Dort treffen sich Menschen aus verschiedenen Ländern, um bei einer Tasse Tee gemeinsam Deutsch zu sprechen. Wer einmal da war, kommt meistens jede Woche wieder gern vorbei.',
        ],
        items: [
          {
            number: 6,
            statement: 'Moderne Stadtbibliotheken sind heute offene Treffpunkte für Menschen jeden Alters.',
            correctKey: 'richtig',
            evidenceQuote: 'Sie sind zu offenen Treffpunkten mitten in der Stadt geworden, in denen Menschen jeden Alters kostenlos lernen, arbeiten und neue Medien entdecken können.',
            explanationDe: 'Im Text steht, dass Bibliotheken heute offene Treffpunkte für Menschen jeden Alters sind.',
            explanationAr: 'يذكر النص أن المكتبات الحديثة أصبحت ملتقيات مفتوحة للناس من جميع الأعمار.',
          },
          {
            number: 7,
            statement: 'Für die „Bibliothek der Dinge“ muss man einen speziellen teuren Sonderausweis kaufen.',
            correctKey: 'falsch',
            evidenceQuote: 'Dort kann man mit dem ganz normalen Ausweis praktische Alltagsgegenstände wie Nähmaschinen, Musikinstrumente, Werkzeuge oder sogar Brettspiele für zwei Wochen ausleihen.',
            explanationDe: 'Man benötigt nur den ganz normalen Bibliotheksausweis.',
            explanationAr: 'يكفي استخدام البطاقة العادية للمكتبة دون الحاجة لبطاقة خاصة.',
          },
          {
            number: 8,
            statement: 'In der „Bibliothek der Dinge“ kann man zum Beispiel Werkzeuge oder Musikinstrumente ausleihen.',
            correctKey: 'richtig',
            evidenceQuote: 'praktische Alltagsgegenstände wie Nähmaschinen, Musikinstrumente, Werkzeuge oder sogar Brettspiele für zwei Wochen ausleihen.',
            explanationDe: 'Werkzeuge und Musikinstrumente werden ausdrücklich als Beispiele genannt.',
            explanationAr: 'يذكر النص صراحةً إمكانية استعارة الأدوات والآلات الموسيقية.',
          },
          {
            number: 9,
            statement: 'In größeren Städten sind moderne Bibliotheken am Samstag immer geschlossen.',
            correctKey: 'falsch',
            evidenceQuote: 'In fast allen größeren Städten öffnen die Bibliotheken deshalb auch am Samstag',
            explanationDe: 'In fast allen größeren Städten sind sie auch am Samstag geöffnet.',
            explanationAr: 'تفتح المكتبات في معظم المدن الكبرى أبوابها يوم السبت أيضاً.',
          },
          {
            number: 10,
            statement: 'In kostenlosen Sprachcafés können Besucher gemeinsam Deutsch sprechen.',
            correctKey: 'richtig',
            evidenceQuote: 'bieten regelmäßig kostenlose Sprachcafés an. Dort treffen sich Menschen aus verschiedenen Ländern, um bei einer Tasse Tee gemeinsam Deutsch zu sprechen.',
            explanationDe: 'Besucher treffen sich im Sprachcafé, um gemeinsam Deutsch zu üben.',
            explanationAr: 'يجتمع الزوار في مقاهي اللغة المجانية للتحدث بالألمانية معاً.',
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
            title: 'Buchhandlung „Lesezeichen“',
            body: 'Schulbücher, aktuelle Romane und Wörterbücher. Was nicht vorrätig ist, bestellen wir über Nacht bis zum nächsten Morgen!',
            meta: 'Hauptstraße 24 · Mo–Sa 9–19 Uhr',
          },
          {
            key: 'b',
            title: 'Nachhilfe für Schüler (Klasse 1–10)',
            body: 'Geduldige Einzelnachhilfe in Deutsch, Mathematik und Englisch bei Ihnen zu Hause oder online. Erste Probestunde kostenlos.',
            meta: 'Tel. 0176 4412098',
          },
          {
            key: 'c',
            title: 'Antiquariat „Alte Seiten“',
            body: 'Wir kaufen und verkaufen gut erhaltene gebrauchte Bücher, Lexika und alte Postkarten zu fairen Preisen.',
            meta: 'Marktgasse 7',
          },
          {
            key: 'd',
            title: 'Sprachcafé „Hallo Welt“',
            body: 'Jeden Mittwoch von 17 bis 19 Uhr kostenlos Deutsch sprechen üben in lockerer Atmosphäre. Keine Anmeldung nötig!',
            meta: 'Bürgerhaus Nord · Raum 2',
          },
          {
            key: 'e',
            title: 'Copyshop & Druck-Express',
            body: 'Farbkopien, Bewerbungen ausdrucken, PDFs vom USB-Stick und Abschlussarbeiten binden – schnell und günstig.',
            meta: 'Direkt neben der Uni',
          },
          {
            key: 'f',
            title: 'Schreibwaren & Bürobedarf „Kreativ“',
            body: 'Hefte, Ordner, Füllfederhalter, Schulranzen und Kalender. 15 % Rabatt für Schüler und Studierende mit Ausweis.',
            meta: 'Stadtgalerie EG',
          },
          {
            key: 'g',
            title: 'Laptop-Hilfe für Anfänger',
            body: 'Probleme mit E-Mails, Word oder Drucker? Ich helfe freundlich und verständlich Schritt für Schritt direkt an Ihrem Gerät.',
            meta: '25 € pro Stunde',
          },
          {
            key: 'h',
            title: 'Lesekreis am Abend',
            body: 'Wir lesen jeden Monat gemeinsam einen deutschen Roman und diskutieren bei Tee und Keksen darüber. Neue Mitglieder willkommen!',
            meta: '1. Dienstag im Monat · 19 Uhr',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie möchten ohne Anmeldung und kostenlos in einer netten Gruppe Deutsch sprechen üben.',
            correctKey: 'd',
            evidenceQuote: 'Sprachcafé „Hallo Welt“ · kostenlos Deutsch sprechen üben ... Keine Anmeldung nötig!',
            explanationDe: 'Das Sprachcafé (d) ist kostenlos und ohne Anmeldung zugänglich.',
            explanationAr: 'مقهى اللغة (d) مجاني ولا يحتاج إلى تسجيل مسبق للتدرب على التحدث بالألمانية.',
          },
          {
            number: 12,
            situation: 'Ihr Sohn hat Schwierigkeiten in Mathematik und braucht regelmäßige Nachhilfe zu Hause.',
            correctKey: 'b',
            evidenceQuote: 'Nachhilfe für Schüler · Einzelnachhilfe in Deutsch, Mathematik und Englisch bei Ihnen zu Hause',
            explanationDe: 'Anzeige b bietet Einzelnachhilfe in Mathematik direkt zu Hause.',
            explanationAr: 'الإعلان b يقدم دروساً خصوصية في الرياضيات في المنزل.',
          },
          {
            number: 13,
            situation: 'Sie haben viele alte Bücher im Keller und möchten diese verkaufen.',
            correctKey: 'c',
            evidenceQuote: 'Antiquariat „Alte Seiten“ · Wir kaufen und verkaufen gut erhaltene gebrauchte Bücher',
            explanationDe: 'Das Antiquariat (c) kauft gut erhaltene gebrauchte Bücher an.',
            explanationAr: 'مكتبة الكتب المستعملة (c) تشتري الكتب المستعملة بحالة جيدة.',
          },
          {
            number: 14,
            situation: 'Sie müssen Ihre Bewerbungsunterlagen in Farbe vom USB-Stick ausdrucken lassen.',
            correctKey: 'e',
            evidenceQuote: 'Copyshop & Druck-Express · Farbkopien, Bewerbungen ausdrucken, PDFs vom USB-Stick',
            explanationDe: 'Der Copyshop (e) druckt Bewerbungen vom USB-Stick aus.',
            explanationAr: 'مركز الطباعة (e) يطبع ملفات التقديم بالألوان من ذاكرة USB.',
          },
          {
            number: 15,
            situation: 'Sie suchen ein neues Smartphone mit günstigem Mobilfunkvertrag.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet Smartphones oder Mobilfunkverträge an.',
            explanationDe: 'Keine der acht Anzeigen verkauft Smartphones oder Handyverträge. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لبيع الهواتف الذكية أو عقود الجوال، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Bibliotheksausweis beantragen)',
        instructionDe:
          'Ihr Nachbar Herr Samir Mansour möchte einen Bibliotheksausweis beantragen. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Anmeldeformular.',
        instructionAr:
          'يريد جارك السيد سمير منصور استخراج بطاقة مكتبة. أكمل البيانات الخمس الناقصة (16–20) في استمارة التسجيل.',
        situationText:
          'Herr Samir Mansour wurde am 14.08.1991 geboren und wohnt in der Lindenstraße 27, 50674 Köln. Seine E-Mail-Adresse ist samir.mansour@mail.de. Er möchte den Jahrestarif für Erwachsene wählen und die Gebühr von 18 Euro bar bezahlen.',
        formTitle: 'ANMELDUNG · STADTBIBLIOTHEK KÖLN (BIBLIOTHEKSAUSWEIS)',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Samir Mansour' },
          { label: 'PLZ / Wohnort', value: '50674 Köln' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Geburtsdatum',
            placeholder: 'z. B. 14.08.1991',
            acceptedAnswers: ['14.08.1991', '14.8.1991', '14. August 1991'],
            displayAnswer: '14.08.1991',
            evidenceQuote: 'wurde am 14.08.1991 geboren',
            explanationDe: 'Sein Geburtsdatum ist der 14.08.1991.',
            explanationAr: 'تاريخ ميلاده هو 14.08.1991.',
          },
          {
            number: 17,
            fieldLabel: 'Straße & Hausnummer',
            placeholder: 'z. B. Lindenstraße 27',
            acceptedAnswers: ['Lindenstraße 27', 'Lindenstr. 27', 'Lindenstrasse 27'],
            displayAnswer: 'Lindenstraße 27',
            evidenceQuote: 'wohnt in der Lindenstraße 27',
            explanationDe: 'Die Adresse lautet Lindenstraße 27.',
            explanationAr: 'العنوان هو Lindenstraße 27.',
          },
          {
            number: 18,
            fieldLabel: 'E-Mail-Adresse',
            placeholder: 'z. B. samir.mansour@mail.de',
            acceptedAnswers: ['samir.mansour@mail.de'],
            displayAnswer: 'samir.mansour@mail.de',
            evidenceQuote: 'Seine E-Mail-Adresse ist samir.mansour@mail.de.',
            explanationDe: 'Die E-Mail-Adresse ist samir.mansour@mail.de.',
            explanationAr: 'البريد الإلكتروني هو samir.mansour@mail.de.',
          },
          {
            number: 19,
            fieldLabel: 'Gewählter Tarif',
            placeholder: 'z. B. Jahrestarif',
            acceptedAnswers: ['Jahrestarif', 'Jahrestarif für Erwachsene', 'Erwachsene'],
            displayAnswer: 'Jahrestarif für Erwachsene',
            evidenceQuote: 'Er möchte den Jahrestarif für Erwachsene wählen',
            explanationDe: 'Er wählt den Jahrestarif für Erwachsene.',
            explanationAr: 'اختار الاشتراك السنوي للبالغين (Jahrestarif für Erwachsene).',
          },
          {
            number: 20,
            fieldLabel: 'Zahlungsart',
            placeholder: 'z. B. bar',
            acceptedAnswers: ['bar', 'Barzahlung', 'Bar'],
            displayAnswer: 'bar',
            evidenceQuote: 'die Gebühr von 18 Euro bar bezahlen',
            explanationDe: 'Er möchte die Gebühr bar bezahlen.',
            explanationAr: 'يريد دفع الرسوم نقداً (bar).',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie haben sich letzte Woche von Ihrer Freundin Nadia ein Deutsch-Übungsbuch ausgeliehen, können es aber heute nicht zurückbringen. Schreiben Sie ihr eine kurze E-Mail (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'استعرت الأسبوع الماضي كتاب تمارين ألمانية من صديقتك نادية، لكنك لا تستطيع إعادته اليوم. اكتب لها بريداً قصيراً (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Freundin (Nadia)',
        situationDe:
          'Sie sind heute länger bei der Arbeit und möchten das Buch an einem anderen Tag zurückgeben.',
        situationAr:
          'ستبقى اليوم وقتاً أطول في العمل وتريد إعادة الكتاب في يوم آخر.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Entschuldigen Sie sich und schreiben Sie, warum Sie heute nicht kommen können.', ar: 'اعتذر واذكر سبب عدم قدرتك على الحضور اليوم.' },
          { de: 'Schlagen Sie einen neuen Tag und eine Uhrzeit für die Rückgabe vor.', ar: 'اقترح يوماً ووقتاً جديداً لإعادة الكتاب.' },
          { de: 'Bedanken Sie sich für das Buch.', ar: 'اشكرها على إعارته لك.' },
        ],
        redemittel: [
          { de: 'Liebe Nadia,', ar: 'عزيزتي نادية،' },
          { de: 'es tut mir leid, aber ich muss heute länger arbeiten und schaffe es nicht.', ar: 'أعتذر منك، لكن يجب أن أعمل وقتاً أطول اليوم ولن أتمكن من الحضور.' },
          { de: 'Kann ich dir das Buch am Donnerstag um 17 Uhr vorbeibringen?', ar: 'هل يمكنني إحضار الكتاب لك يوم الخميس الساعة 17؟' },
          { de: 'Vielen Dank nochmal, das Buch war mir eine große Hilfe!', ar: 'شكراً جزيلاً مجدداً، كان الكتاب مفيداً جداً لي!' },
          { de: 'Liebe Grüße', ar: 'أطيب التحيات' },
        ],
        modelSolutionDe:
          'Liebe Nadia,\nes tut mir sehr leid, aber ich muss heute leider länger arbeiten und kann nicht kommen. Kann ich dir dein Deutschbuch am Donnerstag um 17 Uhr vorbeibringen? Vielen Dank nochmal, das Buch hat mir wirklich sehr geholfen!\nLiebe Grüße\nAmira',
        modelSolutionAr:
          'عزيزتي نادية،\nأعتذر بشدة، لكنني مضطرة للعمل وقتاً أطول اليوم للأسف ولا أستطيع الحضور. هل يمكنني إحضار كتاب الألمانية لك يوم الخميس الساعة 17؟ شكراً جزيلاً مجدداً، لقد ساعدني الكتاب كثيراً حقاً!\nأطيب التحيات\nأميرة',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Samir Mansour.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 35 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Tunesien.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit zwei Jahren in Köln.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Französisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Elektriker von Beruf.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich lese gern Sachbücher und spiele Schach.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Nachnamen oder Ihre Straße buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم عائلتك أو اسم الشارع؟',
          exampleWord: 'Lindenstraße',
          sampleAnswerDe: 'L – I – N – D – E – N – S – T – R – A – ẞ – E.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Bibliotheksnummer oder Postleitzahl?',
          promptAr: 'ما هو رقم بطاقة المكتبة أو الرمز البريدي الخاص بك؟',
          exampleValue: '50674 · Ausweis-Nr. 4829',
          sampleAnswerDe: 'Meine Postleitzahl ist fünf-null-sechs-sieben-vier.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Lesen & Medien sowie Lernen & Sprachen. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي القراءة والوسائط والتعلم واللغات، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Lesen & Medien',
          themeTitleAr: 'الموضوع A: القراءة والوسائط',
          cards: [
            { word: 'Zeitung', wordAr: 'الجريدة / الصحيفة', sampleQuestionDe: 'Liest du jeden Tag Nachrichten oder Zeitung?', sampleAnswerDe: 'Ja, morgens beim Kaffee lese ich die Nachrichten auf meinem Handy.' },
            { word: 'Hörbuch', wordAr: 'الكتاب الصوتي', sampleQuestionDe: 'Hörst du gern Hörbücher oder Podcasts?', sampleAnswerDe: 'Ja, beim Spazierengehen oder im Bus höre ich oft deutsche Podcasts.' },
            { word: 'Lieblingsbuch', wordAr: 'الكتاب المفضل', sampleQuestionDe: 'Was für Bücher liest du am liebsten?', sampleAnswerDe: 'Ich lese sehr gern spannende Krimis und interessante Biografien.' },
            { word: 'Internet', wordAr: 'الإنترنت', sampleQuestionDe: 'Wofür nutzt du das Internet am häufigsten?', sampleAnswerDe: 'Ich nutze es vor allem zum Deutschlernen, für E-Mails und für Rezepte.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Lernen & Sprachen',
          themeTitleAr: 'الموضوع B: التعلم واللغات',
          cards: [
            { word: 'Deutschkurs', wordAr: 'دورة اللغة الألمانية', sampleQuestionDe: 'Wann gehst du in deinen Deutschkurs?', sampleAnswerDe: 'Ich habe dreimal pro Woche am Abend Unterricht.' },
            { word: 'Vokabeln', wordAr: 'المفردات', sampleQuestionDe: 'Wie lernst du neue deutsche Wörter am besten?', sampleAnswerDe: 'Ich schreibe neue Wörter mit einem Beispielsatz in mein Heft.' },
            { word: 'Prüfung', wordAr: 'الامتحان', sampleQuestionDe: 'Wann möchtest du die nächste Deutschprüfung machen?', sampleAnswerDe: 'Ich möchte nächsten Monat die telc A2 Prüfung ablegen.' },
            { word: 'Wörterbuch', wordAr: 'القاموس', sampleQuestionDe: 'Benutzt du ein Buch-Wörterbuch oder eine App?', sampleAnswerDe: 'Meistens benutze ich eine App auf dem Smartphone, das geht schneller.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten zusammen mit Ihrem Partner / Ihrer Partnerin am Samstag in der Stadtbibliothek für die A2-Prüfung lernen und danach Kaffee trinken. Finden Sie eine gemeinsame Zeit.',
        instructionAr:
          'تريد الدراسة مع شريكك يوم السبت في المكتبة العامة لامتحان A2 ثم شرب القهوة بعد ذلك. ابحثا عن وقت مشترك.',
        taskTitleDe: 'Lernnachmittag in der Bibliothek planen (Samstag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Samstag, einigen Sie sich auf eine Uhrzeit (mindestens 2 Stunden) und besprechen Sie, welche Bücher Sie mitbringen.',
        scenarioAr:
          'قارنا جدولي يوم السبت، واتفقا على موعد (ساعتين على الأقل) والكتب التي ستحضرانها.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Samstag', time: '09:00 – 12:00', activity: 'Wocheneinkauf & Haushalt', busy: true },
          { day: 'Samstag', time: '12:30 – 14:00', activity: 'Mittagessen mit Familie', busy: true },
          { day: 'Samstag', time: '14:30 – 18:00', activity: 'Frei', busy: false },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Samstag', time: '10:00 – 13:30', activity: 'Fußballtraining', busy: true },
          { day: 'Samstag', time: '14:30 – 17:30', activity: 'Frei', busy: false },
          { day: 'Samstag', time: '18:30 – 21:00', activity: 'Geburtstag bei Freunden', busy: true },
        ],
        redemittel: [
          { de: 'Wann hast du am Samstag Zeit zum Lernen?', ar: 'متى لديك وقت للدراسة يوم السبت؟' },
          { de: 'Vormittags habe ich leider keine Zeit, aber ab 14:30 Uhr bin ich frei.', ar: 'ليس لدي وقت قبل الظهر للأسف، لكنني متفرغ بدءاً من الساعة 14:30.' },
          { de: 'Super! Wollen wir uns um 14:30 Uhr vor der Stadtbibliothek treffen?', ar: 'رائع! هل نلتقي الساعة 14:30 أمام المكتبة العامة؟' },
          { de: 'Ich bringe das A2-Übungsbuch und Karteikarten mit.', ar: 'سأحضر كتاب تمارين A2 وبطاقات المراجعة معي.' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann können wir am Samstag zusammen in der Stadtbibliothek lernen?' },
          { speaker: 'B', text: 'Am Vormittag habe ich bis 13:30 Uhr Fußballtraining. Wie sieht es bei dir am Nachmittag aus?' },
          { speaker: 'A', text: 'Ab 14:30 Uhr habe ich frei! Passt dir 14:30 Uhr bis 17:00 Uhr?' },
          { speaker: 'B', text: 'Perfekt! Danach können wir noch kurz im Lesecafé einen Kaffee trinken. Was sollen wir mitbringen?' },
          { speaker: 'A', text: 'Ich bringe die A2-Modellprüfungen mit und du bringst deine Notizen für Sprechen mit. Abgemacht!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * SET 12 · MÖBELHAUS & WOHNWELT
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-12',
    setNumber: 12,
    code: 'A2-SET-12',
    titleDe: 'Modellprüfung Set 12 · Möbelhaus & Wohnwelt',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Wohnen, Umzug & Wohnung einrichten',
    themeAr: 'متجر الأثاث، الانتقال وتأثيث المنزل',
    wegweiserTheme: 'Möbelhaus & Wohnwelt',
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
          'Sie hören fünf Telefonansagen rund um Möbel, Lieferung und Umzug. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول الأثاث والتوصيل والانتقال. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Möbel-Lieferservice',
            noteHeader: 'Telefonnotiz · Sofa-Lieferung',
            notePrefix: 'Lieferung erfolgt am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Mittwoch',
            acceptedAnswers: ['Mittwoch', 'am Mittwoch'],
            displayAnswer: 'Mittwoch',
            transcript: [
              {
                speaker: 'Wohnwelt Logistik',
                text: 'Guten Tag Frau El-Amin, hier ist der Lieferservice von Wohnwelt. Ihr bestelltes Ecksofa ist jetzt in unserem Lager eingetroffen. Unsere Fahrer liefern es am Mittwoch zwischen 9 und 12 Uhr direkt bis in Ihr Wohnzimmer.',
              },
            ],
            evidenceQuote: 'Unsere Fahrer liefern es am Mittwoch zwischen 9 und 12 Uhr',
            explanationDe: 'Das Sofa wird am Mittwoch geliefert.',
            explanationAr: 'سيتم توصيل الأريكة يوم الأربعاء (Mittwoch).',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Transporter-Verleih',
            noteHeader: 'Telefonnotiz · Umzugswagen mieten',
            notePrefix: 'Tagespreis inklusive Versicherung:',
            fieldLabel: 'Preis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 49',
            acceptedAnswers: ['49', '49 Euro', '49 €', '49,00'],
            displayAnswer: '49',
            transcript: [
              {
                speaker: 'Mobil-Transporter',
                text: 'Willkommen beim Transporter-Verleih am Möbelhaus. Für Ihren Umzug am Samstag ist der mittelgroße Lieferwagen reserviert. Der Tagespreis inklusive Versicherung beträgt 49 Euro. Bitte bringen Sie Ihren Führerschein mit.',
              },
            ],
            evidenceQuote: 'Der Tagespreis inklusive Versicherung beträgt 49 Euro.',
            explanationDe: 'Der Transporter kostet 49 Euro pro Tag.',
            explanationAr: 'تبلغ تكلفة استئجار شاحنة النقل 49 يورو في اليوم.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Küchen-Montage',
            noteHeader: 'Telefonnotiz · Handwerkertermin',
            notePrefix: 'Die Monteure kommen um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 08:30',
            acceptedAnswers: ['08:30', '8:30', '8.30', '08:30 Uhr', 'halb neun'],
            displayAnswer: '08:30',
            transcript: [
              {
                speaker: 'Küchenstudio Nord',
                text: 'Guten Tag Herr Bakir, wir rufen wegen Ihrer neuen Einbauküche an. Unser Montage-Team kommt morgen früh um 08:30 Uhr zu Ihnen. Bitte sorgen Sie dafür, dass der Küchenraum komplett leer ist.',
              },
            ],
            evidenceQuote: 'Unser Montage-Team kommt morgen früh um 08:30 Uhr zu Ihnen.',
            explanationDe: 'Die Küchenmonteure kommen um 08:30 Uhr.',
            explanationAr: 'يصل فريق تركيب المطبخ في الساعة 08:30 صباحاً.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Abhol-Lager',
            noteHeader: 'Telefonnotiz · Bestellter Teppich',
            notePrefix: 'Abholung an Rampe',
            fieldLabel: 'Nummer',
            placeholder: 'z. B. 6',
            acceptedAnswers: ['6', 'Nummer 6', 'Rampe 6'],
            displayAnswer: '6',
            transcript: [
              {
                speaker: 'Wohnwelt Warenausgabe',
                text: 'Hallo, Ihr bestellter Wohnzimmerteppich liegt ab sofort zur Abholung bereit. Bitte fahren Sie mit dem Auto direkt auf die Rückseite des Möbelhauses zu Rampe 6 und zeigen Sie dort Ihren Kassenbon.',
              },
            ],
            evidenceQuote: 'auf die Rückseite des Möbelhauses zu Rampe 6',
            explanationDe: 'Der Teppich wird an Rampe 6 abgeholt.',
            explanationAr: 'يتم استلام السجادة من البوابة رقم 6 (Rampe 6).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Wohnberatung',
            noteHeader: 'Telefonnotiz · Ansprechpartner',
            notePrefix: 'Ihr Wohnberater heißt Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Sommer',
            acceptedAnswers: ['Sommer', 'Herr Sommer'],
            displayAnswer: 'Sommer',
            transcript: [
              {
                speaker: 'Wohnwelt Planungsstudio',
                text: 'Guten Tag, vielen Dank für Ihre Terminanfrage für unsere kostenlose Schlafzimmer-Planung am Freitagnachmittag. Ihr persönlicher Berater ist Herr Sommer, S-O-M-M-E-R. Bitte bringen Sie die Maße Ihres Zimmers mit.',
              },
            ],
            evidenceQuote: 'Ihr persönlicher Berater ist Herr Sommer, S-O-M-M-E-R.',
            explanationDe: 'Der Wohnberater heißt Herr Sommer.',
            explanationAr: 'اسم مستشار التأثيث هو السيد Sommer.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Wohnen und Möbel. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول السكن والأثاث. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Wochenend-Aktion im Möbelhaus',
            question: 'Worauf gibt es an diesem Wochenende 20 Prozent Rabatt?',
            options: {
              a: 'Auf alle Gartenmöbel und Balkonstühle.',
              b: 'Auf Lampen und Vorhänge.',
              c: 'Nur auf Kinderbetten.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Werbespot',
                text: 'Machen Sie Ihr Zuhause noch gemütlicher! Am Freitag und Samstag erhalten Sie bei Wohnwelt zwanzig Prozent Rabatt auf alle Lampen und Vorhänge. Außerdem gibt es im Restaurant kostenlos einen Kaffee zu jedem Frühstück.',
              },
            ],
            evidenceQuote: 'zwanzig Prozent Rabatt auf alle Lampen und Vorhänge',
            explanationDe: 'Es gibt 20 % Rabatt auf alle Lampen und Vorhänge.',
            explanationAr: 'هناك خصم بنسبة 20% على جميع المصابيح والستائر.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Umzugstipp im Radio',
            question: 'Was sollte man laut Experten beim Umzug zwei Wochen vorher erledigen?',
            options: {
              a: 'Die neue Wohnung neu streichen.',
              b: 'Die neue Adresse bei der Post melden.',
              c: 'Alle alten Möbel wegwerfen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Alltagsratgeber',
                text: 'Stressfrei umziehen: Damit wichtige Briefe nach dem Umzug nicht verloren gehen, empfehlen Experten, spätestens zwei Wochen vor dem Umzugstag die neue Adresse bei der Post zu melden und einen Nachsendeauftrag einzurichten.',
              },
            ],
            evidenceQuote: 'spätestens zwei Wochen vor dem Umzugstag die neue Adresse bei der Post zu melden',
            explanationDe: 'Zwei Wochen vor dem Umzug sollte man die neue Adresse bei der Post melden.',
            explanationAr: 'ينصح الخبراء بإبلاغ البريد بالعنوان الجديد قبل أسبوعين من الانتقال.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Möbel-Repair-Café',
            question: 'Was kostet die Hilfe im Möbel-Repair-Café am Samstag?',
            options: {
              a: 'Die Hilfe ist kostenlos, Spenden sind freiwillig.',
              b: 'Jede Reparatur kostet pauschal 40 Euro.',
              c: 'Nur Vereinsmitglieder dürfen kommen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Stadtmagazin',
                text: 'Stuhl wackelt oder Schranktür klemmt? Diesen Samstag öffnet wieder das Möbel-Repair-Café im Werkstatthaus. Ehrenamtliche Tischler helfen Ihnen kostenlos bei kleinen Reparaturen – über eine kleine freiwillige Spende für Kaffee freuen sich alle.',
              },
            ],
            evidenceQuote: 'Ehrenamtliche Tischler helfen Ihnen kostenlos bei kleinen Reparaturen – über eine kleine freiwillige Spende',
            explanationDe: 'Die Reparaturhilfe ist kostenlos, Spenden sind freiwillig.',
            explanationAr: 'المساعدة في الإصلاح مجانية والتبرعات اختيارية.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Kinderbetreuung im Möbelhaus',
            question: 'Für welche Kinder ist das kostenlose Spieleland im Möbelhaus gedacht?',
            options: {
              a: 'Für Babys unter einem Jahr.',
              b: 'Für Kinder zwischen drei und zehn Jahren.',
              c: 'Für Jugendliche ab zwölf Jahren.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Familienservice',
                text: 'Entspannt Möbel aussuchen, während die Kleinen spielen: Im bunten Spieleland im Erdgeschoss betreuen geschulte Erzieherinnen Ihre Kinder zwischen drei und zehn Jahren bis zu zwei Stunden völlig kostenlos.',
              },
            ],
            evidenceQuote: 'betreuen geschulte Erzieherinnen Ihre Kinder zwischen drei und zehn Jahren',
            explanationDe: 'Das Spieleland ist für Kinder von drei bis zehn Jahren.',
            explanationAr: 'منطقة الألعاب المجانية مخصصة للأطفال بين عمر 3 و10 سنوات.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Sperrmüll-Abholung',
            question: 'Wie meldet man in der Stadt eine kostenlose Sperrmüll-Abholung an?',
            options: {
              a: 'Einfach die Möbel ohne Anmeldung auf die Straße stellen.',
              b: 'Online auf der Website der Stadtreinigung oder per Telefon.',
              c: 'Nur persönlich im Rathaus.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Bürgerinfo',
                text: 'Wohin mit dem alten Schrank? Zweimal pro Jahr holt die Stadtreinigung Ihren Sperrmüll gratis ab. Einen Abholtermin vereinbaren Sie ganz bequem online auf der Website der Stadtreinigung oder kurz per Telefon.',
              },
            ],
            evidenceQuote: 'ganz bequem online auf der Website der Stadtreinigung oder kurz per Telefon',
            explanationDe: 'Man meldet Sperrmüll online oder telefonisch an.',
            explanationAr: 'يمكن حجز موعد لنقل الأثاث القديم عبر الإنترنت أو الهاتف.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Nachbarn über die Einkäufe ihrer Freunde im Möbelhaus. Was kauft welche Person? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين جارين حول مشتريات أصدقائهما من متجر الأثاث. طابق كل شخص (11–15) مع الغرض الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Im Möbelhaus: Wer kauft was für seine Wohnung?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Nadine', text: 'Hallo Karim! Bist du heute auch im Möbelhaus? Was suchst du denn?' },
          { speaker: 'Karim', text: 'Hallo Nadine! Ich arbeite jetzt oft im Homeoffice, deshalb kaufe ich heute einen großen Schreibtisch für mein Arbeitszimmer.' },
          { speaker: 'Nadine', text: 'Sehr praktisch! Ich bin mit meiner Schwester Layla hier – sie zieht in ihre erste Wohnung und sucht einen großen Kleiderschrank mit Spiegel.' },
          { speaker: 'Karim', text: 'Und kaufst du dir selbst auch etwas?' },
          { speaker: 'Nadine', text: 'Ja, für meinen kleinen Balkon möchte ich zwei gemütliche Klappstühle und einen kleinen Tisch mitnehmen.' },
          { speaker: 'Karim', text: 'Toll! Ich habe vorhin auch unseren Nachbarn Herrn Scholz in der Küchenabteilung gesehen. Er wollte neue Bratpfannen und Kochtöpfe kaufen.' },
          { speaker: 'Nadine', text: 'Und seine Frau? Frau Scholz war eben bei den Lampen!' },
          { speaker: 'Karim', text: 'Genau, sie sucht eine helle Stehlampe für ihre Leseecke im Wohnzimmer.' },
        ],
        options: [
          { key: 'a', label: 'Einen großen Schreibtisch fürs Homeoffice' },
          { key: 'b', label: 'Einen Kleiderschrank mit Spiegel' },
          { key: 'c', label: 'Klappstühle und einen Tisch für den Balkon' },
          { key: 'd', label: 'Neue Bratpfannen und Kochtöpfe' },
          { key: 'e', label: 'Eine helle Stehlampe für die Leseecke' },
          { key: 'f', label: 'Ein Etagenbett für das Kinderzimmer' },
          { key: 'g', label: 'Einen Badezimmerschrank' },
          { key: 'h', label: 'Einen grünen Vorhang' },
          { key: 'i', label: 'Einen Schuhschrank für den Flur' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Karim',
            correctKey: 'a',
            evidenceQuote: 'deshalb kaufe ich heute einen großen Schreibtisch für mein Arbeitszimmer.',
            explanationDe: 'Karim kauft einen großen Schreibtisch fürs Homeoffice.',
            explanationAr: 'يشتري كريم مكتباً كبيراً للعمل من المنزل.',
          },
          {
            number: 12,
            personOrTopic: 'Layla',
            correctKey: 'b',
            evidenceQuote: 'sie zieht in ihre erste Wohnung und sucht einen großen Kleiderschrank mit Spiegel.',
            explanationDe: 'Layla sucht einen Kleiderschrank mit Spiegel.',
            explanationAr: 'تبحث ليلى عن خزانة ملابس كبيرة مع مرآة.',
          },
          {
            number: 13,
            personOrTopic: 'Nadine',
            correctKey: 'c',
            evidenceQuote: 'für meinen kleinen Balkon möchte ich zwei gemütliche Klappstühle und einen kleinen Tisch mitnehmen.',
            explanationDe: 'Nadine kauft Balkonmöbel (Klappstühle und Tisch).',
            explanationAr: 'تشتري نادين كراسي قابلة للطي وطاولة صغيرة للشرفة.',
          },
          {
            number: 14,
            personOrTopic: 'Herr Scholz',
            correctKey: 'd',
            evidenceQuote: 'Er wollte neue Bratpfannen und Kochtöpfe kaufen.',
            explanationDe: 'Herr Scholz kauft neue Pfannen und Kochtöpfe.',
            explanationAr: 'يشتري السيد شولتس مقالي وقدور طبخ جديدة.',
          },
          {
            number: 15,
            personOrTopic: 'Frau Scholz',
            correctKey: 'e',
            evidenceQuote: 'sie sucht eine helle Stehlampe für ihre Leseecke im Wohnzimmer.',
            explanationDe: 'Frau Scholz kauft eine Stehlampe für die Leseecke.',
            explanationAr: 'تبحث السيدة شولتس عن مصباح أرضي ساطع لركن القراءة.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Möbelhaus & Wohnwelt)',
        instructionDe:
          'Sie sind im Möbelhaus „Wohnwelt“ und lesen den Stockwerk-Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في متجر الأثاث وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'MÖBELHAUS WOHNWELT – Wegweiser',
        directoryLocationTag: 'Möbelhaus & Wohnwelt',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Selbstbedienungs-Lager (Pakete abholen)', 'Kassen & Umtausch-Service', 'Transporter-Verleih & Rampe 1–8'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Küche, Geschirr, Töpfe & Besteck', 'Lampen, Teppiche & Vorhänge', 'Spieleland für Kinder & Information'],
          },
          {
            levelCode: '1. OG',
            areas: ['Wohnzimmer: Sofas, Sessel & Regale', 'Esszimmer: Tische & Stühle', 'Wohnberatung & Stoffmuster'],
          },
          {
            levelCode: '2. OG',
            areas: ['Schlafzimmer: Betten, Matratzen & Kleiderschränke', 'Kinder- und Jugendzimmer', 'Badezimmer-Möbel & Handtücher'],
          },
          {
            levelCode: '3. OG',
            areas: ['Büro & Homeoffice (Schreibtische & Bürostühle)', 'Garten- und Balkonmöbel', 'Möbelhaus-Restaurant & Café'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten eine neue Deckenlampe und einen weichen Teppich für Ihr Wohnzimmer kaufen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Lampen, Teppiche & Vorhänge',
            explanationDe: 'Lampen und Teppiche finden Sie im Erdgeschoss.',
            explanationAr: 'المصابيح والسجاد موجودة في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie suchen eine neue Matratze und einen großen Kleiderschrank.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Schlafzimmer: Betten, Matratzen & Kleiderschränke',
            explanationDe: 'Matratzen und Kleiderschränke befinden sich im 2. OG.',
            explanationAr: 'المراتب وخزائن الملابس في الطابق الثاني (2. OG).',
          },
          {
            number: 3,
            situation: 'Sie brauchen einen ergonomischen Bürostuhl für Ihr Arbeitszimmer zu Hause.',
            options: {
              a: 'Im 2. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG: Büro & Homeoffice (Schreibtische & Bürostühle)',
            explanationDe: 'Schreibtische und Bürostühle sind im 3. OG.',
            explanationAr: 'المكاتب وكراسي المكتب في الطابق الثالث (3. OG).',
          },
          {
            number: 4,
            situation: 'Sie haben einen falschen Artikel gekauft und möchten ihn am Umtausch-Service zurückgeben.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Kassen & Umtausch-Service',
            explanationDe: 'Der Umtausch-Service liegt im Untergeschoss (UG) – nicht im EG oder 1. OG, also c.',
            explanationAr: 'خدمة الاستبدال والإرجاع في الطابق السفلي (UG) وليس في EG أو 1. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten verschiedene Sofas ausprobieren und sich von der Wohnberatung Tipps holen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Wohnzimmer: Sofas, Sessel & Regale ... Wohnberatung & Stoffmuster',
            explanationDe: 'Sofas und Wohnberatung befinden sich im 1. OG.',
            explanationAr: 'الأرائك واستشارة التأثيث موجودة في الطابق الأول (1. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Wohnen & Leben · Nachhaltiger Alltag',
        articleTitle: 'Gebrauchte Möbel liegen im Trend: Schön wohnen und Geld sparen',
        articleParagraphs: [
          'Wer in eine neue Wohnung zieht, muss nicht alle Möbel teuer und fabrikneu kaufen. In vielen deutschen Städten entdecken vor allem junge Familien und Studierende gebrauchte Möbel für sich. Über lokale Kleinanzeigen, auf Flohmärkten oder in Sozialkaufhäusern findet man oft sehr stabile Holztische, Regale und Stühle zu einem kleinen Teil des Neupreises.',
          'Ein großer Vorteil gebrauchter Möbel ist nicht nur der günstige Preis, sondern auch der Schutz der Umwelt. Denn jeder Schrank, der weiterbenutzt wird, spart wertvolles Holz und Energie bei der Herstellung. Viele Käufer haben außerdem Spaß daran, alte Stücke kreativ zu verändern: Mit etwas neuer Farbe oder modernen Griffen sieht eine alte Kommode schnell wieder wie ein echtes Designerstück aus.',
          'Trotzdem empfehlen Wohnexperten, vor dem Kauf genau hinzuschauen. Man sollte Schubladen und Türen kurz testen und das Möbelstück zu Hause vorher genau ausmessen, damit es wirklich durch die Wohnungstür und in den Raum passt. Außerdem lohnt es sich, für den Transport rechtzeitig Freunde oder einen kleinen Transporter zu organisieren.',
        ],
        items: [
          {
            number: 6,
            statement: 'Gebrauchte Holztische und Stühle sind oft viel günstiger als fabrikneue Möbel.',
            correctKey: 'richtig',
            evidenceQuote: 'findet man oft sehr stabile Holztische, Regale und Stühle zu einem kleinen Teil des Neupreises.',
            explanationDe: 'Gebrauchte Möbel kosten oft nur einen kleinen Teil des Neupreises.',
            explanationAr: 'غالباً ما تكون الطاولات والكراسي المستعملة بجزء صغير من سعر الجديد.',
          },
          {
            number: 7,
            statement: 'Der Kauf von gebrauchten Möbeln hilft auch dabei, die Umwelt zu schützen.',
            correctKey: 'richtig',
            evidenceQuote: 'Ein großer Vorteil gebrauchter Möbel ist nicht nur der günstige Preis, sondern auch der Schutz der Umwelt.',
            explanationDe: 'Weiterbenutzte Möbel sparen Holz und Energie und schützen so die Umwelt.',
            explanationAr: 'شراء الأثاث المستعمل يوفر الخشب والطاقة ويحمي البيئة.',
          },
          {
            number: 8,
            statement: 'Alte Kommoden darf man niemals streichen oder mit neuen Griffen verändern.',
            correctKey: 'falsch',
            evidenceQuote: 'Mit etwas neuer Farbe oder modernen Griffen sieht eine alte Kommode schnell wieder wie ein echtes Designerstück aus.',
            explanationDe: 'Viele Menschen streichen alte Kommoden gern neu oder wechseln die Griffe.',
            explanationAr: 'على العكس، يستمتع الكثيرون بدهن الخزائن القديمة وتغيير مقابضها لتبدو حديثة.',
          },
          {
            number: 9,
            statement: 'Wohnexperten raten dazu, gebrauchte Möbel blind ohne Ausmessen zu kaufen.',
            correctKey: 'falsch',
            evidenceQuote: 'Man sollte Schubladen und Türen kurz testen und das Möbelstück zu Hause vorher genau ausmessen',
            explanationDe: 'Man sollte vorher genau messen und Türen sowie Schubladen testen.',
            explanationAr: 'ينصح الخبراء بقياس الأثاث بدقة وفحص الأدراج والأبواب قبل الشراء.',
          },
          {
            number: 10,
            statement: 'Gebrauchte Möbel findet man unter anderem in Sozialkaufhäusern oder auf Flohmärkten.',
            correctKey: 'richtig',
            evidenceQuote: 'Über lokale Kleinanzeigen, auf Flohmärkten oder in Sozialkaufhäusern findet man oft sehr stabile Holztische',
            explanationDe: 'Flohmärkte, Kleinanzeigen und Sozialkaufhäuser werden als Fundorte genannt.',
            explanationAr: 'يمكن العثور على الأثاث المستعمل في أسواق المستعمل والمتاجر الاجتماعية والإعلانات المحلية.',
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
            title: 'Umzugsfirma „Fix & Sicher“',
            body: 'Komplett-Umzüge innerhalb der Stadt und deutschlandweit. Wir stellen kostenlose Umzugskartons und bauen Ihre Möbel auf.',
            meta: 'Kostenlose Besichtigung · Tel. 030 778120',
          },
          {
            key: 'b',
            title: 'Malermeister Weber',
            body: 'Sie ziehen aus und müssen die Wohnung weiß streichen? Schnell, sauber und zuverlässig zum Festpreis pro Quadratmeter.',
            meta: 'Kurzfristige Termine frei',
          },
          {
            key: 'c',
            title: 'Sozialkaufhaus „Fundgrube“',
            body: 'Günstige Secondhand-Möbel, Waschmaschinen und Geschirr für alle! Kostenlose Abholung Ihrer alten Möbel nach Termin.',
            meta: 'Industriestraße 19 · Mo–Fr 10–18 Uhr',
          },
          {
            key: 'd',
            title: 'Schlüsseldienst 24h',
            body: 'Tür zugefallen oder Ersatzschlüssel nötig? Schnelle Hilfe ohne Schäden rund um die Uhr. Transparente Preise.',
            meta: 'Notruf: 0800 554422',
          },
          {
            key: 'e',
            title: 'Möbel-Aufbau-Service „Hand in Hand“',
            body: 'Sie haben neue Schränke oder Betten gekauft und keine Zeit für die Montage? Zwei erfahrene Handwerker bauen alles zügig auf.',
            meta: 'Ab 39 € pro Stunde',
          },
          {
            key: 'f',
            title: 'Zimmerpflanzen-Oase',
            body: 'Pflegeleichte Zimmerpflanzen, Balkonblumen und schöne Übertöpfe. Beratung für helle und schattige Wohnungen.',
            meta: 'Blumenmarkt 4',
          },
          {
            key: 'g',
            title: 'Lagerboxen „PlatzPlus“',
            body: 'Zu wenig Platz im Keller? Mieten Sie trockene, sichere Lagerboxen ab 2 m² monatlich kündbar. Zugang täglich 6–22 Uhr.',
            meta: 'Ab 29 € im Monat',
          },
          {
            key: 'h',
            title: 'Teppich-Reinigung Glanz',
            body: 'Professionelle Wäsche für Woll- und Wohnzimmerteppiche. Inklusive Abhol- und Bringservice innerhalb von 5 Tagen.',
            meta: 'Bestellung telefonisch',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie müssen vor der Wohnungsübergabe alle Wände Ihrer alten Wohnung weiß streichen lassen.',
            correctKey: 'b',
            evidenceQuote: 'Malermeister Weber · müssen die Wohnung weiß streichen? Schnell, sauber und zuverlässig',
            explanationDe: 'Malermeister Weber (b) streicht Wohnungen beim Auszug weiß.',
            explanationAr: 'الدهان فيبر (b) يطلي الشقق باللون الأبيض قبل تسليمها.',
          },
          {
            number: 12,
            situation: 'Sie haben drei neue Kleiderschränke gekauft und suchen Handwerker, die sie für Sie aufbauen.',
            correctKey: 'e',
            evidenceQuote: 'Möbel-Aufbau-Service „Hand in Hand“ · bauen alles zügig auf.',
            explanationDe: 'Der Möbel-Aufbau-Service (e) montiert neue Schränke und Betten.',
            explanationAr: 'خدمة تركيب الأثاث (e) تقوم بتركيب الخزائن والأسرة الجديدة بسرعة.',
          },
          {
            number: 13,
            situation: 'Sie gehen für sechs Monate ins Ausland und suchen einen trockenen Raum für Ihre Möbelkisten.',
            correctKey: 'g',
            evidenceQuote: 'Lagerboxen „PlatzPlus“ · Mieten Sie trockene, sichere Lagerboxen ... monatlich kündbar.',
            explanationDe: 'Bei PlatzPlus (g) kann man trockene Lagerboxen monatlich mieten.',
            explanationAr: 'توفر شركة PlatzPlus (g) صناديق تخزين جافة وآمنة للإيجار الشهري.',
          },
          {
            number: 14,
            situation: 'Ihr Wohnzimmerteppich hat Flecken und soll abgeholt und professionell gewaschen werden.',
            correctKey: 'h',
            evidenceQuote: 'Teppich-Reinigung Glanz · Professionelle Wäsche ... Inklusive Abhol- und Bringservice',
            explanationDe: 'Die Teppich-Reinigung (h) holt Teppiche ab und reinigt sie professionell.',
            explanationAr: 'شركة تنظيف السجاد (h) تستلم السجاد وتغسله باحترافية وتعيده.',
          },
          {
            number: 15,
            situation: 'Sie suchen eine günstige 3-Zimmer-Wohnung zur Miete im Stadtzentrum.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet eine Mietwohnung an.',
            explanationDe: 'Keine der acht Anzeigen vermietet Wohnungen. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لشقة للإيجار، لذلك الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Möbel-Lieferauftrag ausfüllen)',
        instructionDe:
          'Ihre Kollegin Frau Yasmin Haddad hat einen Esstisch gekauft und möchte ihn nach Hause liefern lassen. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'اشترت زميلتك السيدة ياسمين حداد طاولة طعام وتريد توصيلها للمنزل. أكمل البيانات الخمس الناقصة (16–20) في استمارة التوصيل.',
        situationText:
          'Frau Yasmin Haddad hat den Esstisch „Skandia“ (Artikelnummer 44820) gekauft. Er soll am Freitagvormittag an ihre Adresse Parkallee 15, 22083 Hamburg, im 3. Stock geliefert werden. Es gibt keinen Aufzug. Ihre Handynummer für den Fahrer lautet 0152 8831904.',
        formTitle: 'LIEFERAUFTRAG · MÖBELHAUS WOHNWELT HAMBURG',
        staticFields: [
          { label: 'Kundin', value: 'Yasmin Haddad' },
          { label: 'PLZ / Stadt', value: '22083 Hamburg' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Artikelnummer',
            placeholder: 'z. B. 44820',
            acceptedAnswers: ['44820', 'Nr. 44820'],
            displayAnswer: '44820',
            evidenceQuote: 'Esstisch „Skandia“ (Artikelnummer 44820)',
            explanationDe: 'Die Artikelnummer lautet 44820.',
            explanationAr: 'رقم الصنف هو 44820.',
          },
          {
            number: 17,
            fieldLabel: 'Lieferadresse (Straße & Nr.)',
            placeholder: 'z. B. Parkallee 15',
            acceptedAnswers: ['Parkallee 15'],
            displayAnswer: 'Parkallee 15',
            evidenceQuote: 'an ihre Adresse Parkallee 15',
            explanationDe: 'Die Lieferadresse ist Parkallee 15.',
            explanationAr: 'عنوان التوصيل هو Parkallee 15.',
          },
          {
            number: 18,
            fieldLabel: 'Stockwerk',
            placeholder: 'z. B. 3. Stock',
            acceptedAnswers: ['3. Stock', '3', '3. OG', 'dritter Stock'],
            displayAnswer: '3. Stock',
            evidenceQuote: 'im 3. Stock geliefert werden',
            explanationDe: 'Die Wohnung liegt im 3. Stock.',
            explanationAr: 'تقع الشقة في الطابق الثالث (3. Stock).',
          },
          {
            number: 19,
            fieldLabel: 'Wunsch-Liefertermin',
            placeholder: 'z. B. Freitagvormittag',
            acceptedAnswers: ['Freitagvormittag', 'Freitag', 'am Freitagvormittag'],
            displayAnswer: 'Freitagvormittag',
            evidenceQuote: 'Er soll am Freitagvormittag ... geliefert werden',
            explanationDe: 'Der gewünschte Liefertermin ist Freitagvormittag.',
            explanationAr: 'موعد التوصيل المطلوب هو صباح الجمعة (Freitagvormittag).',
          },
          {
            number: 20,
            fieldLabel: 'Telefonnummer für den Fahrer',
            placeholder: 'z. B. 0152 8831904',
            acceptedAnswers: ['0152 8831904', '01528831904', '0152-8831904'],
            displayAnswer: '0152 8831904',
            evidenceQuote: 'Ihre Handynummer für den Fahrer lautet 0152 8831904.',
            explanationDe: 'Die Telefonnummer lautet 0152 8831904.',
            explanationAr: 'رقم الهاتف للسائق هو 0152 8831904.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie sind in eine neue Wohnung umgezogen und möchten Ihren Freund Lukas am Samstag zu einer kleinen Einweihungsparty einladen. Schreiben Sie ihm eine E-Mail (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'انتقلت إلى شقة جديدة وتريد دعوة صديقك لوكاس يوم السبت لحفلة انتقال صغيرة. اكتب له بريداً إلكترونياً (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Freund (Lukas)',
        situationDe:
          'Ihre neue Wohnung ist endlich fertig eingerichtet und Sie möchten mit Freunden feiern.',
        situationAr:
          'أصبحت شقتك الجديدة مؤثثة وجاهزة أخيراً وتريد الاحتفال مع الأصدقاء.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Laden Sie Lukas zur Party ein und nennen Sie Tag und Uhrzeit.', ar: 'ادعُ لوكاس للحفلة واذكر اليوم والساعة.' },
          { de: 'Schreiben Sie Ihre neue Adresse.', ar: 'اكتب عنوانك الجديد.' },
          { de: 'Schreiben Sie, dass er nichts mitbringen muss (Essen und Getränke gibt es bei Ihnen).', ar: 'أخبره أنه لا يحتاج لإحضار شيء لأن الطعام والمشروبات متوفرة لديك.' },
        ],
        redemittel: [
          { de: 'Lieber Lukas,', ar: 'عزيزي لوكاس،' },
          { de: 'ich bin endlich umgezogen und möchte am Samstag ab 18 Uhr feiern!', ar: 'لقد انتقلت أخيراً وأريد الاحتفال يوم السبت بدءاً من الساعة 18!' },
          { de: 'Meine neue Adresse ist Schillerstraße 12 im 2. Stock.', ar: 'عنواني الجديد هو Schillerstraße 12 في الطابق الثاني.' },
          { de: 'Du musst nichts mitbringen, ich koche für alle. Sag mir kurz Bescheid!', ar: 'لا تحتاج لإحضار شيء، سأطبخ للجميع. أخبرني قريباً!' },
          { de: 'Viele Grüße', ar: 'أطيب التحيات' },
        ],
        modelSolutionDe:
          'Lieber Lukas,\nmeine neue Wohnung ist endlich fertig! Deshalb lade ich dich am Samstag um 18 Uhr herzlich zu meiner Einweihungsparty ein. Ich wohne jetzt in der Schillerstraße 12. Du musst nichts mitbringen, für Essen und Getränke ist gesorgt.\nViele Grüße\nOmar',
        modelSolutionAr:
          'عزيزي لوكاس،\nشقتي الجديدة جاهزة أخيراً! لذلك أدعوك بحرارة يوم السبت الساعة 18 إلى حفلة الانتقال. أسكن الآن في Schillerstraße 12. لا تحتاج لإحضار أي شيء، فالمأكولات والمشروبات جاهزة.\nأطيب التحيات\nعمر',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Yasmin Haddad.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 29 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Jordanien.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit einem Jahr in Hamburg.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Architektin von Beruf.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich dekoriere gern Wohnungen und male Aquarelle.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Straßennamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم شارعك؟',
          exampleWord: 'Parkallee',
          sampleAnswerDe: 'P – A – R – K – A – L – L – E – E.',
        },
        followUpNumbers: {
          promptDe: 'Wie groß ist Ihre Wohnung oder wie lautet Ihre Hausnummer?',
          promptAr: 'كم تبلغ مساحة شقتك أو ما هو رقم منزلك؟',
          exampleValue: '65 m² · Hausnummer 15',
          sampleAnswerDe: 'Meine Wohnung ist fünfundsechzig Quadratmeter groß.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Wohnung & Möbel sowie Nachbarn & Hausarbeit. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الشقة والأثاث والجيران والأعمال المنزلية، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Wohnung & Möbel',
          themeTitleAr: 'الموضوع A: الشقة والأثاث',
          cards: [
            { word: 'Lieblingszimmer', wordAr: 'الغرفة المفضلة', sampleQuestionDe: 'Welches Zimmer in deiner Wohnung magst du am liebsten?', sampleAnswerDe: 'Am liebsten mag ich das Wohnzimmer, weil es sehr hell ist.' },
            { word: 'Balkon', wordAr: 'الشرفة / البلكونة', sampleQuestionDe: 'Hast du einen Balkon oder einen Garten?', sampleAnswerDe: 'Ja, ich habe einen kleinen Balkon mit Blumen und zwei Stühlen.' },
            { word: 'Miete', wordAr: 'الإيجار', sampleQuestionDe: 'Findest du die Mieten in deiner Stadt hoch?', sampleAnswerDe: 'Ja, im Zentrum sind Wohnungen leider ziemlich teuer.' },
            { word: 'Umzug', wordAr: 'الانتقال', sampleQuestionDe: 'Wer hat dir bei deinem letzten Umzug geholfen?', sampleAnswerDe: 'Meine Freunde und mein Bruder haben mir beim Tragen geholfen.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Nachbarn & Hausarbeit',
          themeTitleAr: 'الموضوع B: الجيران والأعمال المنزلية',
          cards: [
            { word: 'Nachbarn', wordAr: 'الجيران', sampleQuestionDe: 'Wie ist dein Verhältnis zu deinen Nachbarn?', sampleAnswerDe: 'Meine Nachbarn sind sehr nett, wir nehmen oft Pakete füreinander an.' },
            { word: 'Putzen', wordAr: 'التنظيف', sampleQuestionDe: 'Wann machst du meistens die Wohnung sauber?', sampleAnswerDe: 'Ich putze meistens am Samstagvormittag und höre dabei Musik.' },
            { word: 'Küche', wordAr: 'المطبخ', sampleQuestionDe: 'Kochst du oft in deiner Küche?', sampleAnswerDe: 'Ja, ich koche fast jeden Abend etwas Frisches mit Gemüse.' },
            { word: 'Müll trennen', wordAr: 'فرز النفايات', sampleQuestionDe: 'Wie trennst du zu Hause den Müll?', sampleAnswerDe: 'Ich trenne Papier, Plastik, Bioabfall und Restmüll in verschiedene Eimer.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie haben ein neues Regal gekauft und möchten es zusammen mit Ihrem Freund / Ihrer Freundin am Freitagabend aufbauen und danach Pizza bestellen. Finden Sie eine gemeinsame Zeit.',
        instructionAr:
          'اشتريت رفاً جديداً وتريد تركيبه مع صديقك مساء الجمعة وطلب بيتزا بعد ذلك. ابحثا عن وقت مشترك.',
        taskTitleDe: 'Regal zusammen aufbauen & Pizza bestellen (Freitag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Freitag, finden Sie eine gemeinsame Zeit am späten Nachmittag/Abend und klären Sie, wer Werkzeug mitbringt.',
        scenarioAr:
          'قارنا جدولي يوم الجمعة واتفقا على وقت مشترك في المساء وعلى من سيحضر أدوات التركيب.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Freitag', time: '08:30 – 16:30', activity: 'Arbeit im Büro', busy: true },
          { day: 'Freitag', time: '17:00 – 21:30', activity: 'Frei', busy: false },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Freitag', time: '09:00 – 15:00', activity: 'Deutschkurs', busy: true },
          { day: 'Freitag', time: '15:30 – 17:00', activity: 'Arzttermin', busy: true },
          { day: 'Freitag', time: '17:30 – 21:00', activity: 'Frei', busy: false },
        ],
        redemittel: [
          { de: 'Kannst du mir am Freitag beim Aufbauen meines neuen Regals helfen?', ar: 'هل يمكنك مساعدتي يوم الجمعة في تركيب الرف الجديد؟' },
          { de: 'Gern! Ich habe bis 17:00 Uhr einen Arzttermin, aber ab 17:30 Uhr habe ich Zeit.', ar: 'بكل سرور! لدي موعد طبيب حتى 17:00، لكن لدي وقت من 17:30.' },
          { de: 'Super, dann treffen wir uns um 17:30 Uhr bei mir!', ar: 'رائع، إذاً نلتقي الساعة 17:30 عندي!' },
          { de: 'Hast du einen Schraubenzieher? Und danach bestelle ich Pizza für uns!', ar: 'هل لديك مفك براغي؟ وبعد ذلك سأطلب بيتزا لنا!' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Hast du am Freitag Zeit, mir beim Aufbauen meines neuen Bücherregals zu helfen?' },
          { speaker: 'B', text: 'Klar, gern! Ich habe bis 17:00 Uhr noch einen Arzttermin. Passt es dir um 17:30 Uhr?' },
          { speaker: 'A', text: '17:30 Uhr ist perfekt, da bin ich schon von der Arbeit zu Hause.' },
          { speaker: 'B', text: 'Soll ich meinen Hammer und meinen Schraubenzieher mitbringen?' },
          { speaker: 'A', text: 'Ja, das wäre super! Und als Dankeschön bestelle ich danach Pizza und Getränke für uns.' },
        ],
      },
    },
  },
];
