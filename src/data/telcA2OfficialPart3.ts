import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_3: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 05 · RATHAUS & BÜRGERBÜRO
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-05',
    setNumber: 5,
    code: 'A2-SET-05',
    titleDe: 'Modellprüfung Set 05 · Rathaus & Bürgerbüro',
    subtitleDe: 'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Behörden, Anmeldung & Stadtleben',
    themeAr: 'البلدية، مكتب المواطنين والحياة في المدينة',
    wegweiserTheme: 'Rathaus & Bürgerbüro',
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
          'Sie hören fünf Telefonansagen von Ämtern und Service-Stellen. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية من الدوائر ومكاتب الخدمة. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Bürgerbüro Mitte',
            noteHeader: 'Telefonnotiz · Neuer Reisepass',
            notePrefix: 'Abholung ab heute an Schalter',
            fieldLabel: 'Schalternummer',
            placeholder: 'z. B. 7',
            acceptedAnswers: ['7', 'Schalter 7', 'sieben'],
            displayAnswer: '7',
            transcript: [
              {
                speaker: 'Bürgerbüro Mitte',
                text: 'Guten Tag, hier spricht das Bürgerbüro Mitte. Ihr neuer Personalausweis liegt ab heute bereit. Sie brauchen keinen neuen Termin – kommen Sie einfach mit Ihrem alten Ausweis direkt zu Schalter 7 im Erdgeschoss.',
              },
            ],
            evidenceQuote: 'direkt zu Schalter 7 im Erdgeschoss',
            explanationDe: 'Der Ausweis kann an Schalter 7 abgeholt werden.',
            explanationAr: 'يمكن استلام الهوية مباشرة من الشباك رقم 7 (Schalter 7).',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Hausverwaltung Wagner',
            noteHeader: 'Telefonnotiz · Wohnungsbesichtigung',
            notePrefix: 'Besichtigung am Mittwoch um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 17:15',
            acceptedAnswers: ['17:15', '17.15', '17:15 Uhr', 'Viertel nach fünf'],
            displayAnswer: '17:15',
            transcript: [
              {
                speaker: 'Hausverwaltung Wagner',
                text: 'Hallo Herr Farah, hier ist die Hausverwaltung Wagner. Vielen Dank für Ihr Interesse an der Zweizimmerwohnung in der Schillerstraße. Wir laden Sie herzlich zur Besichtigung am Mittwoch um 17:15 Uhr ein.',
              },
            ],
            evidenceQuote: 'zur Besichtigung am Mittwoch um 17:15 Uhr ein',
            explanationDe: 'Die Wohnungsbesichtigung findet um 17:15 Uhr statt.',
            explanationAr: 'موعد معاينة الشقة يوم الأربعاء الساعة 17:15.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Stadtwerke Kundenservice',
            noteHeader: 'Telefonnotiz · Stromzähler ablesen',
            notePrefix: 'Der Techniker heißt Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Hofmann',
            acceptedAnswers: ['Hofmann', 'Herr Hofmann'],
            displayAnswer: 'Hofmann',
            transcript: [
              {
                speaker: 'Stadtwerke Service',
                text: 'Guten Tag, hier sprechen die Stadtwerke. Am Donnerstag zwischen 10 und 12 Uhr kommt unser Techniker Herr Hofmann, H-O-F-M-A-N-N, um Ihren Stromzähler im Keller zu prüfen. Bitte sorgen Sie für freien Zugang.',
              },
            ],
            evidenceQuote: 'kommt unser Techniker Herr Hofmann, H-O-F-M-A-N-N',
            explanationDe: 'Der Techniker heißt Herr Hofmann.',
            explanationAr: 'اسم الفني هو السيد Hofmann.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Musik- & Jugendamt',
            noteHeader: 'Telefonnotiz · Kindergartenplatz',
            notePrefix: 'Monatlicher Beitrag für das Mittagessen:',
            fieldLabel: 'Preis in Euro',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 62',
            acceptedAnswers: ['62', '62,00', '62 Euro', '62 €'],
            displayAnswer: '62',
            transcript: [
              {
                speaker: 'Familienbüro Rathaus',
                text: 'Guten Tag Frau Yilmaz, gute Nachricht vom Familienbüro! Ihr Sohn hat ab September einen Platz in der Kita Sonnenschein bekommen. Die Betreuung ist kostenfrei, nur für das warme Mittagessen zahlen Sie 62 Euro im Monat.',
              },
            ],
            evidenceQuote: 'nur für das warme Mittagessen zahlen Sie 62 Euro im Monat',
            explanationDe: 'Das Mittagessen kostet monatlich 62 Euro.',
            explanationAr: 'تبلغ تكلفة وجبة الغداء الشهرية 62 يورو فقط.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Führerscheinstelle',
            noteHeader: 'Telefonnotiz · Führerschein umschreiben',
            notePrefix: 'Abgabe der Dokumente spätestens am',
            fieldLabel: 'Datum',
            placeholder: 'z. B. 30. April',
            acceptedAnswers: ['30. April', '30.04.', '30.04', '30 April', '30.4.', '30.4'],
            displayAnswer: '30. April',
            transcript: [
              {
                speaker: 'Führerscheinstelle',
                text: 'Guten Tag, hier spricht die Führerscheinstelle im Rathaus. Für Ihren Antrag auf Umschreibung fehlt noch ein aktuelles Passfoto. Bitte reichen Sie das Foto bis spätestens zum 30. April in Zimmer 214 ein.',
              },
            ],
            evidenceQuote: 'Bitte reichen Sie das Foto bis spätestens zum 30. April in Zimmer 214 ein.',
            explanationDe: 'Das Passfoto muss spätestens am 30. April abgegeben werden.',
            explanationAr: 'يجب تسليم الصورة الشخصية في موعد أقصاه 30 أبريل (30. April).',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen aus der Stadt. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول المدينة. اختر الإجابة الصحيحة (a أو b أو c). يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Öffnungszeiten Rathaus',
            question: 'Wann ist das Bürgerbüro ab nächster Woche besonders lange geöffnet?',
            options: {
              a: 'Am Montag bis 19 Uhr.',
              b: 'Am Donnerstag bis 19 Uhr.',
              c: 'Am Freitag bis 19 Uhr.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Stadtnachrichten',
                text: 'Mehr Service für Berufstätige: Ab nächster Woche bleibt das Bürgerbüro im Rathaus jeden Donnerstag durchgehend von 8 bis 19 Uhr geöffnet. Am Freitag schließt es wie gewohnt bereits um 13 Uhr.',
              },
            ],
            evidenceQuote: 'bleibt das Bürgerbüro im Rathaus jeden Donnerstag durchgehend von 8 bis 19 Uhr geöffnet',
            explanationDe: 'Der lange Service-Tag bis 19 Uhr ist der Donnerstag.',
            explanationAr: 'يوم الخميس يفتح مكتب المواطنين حتى الساعة 19 لخدمة العاملين.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Sperrmüll & Recycling',
            question: 'Wie meldet man Sperrmüll (alte Möbel) jetzt in der Stadt an?',
            options: {
              a: 'Bequem online oder telefonisch.',
              b: 'Man stellt die Möbel einfach ohne Anmeldung auf die Straße.',
              c: 'Man muss ein Formular beim Bürgermeister abgeben.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Umweltinfo',
                text: 'Die Stadtreinigung erinnert daran: Alte Möbel und Matratzen dürfen nicht einfach auf den Gehweg gestellt werden. Jeder Haushalt kann zweimal pro Jahr eine kostenlose Abholung ganz einfach online oder telefonisch anmelden.',
              },
            ],
            evidenceQuote: 'kann zweimal pro Jahr eine kostenlose Abholung ganz einfach online oder telefonisch anmelden',
            explanationDe: 'Sperrmüll meldet man online oder telefonisch an.',
            explanationAr: 'يتم حجز جمع الأثاث القديم بسهولة عبر الإنترنت أو الهاتف.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Neubürger-Empfang',
            question: 'Was erwartet neue Einwohner beim Empfang im Rathaus?',
            options: {
              a: 'Eine Pflichtprüfung über die Stadtgeschichte.',
              b: 'Infostände, eine Führung und kostenlose Getränke.',
              c: 'Nur eine kurze Rede ohne Fragen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Radiosprecherin',
                text: 'Neu in unserer Stadt? Am Samstag um 11 Uhr begrüßt der Oberbürgermeister alle neu zugezogenen Bürgerinnen und Bürger im Festsaal. Es gibt Informationsstände von Vereinen, eine kostenlose Rathausführung sowie Kaffee und Kuchen.',
              },
            ],
            evidenceQuote: 'Es gibt Informationsstände von Vereinen, eine kostenlose Rathausführung sowie Kaffee und Kuchen.',
            explanationDe: 'Es gibt Infostände, eine Führung und Getränke/Kuchen.',
            explanationAr: 'يتضمن الاستقبال منصات معلومات وجولة مجانية وقهوة وكعك.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Wasserversorgung',
            question: 'Warum wird am Dienstagvormittag in der Nordstadt das Wasser abgestellt?',
            options: {
              a: 'Wegen einer Rohrreparatur.',
              b: 'Wegen starken Frosts.',
              c: 'Wegen eines Stadtfests.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Lokalradio',
                text: 'Wichtige Information für Anwohner der Nordstadt: Am Dienstag von 9 bis 12 Uhr muss wegen einer notwendigen Rohrreparatur das Leitungswasser abgestellt werden. Bitte füllen Sie sich rechtzeitig etwas Trinkwasser ab.',
              },
            ],
            evidenceQuote: 'wegen einer notwendigen Rohrreparatur das Leitungswasser abgestellt werden',
            explanationDe: 'Das Wasser wird wegen einer Rohrreparatur für drei Stunden abgestellt.',
            explanationAr: 'سيُقطع الماء صباح الثلاثاء بسبب إصلاح أنابيب المياه (Rohrreparatur).',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Fahrradwege',
            question: 'Wo eröffnet die Stadt am Montag einen neuen Radweg?',
            options: {
              a: 'Entlang des Flusses bis zum Bahnhof.',
              b: 'Rund um den Flughafen.',
              c: 'Auf der Autobahn.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Verkehrsredaktion',
                text: 'Gute Nachrichten für Radfahrer: Am Montag wird der neue, drei Meter breite Radweg entlang des Flusses direkt bis zum Hauptbahnhof eröffnet. Damit kommen Pendler deutlich sicherer und schneller ins Zentrum.',
              },
            ],
            evidenceQuote: 'der neue, drei Meter breite Radweg entlang des Flusses direkt bis zum Hauptbahnhof eröffnet',
            explanationDe: 'Der neue Radweg verläuft entlang des Flusses bis zum Hauptbahnhof.',
            explanationAr: 'يمتد مسار الدراجات الجديد على طول النهر مباشرة حتى المحطة الرئيسية.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Nachbarn über ihre Erledigungen im Rathaus. Wer muss was im Rathaus erledigen? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين جارين حول معاملاتهما في مبنى البلدية. طابق كل شخص (11–15) مع معاملته الصحيحة من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Termine und Erledigungen im Rathaus',
        maxPlays: 2,
        transcript: [
          { speaker: 'Frau Klein', text: 'Guten Morgen, Herr Al-Jamil! Gehen Sie heute auch ins Rathaus?' },
          { speaker: 'Herr Al-Jamil', text: 'Guten Morgen! Ja, ich bin letzte Woche in diese Straße eingezogen und muss heute im Bürgerbüro meine neue Adresse anmelden.' },
          { speaker: 'Frau Klein', text: 'Willkommen im Haus! Meine Tochter Sarah geht heute auch hin: Sie beantragt einen neuen Reisepass für ihre Reise nach Kanada.' },
          { speaker: 'Herr Al-Jamil', text: 'Das geht dort zum Glück ziemlich schnell! Wissen Sie, warum unser Nachbar Herr Braun gestern im Rathaus war?' },
          { speaker: 'Frau Klein', text: 'Ja, Herr Braun hat im Standesamt einen Termin für seine Hochzeit im Sommer reserviert!' },
          { speaker: 'Herr Al-Jamil', text: 'Wie schön! Und was erledigen Sie heute selbst dort, Frau Klein?' },
          { speaker: 'Frau Klein', text: 'Ich möchte für meine kleine Firma einen Parkausweis für Anwohner verlängern. Und mein Mann Peter holt nebenan im Fundbüro seinen verlorenen Schlüsselbund ab.' },
        ],
        options: [
          { key: 'a', label: 'Die neue Wohnadresse anmelden' },
          { key: 'b', label: 'Einen neuen Reisepass beantragen' },
          { key: 'c', label: 'Einen Hochzeitstermin im Standesamt reservieren' },
          { key: 'd', label: 'Einen Anwohner-Parkausweis verlängern' },
          { key: 'e', label: 'Einen verlorenen Schlüsselbund abholen' },
          { key: 'f', label: 'Einen Hund anmelden' },
          { key: 'g', label: 'Eine Geburtsurkunde übersetzen lassen' },
          { key: 'h', label: 'Wohngeld beantragen' },
          { key: 'i', label: 'Einen neuen Führerschein abholen' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Herr Al-Jamil',
            correctKey: 'a',
            evidenceQuote: 'muss heute im Bürgerbüro meine neue Adresse anmelden.',
            explanationDe: 'Herr Al-Jamil meldet seine neue Wohnadresse an.',
            explanationAr: 'يسجل السيد الجميل عنوان سكنه الجديد في مكتب المواطنين.',
          },
          {
            number: 12,
            personOrTopic: 'Sarah',
            correctKey: 'b',
            evidenceQuote: 'Sie beantragt einen neuen Reisepass für ihre Reise nach Kanada.',
            explanationDe: 'Sarah beantragt einen neuen Reisepass.',
            explanationAr: 'تتقدم سارة بطلب للحصول على جواز سفر جديد.',
          },
          {
            number: 13,
            personOrTopic: 'Herr Braun',
            correctKey: 'c',
            evidenceQuote: 'Herr Braun hat im Standesamt einen Termin für seine Hochzeit im Sommer reserviert!',
            explanationDe: 'Herr Braun reserviert einen Termin für seine Hochzeit im Standesamt.',
            explanationAr: 'يحجز السيد براون موعداً لحفل زفافه في مكتب الأحوال المدنية (Standesamt).',
          },
          {
            number: 14,
            personOrTopic: 'Frau Klein',
            correctKey: 'd',
            evidenceQuote: 'Ich möchte für meine kleine Firma einen Parkausweis für Anwohner verlängern.',
            explanationDe: 'Frau Klein verlängert ihren Anwohner-Parkausweis.',
            explanationAr: 'تمدد السيدة كلاين تصريح وقوف السيارات للسكان.',
          },
          {
            number: 15,
            personOrTopic: 'Peter',
            correctKey: 'e',
            evidenceQuote: 'mein Mann Peter holt nebenan im Fundbüro seinen verlorenen Schlüsselbund ab.',
            explanationDe: 'Peter holt seinen verlorenen Schlüsselbund im Fundbüro ab.',
            explanationAr: 'يستلم بيتر سلسلة مفاتيحه المفقودة من مكتب المفقودات.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Rathaus & Bürgerbüro)',
        instructionDe:
          'Sie sind im Rathaus und lesen die Informationstafel. Wo finden Sie das passende Büro? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في مبنى البلدية ومكتب المواطنين وتقرأ لوحة الطوابق. أين تجد المكتب المناسب؟ اختر a أو b أو c.',
        directoryTitle: 'RATHAUS & BÜRGERBÜRO – Wegweiser',
        directoryLocationTag: 'Rathaus & Bürgerbüro',
        floors: [
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Information & Wartemarken', 'Bürgerbüro (Anmeldung, Meldebescheinigung, Ausweise)', 'Fundbüro (Zimmer 014)'],
          },
          {
            levelCode: '1. OG (1. Stock)',
            areas: ['Standesamt (Heirat, Geburtsurkunden)', 'Familien- & Kindergartenbüro', 'Kasse & Gebührenautomat'],
          },
          {
            levelCode: '2. OG (2. Stock)',
            areas: ['Ausländerbehörde & Integrationsberatung', 'Führerschein- & Kfz-Stelle', 'Wohngeldstelle'],
          },
          {
            levelCode: '3. OG (3. Stock)',
            areas: ['Stadtplanung & Bauamt', 'Umwelt- & Grünflächenamt', 'Kantine „Ratsstube“'],
          },
          {
            levelCode: 'Nebengebäude (Haus B)',
            areas: ['Stadtarchiv', 'Verbraucherberatung', 'Schul- und Sportamt'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie sind neu in die Stadt gezogen und möchten Ihren Wohnsitz anmelden.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Bürgerbüro (Anmeldung, Meldebescheinigung, Ausweise)',
            explanationDe: 'Das Bürgerbüro für die Anmeldung ist im Erdgeschoss.',
            explanationAr: 'مكتب المواطنين لتسجيل عنوان السكن موجود في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie möchten einen Termin für Ihre standesamtliche Hochzeit vereinbaren.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '1. OG (1. Stock): Standesamt (Heirat, Geburtsurkunden)',
            explanationDe: 'Das Standesamt befindet sich im 1. Stock.',
            explanationAr: 'مكتب الأحوال المدنية والزواج (Standesamt) في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie möchten Ihren ausländischen Führerschein umschreiben lassen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG (2. Stock): Führerschein- & Kfz-Stelle',
            explanationDe: 'Die Führerscheinstelle liegt im 2. Obergeschoss.',
            explanationAr: 'مكتب رخص القيادة موجود في الطابق الثاني (2. OG).',
          },
          {
            number: 4,
            situation: 'Sie haben Probleme mit einem Handyvertrag und suchen die Verbraucherberatung.',
            options: {
              a: 'Im 2. Stock (2. OG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'Nebengebäude (Haus B): Verbraucherberatung',
            explanationDe: 'Die Verbraucherberatung liegt im Nebengebäude (Haus B) – nicht im 2. oder 3. OG, also c.',
            explanationAr: 'استشارة المستهلك تقع في المبنى الجانبي (Haus B) وليست في الطابق الثاني أو الثالث، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten nach Ihrem Termin im Rathaus eine warme Mahlzeit in der Kantine essen.',
            options: {
              a: 'Im 3. Stock (3. OG).',
              b: 'Im Erdgeschoss (EG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '3. OG (3. Stock): Kantine „Ratsstube“',
            explanationDe: 'Die Kantine „Ratsstube“ befindet sich im 3. Stock.',
            explanationAr: 'مقصف البلدية «Ratsstube» يقع في الطابق الثالث (3. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Stadtjournal · Bürgerservice',
        articleTitle: 'Ohne langes Warten: Das digitale Bürgerbüro kommt gut an',
        articleParagraphs: [
          'Früher mussten Einwohner oft schon frühmorgens eine lange Warteschlange vor dem Rathaus in Kauf nehmen, wenn sie eine Meldebescheinigung oder einen neuen Ausweis brauchten. Seit diesem Frühjahr bietet die Stadt jedoch ein neues Online-Terminsystem an. Über das Smartphone oder den Computer buchen Bürger ihren Wunschtermin in wenigen Minuten.',
          'Wer keinen eigenen Internetzugang hat, wird natürlich nicht vergessen. Im Eingangsbereich des Rathauses stehen zwei hilfsbereite Mitarbeiter, die sofort beim Ausfüllen helfen oder eine Nummer für den selben Tag vergeben. Außerdem gibt es seit einem Monat einen kleinen Service-Bus, der zweimal in der Woche direkt in die äußeren Stadtteile fährt. Dort können vor allem ältere Menschen ihre Anträge ganz in der Nähe ihrer Wohnung erledigen.',
          'Die erste Bilanz nach vier Monaten fällt sehr positiv aus: Die durchschnittliche Wartezeit im Bürgerbüro ist von fünfundvierzig Minuten auf unter zehn Minuten gesunken. Im Herbst möchte das Rathaus noch weitere Formulare digital anbieten, zum Beispiel für die Anmeldung von Kindergartenplätzen.',
        ],
        items: [
          {
            number: 6,
            statement: 'Bürger können seit diesem Frühjahr Termine im Bürgerbüro online reservieren.',
            correctKey: 'richtig',
            evidenceQuote: 'Seit diesem Frühjahr bietet die Stadt jedoch ein neues Online-Terminsystem an.',
            explanationDe: 'Das Online-Terminsystem wurde in diesem Frühjahr eingeführt.',
            explanationAr: 'توفر المدينة منذ هذا الربيع نظام حجز مواعيد عبر الإنترنت.',
          },
          {
            number: 7,
            statement: 'Menschen ohne Internet können im Rathaus keine Hilfe mehr bekommen.',
            correctKey: 'falsch',
            evidenceQuote: 'Im Eingangsbereich des Rathauses stehen zwei hilfsbereite Mitarbeiter, die sofort beim Ausfüllen helfen',
            explanationDe: 'Im Eingangsbereich helfen zwei Mitarbeiter direkt vor Ort weiter.',
            explanationAr: 'يوجد موظفان في المدخل يقدمان المساعدة الفورية لمن ليس لديهم إنترنت.',
          },
          {
            number: 8,
            statement: 'Der neue Service-Bus fährt jeden Tag durch alle Stadtteile.',
            correctKey: 'falsch',
            evidenceQuote: 'der zweimal in der Woche direkt in die äußeren Stadtteile fährt.',
            explanationDe: 'Der Service-Bus fährt zweimal pro Woche, nicht jeden Tag.',
            explanationAr: 'تتحرك حافلة الخدمة مرتين في الأسبوع فقط وليس كل يوم.',
          },
          {
            number: 9,
            statement: 'Durch das neue System warten die Bürger im Durchschnitt weniger als zehn Minuten.',
            correctKey: 'richtig',
            evidenceQuote: 'Die durchschnittliche Wartezeit im Bürgerbüro ist von fünfundvierzig Minuten auf unter zehn Minuten gesunken.',
            explanationDe: 'Die durchschnittliche Wartezeit liegt jetzt bei unter zehn Minuten.',
            explanationAr: 'انخفض متوسط وقت الانتظار إلى أقل من عشر دقائق.',
          },
          {
            number: 10,
            statement: 'Im Herbst sollen auch Kindergarten-Anmeldungen digital möglich sein.',
            correctKey: 'richtig',
            evidenceQuote: 'Im Herbst möchte das Rathaus noch weitere Formulare digital anbieten, zum Beispiel für die Anmeldung von Kindergartenplätzen.',
            explanationDe: 'Ab Herbst plant das Rathaus digitale Formulare u. a. für Kindergartenplätze.',
            explanationAr: 'في الخريف ستُتاح استمارات رقمية أخرى مثل التسجيل في رياض الأطفال.',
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
            title: 'Übersetzungsbüro LinguaPro',
            body: 'Beglaubigte Übersetzungen von Urkunden, Zeugnissen und Führerscheinen (Arabisch, Englisch, Türkisch, Französisch ↔ Deutsch). Fertig in 3 Werktagen.',
            meta: 'Rathausstraße 8',
          },
          {
            key: 'b',
            title: 'Mieterverein Stadtmitte',
            body: 'Rechtsberatung bei Fragen zu Mietvertrag, Nebenkosten oder Kaution. Erstgespräch für Mitglieder kostenlos.',
            meta: 'Mo–Do 10–18 Uhr',
          },
          {
            key: 'c',
            title: 'Passfotos sofort zum Mitnehmen!',
            body: 'Biometrische Passbilder für Ausweis, Reisepass und Visum ohne Termin in 5 Minuten. 4 Fotos für 12 Euro.',
            meta: 'Foto-Studio direkt gegenüber dem Rathaus',
          },
          {
            key: 'd',
            title: 'Freiwillige Helfer im Tierheim gesucht',
            body: 'Möchten Sie am Wochenende mit Hunden spazieren gehen? Kommen Sie zu unserem Infoabend am Mittwoch um 18 Uhr.',
            meta: 'Tierheim Am Waldrand',
          },
          {
            key: 'e',
            title: 'Kostenlose Formular-Hilfe',
            body: 'Ehrenamtliche Helfer unterstützen Sie beim Ausfüllen von Anträgen für Bürgerbüro, Kindergeld oder Krankenkasse. Dienstags 14–17 Uhr.',
            meta: 'Nachbarschaftshaus Süd',
          },
          {
            key: 'f',
            title: 'Bürger-Energieberatung',
            body: 'Wie sparen Sie Strom und Heizkosten in Ihrer Wohnung? Individuelle Tipps kostenlos nach telefonischer Anmeldung.',
            meta: 'Tel. 0800-119900',
          },
          {
            key: 'g',
            title: 'Blumen-Express zum Standesamt',
            body: 'Brautsträuße, Tischschmuck und Lieferung direkt zum Rathaus. Beratung täglich außer Sonntag.',
            meta: 'Marktplatz 3',
          },
          {
            key: 'h',
            title: 'Schlüsseldienst 24h Notdienst',
            body: 'Tür zugefallen? Wir öffnen Wohnungstüren schnell und ohne Schäden zum Festpreis ab 59 Euro.',
            meta: 'Rund um die Uhr erreichbar',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie brauchen schnell biometrische Fotos für Ihren neuen Reisepass, ohne vorher einen Termin zu machen.',
            correctKey: 'c',
            evidenceQuote: 'Biometrische Passbilder für Ausweis, Reisepass und Visum ohne Termin in 5 Minuten.',
            explanationDe: 'Anzeige c bietet biometrische Passfotos ohne Termin in 5 Minuten.',
            explanationAr: 'الإعلان c يقدم صوراً بيومترية لجواز السفر بدون موعد خلال 5 دقائق.',
          },
          {
            number: 12,
            situation: 'Sie müssen Ihre Geburtsurkunde offiziell aus dem Arabischen ins Deutsche übersetzen lassen.',
            correctKey: 'a',
            evidenceQuote: 'Beglaubigte Übersetzungen von Urkunden, Zeugnissen... (Arabisch... ↔ Deutsch).',
            explanationDe: 'Das Übersetzungsbüro LinguaPro (a) fertigt beglaubigte Übersetzungen an.',
            explanationAr: 'مكتب الترجمة LinguaPro (a) يقدم ترجمة مصدقة للوثائق من العربية إلى الألمانية.',
          },
          {
            number: 13,
            situation: 'Sie haben Fragen zu Ihrer Nebenkostenabrechnung und suchen Beratung für Mieter.',
            correctKey: 'b',
            evidenceQuote: 'Mieterverein Stadtmitte · Rechtsberatung bei Fragen zu Mietvertrag, Nebenkosten oder Kaution.',
            explanationDe: 'Der Mieterverein (b) berät bei Mietvertrag und Nebenkosten.',
            explanationAr: 'جمعية المستأجرين (b) تقدم استشارة قانونية حول عقد الإيجار والمصاريف الجانبية.',
          },
          {
            number: 14,
            situation: 'Sie möchten einen Kindergeld-Antrag ausfüllen und brauchen dabei kostenlose Unterstützung.',
            correctKey: 'e',
            evidenceQuote: 'Kostenlose Formular-Hilfe · unterstützen Sie beim Ausfüllen von Anträgen für Bürgerbüro, Kindergeld',
            explanationDe: 'Die kostenlose Formular-Hilfe (e) hilft beim Ausfüllen von Kindergeld-Anträgen.',
            explanationAr: 'خدمة المساعدة المجانية في الاستمارات (e) تساعد في تعبئة طلبات إعانة الأطفال.',
          },
          {
            number: 15,
            situation: 'Sie möchten am Samstag ein gebrauchtes Klavier kaufen.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet ein gebrauchtes Klavier zum Kauf an.',
            explanationDe: 'Keine der acht Anzeigen verkauft Musikinstrumente oder ein Klavier. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لبيع بيانو مستعمل، لذلك الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Terminanfrage Bürgerbüro ausfüllen)',
        instructionDe:
          'Ihr Nachbar Herr Khaled Al-Omar möchte online einen Termin im Bürgerbüro buchen. Ergänzen Sie die 5 fehlenden Angaben (16–20).',
        instructionAr:
          'يريد جارك السيد خالد العمر حجز موعد إلكتروني في مكتب المواطنين. أكمل البيانات الخمس الناقصة (16–20).',
        situationText:
          'Herr Khaled Al-Omar ist am 19.03.1991 geboren und zieht am 01.08. in die Goethestraße 45, 70174 Stuttgart. Er möchte im Bürgerbüro seine neue Wohnung anmelden und wünscht sich dafür einen Termin am Donnerstagvormittag. Seine E-Mail-Adresse für die Bestätigung lautet khaled.omar@post.de.',
        formTitle: 'ONLINE-TERMINANFRAGE · Bürgerbüro Stuttgart',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Khaled Al-Omar' },
          { label: 'Anliegen', value: 'Wohnsitz anmelden (Umzug)' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Geburtsdatum',
            placeholder: 'TT.MM.JJJJ',
            acceptedAnswers: ['19.03.1991', '19.3.1991', '19.03.91'],
            displayAnswer: '19.03.1991',
            evidenceQuote: 'ist am 19.03.1991 geboren',
            explanationDe: 'Geburtsdatum laut Text: 19.03.1991.',
            explanationAr: 'تاريخ الميلاد حسب النص: 19.03.1991.',
          },
          {
            number: 17,
            fieldLabel: 'Einzugsdatum',
            placeholder: 'z. B. 01.08.',
            acceptedAnswers: ['01.08.', '01.08', '1.8.', '1.8', '1. August', '01. August'],
            displayAnswer: '01.08.',
            evidenceQuote: 'zieht am 01.08. in die Goethestraße 45',
            explanationDe: 'Das Einzugsdatum ist der 01.08.',
            explanationAr: 'تاريخ الانتقال إلى السكن هو 01.08.',
          },
          {
            number: 18,
            fieldLabel: 'Neue Straße und Hausnummer',
            placeholder: 'z. B. Goethestraße 45',
            acceptedAnswers: ['Goethestraße 45', 'Goethestr. 45', 'Goethestrasse 45'],
            displayAnswer: 'Goethestraße 45',
            evidenceQuote: 'in die Goethestraße 45',
            explanationDe: 'Die neue Adresse lautet Goethestraße 45.',
            explanationAr: 'الشارع ورقم المنزل الجديدان هما Goethestraße 45.',
          },
          {
            number: 19,
            fieldLabel: 'Wunschtag / Tageszeit',
            placeholder: 'z. B. Donnerstagvormittag',
            acceptedAnswers: ['Donnerstagvormittag', 'Donnerstag Vormittag', 'Donnerstag'],
            displayAnswer: 'Donnerstagvormittag',
            evidenceQuote: 'einen Termin am Donnerstagvormittag',
            explanationDe: 'Er wünscht sich einen Termin am Donnerstagvormittag.',
            explanationAr: 'يرغب في موعد صباح يوم الخميس (Donnerstagvormittag).',
          },
          {
            number: 20,
            fieldLabel: 'E-Mail für Terminbestätigung',
            placeholder: 'name@beispiel.de',
            acceptedAnswers: ['khaled.omar@post.de'],
            displayAnswer: 'khaled.omar@post.de',
            evidenceQuote: 'Seine E-Mail-Adresse für die Bestätigung lautet khaled.omar@post.de',
            explanationDe: 'E-Mail-Adresse laut Text: khaled.omar@post.de.',
            explanationAr: 'البريد الإلكتروني لتأكيد الموعد: khaled.omar@post.de.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Schreiben Sie eine kurze E-Mail (ca. 30–40 Wörter) an das Bürgerbüro Ihrer Stadt. Schreiben Sie zu allen drei Punkten.',
        instructionAr:
          'اكتب رسالة بريد إلكتروني قصيرة (حوالي 30–40 كلمة) إلى مكتب المواطنين في مدينتك متضمنة النقاط الثلاث.',
        recipientLabel: 'An: Bürgerbüro (Terminservice)',
        situationDe:
          'Sie haben morgen um 10 Uhr einen Termin im Bürgerbüro, aber Sie können leider nicht kommen, weil Sie arbeiten müssen.',
        situationAr:
          'لديك غداً الساعة 10 موعد في مكتب المواطنين، لكن لا يمكنك الحضور لأن لديك عمل.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Sagen Sie Ihren Termin für morgen ab und nennen Sie den Grund.', ar: 'ألغِ موعدك ليوم غد واذكر السبب.' },
          { de: 'Bitten Sie um einen neuen Termin nächste Woche.', ar: 'اطلب موعداً جديداً الأسبوع القادم.' },
          { de: 'Fragen Sie, welche Dokumente Sie mitbringen müssen.', ar: 'اسأل عن المستندات التي يجب إحضارها.' },
        ],
        redemittel: [
          { de: 'Sehr geehrte Damen und Herren,', ar: 'السيدات والسادة المحترمون،' },
          { de: 'leider muss ich meinen Termin morgen um 10 Uhr absagen, weil ...', ar: 'للأسف يجب أن ألغي موعدي غداً الساعة 10 لأن...' },
          { de: 'Kann ich bitte einen neuen Termin nächste Woche bekommen?', ar: 'هل يمكنني الحصول على موعد جديد الأسبوع القادم؟' },
          { de: 'Welche Dokumente muss ich bitte mitbringen?', ar: 'ما هي الوثائق التي يجب أن أحضرها من فضلك؟' },
          { de: 'Vielen Dank und mit freundlichen Grüßen', ar: 'شكراً جزيلاً ومع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Sehr geehrte Damen und Herren,\nleider muss ich meinen Termin morgen um 10 Uhr absagen, weil ich unerwartet arbeiten muss. Können Sie mir bitte einen neuen Termin am nächsten Donnerstag geben? Welche Dokumente muss ich für die Anmeldung mitbringen?\nMit freundlichen Grüßen\nLayla Nasser',
        modelSolutionAr:
          'السيدات والسادة المحترمون،\nللأسف يجب أن ألغي موعدي غداً الساعة 10 لأنني مضطرة للعمل بشكل مفاجئ. هل يمكنكم إعطائي موعداً جديداً يوم الخميس القادم من فضلكم؟ وما هي المستندات التي يجب إحضارها للتسجيل؟\nمع أطيب التحيات\nليلى ناصر',
      },
    },
    sprechen: {
      durationMinutes: 15,
      maxPoints: 15,
      teil1: {
        titleDe: 'Sprechen · Teil 1 (Sich vorstellen + Buchstabieren & Zahlen)',
        instructionDe:
          'Stellen Sie sich mit Hilfe der 7 Stichwortkarten vor und antworten Sie auf zwei Rückfragen zum Buchstabieren und zu Zahlen.',
        instructionAr:
          'قدّم نفسك باستخدام البطاقات السبع، وأجب عن سؤالي التهجئة والأرقام.',
        keywordCards: [
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie ist Ihr Name?', sampleAnswerDe: 'Ich heiße Samer Al-Khoury.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 35 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Ägypten.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit zwei Jahren in Stuttgart.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch und Deutsch auf Niveau A2.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Bauingenieur.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in Ihrer Freizeit?', sampleAnswerDe: 'Ich spiele gern Schach und mache Fahrradtouren.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Straßennamen oder Ihre Stadt buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم شارعك أو مدينتك من فضلك؟',
          exampleWord: 'Goethestraße',
          sampleAnswerDe: 'G – O – E – T – H – E – S – T – R – A – ß – E.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Postleitzahl oder Ihre Zimmernummer?',
          promptAr: 'ما هو الرمز البريدي أو رقم غرفتك؟',
          exampleValue: 'PLZ 70174 · Zimmer 214',
          sampleAnswerDe: 'Meine Postleitzahl ist sieben-null-eins-sieben-vier.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den zwei Alltagsthemen Stadt/Wohnen und Gesundheit. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي المدينة والصحة، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Leben in der Stadt',
          themeTitleAr: 'الموضوع A: الحياة في المدينة',
          cards: [
            { word: 'Rathaus / Amt', wordAr: 'البلدية / الدائرة', sampleQuestionDe: 'Hast du schon einmal einen Termin im Bürgerbüro gemacht?', sampleAnswerDe: 'Ja, ich habe meinen Termin letzte Woche ganz einfach online gebucht.' },
            { word: 'Park', wordAr: 'حديقة عامة', sampleQuestionDe: 'Gehst du oft in den Stadtpark?', sampleAnswerDe: 'Ja, im Sommer sitze ich dort gern mit Freunden auf der Wiese.' },
            { word: 'Umzug', wordAr: 'الانتقال لسكن جديد', sampleQuestionDe: 'Bist du in letzter Zeit umgezogen?', sampleAnswerDe: 'Ja, vor sechs Monaten bin ich in eine hellere Wohnung gezogen.' },
            { word: 'Bibliothek', wordAr: 'المكتبة العامة', sampleQuestionDe: 'Leihst du dir manchmal Bücher in der Stadtbibliothek aus?', sampleAnswerDe: 'Ja, dort finde ich tolle Deutsch-Übungsbücher und Hörbücher.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Gesundheit & Arzt',
          themeTitleAr: 'الموضوع B: الصحة والطبيب',
          cards: [
            { word: 'Arzttermin', wordAr: 'موعد طبيب', sampleQuestionDe: 'Wie machst du normalerweise einen Arzttermin?', sampleAnswerDe: 'Ich rufe morgens in der Praxis an oder buche online.' },
            { word: 'Apotheke', wordAr: 'صيدلية', sampleQuestionDe: 'Was kaufst du in der Apotheke, wenn du erkältet bist?', sampleAnswerDe: 'Ich kaufe dort meistens Kräutertee und Halstabletten.' },
            { word: 'Gesund essen', wordAr: 'أكل صحي', sampleQuestionDe: 'Was tust du, um gesund zu bleiben?', sampleAnswerDe: 'Ich esse viel frisches Gemüse, trinke genug Wasser und bewege mich täglich.' },
            { word: 'Schlaf', wordAr: 'النوم', sampleQuestionDe: 'Wie viele Stunden schläfst du pro Nacht?', sampleAnswerDe: 'Ich versuche immer, mindestens sieben bis acht Stunden zu schlafen.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Ihr gemeinsamer Freund zieht in eine neue Wohnung um und braucht Hilfe. Finden Sie einen gemeinsamen Zeitraum am Donnerstag, um ihm beim Umzug zu helfen.',
        instructionAr:
          'ينتقل صديقكما المشترك إلى شقة جديدة ويحتاج إلى مساعدة. ابحثا عن وقت مشترك يوم الخميس لمساعدته في الانتقال.',
        taskTitleDe: 'Gemeinsame Umzugshilfe für unseren Freund (Donnerstag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Donnerstag, finden Sie eine gemeinsame Zeit und besprechen Sie, wer was übernimmt (Kisten tragen, Einkaufen, Auto).',
        scenarioAr:
          'قارنا جدولي يوم الخميس، وحددا وقتاً مشتركاً ووزعا المهام بينكما.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Donnerstag', time: '08:30 – 12:30', activity: 'Arbeit im Büro', busy: true },
          { day: 'Donnerstag', time: '13:00 – 14:00', activity: 'Termin im Bürgerbüro', busy: true },
          { day: 'Donnerstag', time: '14:30 – 18:30', activity: 'Frei', busy: false },
          { day: 'Donnerstag', time: '19:00 – 20:30', activity: 'Deutschkurs online', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Donnerstag', time: '09:00 – 14:30', activity: 'Vorlesung an der Uni', busy: true },
          { day: 'Donnerstag', time: '15:00 – 19:00', activity: 'Frei', busy: false },
          { day: 'Donnerstag', time: '19:30 – 21:00', activity: 'Familienbesuch', busy: true },
        ],
        redemittel: [
          { de: 'Wann können wir unserem Freund beim Umzug helfen?', ar: 'متى يمكننا مساعدة صديقنا في الانتقال؟' },
          { de: 'Am Vormittag habe ich leider keine Zeit.', ar: 'في الصباح ليس لدي وقت للأسف.' },
          { de: 'Hast du ab 15 Uhr Zeit?', ar: 'هل لديك وقت ابتداءً من الساعة 15؟' },
          { de: 'Ich kann mit dem Auto fahren und Kisten transportieren.', ar: 'أستطيع القيادة بالسيارة ونقل الصناديق.' },
          { de: 'Super, dann bringe ich Getränke und Pizza für alle mit!', ar: 'رائع، إذن سأحضر المشروبات والبيتزا للجميع!' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann können wir am Donnerstag unserem Freund beim Umzug helfen?' },
          { speaker: 'B', text: 'Ich habe bis 14:30 Uhr Uni, aber ab 15:00 Uhr bin ich komplett frei.' },
          { speaker: 'A', text: 'Super! Mein Termin im Bürgerbüro ist um 14 Uhr vorbei, also passt 15:00 Uhr bei mir auch perfekt. Um 19 Uhr muss ich allerdings zum Online-Kurs.' },
          { speaker: 'B', text: 'Von 15 bis 18:30 Uhr schaffen wir sehr viel! Ich trage gern die Kisten, und du kannst vielleicht dein Auto mitbringen?' },
          { speaker: 'A', text: 'Ja, sehr gern! Ich hole dich um 14:50 Uhr vor der Uni ab. Bis Donnerstag!' },
        ],
      },
    },
  },
];
