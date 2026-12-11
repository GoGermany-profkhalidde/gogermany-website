import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_1: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 01 (GRATIS FÜR GÄSTE) · KULTURZENTRUM & ALLTAG IN DER STADT
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-01',
    setNumber: 1,
    code: 'A2-SET-01',
    titleDe: 'Modellprüfung Set 01 · Kulturzentrum & Stadtleben',
    subtitleDe: 'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Kulturzentrum, Freizeit & Alltag',
    themeAr: 'المركز الثقافي، وقت الفراغ والحياة اليومية',
    wegweiserTheme: 'Kulturzentrum',
    writtenMinutes: 70,
    oralMinutes: 15,
    maxPoints: 60,
    passPoints: 36,
    isFreeForGuests: true,
    hoeren: {
      durationMinutes: 20,
      maxPoints: 15,
      teil1: {
        titleDe: 'Hören · Teil 1 (Aufgaben 1–5 · Telefonansagen)',
        instructionDe:
          'Sie hören fünf Telefonansagen. Zu jeder Ansage ergänzen Sie eine fehlende Information in den Telefonnotizen. Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية. أكمل معلومة ناقصة في ملاحظات الهاتف لكل رسالة. يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Zahnarztpraxis Dr. Weber',
            noteHeader: 'Telefonnotiz · Zahnarzttermin',
            notePrefix: 'Neuer Termin am Donnerstag um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 15:30',
            acceptedAnswers: ['15:30', '15.30', '15:30 Uhr', 'halb vier', '1530'],
            displayAnswer: '15:30',
            transcript: [
              {
                speaker: 'Zahnarztpraxis Dr. Weber',
                text: 'Guten Tag, hier spricht die Praxis Dr. Weber. Frau Al-Mansour, Ihr Termin am Mittwoch um 10 Uhr muss leider verschoben werden. Wir haben für Sie einen neuen Termin am Donnerstag um 15:30 Uhr reserviert. Bitte rufen Sie uns kurz zurück, falls es nicht passt.',
              },
            ],
            evidenceQuote: 'einen neuen Termin am Donnerstag um 15:30 Uhr reserviert',
            explanationDe: 'Der ursprüngliche Termin am Mittwoch entfällt; der neue Termin ist am Donnerstag um 15:30 Uhr.',
            explanationAr: 'تم تأجيل موعد الأربعاء، والموعد الجديد يوم الخميس الساعة 15:30.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Fahrradwerkstatt Müller',
            noteHeader: 'Telefonnotiz · Fahrradreparatur',
            notePrefix: 'Kosten für die Reparatur insgesamt:',
            fieldLabel: 'Preis in Euro',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 48',
            acceptedAnswers: ['48', '48,00', '48 €', '48 Euro', 'achtundvierzig'],
            displayAnswer: '48',
            transcript: [
              {
                speaker: 'Fahrradwerkstatt Müller',
                text: 'Hallo Herr Kaya, hier ist die Fahrradwerkstatt Müller. Ihr Fahrrad ist jetzt fertig. Wir haben die Bremsen erneuert und ein neues Licht eingebaut. Die Rechnung beträgt insgesamt 48 Euro. Sie können das Rad heute bis 18 Uhr abholen.',
              },
            ],
            evidenceQuote: 'Die Rechnung beträgt insgesamt 48 Euro.',
            explanationDe: 'Die Werkstatt nennt klar den Gesamtbetrag von 48 Euro.',
            explanationAr: 'تذكر الورشة بوضوح أن إجمالي الفاتورة هو 48 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Sprachschule Horizonte',
            noteHeader: 'Telefonnotiz · Deutschkurs',
            notePrefix: 'Neue Kursleiterin ist Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Lindner',
            acceptedAnswers: ['Lindner', 'Frau Lindner'],
            displayAnswer: 'Lindner',
            transcript: [
              {
                speaker: 'Sprachschule Horizonte',
                text: 'Guten Tag, hier spricht das Büro der Sprachschule Horizonte. Am Montag beginnt Ihr neuer A2-Kurs in Raum 204. Herr Braun ist diese Woche leider krank, deshalb unterrichtet Frau Lindner, L-I-N-D-N-E-R, den Kurs. Bitte bringen Sie Ihr Lehrbuch mit.',
              },
            ],
            evidenceQuote: 'deshalb unterrichtet Frau Lindner, L-I-N-D-N-E-R, den Kurs',
            explanationDe: 'Die Vertreterin heißt Frau Lindner und wird sogar buchstabiert.',
            explanationAr: 'المدرّسة البديلة هي السيدة Lindner وقد تم تهجئة اسمها حرفاً بحرف.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Kulturzentrum Stadtpark',
            noteHeader: 'Telefonnotiz · Konzertkarten',
            notePrefix: 'Abholung der Karten in der',
            fieldLabel: 'Straße & Hausnummer',
            placeholder: 'z. B. Gartenstraße 14',
            acceptedAnswers: ['Gartenstraße 14', 'Gartenstr. 14', 'Gartenstrasse 14'],
            displayAnswer: 'Gartenstraße 14',
            transcript: [
              {
                speaker: 'Kulturzentrum Stadtpark',
                text: 'Willkommen beim Kulturzentrum Stadtpark. Ihre zwei reservierten Karten für das Jazzkonzert am Samstag liegen an unserer Tageskasse bereit. Bitte beachten Sie: Die Kasse befindet sich nicht mehr am Marktplatz, sondern in der Gartenstraße 14, direkt neben dem Café.',
              },
            ],
            evidenceQuote: 'Die Kasse befindet sich nicht mehr am Marktplatz, sondern in der Gartenstraße 14',
            explanationDe: 'Die neue Adresse der Tageskasse ist Gartenstraße 14.',
            explanationAr: 'العنوان الجديد لشباك التذاكر هو Gartenstraße 14 وليس Marktplatz.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Stadtbibliothek Mitte',
            noteHeader: 'Telefonnotiz · Buchreservierung',
            notePrefix: 'Das Buch liegt bereit bis zum',
            fieldLabel: 'Datum',
            placeholder: 'z. B. 19. Mai',
            acceptedAnswers: ['19. Mai', '19.05.', '19.05', '19 Mai', '19.5.', '19.5'],
            displayAnswer: '19. Mai',
            transcript: [
              {
                speaker: 'Stadtbibliothek Mitte',
                text: 'Guten Tag, hier ist die Stadtbibliothek Mitte. Das von Ihnen bestellte Wörterbuch ist heute eingetroffen. Wir legen es bis zum 19. Mai im ersten Stock für Sie zurück. Vergessen Sie bitte Ihren Bibliotheksausweis nicht.',
              },
            ],
            evidenceQuote: 'Wir legen es bis zum 19. Mai im ersten Stock für Sie zurück.',
            explanationDe: 'Das bestellte Buch bleibt bis zum 19. Mai reserviert.',
            explanationAr: 'يبقى الكتاب المحجوز متاحاً للاستلام حتى تاريخ 19 مايو (19. Mai).',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Informationen aus dem Radio. Zu jeder Information gibt es eine Aufgabe. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو. اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Wetterbericht für das Wochenende',
            question: 'Wie wird das Wetter am Sonntag?',
            options: {
              a: 'Es regnet den ganzen Tag stark.',
              b: 'Es ist sonnig und bis zu 22 Grad warm.',
              c: 'Es gibt Schnee und starken Wind.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Radiosprecherin',
                text: 'Und hier das Wochenendwetter: Am Samstag bleibt es noch bewölkt mit kurzen Schauern bei 15 Grad. Am Sonntag aber haben wir Glück: Die Sonne scheint von früh bis spät und die Temperaturen steigen auf angenehme 22 Grad.',
              },
            ],
            evidenceQuote: 'Am Sonntag aber haben wir Glück: Die Sonne scheint von früh bis spät und die Temperaturen steigen auf angenehme 22 Grad.',
            explanationDe: 'Nur am Samstag regnet es kurz; am Sonntag ist es sonnig und 22 Grad warm.',
            explanationAr: 'يوم السبت غائم مع زخات خفيفة، أما يوم الأحد فمشمس ودرجة الحرارة تصل إلى 22 درجة.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Verkehrsmeldung',
            question: 'Warum gibt es auf der Autobahn A3 einen Stau?',
            options: {
              a: 'Wegen einer Baustelle.',
              b: 'Wegen eines Konzerts am Stadion.',
              c: 'Wegen eines defekten Lastwagens.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Verkehrsfunk',
                text: 'Achtung Autofahrer auf der A3 Richtung Frankfurt: Zwischen den Ausfahrten Süd und Mitte gibt es aktuell sechs Kilometer Stau wegen einer neuen Baustelle. Bitte fahren Sie vorsichtig und planen Sie etwa zwanzig Minuten mehr Zeit ein.',
              },
            ],
            evidenceQuote: 'sechs Kilometer Stau wegen einer neuen Baustelle',
            explanationDe: 'Der Grund für den Stau auf der A3 ist eine neue Baustelle.',
            explanationAr: 'سبب الازدحام على الطريق السريع A3 هو وجود ورشة أعمال طريق جديدة (Baustelle).',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Veranstaltungstipp',
            question: 'Was kostet der Eintritt zum Straßenfest im Stadtpark?',
            options: {
              a: 'Er ist kostenlos.',
              b: '5 Euro für Erwachsene.',
              c: '10 Euro inklusive Essen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Moderator',
                text: 'Unser Tipp für Familien: Morgen ab 11 Uhr startet das große internationale Straßenfest im Stadtpark mit Live-Musik, Kinderprogramm und Spezialitäten aus zwanzig Ländern. Der Eintritt in den Park ist für alle Besucher frei.',
              },
            ],
            evidenceQuote: 'Der Eintritt in den Park ist für alle Besucher frei.',
            explanationDe: '„Der Eintritt ist frei“ bedeutet, dass der Besuch kostenlos ist.',
            explanationAr: 'عبارة "Der Eintritt ist frei" تعني أن الدخول مجاني للجميع.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Öffentlicher Nahverkehr',
            question: 'Was müssen Fahrgäste der Straßenbahn Linie 4 heute beachten?',
            options: {
              a: 'Die Linie 4 fährt heute gar nicht.',
              b: 'Ab dem Hauptbahnhof fahren Ersatzbusse.',
              c: 'Die Fahrkarten sind heute halb so teuer.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Stadtradio',
                text: 'Wichtige Meldung für Pendler: Wegen Gleisarbeiten fährt die Straßenbahn Linie 4 heute nur bis zum Hauptbahnhof. Für die Weiterfahrt in Richtung Universität stehen direkt vor dem Bahnhofseingang alle zehn Minuten Ersatzbusse bereit.',
              },
            ],
            evidenceQuote: 'Für die Weiterfahrt in Richtung Universität stehen direkt vor dem Bahnhofseingang alle zehn Minuten Ersatzbusse bereit.',
            explanationDe: 'Bis zum Hauptbahnhof fährt die Bahn, danach übernehmen Ersatzbusse.',
            explanationAr: 'يصل الترام إلى المحطة الرئيسية فقط، ومن هناك تتوفر حافلات بديلة (Ersatzbusse).',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Kino-Gewinnspiel',
            question: 'Wie kann man zwei Kinokarten gewinnen?',
            options: {
              a: 'Man muss eine Postkarte schicken.',
              b: 'Man muss eine E-Mail schreiben.',
              c: 'Man muss im Studio anrufen.',
            },
            correctKey: 'c',
            transcript: [
              {
                speaker: 'Radiomoderatorin',
                text: 'Jetzt gibt es wieder zwei Freikarten für die Filmpremiere heute Abend im Central-Kino! Wer die richtige Antwort auf unsere Musikfrage weiß, ruft einfach gleich bei uns im Studio unter 0800-554433 an. Viel Glück!',
              },
            ],
            evidenceQuote: 'ruft einfach gleich bei uns im Studio unter 0800-554433 an',
            explanationDe: 'Für die Teilnahme am Gewinnspiel soll man direkt im Studio anrufen.',
            explanationAr: 'للفوز بتذكرتي السينما يجب الاتصال مباشرة بالاستوديو.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden über ihre Pläne für die nächste Woche. Wer macht was? Ordnen Sie den Personen/Tagen (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة يومية بين صديقين حول خططهما للأسبوع القادم. طابق كل عنصر (11–15) مع الإجابة الصحيحة من (a–i). يمكنك سماع المحادثة مرتين.',
        conversationTitle: 'Wochenpläne im Freundeskreis',
        maxPlays: 2,
        transcript: [
          {
            speaker: 'Lukas',
            text: 'Hallo Samira! Hast du nächste Woche Zeit für einen Kaffee? Bei mir ist diesmal ziemlich viel los.',
          },
          {
            speaker: 'Samira',
            text: 'Hi Lukas! Lass uns schauen. Am Montag habe ich schon etwas vor: Ich treffe meine Schwester und wir gehen zusammen ins Schwimmbad.',
          },
          {
            speaker: 'Lukas',
            text: 'Schön! Am Dienstag bin ich leider unterwegs. Ich helfe meinem Nachbarn beim Umzug und trage Kisten in seine neue Wohnung.',
          },
          {
            speaker: 'Samira',
            text: 'Oh, das ist nett von dir! Und was ist mit Mittwoch? Da habe ich am Abend meinen Italienischkurs in der Volkshochschule.',
          },
          {
            speaker: 'Lukas',
            text: 'Kein Problem. Am Donnerstag muss ich leider bis 19 Uhr im Büro bleiben, weil ich ein wichtiges Gespräch mit einem Kunden habe.',
          },
          {
            speaker: 'Samira',
            text: 'Dann bleibt noch der Freitag! Am Freitag habe ich ab 15 Uhr frei. Wollen wir erst im Kulturzentrum die Fotoausstellung anschauen und danach Kaffee trinken?',
          },
          {
            speaker: 'Lukas',
            text: 'Ja, super Idee! Und am Samstag fahre ich übrigens mit dem Zug zu meinen Eltern aufs Land.',
          },
        ],
        options: [
          { key: 'a', label: 'Ins Schwimmbad gehen' },
          { key: 'b', label: 'Einen Kochkurs besuchen' },
          { key: 'c', label: 'Beim Umzug helfen' },
          { key: 'd', label: 'Sprachkurs in der Volkshochschule' },
          { key: 'e', label: 'Länger im Büro arbeiten (Kundengespräch)' },
          { key: 'f', label: 'Eine Fotoausstellung besuchen' },
          { key: 'g', label: 'Zum Zahnarzt gehen' },
          { key: 'h', label: 'Die Eltern auf dem Land besuchen' },
          { key: 'i', label: 'Ein Fahrrad kaufen' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Montag (Samira)',
            correctKey: 'a',
            evidenceQuote: 'Am Montag habe ich schon etwas vor: Ich treffe meine Schwester und wir gehen zusammen ins Schwimmbad.',
            explanationDe: 'Samira geht am Montag mit ihrer Schwester ins Schwimmbad.',
            explanationAr: 'يوم الاثنين تذهب سميرة مع أختها إلى المسبح.',
          },
          {
            number: 12,
            personOrTopic: 'Dienstag (Lukas)',
            correctKey: 'c',
            evidenceQuote: 'Am Dienstag bin ich leider unterwegs. Ich helfe meinem Nachbarn beim Umzug',
            explanationDe: 'Lukas hilft seinem Nachbarn am Dienstag beim Umzug.',
            explanationAr: 'يوم الثلاثاء يساعد لوكاس جاره في نقل الأثاث (Umzug).',
          },
          {
            number: 13,
            personOrTopic: 'Mittwoch (Samira)',
            correctKey: 'd',
            evidenceQuote: 'Und was ist mit Mittwoch? Da habe ich am Abend meinen Italienischkurs in der Volkshochschule.',
            explanationDe: 'Mittwochabend besucht Samira ihren Sprachkurs (Italienisch) an der VHS.',
            explanationAr: 'مساء الأربعاء لدى سميرة دورة لغة إيطالية في مدرسة التعليم الشعبي.',
          },
          {
            number: 14,
            personOrTopic: 'Donnerstag (Lukas)',
            correctKey: 'e',
            evidenceQuote: 'Am Donnerstag muss ich leider bis 19 Uhr im Büro bleiben, weil ich ein wichtiges Gespräch mit einem Kunden habe.',
            explanationDe: 'Am Donnerstag arbeitet Lukas länger im Büro wegen eines Kundengesprächs.',
            explanationAr: 'يوم الخميس يبقى لوكاس في المكتب حتى الساعة 19 بسبب اجتماع مهم مع عميل.',
          },
          {
            number: 15,
            personOrTopic: 'Freitag (Samira & Lukas)',
            correctKey: 'f',
            evidenceQuote: 'Wollen wir erst im Kulturzentrum die Fotoausstellung anschauen und danach Kaffee trinken?',
            explanationDe: 'Am Freitag besuchen beide gemeinsam die Fotoausstellung im Kulturzentrum.',
            explanationAr: 'يوم الجمعة يزوران معاً معرض الصور في المركز الثقافي.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Kulturzentrum)',
        instructionDe:
          'Sie sind im Kulturzentrum „Alte Fabrik“ und lesen die Informationstafel. In welchem Stockwerk finden Sie das Gesuchte? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في المركز الثقافي «Alte Fabrik» وتقرأ لوحة الإرشادات. في أي طابق تجد ما تبحث عنه؟ اختر a أو b أو c.',
        directoryTitle: 'KULTURZENTRUM „ALTE FABRIK“ – Wegweiser',
        directoryLocationTag: 'Kulturzentrum',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Garderobe', 'Schließfächer', 'Toiletten', 'Proberäume für Musikgruppen'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Information & Kasse', 'Buchladen', 'Kulturcafé', 'Ausstellung: Stadtgeschichte'],
          },
          {
            levelCode: '1. OG (1. Stock)',
            areas: ['Großer Konzertsaal', 'Kleines Theater', 'Fotoausstellung „Moderne Architektur“'],
          },
          {
            levelCode: '2. OG (2. Stock)',
            areas: ['Musikbibliothek', 'Kinder-Werkstatt', 'Sprachcafé & Kursräume 201–208'],
          },
          {
            levelCode: '3. OG (3. Stock)',
            areas: ['Verwaltung & Direktion', 'Dachterrasse', 'Kino-Club „Lichtblick“'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten Ihren dicken Mantel abgeben und Ihre Tasche einschließen.',
            options: {
              a: 'Im Untergeschoss (UG).',
              b: 'Im Erdgeschoss (EG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'UG (Untergeschoss): Garderobe, Schließfächer',
            explanationDe: 'Garderobe und Schließfächer befinden sich direkt im Untergeschoss (UG).',
            explanationAr: 'توجد خزانة المعاطف والخزائن المغلقة في الطابق السفلي (UG).',
          },
          {
            number: 2,
            situation: 'Sie wollen Eintrittskarten für ein Konzert kaufen und danach einen Kaffee trinken.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im Erdgeschoss (EG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: 'EG (Erdgeschoss): Information & Kasse, Kulturcafé',
            explanationDe: 'Kasse und Kulturcafé liegen beide im Erdgeschoss.',
            explanationAr: 'يقع شباك التذاكر والمقهى الثقافي كلاهما في الطابق الأرضي (EG).',
          },
          {
            number: 3,
            situation: 'Ihre siebenjährige Tochter möchte am Nachmittag malen und basteln.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: '2. OG (2. Stock): Kinder-Werkstatt',
            explanationDe: 'Die Kinder-Werkstatt befindet sich im 2. OG – weder im 1. noch im 3. Stock, daher ist c richtig.',
            explanationAr: 'ورشة الأطفال في الطابق الثاني (2. OG) وليست في الأول أو الثالث، لذلك الخيار c هو الصحيح.',
          },
          {
            number: 4,
            situation: 'Sie interessieren sich für Fotos von modernen Gebäuden.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im Erdgeschoss (EG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG (1. Stock): Fotoausstellung „Moderne Architektur“',
            explanationDe: 'Die Fotoausstellung „Moderne Architektur“ ist im 1. OG.',
            explanationAr: 'معرض الصور «العمارة الحديثة» موجود في الطابق الأول (1. OG).',
          },
          {
            number: 5,
            situation: 'Sie möchten am Abend einen Film im Kino-Club sehen.',
            options: {
              a: 'Im 2. Stock (2. OG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG (3. Stock): Kino-Club „Lichtblick“',
            explanationDe: 'Der Kino-Club „Lichtblick“ befindet sich im 3. Obergeschoss.',
            explanationAr: 'نادي السينما «Lichtblick» موجود في الطابق الثالث (3. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–). بعد الإرسال ستُظلَّل مواضع الدليل تلقائياً في النص.',
        sourceLabel: 'Stadtzeitung · Kultur & Nachbarschaft',
        articleTitle: 'Ein offenes Wohnzimmer für das ganze Viertel',
        articleParagraphs: [
          'Vor drei Jahren stand die alte Druckerei in der Parkstraße noch leer. Heute treffen sich dort jede Woche mehr als vierhundert Menschen aus der Nachbarschaft. Die freiwilligen Helfer des Vereins „Kultur für alle“ haben das große Gebäude renoviert und daraus ein lebendiges Stadtteilzentrum gemacht.',
          'Von Dienstag bis Sonntag ist das Haus ab 10 Uhr geöffnet. Im hellen Erdgeschoss können Besucher kostenlos Zeitungen lesen, Schach spielen oder eine Tasse Tee trinken. Besonders beliebt ist das Reparatur-Café, das jeden Samstagnachmittag stattfindet. Dort helfen erfahrene Handwerker dabei, kaputte Fahrräder, Toaster oder Lampen wieder fit zu machen. Man bezahlt nur die Ersatzteile.',
          'Auch für Kinder und Jugendliche gibt es viele Angebote. Nach der Schule kommen etwa dreißig Schülerinnen und Schüler zur Hausaufgabenhilfe. Abends finden oft Konzerte junger Bands aus der Stadt statt. Weil das Projekt so erfolgreich ist, möchte die Stadt im nächsten Jahr noch einen kleinen Garten hinter dem Haus anlegen.',
        ],
        items: [
          {
            number: 6,
            statement: 'Das Stadtteilzentrum befindet sich in einer ehemaligen Druckerei.',
            correctKey: 'richtig',
            evidenceQuote: 'Vor drei Jahren stand die alte Druckerei in der Parkstraße noch leer.',
            explanationDe: 'Der Text bestätigt direkt im ersten Satz, dass das Gebäude früher eine alte Druckerei war.',
            explanationAr: 'يؤكد النص في الجملة الأولى أن المبنى كان في السابق مطبعة قديمة (alte Druckerei).',
          },
          {
            number: 7,
            statement: 'Das Kulturzentrum ist auch am Montag ab 10 Uhr geöffnet.',
            correctKey: 'falsch',
            evidenceQuote: 'Von Dienstag bis Sonntag ist das Haus ab 10 Uhr geöffnet.',
            explanationDe: 'Das Haus öffnet von Dienstag bis Sonntag – am Montag ist es geschlossen.',
            explanationAr: 'المبنى مفتوح من الثلاثاء إلى الأحد، أي أنه مغلق يوم الاثنين.',
          },
          {
            number: 8,
            statement: 'Im Reparatur-Café zahlen Besucher für die Hilfe der Handwerker einen festen Stundenpreis.',
            correctKey: 'falsch',
            evidenceQuote: 'Man bezahlt nur die Ersatzteile.',
            explanationDe: 'Die Hilfe der Handwerker kostet nichts; man bezahlt nur die Ersatzteile.',
            explanationAr: 'مساعدة الحرفيين مجانية ويدفع الزائر ثمن قطع الغيار فقط.',
          },
          {
            number: 9,
            statement: 'Schülerinnen und Schüler können dort nachmittags Hilfe bei den Hausaufgaben bekommen.',
            correctKey: 'richtig',
            evidenceQuote: 'Nach der Schule kommen etwa dreißig Schülerinnen und Schüler zur Hausaufgabenhilfe.',
            explanationDe: 'Etwa dreißig Kinder und Jugendliche nutzen nach der Schule die Hausaufgabenhilfe.',
            explanationAr: 'يأتي نحو ثلاثين طالباً وطالبة بعد المدرسة للحصول على مساعدة في الواجبات المنزلية.',
          },
          {
            number: 10,
            statement: 'Die Stadt plant, im nächsten Jahr einen Garten hinter dem Gebäude zu gestalten.',
            correctKey: 'richtig',
            evidenceQuote: 'möchte die Stadt im nächsten Jahr noch einen kleinen Garten hinter dem Haus anlegen.',
            explanationDe: 'Im letzten Satz steht, dass die Stadt im nächsten Jahr einen kleinen Garten anlegen will.',
            explanationAr: 'تخطط المدينة في العام القادم لإنشاء حديقة صغيرة خلف المبنى.',
          },
        ],
      },
      teil3: {
        titleDe: 'Lesen · Teil 3 (Aufgaben 11–15 · Anzeigen a–h oder X)',
        instructionDe:
          'Lesen Sie die fünf Situationen (11–15) und die acht Anzeigen (a–h). Welche Anzeige passt zu welcher Situation? Für genau eine Situation gibt es keine passende Anzeige – wählen Sie dann „X“.',
        instructionAr:
          'اقرأ المواقف الخمسة (11–15) والإعلانات الثمانية (a–h). اختر الإعلان المناسب لكل موقف. هناك موقف واحد فقط لا يناسبه أي إعلان، اختر له «X».',
        ads: [
          {
            key: 'a',
            title: 'Musikschule Klangwelt',
            body: 'Gitarren- und Klavierunterricht für Anfänger und Fortgeschrittene. Einzel- oder Gruppenstunden am Nachmittag und Abend. Kostenlose Probestunde!',
            meta: 'Tel. 030-441122',
          },
          {
            key: 'b',
            title: 'Fahrrad-Flohmarkt am Kulturpark',
            body: 'Jeden ersten Sonntag im Monat von 10 bis 15 Uhr: Geprüfte gebrauchte City- und Kinderräder ab 55 Euro. Verkauf von privat.',
            meta: 'Parkplatz Nord',
          },
          {
            key: 'c',
            title: 'Sprachcafé „Hallo Nachbar!“',
            body: 'Deutsch sprechen in entspannter Atmosphäre bei Kaffee und Kuchen. Jeden Donnerstag 17:30–19:30 Uhr. Eintritt frei, keine Anmeldung nötig.',
            meta: 'Kulturzentrum 2. OG',
          },
          {
            key: 'd',
            title: 'Theater-Workshop für Kinder (6–10 Jahre)',
            body: 'In den Sommerferien spielen wir ein eigenes Theaterstück! Mo–Fr 9–14 Uhr inkl. Mittagessen. Gebühr: 65 Euro.',
            meta: 'www.kinderbuehne-mitte.de',
          },
          {
            key: 'e',
            title: 'Buchhandlung Seitenwind',
            body: 'Romane, Wörterbücher und aktuelle Reiseführer. Wir bestellen jedes Buch innerhalb von 24 Stunden. Mo–Sa 9–19 Uhr.',
            meta: 'Marktstraße 9',
          },
          {
            key: 'f',
            title: 'Fotokurs am Wochenende',
            body: 'Lernen Sie schöne Porträts und Stadtfotos mit Ihrer Kamera zu machen. Samstag & Sonntag, 10–16 Uhr. Kleine Gruppe, max. 8 Personen.',
            meta: 'info@fotoatelier-stadt.de',
          },
          {
            key: 'g',
            title: 'Umzugshilfe „Stark & Schnell“',
            body: 'Studententeam hilft beim Möbeltragen und Transport mit eigenem Transporter. Faire Stundenpreise auch am Samstag.',
            meta: 'Tel. 0176-998877',
          },
          {
            key: 'h',
            title: 'Senioren-Tanztreff',
            body: 'Walzer, Tango und gemütliches Kaffeetrinken für Menschen ab 60 Jahren. Jeden Dienstag von 14 bis 17 Uhr im Bürgerhaus.',
            meta: 'Eintritt 4 Euro',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie möchten ohne Kosten und ohne Anmeldung Ihr Deutsch im Gespräch mit anderen üben.',
            correctKey: 'c',
            evidenceQuote: 'Deutsch sprechen in entspannter Atmosphäre... Eintritt frei, keine Anmeldung nötig.',
            explanationDe: 'Anzeige c (Sprachcafé) ist kostenlos und ohne Anmeldung.',
            explanationAr: 'الإعلان c (مقهى اللغة) مجاني وبدون تسجيل مسبق.',
          },
          {
            number: 12,
            situation: 'Sie haben eine neue Kamera und möchten am Samstag und Sonntag besser fotografieren lernen.',
            correctKey: 'f',
            evidenceQuote: 'Fotokurs am Wochenende · Samstag & Sonntag, 10–16 Uhr.',
            explanationDe: 'Anzeige f bietet genau einen Fotokurs am Samstag und Sonntag an.',
            explanationAr: 'الإعلان f يقدم دورة تصوير فوتوغرافي يومي السبت والأحد.',
          },
          {
            number: 13,
            situation: 'Ihr achtjähriger Sohn hat Sommerferien und spielt gern Theater.',
            correctKey: 'd',
            evidenceQuote: 'Theater-Workshop für Kinder (6–10 Jahre) · In den Sommerferien spielen wir ein eigenes Theaterstück!',
            explanationDe: 'Anzeige d passt genau zum Alter (6–10 Jahre) und zu den Sommerferien.',
            explanationAr: 'الإعلان d يناسب تماماً العمر (6–10 سنوات) وعطلة الصيف.',
          },
          {
            number: 14,
            situation: 'Sie suchen eine günstige Zweizimmerwohnung mit Balkon in der Nähe des Parks.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet eine Mietwohnung an.',
            explanationDe: 'Es gibt zwar Umzugshilfe (g), aber keine Wohnungsanzeige. Deshalb ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لتأجير شقة (الإعلان g لنقل الأثاث فقط)، لذلك الإجابة X.',
          },
          {
            number: 15,
            situation: 'Sie möchten Gitarre spielen lernen und vorher eine Stunde kostenlos ausprobieren.',
            correctKey: 'a',
            evidenceQuote: 'Gitarren- und Klavierunterricht... Kostenlose Probestunde!',
            explanationDe: 'Anzeige a bietet Gitarrenunterricht mit kostenloser Probestunde.',
            explanationAr: 'الإعلان a يقدم دروس جيتار مع حصة تجريبية مجانية.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Formular ausfüllen)',
        instructionDe:
          'Ihr Freund Rami Haddad möchte sich für den Fotokurs im Kulturzentrum anmelden. Lesen Sie die Informationen und ergänzen Sie die 5 fehlenden Angaben (16–20) im Anmeldeformular.',
        instructionAr:
          'يريد صديقك رامي حداد التسجيل في دورة التصوير في المركز الثقافي. اقرأ المعلومات وأكمل الخانات الخمس الناقصة (16–20) في الاستمارة.',
        situationText:
          'Rami Haddad ist 29 Jahre alt und wohnt in der Blumenstraße 18, 60318 Frankfurt. Seine Handynummer ist 0176-5482910 und seine E-Mail-Adresse lautet rami.haddad@mail.de. Er möchte am Wochenend-Fotokurs (Kursnummer K-204) teilnehmen, bringt eine eigene Digitalkamera mit und möchte die Kursgebühr von 45 Euro per Überweisung bezahlen.',
        formTitle: 'ANMELDEFORMULAR · Kulturzentrum „Alte Fabrik“',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Rami Haddad' },
          { label: 'Alter', value: '29 Jahre' },
          { label: 'Kursbezeichnung', value: 'Wochenend-Fotokurs (K-204)' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Straße und Hausnummer',
            placeholder: 'z. B. Blumenstraße 18',
            acceptedAnswers: ['Blumenstraße 18', 'Blumenstr. 18', 'Blumenstrasse 18'],
            displayAnswer: 'Blumenstraße 18',
            evidenceQuote: 'wohnt in der Blumenstraße 18',
            explanationDe: 'Die Straße mit Hausnummer lautet Blumenstraße 18.',
            explanationAr: 'اسم الشارع ورقم المنزل هما Blumenstraße 18.',
          },
          {
            number: 17,
            fieldLabel: 'PLZ und Wohnort',
            placeholder: 'z. B. 60318 Frankfurt',
            acceptedAnswers: ['60318 Frankfurt', '60318 Frankfurt am Main'],
            displayAnswer: '60318 Frankfurt',
            evidenceQuote: '60318 Frankfurt',
            explanationDe: 'Postleitzahl und Stadt sind 60318 Frankfurt.',
            explanationAr: 'الرمز البريدي والمدينة هما 60318 Frankfurt.',
          },
          {
            number: 18,
            fieldLabel: 'Telefon / Mobilnummer',
            placeholder: 'z. B. 0176-5482910',
            acceptedAnswers: ['0176-5482910', '0176 5482910', '01765482910'],
            displayAnswer: '0176-5482910',
            evidenceQuote: 'Seine Handynummer ist 0176-5482910',
            explanationDe: 'Die Mobilnummer aus dem Text ist 0176-5482910.',
            explanationAr: 'رقم الهاتف المحمول المذكور في النص هو 0176-5482910.',
          },
          {
            number: 19,
            fieldLabel: 'Eigene Kamera vorhanden? (Ja / Nein)',
            placeholder: 'Ja oder Nein',
            acceptedAnswers: ['Ja', 'ja, eigene Digitalkamera', 'Digitalkamera'],
            displayAnswer: 'Ja',
            evidenceQuote: 'bringt eine eigene Digitalkamera mit',
            explanationDe: 'Da er eine eigene Digitalkamera mitbringt, lautet die Antwort „Ja“.',
            explanationAr: 'بما أنه سيحضر كاميرته الرقمية الخاصة فالإجابة هي «Ja».',
          },
          {
            number: 20,
            fieldLabel: 'Zahlungsart (Bar / Überweisung)',
            placeholder: 'z. B. Überweisung',
            acceptedAnswers: ['Überweisung', 'per Überweisung', 'Ueberweisung'],
            displayAnswer: 'Überweisung',
            evidenceQuote: 'möchte die Kursgebühr von 45 Euro per Überweisung bezahlen',
            explanationDe: 'Er möchte die Gebühr per Überweisung bezahlen.',
            explanationAr: 'يرغب في دفع رسوم الدورة عبر التحويل البنكي (Überweisung).',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Schreiben Sie eine kurze E-Mail (ca. 30–40 Wörter) an Ihre Freundin Lena. Vergessen Sie Anrede und Gruß nicht und schreiben Sie zu allen drei Punkten.',
        instructionAr:
          'اكتب بريداً إلكترونياً قصيراً (حوالي 30–40 كلمة) لصديقتك لينا. لا تنسَ التحية والخاتمة واكتب حول جميع النقاط الثلاث.',
        recipientLabel: 'An: Lena (Freundin)',
        situationDe:
          'Sie möchten am Samstagabend zusammen mit Ihrer Freundin Lena das Konzert im Kulturzentrum besuchen. Schreiben Sie ihr eine kurze Nachricht.',
        situationAr:
          'ترغب في حضور حفل موسيقي في المركز الثقافي مساء السبت مع صديقتك لينا. اكتب لها رسالة قصيرة.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Wann und wo ist das Konzert?', ar: 'متى وأين يقام الحفل؟' },
          { de: 'Wie viel kosten die Eintrittskarten?', ar: 'كم سعر تذاكر الدخول؟' },
          { de: 'Wann und wo möchten Sie sich treffen?', ar: 'متى وأين تريدان أن تلتقيا؟' },
        ],
        redemittel: [
          { de: 'Liebe Lena, wie geht es dir?', ar: 'عزيزتي لينا، كيف حالك؟' },
          { de: 'Am Samstagabend gibt es ein tolles Konzert im Kulturzentrum.', ar: 'مساء السبت هناك حفل رائع في المركز الثقافي.' },
          { de: 'Die Karten kosten nur ... Euro pro Person.', ar: 'سعر التذاكر ... يورو فقط للشخص.' },
          { de: 'Wollen wir uns um ... Uhr vor dem Eingang treffen?', ar: 'هل نلتقي الساعة ... أمام المدخل؟' },
          { de: 'Ich freue mich auf deine Antwort! Viele Grüße', ar: 'أنتظر ردك بفارغ الصبر! مع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Liebe Lena,\nam Samstagabend um 20 Uhr gibt es ein Jazzkonzert im Kulturzentrum „Alte Fabrik“. Die Karten kosten nur 12 Euro. Hast du Lust mitzukommen? Wir können uns um 19:30 Uhr vor dem Eingang treffen.\nViele Grüße\nNadia',
        modelSolutionAr:
          'عزيزتي لينا،\nيقام مساء السبت الساعة 20:00 حفل جاز في المركز الثقافي «Alte Fabrik». سعر التذاكر 12 يورو فقط. هل لديك رغبة في المجيء معي؟ يمكننا أن نلتقي الساعة 19:30 أمام المدخل.\nمع أطيب التحيات\nنادية',
      },
    },
    sprechen: {
      durationMinutes: 15,
      maxPoints: 15,
      teil1: {
        titleDe: 'Sprechen · Teil 1 (Sich vorstellen + Buchstabieren & Zahlen)',
        instructionDe:
          'Stellen Sie sich Ihrem Partner / Ihrer Partnerin anhand der 7 Stichwortkarten vor. Danach beantworten Sie zwei kurze Rückfragen zum Buchstabieren und zu Zahlen/Telefonnummern.',
        instructionAr:
          'قدّم نفسك لزميلك باستخدام البطاقات السبع، ثم أجب عن سؤالين قصيرين حول التهجئة والأرقام/رقم الهاتف.',
        keywordCards: [
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Tariq Al-Said.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 28 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Jordanien.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie jetzt?', sampleAnswerDe: 'Ich wohne seit einem Jahr in Frankfurt.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch und ein bisschen Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Elektriker und mache gerade einen Deutschkurs.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was sind Ihre Hobbys?', sampleAnswerDe: 'In meiner Freizeit spiele ich gern Fußball und fotografiere.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Nachnamen oder Ihren Straßennamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم عائلتك أو اسم شارعك من فضلك؟',
          exampleWord: 'Gartenstraße',
          sampleAnswerDe: 'Gern: G – A – R – T – E – N – S – T – R – A – ß – E.',
        },
        followUpNumbers: {
          promptDe: 'Wie ist Ihre Telefonnummer oder Ihre Postleitzahl?',
          promptAr: 'ما هو رقم هاتفك أو الرمز البريدي الخاص بك؟',
          exampleValue: '0176 / 54 82 910 · PLZ 60318',
          sampleAnswerDe: 'Meine Handynummer ist null-eins-sieben-sechs, vierundfünfzig, zweiundachtzig, neun-eins-null.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den zwei Alltagsthemen. Stellen Sie Ihrem Partner / Ihrer Partnerin eine passende Frage und beantworten Sie seine / ihre Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول الموضوعين اليوميين. اطرح سؤالاً مناسباً على زميلك وأجب عن أسئلته.',
        themeA: {
          themeTitleDe: 'Thema A: Freizeit & Kultur',
          themeTitleAr: 'الموضوع A: وقت الفراغ والثقافة',
          cards: [
            { word: 'Wochenende', wordAr: 'عطلة نهاية الأسبوع', sampleQuestionDe: 'Was machst du meistens am Wochenende?', sampleAnswerDe: 'Am Wochenende schlafe ich lange und treffe meine Freunde im Park.' },
            { word: 'Kino / Konzert', wordAr: 'سينما / حفل', sampleQuestionDe: 'Gehst du lieber ins Kino oder in ein Konzert?', sampleAnswerDe: 'Ich gehe sehr gern ins Kino, besonders bei spannenden Filmen.' },
            { word: 'Sport', wordAr: 'رياضة', sampleQuestionDe: 'Welchen Sport machst du gern?', sampleAnswerDe: 'Ich schwimme zweimal pro Woche im Hallenbad.' },
            { word: 'Musik', wordAr: 'موسيقى', sampleQuestionDe: 'Welche Musik hörst du am liebsten?', sampleAnswerDe: 'Beim Kochen höre ich gern ruhige Gitarrenmusik oder Radio.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Wohnen & Nachbarschaft',
          themeTitleAr: 'الموضوع B: السكن والجيرة',
          cards: [
            { word: 'Wohnung', wordAr: 'شقة', sampleQuestionDe: 'Wie groß ist deine Wohnung?', sampleAnswerDe: 'Meine Wohnung hat zwei Zimmer, eine kleine Küche und einen Balkon.' },
            { word: 'Nachbarn', wordAr: 'الجيران', sampleQuestionDe: 'Wie sind deine Nachbarn?', sampleAnswerDe: 'Meine Nachbarn sind sehr freundlich und wir grüßen uns immer im Treppenhaus.' },
            { word: 'Miete', wordAr: 'الإيجار', sampleQuestionDe: 'Findest du die Mieten in deiner Stadt teuer?', sampleAnswerDe: 'Ja, im Zentrum sind die Mieten leider ziemlich hoch.' },
            { word: 'Stadtteil', wordAr: 'الحي', sampleQuestionDe: 'Was gefällt dir an deinem Stadtteil besonders?', sampleAnswerDe: 'Es gibt viele Geschäfte, eine U-Bahn-Station und einen schönen Park.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie und Ihr Partner / Ihre Partnerin möchten zusammen ein Kulturzentrum besuchen und danach etwas essen. Vergleichen Sie Ihre Terminkalender für Samstag und finden Sie eine gemeinsame Uhrzeit.',
        instructionAr:
          'تريد أنت وزميلك زيارة المركز الثقافي معاً ثم تناول الطعام. قارن جدولي المواعيد ليوم السبت واتفقا على وقت مشترك.',
        taskTitleDe: 'Gemeinsamer Besuch im Kulturzentrum (Samstag)',
        scenarioDe:
          'Finden Sie einen passenden Zeitraum am Samstag, sprechen Sie über den Treffpunkt und entscheiden Sie, wie Sie dorthin fahren.',
        scenarioAr:
          'ابحثا عن وقت مناسب يوم السبت، واتفقا على مكان اللقاء وكيفية الذهاب إلى هناك.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Samstag', time: '09:00 – 11:30', activity: 'Einkaufen auf dem Wochenmarkt', busy: true },
          { day: 'Samstag', time: '12:00 – 14:00', activity: 'Mittagessen bei der Familie', busy: true },
          { day: 'Samstag', time: '14:30 – 18:30', activity: 'Frei', busy: false },
          { day: 'Samstag', time: '19:00 – 21:00', activity: 'Deutsch-Lerngruppe online', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Samstag', time: '09:00 – 13:00', activity: 'Arbeiten in der Bäckerei', busy: true },
          { day: 'Samstag', time: '13:30 – 15:00', activity: 'Pause zu Hause', busy: true },
          { day: 'Samstag', time: '15:30 – 19:00', activity: 'Frei', busy: false },
          { day: 'Samstag', time: '19:30 – 21:30', activity: 'Besuch bei Freunden', busy: true },
        ],
        redemittel: [
          { de: 'Wann hast du am Samstag Zeit?', ar: 'متى لديك وقت يوم السبت؟' },
          { de: 'Am Vormittag kann ich leider nicht, weil ich ...', ar: 'في الصباح لا أستطيع للأسف لأنني...' },
          { de: 'Passt es dir um 15:30 Uhr?', ar: 'هل يناسبك الساعة 15:30؟' },
          { de: 'Ja, das passt super! Wo sollen wir uns treffen?', ar: 'نعم، هذا مناسب جداً! أين نلتقي؟' },
          { de: 'Wir können mit der Straßenbahn fahren.', ar: 'يمكننا الذهاب بالترام.' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wollen wir am Samstag zusammen ins Kulturzentrum gehen? Wann hast du Zeit?' },
          { speaker: 'B', text: 'Gern! Am Vormittag muss ich leider bis 13 Uhr arbeiten. Wie wäre es um 15:30 Uhr?' },
          { speaker: 'A', text: '15:30 Uhr passt bei mir perfekt! Ab 19 Uhr habe ich wieder einen Termin, also haben wir drei Stunden Zeit.' },
          { speaker: 'B', text: 'Super! Sollen wir uns um 15:30 Uhr direkt vor dem Eingang der Alten Fabrik treffen?' },
          { speaker: 'A', text: 'Einverstanden! Ich fahre mit der U-Bahn dorthin. Bis Samstag!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * SET 02 · EINKAUFSZENTRUM & SERVICE IM ALLTAG
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-02',
    setNumber: 2,
    code: 'A2-SET-02',
    titleDe: 'Modellprüfung Set 02 · Einkaufszentrum & Konsum',
    subtitleDe: 'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Einkaufszentrum, Mode & Reklamation',
    themeAr: 'مركز التسوق، الأزياء والخدمات اليومية',
    wegweiserTheme: 'Einkaufszentrum',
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
          'Sie hören fünf Telefonansagen. Ergänzen Sie die fehlende Angabe in den Telefonnotizen (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية. أكمل المعلومة الناقصة في الملاحظات (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Möbelhaus Nord',
            noteHeader: 'Telefonnotiz · Sofalieferung',
            notePrefix: 'Lieferung kommt am',
            fieldLabel: 'Wochentag',
            noteSuffix: 'zwischen 9 und 12 Uhr',
            placeholder: 'z. B. Freitag',
            acceptedAnswers: ['Freitag', 'am Freitag'],
            displayAnswer: 'Freitag',
            transcript: [
              {
                speaker: 'Möbelhaus Nord',
                text: 'Guten Tag, hier spricht der Lieferdienst von Möbelhaus Nord. Ihr bestelltes Sofa sollte eigentlich am Donnerstag kommen, aber unser LKW ist in der Werkstatt. Wir liefern das Sofa nun am Freitag zwischen 9 und 12 Uhr. Vielen Dank für Ihr Verständnis.',
              },
            ],
            evidenceQuote: 'Wir liefern das Sofa nun am Freitag zwischen 9 und 12 Uhr.',
            explanationDe: 'Der neue Liefertag ist Freitag statt Donnerstag.',
            explanationAr: 'يوم التوصيل الجديد هو الجمعة (Freitag) بدلاً من الخميس.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Änderungsschneiderei Blitz',
            noteHeader: 'Telefonnotiz · Wintermantel',
            notePrefix: 'Abholung möglich ab',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 14:00',
            acceptedAnswers: ['14:00', '14', '14 Uhr', '14.00', '14:00 Uhr'],
            displayAnswer: '14:00',
            transcript: [
              {
                speaker: 'Schneiderei Blitz',
                text: 'Hallo Frau Demir, hier ist die Schneiderei Blitz im Einkaufszentrum. Der neue Reißverschluss an Ihrem Mantel ist heute Mittag fertig. Sie können den Mantel heute ab 14:00 Uhr bei uns abholen. Der Preis ist 18 Euro.',
              },
            ],
            evidenceQuote: 'Sie können den Mantel heute ab 14:00 Uhr bei uns abholen.',
            explanationDe: 'Der Mantel kann ab 14:00 Uhr abgeholt werden.',
            explanationAr: 'يمكن استلام المعطف اليوم ابتداءً من الساعة 14:00.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Elektronikmarkt TechPlus',
            noteHeader: 'Telefonnotiz · Kundenservice',
            notePrefix: 'Ansprechpartner im Service ist Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Krüger',
            acceptedAnswers: ['Krüger', 'Krueger', 'Herr Krüger'],
            displayAnswer: 'Krüger',
            transcript: [
              {
                speaker: 'TechPlus Service',
                text: 'Guten Tag, hier ist der Elektronikmarkt TechPlus. Ihr Laptop wurde repariert und getestet. Bitte fragen Sie bei der Abholung an der Information nach Herrn Krüger, K-R-Ü-G-E-R. Er übergibt Ihnen das Gerät und die neue Garantie.',
              },
            ],
            evidenceQuote: 'fragen Sie bei der Abholung an der Information nach Herrn Krüger, K-R-Ü-G-E-R',
            explanationDe: 'Der Ansprechpartner heißt Herr Krüger.',
            explanationAr: 'اسم الموظف المسؤول هو السيد Krüger.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Bäckerei Sonnenschein',
            noteHeader: 'Telefonnotiz · Tortenbestellung',
            notePrefix: 'Preis für die Schokoladentorte:',
            fieldLabel: 'Preis in Euro',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 26',
            acceptedAnswers: ['26', '26,00', '26 Euro', '26 €'],
            displayAnswer: '26',
            transcript: [
              {
                speaker: 'Bäckerei Sonnenschein',
                text: 'Hallo Herr Nassar, hier spricht die Bäckerei Sonnenschein. Wir haben Ihre Bestellung für die große Schokoladentorte notiert. Mit der persönlichen Aufschrift kostet die Torte genau 26 Euro. Wir backen sie frisch für Samstagmorgen.',
              },
            ],
            evidenceQuote: 'kostet die Torte genau 26 Euro',
            explanationDe: 'Die Torte mit Aufschrift kostet 26 Euro.',
            explanationAr: 'تكلفة الكعكة مع الكتابة الشخصية هي 26 يورو.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Optik Klarblick',
            noteHeader: 'Telefonnotiz · Neue Brille',
            notePrefix: 'Filiale befindet sich am',
            fieldLabel: 'Platz / Straße',
            placeholder: 'z. B. Rathausplatz 5',
            acceptedAnswers: ['Rathausplatz 5', 'Rathausplatz5'],
            displayAnswer: 'Rathausplatz 5',
            transcript: [
              {
                speaker: 'Optik Klarblick',
                text: 'Guten Tag, hier ist Optik Klarblick. Ihre neue Lesebrille ist angekommen. Bitte holen Sie sie in unserer Hauptfiliale am Rathausplatz 5 ab, da unser kleiner Laden am Bahnhof diese Woche renoviert wird.',
              },
            ],
            evidenceQuote: 'holen Sie sie in unserer Hauptfiliale am Rathausplatz 5 ab',
            explanationDe: 'Die Brille muss in der Filiale am Rathausplatz 5 abgeholt werden.',
            explanationAr: 'يجب استلام النظارة من الفرع الرئيسي في العنوان Rathausplatz 5.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen. Wählen Sie jeweils a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو. اختر الإجابة الصحيحة (a أو b أو c). يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Sonderöffnung im Einkaufszentrum',
            question: 'Bis wann sind die Geschäfte am Samstag geöffnet?',
            options: {
              a: 'Bis 18 Uhr.',
              b: 'Bis 20 Uhr.',
              c: 'Bis 22 Uhr.',
            },
            correctKey: 'c',
            transcript: [
              {
                speaker: 'Radiowerbung',
                text: 'Lange Einkaufsnacht in der Stadtgalerie! Diesen Samstag bleiben alle 90 Geschäfte nicht wie sonst bis 20 Uhr, sondern sogar bis 22 Uhr geöffnet. Ab 19 Uhr spielt eine Band im Erdgeschoss.',
              },
            ],
            evidenceQuote: 'nicht wie sonst bis 20 Uhr, sondern sogar bis 22 Uhr geöffnet',
            explanationDe: 'Wegen der langen Einkaufsnacht sind die Geschäfte bis 22 Uhr offen.',
            explanationAr: 'بسبب ليلة التسوق الطويلة تبقى المحلات مفتوحة حتى الساعة 22.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Supermarkt-Rückruf',
            question: 'Was sollen Kunden mit dem Apfelsaft „Obstgarten“ tun?',
            options: {
              a: 'Ihn im Kühlschrank lagern.',
              b: 'Ihn im Laden zurückgeben.',
              c: 'Ihn vor dem Trinken abkochen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Verbrauchermeldung',
                text: 'Wichtiger Hinweis für Kunden: Der naturtrübe Apfelsaft der Marke „Obstgarten“ mit dem Datum 12. Oktober wird zurückgerufen, weil einige Flaschen nicht richtig verschlossen sind. Bitte bringen Sie die Flaschen in den Supermarkt zurück; Sie erhalten Ihr Geld auch ohne Kassenbon erstattet.',
              },
            ],
            evidenceQuote: 'Bitte bringen Sie die Flaschen in den Supermarkt zurück',
            explanationDe: 'Kunden sollen die Flaschen zurückbringen und bekommen ihr Geld zurück.',
            explanationAr: 'يُطلب من الزبائن إعادة الزجاجات إلى السوبرماركت لاسترداد النقود.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Parkhaus-Information',
            question: 'Was ist am Wochenende im Parkhaus Zentrum neu?',
            options: {
              a: 'Man kann dort zwei Stunden gratis parken.',
              b: 'Das Parkhaus ist wegen Bauarbeiten geschlossen.',
              c: 'Man kann nur noch mit Bargeld zahlen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Stadtradio',
                text: 'Gute Nachrichten für alle Einkaufsbummler: Ab diesem Wochenende schenkt die Stadt allen Autofahrern im Parkhaus Zentrum die ersten zwei Stunden Parkzeit. Erst ab der dritten Stunde fällt die normale Gebühr von zwei Euro an.',
              },
            ],
            evidenceQuote: 'schenkt die Stadt allen Autofahrern im Parkhaus Zentrum die ersten zwei Stunden Parkzeit',
            explanationDe: 'Die ersten zwei Stunden sind am Wochenende kostenlos.',
            explanationAr: 'الساعتان الأوليان للوقوف مجانيتان في عطلة نهاية الأسبوع.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Neuer Wochenmarkt',
            question: 'Was kann man auf dem neuen Abendmarkt am Donnerstag kaufen?',
            options: {
              a: 'Gebrauchte Möbel und Bücher.',
              b: 'Frische Lebensmittel aus der Region.',
              c: 'Nur Blumen und Pflanzen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Lokalnachrichten',
                text: 'Wer tagsüber arbeitet, hat jetzt eine tolle Alternative: Jeden Donnerstag von 16 bis 20 Uhr findet auf dem Südplatz der neue Abendmarkt statt. Regionale Bauern verkaufen dort Käse, Brot, Gemüse und frisches Obst direkt vom Hof.',
              },
            ],
            evidenceQuote: 'Regionale Bauern verkaufen dort Käse, Brot, Gemüse und frisches Obst',
            explanationDe: 'Auf dem Abendmarkt gibt es frische regionale Lebensmittel.',
            explanationAr: 'يباع في السوق المسائي منتجات غذائية طازجة من المنطقة.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Spendenaktion Kleidung',
            question: 'Wohin soll man gut erhaltene Winterjacken bringen?',
            options: {
              a: 'Zum Rathaus.',
              b: 'Zur Feuerwehr.',
              c: 'Zur Stadtmission am Nordbahnhof.',
            },
            correctKey: 'c',
            transcript: [
              {
                speaker: 'Radiosprecher',
                text: 'Die jährliche Winterkleidung-Sammlung hat begonnen. Wenn Sie warme Jacken, Schals oder Schuhe spenden möchten, können Sie diese täglich von 9 bis 17 Uhr bei der Stadtmission direkt am Nordbahnhof abgeben.',
              },
            ],
            evidenceQuote: 'bei der Stadtmission direkt am Nordbahnhof abgeben',
            explanationDe: 'Die Abgabestelle ist die Stadtmission am Nordbahnhof.',
            explanationAr: 'مكان تسليم الملابس الشتوية هو Stadtmission عند المحطة الشمالية.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Geschwistern über Geschenke für die Familie. Wer bekommt welches Geschenk? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين أخ وأخته حول هدايا العائلة. طابق كل شخص (11–15) مع الهدية الصحيحة من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Geschenke einkaufen im Einkaufszentrum',
        maxPlays: 2,
        transcript: [
          { speaker: 'Mona', text: 'Super, dass wir zusammen ins Einkaufszentrum fahren! Lass uns kurz unsere Geschenkliste prüfen.' },
          { speaker: 'Yusuf', text: 'Gute Idee. Für Mama habe ich schon im Buchladen ein schönes Kochbuch über mediterrane Küche gesehen.' },
          { speaker: 'Mona', text: 'Das gefällt ihr bestimmt! Und was schenken wir Papa? Er wünscht sich doch schon lange eine warme Mütze für seine Spaziergänge.' },
          { speaker: 'Yusuf', text: 'Genau, eine graue Wollmütze! Für unseren kleinen Neffen Tim kaufen wir im Spielwarengeschäft einen bunten Fußball.' },
          { speaker: 'Mona', text: 'Perfekt, Tim spielt jeden Tag draußen. Und was ist mit Oma? Letztes Jahr hat sie einen Schal bekommen.' },
          { speaker: 'Yusuf', text: 'Dieses Jahr nehmen wir für Oma eine edle Teekanne aus Porzellan. Die habe ich im zweiten Stock gesehen.' },
          { speaker: 'Mona', text: 'Wunderbar! Und für unsere Tante Layla holen wir noch zwei Eintrittskarten für das Theater. Dann haben wir alle!' },
        ],
        options: [
          { key: 'a', label: 'Ein Kochbuch' },
          { key: 'b', label: 'Eine warme Wollmütze' },
          { key: 'c', label: 'Ein Paar Laufschuhe' },
          { key: 'd', label: 'Einen Fußball' },
          { key: 'e', label: 'Einen Blumenstrauß' },
          { key: 'f', label: 'Eine Teekanne aus Porzellan' },
          { key: 'g', label: 'Eine Armbanduhr' },
          { key: 'h', label: 'Zwei Theaterkarten' },
          { key: 'i', label: 'Eine Kaffeemaschine' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Mutter (Mama)',
            correctKey: 'a',
            evidenceQuote: 'Für Mama habe ich schon im Buchladen ein schönes Kochbuch über mediterrane Küche gesehen.',
            explanationDe: 'Die Mutter bekommt ein mediterranes Kochbuch.',
            explanationAr: 'ستحصل الأم على كتاب طبخ (Kochbuch).',
          },
          {
            number: 12,
            personOrTopic: 'Vater (Papa)',
            correctKey: 'b',
            evidenceQuote: 'Er wünscht sich doch schon lange eine warme Mütze... Genau, eine graue Wollmütze!',
            explanationDe: 'Für den Vater kaufen sie eine warme Wollmütze.',
            explanationAr: 'سيشتريان للأب قبعة صوفية دافئة (Wollmütze).',
          },
          {
            number: 13,
            personOrTopic: 'Neffe Tim',
            correctKey: 'd',
            evidenceQuote: 'Für unseren kleinen Neffen Tim kaufen wir im Spielwarengeschäft einen bunten Fußball.',
            explanationDe: 'Tim bekommt einen bunten Fußball.',
            explanationAr: 'سيحصل ابن الأخ تيم على كرة قدم.',
          },
          {
            number: 14,
            personOrTopic: 'Großmutter (Oma)',
            correctKey: 'f',
            evidenceQuote: 'Dieses Jahr nehmen wir für Oma eine edle Teekanne aus Porzellan.',
            explanationDe: 'Oma erhält dieses Jahr eine Teekanne aus Porzellan.',
            explanationAr: 'ستحصل الجدة على إبريق شاي من الخزف.',
          },
          {
            number: 15,
            personOrTopic: 'Tante Layla',
            correctKey: 'h',
            evidenceQuote: 'Und für unsere Tante Layla holen wir noch zwei Eintrittskarten für das Theater.',
            explanationDe: 'Für Tante Layla besorgen sie zwei Theaterkarten.',
            explanationAr: 'للعمة ليلى سيشتريان تذكرتين للمسرح.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Einkaufszentrum)',
        instructionDe:
          'Sie sind im Einkaufszentrum „Stadtgalerie“ und lesen den Wegweiser. Wo finden Sie das Gesuchte? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في مركز التسوق «Stadtgalerie» وتقرأ لوحة الطوابق. أين تجد ما تبحث عنه؟ اختر a أو b أو c.',
        directoryTitle: 'EINKAUFSZENTRUM „STADTGALERIE“ – Wegweiser',
        directoryLocationTag: 'Einkaufszentrum',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Supermarkt FrischMarkt', 'Bäckerei', 'Apotheke', 'Schlüsseldienst', 'Parkhaus-Zugang'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Information', 'Parfümerie & Kosmetik', 'Blumenladen', 'Schmuck & Uhren', 'Buchhandlung'],
          },
          {
            levelCode: '1. OG (1. Stock)',
            areas: ['Damenmode', 'Herrenmode', 'Schuhgeschäft', 'Änderungsschneiderei'],
          },
          {
            levelCode: '2. OG (2. Stock)',
            areas: ['Kindermode', 'Spielwaren', 'Sportartikel', 'Haushaltswaren & Geschirr'],
          },
          {
            levelCode: '3. OG (3. Stock)',
            areas: ['Elektro- und Computermarkt', 'Handy-Reparatur', 'Food-Court & Eiscafé', 'Kundentoiletten'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie brauchen Hustensaft und Kopfschmerztabletten.',
            options: {
              a: 'Im Untergeschoss (UG).',
              b: 'Im Erdgeschoss (EG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'UG (Untergeschoss): Apotheke',
            explanationDe: 'Die Apotheke befindet sich im Untergeschoss.',
            explanationAr: 'توجد الصيدلية في الطابق السفلي (UG).',
          },
          {
            number: 2,
            situation: 'Sie möchten sich neue Sportschuhe und einen Fußball kaufen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG (2. Stock): Sportartikel',
            explanationDe: 'Sportartikel befinden sich im 2. Obergeschoss.',
            explanationAr: 'مستلزمات الرياضة موجودة في الطابق الثاني (2. OG).',
          },
          {
            number: 3,
            situation: 'Der Bildschirm Ihres Smartphones ist gesprungen und muss repariert werden.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: '3. OG (3. Stock): Handy-Reparatur',
            explanationDe: 'Die Handy-Reparatur liegt im 3. OG – weder im 1. noch im 2. Stock (daher c).',
            explanationAr: 'إصلاح الهواتف في الطابق الثالث (3. OG) وليس الأول أو الثاني، لذلك الإجابة c.',
          },
          {
            number: 4,
            situation: 'Sie möchten eine neue Hose kürzer nähen lassen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG (1. Stock): Änderungsschneiderei',
            explanationDe: 'Die Änderungsschneiderei befindet sich im 1. Stock.',
            explanationAr: 'توجد ورشة تعديل الملابس (Änderungsschneiderei) في الطابق الأول.',
          },
          {
            number: 5,
            situation: 'Sie möchten zum Geburtstag Ihrer Kollegin frische Rosen kaufen.',
            options: {
              a: 'Im Untergeschoss (UG).',
              b: 'Im Erdgeschoss (EG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: 'EG (Erdgeschoss): Blumenladen',
            explanationDe: 'Der Blumenladen ist im Erdgeschoss.',
            explanationAr: 'محل الزهور موجود في الطابق الأرضي (EG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Artikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Wirtschaft & Alltag',
        articleTitle: 'Zweite Chance für gute Kleidung: Secondhand liegt im Trend',
        articleParagraphs: [
          'Immer mehr junge und ältere Kunden kaufen ihre Kleidung heute nicht mehr nur neu, sondern in Secondhand-Läden. In der Innenstadt hat vor sechs Monaten das Geschäft „Kleiderkreis“ eröffnet, und die Inhaberin Katrin Sommer ist sehr zufrieden. Jeden Tag kommen zahlreiche Gäste, die nach Jacken, Jeans oder Taschen suchen.',
          'Viele Käufer schätzen vor allem die günstigen Preise. Ein guter Wintermantel kostet dort oft nur zwanzig bis dreißig Euro statt über hundert Euro. Aber das Geld ist nicht der einzige Grund. „Viele Menschen denken heute stärker an die Umwelt und möchten weniger Müll produzieren“, erklärt Katrin Sommer. Bevor ein Kleidungsstück verkauft wird, prüft das Team jeden Knopf und jeden Reißverschluss sorgfältig.',
          'Wer selbst saubere Kleidung im Schrank hat, die nicht mehr passt, kann sie dienstags und donnerstags im Laden abgeben. Als Dankeschön erhält man keinen Bargeldbetrag, sondern einen Gutschein für den nächsten Einkauf im Geschäft. Einmal im Monat organisiert „Kleiderkreis“ außerdem eine kleine Tauschparty bei Kaffee und Musik.',
        ],
        items: [
          {
            number: 6,
            statement: 'Das Geschäft „Kleiderkreis“ gibt es schon seit sechs Jahren.',
            correctKey: 'falsch',
            evidenceQuote: 'In der Innenstadt hat vor sechs Monaten das Geschäft „Kleiderkreis“ eröffnet',
            explanationDe: 'Es hat vor sechs Monaten eröffnet, nicht vor sechs Jahren.',
            explanationAr: 'افتُتح المحل قبل ستة أشهر وليس ست سنوات.',
          },
          {
            number: 7,
            statement: 'Kunden kaufen Secondhand-Kleidung sowohl wegen der Preise als auch für die Umwelt.',
            correctKey: 'richtig',
            evidenceQuote: 'Viele Menschen denken heute stärker an die Umwelt und möchten weniger Müll produzieren',
            explanationDe: 'Der Artikel nennt sowohl günstige Preise als auch Umweltschutz als Gründe.',
            explanationAr: 'يذكر المقال أن الأسعار المناسبة وحماية البيئة هما السببان الرئيسيان.',
          },
          {
            number: 8,
            statement: 'Das Team kontrolliert die Kleidung vor dem Verkauf auf Schäden.',
            correctKey: 'richtig',
            evidenceQuote: 'Bevor ein Kleidungsstück verkauft wird, prüft das Team jeden Knopf und jeden Reißverschluss sorgfältig.',
            explanationDe: 'Jedes Kleidungsstück wird vor dem Verkauf gründlich geprüft.',
            explanationAr: 'يفحص الفريق كل زر وسحاب بدقة قبل عرض الملابس للبيع.',
          },
          {
            number: 9,
            statement: 'Wenn man eigene Kleidung abgibt, bekommt man sofort Bargeld dafür.',
            correctKey: 'falsch',
            evidenceQuote: 'Als Dankeschön erhält man keinen Bargeldbetrag, sondern einen Gutschein für den nächsten Einkauf',
            explanationDe: 'Man erhält kein Bargeld, sondern einen Einkaufsgutschein.',
            explanationAr: 'لا يحصل الشخص على مال نقدي بل على قسيمة شراء (Gutschein).',
          },
          {
            number: 10,
            statement: 'Jeden Monat findet im Laden eine Tauschparty statt.',
            correctKey: 'richtig',
            evidenceQuote: 'Einmal im Monat organisiert „Kleiderkreis“ außerdem eine kleine Tauschparty',
            explanationDe: 'Einmal pro Monat wird eine Tauschparty organisiert.',
            explanationAr: 'ينظم المحل مرة واحدة في الشهر حفلة لتبادل الملابس.',
          },
        ],
      },
      teil3: {
        titleDe: 'Lesen · Teil 3 (Aufgaben 11–15 · Anzeigen a–h oder X)',
        instructionDe:
          'Lesen Sie die fünf Situationen (11–15) und die acht Anzeigen (a–h). Wählen Sie die passende Anzeige oder „X“, wenn keine Anzeige passt (genau einmal).',
        instructionAr:
          'اقرأ المواقف الخمسة (11–15) والإعلانات الثمانية (a–h). اختر الإعلان المناسب أو «X» عند عدم وجود إعلان مناسب (مرة واحدة فقط).',
        ads: [
          {
            key: 'a',
            title: 'Lieferdienst „Frischbox“',
            body: 'Wir liefern Obst, Gemüse und Milchprodukte direkt nach Hause – auch abends bis 21 Uhr. Erste Lieferung versandkostenfrei!',
            meta: 'www.frischbox-stadt.de',
          },
          {
            key: 'b',
            title: 'Schuhreparatur Meister Horn',
            body: 'Neue Absätze, Sohlen und Taschenreparatur in 24 Stunden. Faire Preise, seit 30 Jahren in der Fußgängerzone.',
            meta: 'Hauptstraße 41',
          },
          {
            key: 'c',
            title: 'Aushilfe für Samstag gesucht!',
            body: 'Unsere Bäckerei im Einkaufszentrum sucht freundliche Verkäufer/innen für Samstags (8–14 Uhr). Gute Bezahlung, auch für Studierende.',
            meta: 'Tel. 040-771234',
          },
          {
            key: 'd',
            title: 'Kinderbetreuung „Spielinsel“',
            body: 'In Ruhe einkaufen! Wir betreuen Kinder von 3 bis 9 Jahren täglich von 10 bis 18 Uhr im 2. OG der Stadtgalerie. 3 Euro pro Stunde.',
            meta: '2. OG neben Spielwaren',
          },
          {
            key: 'e',
            title: 'Elektro-Ankauf & Reparatur',
            body: 'Wir reparieren Kaffeemaschinen, Staubsauger und Mixer aller Marken. Kostenvoranschlag gratis.',
            meta: 'Werkstatt West, Mo–Fr',
          },
          {
            key: 'f',
            title: 'Kochkurs „Schnell nach Feierabend“',
            body: 'Gesunde Gerichte in 20 Minuten! Mittwochs 18:30–20:30 Uhr. Zutaten inklusive, 24 Euro pro Abend.',
            meta: 'Genuss-Studio Mitte',
          },
          {
            key: 'g',
            title: 'Fahrschule SicherStart',
            body: 'Führerschein Klasse B mit Intensivkurs in 4 Wochen. Theorie auf Deutsch, Englisch und Arabisch möglich.',
            meta: 'Bahnhofstraße 12',
          },
          {
            key: 'h',
            title: 'Textilreinigung Weiß & Fein',
            body: 'Hemden, Anzüge, Gardinen und Brautkleider professionell gereinigt und gebügelt. Express-Service über Nacht.',
            meta: 'Mo–Sa 8–19 Uhr',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie möchten in Ruhe einkaufen, während Ihr fünfjähriger Sohn gut betreut spielt.',
            correctKey: 'd',
            evidenceQuote: 'Wir betreuen Kinder von 3 bis 9 Jahren täglich von 10 bis 18 Uhr im 2. OG',
            explanationDe: 'Die Kinderbetreuung „Spielinsel“ (d) betreut Kinder von 3 bis 9 Jahren während des Einkaufs.',
            explanationAr: 'إعلان رعاية الأطفال «Spielinsel» (d) يناسب الأطفال من عمر 3 إلى 9 سنوات أثناء التسوق.',
          },
          {
            number: 12,
            situation: 'Ihre Kaffeemaschine funktioniert nicht mehr und soll repariert werden.',
            correctKey: 'e',
            evidenceQuote: 'Wir reparieren Kaffeemaschinen, Staubsauger und Mixer aller Marken.',
            explanationDe: 'Anzeige e repariert Kaffeemaschinen aller Marken.',
            explanationAr: 'الإعلان e يصلح ماكينات القهوة من جميع الماركات.',
          },
          {
            number: 13,
            situation: 'Sie sind Student/in und suchen einen Nebenjob am Samstagvormittag.',
            correctKey: 'c',
            evidenceQuote: 'sucht freundliche Verkäufer/innen für Samstags (8–14 Uhr)... auch für Studierende.',
            explanationDe: 'Die Bäckerei (c) sucht eine Samstags-Aushilfe von 8 bis 14 Uhr.',
            explanationAr: 'المخبز في الإعلان c يبحث عن موظف مساعد يوم السبت صباحاً للطلاب أيضاً.',
          },
          {
            number: 14,
            situation: 'Sie möchten morgen früh Ihren Anzug sauber und gebügelt abholen.',
            correctKey: 'h',
            evidenceQuote: 'Anzüge... professionell gereinigt und gebügelt. Express-Service über Nacht.',
            explanationDe: 'Anzeige h bietet Anzugreinigung mit Express-Service über Nacht.',
            explanationAr: 'الإعلان h يقدم تنظيف وكوي البدلات مع خدمة سريعة خلال الليل.',
          },
          {
            number: 15,
            situation: 'Sie möchten ein gebrauchtes Auto mit Automatikgetriebe kaufen.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige verkauft gebrauchte Autos.',
            explanationDe: 'Es gibt nur eine Fahrschule (g), aber keinen Autoverkauf. Daher ist X richtig.',
            explanationAr: 'لا يوجد إعلان لبيع السيارات المستعملة (الإعلان g مدرسة قيادة فقط)، لذا الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Bestellformular ausfüllen)',
        instructionDe:
          'Ihre Nachbarin Frau Salma Benali möchte eine Kundenkarte im Einkaufszentrum „Stadtgalerie“ bestellen. Ergänzen Sie die 5 fehlenden Angaben (16–20).',
        instructionAr:
          'تريد جارتك السيدة سلمى بنعلي طلب بطاقة زبون في مركز التسوق. أكمل البيانات الخمس الناقصة (16–20).',
        situationText:
          'Frau Salma Benali wurde am 04.11.1987 geboren und wohnt in der Schulstraße 9, 20095 Hamburg. Ihre E-Mail-Adresse ist salma.benali@web.de. Sie möchte die Karte per Post nach Hause geschickt bekommen und interessiert sich besonders für Angebote aus der Abteilung Mode.',
        formTitle: 'ANTRAG AUF KUNDENKARTE · Stadtgalerie',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Salma Benali' },
          { label: 'Land', value: 'Deutschland' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Geburtsdatum',
            placeholder: 'TT.MM.JJJJ',
            acceptedAnswers: ['04.11.1987', '4.11.1987', '04.11.87'],
            displayAnswer: '04.11.1987',
            evidenceQuote: 'wurde am 04.11.1987 geboren',
            explanationDe: 'Das Geburtsdatum ist der 04.11.1987.',
            explanationAr: 'تاريخ الميلاد هو 04.11.1987.',
          },
          {
            number: 17,
            fieldLabel: 'Straße und Hausnummer',
            placeholder: 'z. B. Schulstraße 9',
            acceptedAnswers: ['Schulstraße 9', 'Schulstr. 9', 'Schulstrasse 9'],
            displayAnswer: 'Schulstraße 9',
            evidenceQuote: 'wohnt in der Schulstraße 9',
            explanationDe: 'Straße und Hausnummer: Schulstraße 9.',
            explanationAr: 'الشارع ورقم المنزل: Schulstraße 9.',
          },
          {
            number: 18,
            fieldLabel: 'PLZ und Ort',
            placeholder: 'z. B. 20095 Hamburg',
            acceptedAnswers: ['20095 Hamburg'],
            displayAnswer: '20095 Hamburg',
            evidenceQuote: '20095 Hamburg',
            explanationDe: 'Postleitzahl und Stadt: 20095 Hamburg.',
            explanationAr: 'الرمز البريدي والمدينة: 20095 Hamburg.',
          },
          {
            number: 19,
            fieldLabel: 'E-Mail-Adresse',
            placeholder: 'name@beispiel.de',
            acceptedAnswers: ['salma.benali@web.de'],
            displayAnswer: 'salma.benali@web.de',
            evidenceQuote: 'Ihre E-Mail-Adresse ist salma.benali@web.de',
            explanationDe: 'E-Mail-Adresse laut Text: salma.benali@web.de.',
            explanationAr: 'البريد الإلكتروني حسب النص: salma.benali@web.de.',
          },
          {
            number: 20,
            fieldLabel: 'Lieferart der Karte (Post / Abholung)',
            placeholder: 'Post oder Abholung',
            acceptedAnswers: ['Post', 'per Post'],
            displayAnswer: 'Post',
            evidenceQuote: 'möchte die Karte per Post nach Hause geschickt bekommen',
            explanationDe: 'Sie möchte die Kundenkarte per Post erhalten.',
            explanationAr: 'ترغب في استلام البطاقة عبر البريد (Post).',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Schreiben Sie eine kurze E-Mail (ca. 30–40 Wörter) an den Kundenservice eines Online-Shops. Schreiben Sie zu allen drei Punkten.',
        instructionAr:
          'اكتب رسالة بريد إلكتروني قصيرة (حوالي 30–40 كلمة) إلى خدمة العملاء في متجر إلكتروني حول النقاط الثلاث.',
        recipientLabel: 'An: Kundenservice „ModeDirekt“',
        situationDe:
          'Sie haben vor einer Woche eine Winterjacke im Online-Shop bestellt, aber die Jacke ist zu klein und hat eine falsche Farbe.',
        situationAr:
          'طلبت معطفاً شتوياً قبل أسبوع من متجر إلكتروني، لكن المعطف صغير جداً ولونه خطأ.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Was haben Sie bestellt und wann?', ar: 'ماذا طلبت ومتى؟' },
          { de: 'Was ist das Problem mit der Jacke?', ar: 'ما هي المشكلة في المعطف؟' },
          { de: 'Was möchten Sie jetzt (Umtausch oder Geld zurück)?', ar: 'ماذا تريد الآن (استبدال أم استرداد النقود)؟' },
        ],
        redemittel: [
          { de: 'Sehr geehrte Damen und Herren,', ar: 'السيدات والسادة المحترمون،' },
          { de: 'vor einer Woche habe ich bei Ihnen eine ... bestellt.', ar: 'قبل أسبوع طلبت منكم...' },
          { de: 'Leider passt die Größe nicht und die Farbe ist falsch.', ar: 'للأسف المقاس غير مناسب واللون خاطئ.' },
          { de: 'Ich möchte die Jacke gern zurückschicken und umtauschen.', ar: 'أود إرجاع المعطف واستبداله.' },
          { de: 'Mit freundlichen Grüßen', ar: 'مع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Sehr geehrte Damen und Herren,\nvor einer Woche habe ich bei Ihnen eine Winterjacke bestellt. Leider ist die Jacke zu klein und sie ist blau statt schwarz. Ich möchte die Jacke gern zurückschicken und in Größe L in Schwarz umtauschen. Vielen Dank!\nMit freundlichen Grüßen\nKarim Mansour',
        modelSolutionAr:
          'السيدات والسادة المحترمون،\nطلبت منكم قبل أسبوع معطفاً شتوياً. للأسف المعطف صغير جداً ولونه أزرق بدلاً من الأسود. أود إرجاع المعطف واستبداله بمقاس L وباللون الأسود. شكراً جزيلاً!\nمع أطيب التحيات\nكريم منصور',
      },
    },
    sprechen: {
      durationMinutes: 15,
      maxPoints: 15,
      teil1: {
        titleDe: 'Sprechen · Teil 1 (Sich vorstellen + Buchstabieren & Zahlen)',
        instructionDe:
          'Stellen Sie sich mit Hilfe der 7 Stichwortkarten vor und beantworten Sie anschließend Fragen zum Buchstabieren und zu Zahlen.',
        instructionAr:
          'قدّم نفسك باستخدام البطاقات السبع، ثم أجب عن أسئلة التهجئة والأرقام.',
        keywordCards: [
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie ist Ihr Name?', sampleAnswerDe: 'Mein Name ist Amina El-Hadi.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 32 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Aus welchem Land kommen Sie?', sampleAnswerDe: 'Ich komme aus Marokko.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne mit meiner Familie in Hamburg.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Französisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was machen Sie beruflich?', sampleAnswerDe: 'Ich arbeite als Verkäuferin in einem Modegeschäft.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in Ihrer Freizeit?', sampleAnswerDe: 'Ich backe gern Kuchen und gehe oft spazieren.' },
        ],
        followUpSpelling: {
          promptDe: 'Bitte buchstabieren Sie Ihren Vornamen oder den Namen Ihrer Stadt.',
          promptAr: 'يرجى تهجئة اسمك الأول أو اسم مدينتك.',
          exampleWord: 'Hamburg',
          sampleAnswerDe: 'H – A – M – B – U – R – G.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Hausnummer und Ihre Telefonnummer?',
          promptAr: 'ما رقم منزلك ورقم هاتفك؟',
          exampleValue: 'Hausnummer 9 · Tel. 040 / 77 12 34',
          sampleAnswerDe: 'Meine Hausnummer ist neun und meine Telefonnummer ist null-vier-null, sieben-sieben, eins-zwei, drei-vier.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Stellen Sie sich gegenseitig Fragen zu den Wortkarten der beiden Themen und antworten Sie in ganzen Sätzen.',
        instructionAr:
          'تبادلا الأسئلة حول بطاقات الكلمات في الموضوعين وأجيبا بجمل كاملة.',
        themeA: {
          themeTitleDe: 'Thema A: Einkaufen & Geld',
          themeTitleAr: 'الموضوع A: التسوق والمال',
          cards: [
            { word: 'Supermarkt', wordAr: 'سوبرماركت', sampleQuestionDe: 'Wie oft gehst du im Supermarkt einkaufen?', sampleAnswerDe: 'Ich gehe zweimal in der Woche im Supermarkt einkaufen.' },
            { word: 'Kleidung', wordAr: 'ملابس', sampleQuestionDe: 'Wo kaufst du am liebsten Kleidung?', sampleAnswerDe: 'Ich kaufe Kleidung gern im Einkaufszentrum, weil ich sie dort anprobieren kann.' },
            { word: 'Online-Shop', wordAr: 'متجر إلكتروني', sampleQuestionDe: 'Bestellst du oft Sachen im Internet?', sampleAnswerDe: 'Manchmal bestelle ich Bücher oder Elektronik online.' },
            { word: 'Sonderangebot', wordAr: 'عرض خاص', sampleQuestionDe: 'Achtest du beim Einkaufen auf Sonderangebote?', sampleAnswerDe: 'Ja, bei Kaffee und Obst schaue ich immer auf gute Angebote.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Essen & Trinken',
          themeTitleAr: 'الموضوع B: الطعام والشراب',
          cards: [
            { word: 'Frühstück', wordAr: 'الفطور', sampleQuestionDe: 'Was isst du morgens zum Frühstück?', sampleAnswerDe: 'Morgens esse ich gern Brot mit Käse und trinke Tee.' },
            { word: 'Lieblingsessen', wordAr: 'الطعام المفضل', sampleQuestionDe: 'Was ist dein Lieblingsessen?', sampleAnswerDe: 'Mein Lieblingsessen ist gegrilltes Gemüse mit Reis.' },
            { word: 'Restaurant', wordAr: 'مطعم', sampleQuestionDe: 'Gehst du oft ins Restaurant?', sampleAnswerDe: 'Nur an besonderen Tagen, zum Beispiel zum Geburtstag.' },
            { word: 'Kochen', wordAr: 'الطبخ', sampleQuestionDe: 'Kochst du gern selbst zu Hause?', sampleAnswerDe: 'Ja, ich koche fast jeden Abend frisch für meine Familie.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten zusammen ein Geburtstagsgeschenk für Ihre gemeinsame Deutschlehrerin kaufen. Finden Sie einen freien Termin am Freitagnachmittag.',
        instructionAr:
          'تريدان شراء هدية عيد ميلاد مشتركة لمعلمة اللغة الألمانية. ابحثا عن وقت مناسب عصر يوم الجمعة.',
        taskTitleDe: 'Gemeinsam einkaufen in der Stadtgalerie (Freitag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Freitag, vereinbaren Sie Uhrzeit und Treffpunkt und überlegen Sie, welches Geschenk Sie kaufen.',
        scenarioAr:
          'قارنا جدولي يوم الجمعة، واتفقا على الوقت ومكان اللقاء ونوع الهدية.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Freitag', time: '09:00 – 13:00', activity: 'Deutschkurs A2', busy: true },
          { day: 'Freitag', time: '13:30 – 15:00', activity: 'Arzttermin', busy: true },
          { day: 'Freitag', time: '15:30 – 18:30', activity: 'Frei', busy: false },
          { day: 'Freitag', time: '19:00 – 21:00', activity: 'Abendessen mit Freunden', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Freitag', time: '09:00 – 13:00', activity: 'Deutschkurs A2', busy: true },
          { day: 'Freitag', time: '13:30 – 16:00', activity: 'Kinder von der Schule abholen', busy: true },
          { day: 'Freitag', time: '16:30 – 19:00', activity: 'Frei', busy: false },
          { day: 'Freitag', time: '19:30 – 21:00', activity: 'Sportverein', busy: true },
        ],
        redemittel: [
          { de: 'Hast du am Freitagnachmittag Zeit?', ar: 'هل لديك وقت عصر يوم الجمعة؟' },
          { de: 'Um 15 Uhr geht es leider nicht, ich muss ...', ar: 'الساعة 15 لا يناسبني للأسف، يجب أن...' },
          { de: 'Wie wäre es um 16:30 Uhr?', ar: 'ما رأيك في الساعة 16:30؟' },
          { de: 'Was sollen wir unserer Lehrerin schenken?', ar: 'ماذا نهدي لمعلمتنا؟' },
          { de: 'Gute Idee! Ich bringe eine Karte zum Unterschreiben mit.', ar: 'فكرة رائعة! سأحضر بطاقة للتوقيع عليها.' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann können wir am Freitag das Geschenk für unsere Lehrerin kaufen?' },
          { speaker: 'B', text: 'Nach dem Kurs muss ich meine Kinder abholen. Ab 16:30 Uhr habe ich Zeit.' },
          { speaker: 'A', text: '16:30 Uhr passt super! Ich habe bis 18:30 Uhr frei. Treffen wir uns am Eingang der Stadtgalerie?' },
          { speaker: 'B', text: 'Ja, sehr gern! Ich denke, Blumen und ein schönes Buch sind ein tolles Geschenk.' },
          { speaker: 'A', text: 'Prima Idee! Dann bis Freitag um 16:30 Uhr.' },
        ],
      },
    },
  },
];
