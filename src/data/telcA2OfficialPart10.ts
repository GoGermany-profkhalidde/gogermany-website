import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_10: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 16 · TECHNIK- & ELEKTRONIKMARKT
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-16',
    setNumber: 16,
    code: 'A2-SET-16',
    titleDe: 'Modellprüfung Set 16 · Technik- & Elektronikmarkt',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Technik, Handy & Computer im Alltag',
    themeAr: 'متجر الإلكترونيات، الهواتف والكمبيوتر',
    wegweiserTheme: 'Technik- & Elektronikmarkt',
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
          'Sie hören fünf Telefonansagen rund um Technik, Reparatur und Elektronik. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول التقنية والإصلاح والإلكترونيات. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Handy-Reparaturservice',
            noteHeader: 'Telefonnotiz · Display-Reparatur',
            notePrefix: 'Reparaturkosten insgesamt:',
            fieldLabel: 'Betrag',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 75',
            acceptedAnswers: ['75', '75 Euro', '75 €', '75,00'],
            displayAnswer: '75',
            transcript: [
              {
                speaker: 'TechFix Service',
                text: 'Guten Tag Herr Nouri, hier ist der Handy-Reparaturservice im Elektronikmarkt. Ihr neues Display ist eingebaut und Ihr Smartphone funktioniert wieder einwandfrei. Die Reparatur kostet insgesamt 75 Euro. Sie können es ab sofort abholen.',
              },
            ],
            evidenceQuote: 'Die Reparatur kostet insgesamt 75 Euro.',
            explanationDe: 'Die Display-Reparatur kostet 75 Euro.',
            explanationAr: 'تكلفة إصلاح شاشة الهاتف هي 75 يورو.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Internet-Techniker',
            noteHeader: 'Telefonnotiz · WLAN-Anschluss',
            notePrefix: 'Techniker kommt am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Dienstag',
            acceptedAnswers: ['Dienstag', 'am Dienstag'],
            displayAnswer: 'Dienstag',
            transcript: [
              {
                speaker: 'NetCom Kundenservice',
                text: 'Guten Tag Frau Salih, vielen Dank für Ihren neuen Internetvertrag. Unser Techniker kommt am Dienstag zwischen 13 und 16 Uhr zu Ihnen nach Hause, um Ihren WLAN-Router anzuschließen. Bitte halten Sie den Zugang zum Keller frei.',
              },
            ],
            evidenceQuote: 'Unser Techniker kommt am Dienstag zwischen 13 und 16 Uhr',
            explanationDe: 'Der Internet-Techniker kommt am Dienstag.',
            explanationAr: 'يأتي فني الإنترنت يوم الثلاثاء (Dienstag).',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Waschmaschinen-Lieferung',
            noteHeader: 'Telefonnotiz · Abholung / Lieferung',
            notePrefix: 'Lieferung beginnt um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 11:30',
            acceptedAnswers: ['11:30', '11.30', '11:30 Uhr', 'halb zwölf'],
            displayAnswer: '11:30',
            transcript: [
              {
                speaker: 'ElektroWelt Logistik',
                text: 'Hallo Herr Mansour, wir liefern morgen Ihre neue Waschmaschine und nehmen das alte Gerät kostenlos mit. Unser Lieferwagen ist um 11:30 Uhr bei Ihnen. Bitte klingeln Sie kurz durch, falls niemand zu Hause ist.',
              },
            ],
            evidenceQuote: 'Unser Lieferwagen ist um 11:30 Uhr bei Ihnen.',
            explanationDe: 'Die Waschmaschine wird um 11:30 Uhr geliefert.',
            explanationAr: 'موعد توصيل الغسالة هو الساعة 11:30.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Abholstation für Online-Bestellungen',
            noteHeader: 'Telefonnotiz · Bestellter Laptop',
            notePrefix: 'Abholung an Schalter',
            fieldLabel: 'Schalter / Nummer',
            placeholder: 'z. B. 4',
            acceptedAnswers: ['4', 'Schalter 4', 'Nr. 4'],
            displayAnswer: '4',
            transcript: [
              {
                speaker: 'TechnikMarkt Abholservice',
                text: 'Guten Tag, Ihre Online-Bestellung – der Laptop mit Tasche – ist heute eingetroffen. Sie müssen nicht an der normalen Kasse warten, sondern können Ihr Paket direkt an Schalter 4 im Erdgeschoss abholen.',
              },
            ],
            evidenceQuote: 'direkt an Schalter 4 im Erdgeschoss abholen.',
            explanationDe: 'Das Paket liegt an Schalter 4 bereit.',
            explanationAr: 'يمكن استلام اللابتوب مباشرة من الشباك رقم 4 (Schalter 4).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Computer-Beratung',
            noteHeader: 'Telefonnotiz · Ansprechpartner',
            notePrefix: 'Ihr Fachberater heißt Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Krause',
            acceptedAnswers: ['Krause', 'Herr Krause'],
            displayAnswer: 'Krause',
            transcript: [
              {
                speaker: 'PC-Abteilung',
                text: 'Guten Tag Frau Zaki, wir haben das gewünschte Drucker-Modell jetzt wieder auf Lager. Wenn Sie morgen vorbeikommen, fragen Sie bitte direkt nach unserem Fachberater Herrn Krause, K-R-A-U-S-E.',
              },
            ],
            evidenceQuote: 'nach unserem Fachberater Herrn Krause, K-R-A-U-S-E.',
            explanationDe: 'Der Fachberater heißt Herr Krause.',
            explanationAr: 'اسم المستشار المختص هو السيد Krause.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Technik und Alltag. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول التقنية والحياة اليومية. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Kostenloses Stadt-WLAN',
            question: 'Wo funktioniert das neue kostenlose Stadt-WLAN ab heute?',
            options: {
              a: 'Auf allen großen Plätzen und in den städtischen Bussen.',
              b: 'Nur im Bahnhofstunnel.',
              c: 'Nur für Personen über sechzig Jahre.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Lokalradio',
                text: 'Kostenlos surfen unterwegs: Ab heute steht das schnelle Stadt-WLAN ohne Passwort auf allen großen Plätzen in der Innenstadt und erstmals auch in sämtlichen städtischen Linienbussen zur Verfügung.',
              },
            ],
            evidenceQuote: 'auf allen großen Plätzen in der Innenstadt und erstmals auch in sämtlichen städtischen Linienbussen',
            explanationDe: 'Das kostenlose WLAN funktioniert auf großen Plätzen und in den Bussen.',
            explanationAr: 'يعمل الإنترنت المجاني في الساحات الكبرى وفي جميع حافلات المدينة.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Alte Handys richtig entsorgen',
            question: 'Wo kann man kaputte alte Handys und Kabel kostenlos abgeben?',
            options: {
              a: 'Im normalen Hausmüll in der Küche.',
              b: 'In jedem größeren Elektronikmarkt an der Sammelbox.',
              c: 'Man muss dafür 15 Euro Entsorgungsgebühr zahlen.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Umwelt-Tipp',
                text: 'Alte Handys, Ladegeräte und kleine Kopfhörer gehören niemals in den Hausmüll! In jedem größeren Elektronikmarkt und sogar in vielen Supermärkten stehen kostenlose Sammelboxen für Elektroschrott bereit.',
              },
            ],
            evidenceQuote: 'In jedem größeren Elektronikmarkt und sogar in vielen Supermärkten stehen kostenlose Sammelboxen',
            explanationDe: 'Kaputte Kleingeräte gibt man kostenlos an Sammelboxen im Elektronikmarkt ab.',
            explanationAr: 'يمكن تسليم الهواتف والكابلات القديمة مجاناً في صناديق التجميع بمتاجر الإلكترونيات.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Strom sparen mit Geräten',
            question: 'Wie spart man laut Verbraucherschutz am leichtesten Strom im Wohnzimmer?',
            options: {
              a: 'Fernseher und Spielkonsolen mit einer schaltbaren Steckerleiste ganz ausschalten.',
              b: 'Alle Geräte Tag und Nacht eingeschaltet lassen.',
              c: 'Nur noch Kerzen benutzen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Verbrauchertipp',
                text: 'Viele Geräte verbrauchen auch im Standby-Modus heimlich Strom. Verbraucherschützer empfehlen deshalb eine einfache schaltbare Steckerleiste: Mit einem einzigen Klick trennen Sie Fernseher, Receiver und Konsole komplett vom Strom.',
              },
            ],
            evidenceQuote: 'empfehlen deshalb eine einfache schaltbare Steckerleiste: Mit einem einzigen Klick trennen Sie Fernseher',
            explanationDe: 'Eine schaltbare Steckerleiste schaltet Geräte komplett aus und spart Strom.',
            explanationAr: 'استخدام مشترك كهربائي بمفتاح إيقاف يفصل الأجهزة تماماً ويوفر الكهرباء.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Smartphone-Kurs für Senioren',
            question: 'Was lernen die Teilnehmer im kostenlosen Smartphone-Kurs am Donnerstag?',
            options: {
              a: 'Wie man Apps programmiert.',
              b: 'Wie man Fotos verschickt, Fahrkarten bucht und sicher im Netz bleibt.',
              c: 'Wie man ein kaputtes Handy selbst repariert.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Stadtnachrichten',
                text: 'Keine Angst vor moderner Technik: Am Donnerstagvormittag bietet das Bürgerhaus wieder einen geduldigen Smartphone-Kurs für Senioren an. Geübt werden das Verschicken von Fotos, das Buchen von Bahntickets und sicheres Surfen.',
              },
            ],
            evidenceQuote: 'Geübt werden das Verschicken von Fotos, das Buchen von Bahntickets und sicheres Surfen.',
            explanationDe: 'Die Teilnehmer üben Fotos verschicken, Fahrkarten buchen und sicheres Surfen.',
            explanationAr: 'يتعلم المشاركون إرسال الصور وحجز التذاكر والتصفح الآمن.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Garantie beim Elektronikkauf',
            question: 'Was sollte man nach dem Kauf eines Laptops unbedingt gut aufbewahren?',
            options: {
              a: 'Den Kassenbon oder die Rechnung.',
              b: 'Nur die bunte Werbebroschüre.',
              c: 'Man braucht für eine Garantie überhaupt keinen Nachweis.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Ratgeber Recht',
                text: 'Neuen Laptop oder Kopfhörer gekauft? Bewahren Sie den Kassenbon oder die digitale Rechnung unbedingt mindestens zwei Jahre lang gut auf – am besten als Foto auf dem Handy. Nur damit können Sie bei einem Defekt die Garantie nutzen.',
              },
            ],
            evidenceQuote: 'Bewahren Sie den Kassenbon oder die digitale Rechnung unbedingt mindestens zwei Jahre lang gut auf',
            explanationDe: 'Man sollte Kassenbon oder Rechnung für die Garantie aufbewahren.',
            explanationAr: 'يجب الاحتفاظ بإيصال الشراء أو الفاتورة للاستفادة من الضمان.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden im Elektronikmarkt. Was kauft oder sucht welche Person? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقين في متجر الإلكترونيات حول ما يبحث عنه أصدقاؤهما. طابق كل شخص (11–15) مع الجهاز الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Im Technikmarkt: Wer sucht welches Gerät?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Tobias', text: 'Hallo Youssef! Was machst du heute im Elektronikmarkt? Brauchst du ein neues Handy?' },
          { speaker: 'Youssef', text: 'Hallo Tobias! Mein Handy funktioniert noch super, aber ich brauche dringend kabellose Kopfhörer für den Weg zur Arbeit.' },
          { speaker: 'Tobias', text: 'Gute Idee! Ich bin für meine Mutter hier – ihre alte Kaffeemaschine ist kaputt, deshalb suche ich eine neue Filterkaffeemaschine für sie.' },
          { speaker: 'Youssef', text: 'Oh, die sind im ersten Stock! Übrigens habe ich gerade deine Schwester Katja bei den Computern gesehen.' },
          { speaker: 'Tobias', text: 'Ja, Katja studiert jetzt Informatik und kauft heute einen schnellen Laserdrucker für ihre Studienunterlagen.' },
          { speaker: 'Youssef', text: 'Und kauft dein Vater sich auch etwas?' },
          { speaker: 'Tobias', text: 'Mein Vater fotografiert so gern im Urlaub – er schaut sich gerade eine kleine Digitalkamera an. Und mein Cousin Omar wollte noch eine tragbare Powerbank mitnehmen, weil sein Handyakku immer so schnell leer ist.' },
        ],
        options: [
          { key: 'a', label: 'Kabellose Kopfhörer für unterwegs' },
          { key: 'b', label: 'Eine neue Filterkaffeemaschine' },
          { key: 'c', label: 'Einen schnellen Laserdrucker fürs Studium' },
          { key: 'd', label: 'Eine kleine Digitalkamera für den Urlaub' },
          { key: 'e', label: 'Eine tragbare Powerbank fürs Handy' },
          { key: 'f', label: 'Einen großen Fernseher für das Wohnzimmer' },
          { key: 'g', label: 'Eine Spielkonsole mit zwei Controllern' },
          { key: 'h', label: 'Einen neuen Staubsauger' },
          { key: 'i', label: 'Eine intelligente Armbanduhr (Smartwatch)' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Youssef',
            correctKey: 'a',
            evidenceQuote: 'ich brauche dringend kabellose Kopfhörer für den Weg zur Arbeit.',
            explanationDe: 'Youssef sucht kabellose Kopfhörer.',
            explanationAr: 'يبحث يوسف عن سماعات لاسلكية للطريق إلى العمل.',
          },
          {
            number: 12,
            personOrTopic: 'Tobias’ Mutter',
            correctKey: 'b',
            evidenceQuote: 'deshalb suche ich eine neue Filterkaffeemaschine für sie.',
            explanationDe: 'Für Tobias’ Mutter wird eine Filterkaffeemaschine gesucht.',
            explanationAr: 'يبحث توبياس عن آلة قهوة جديدة لوالدته.',
          },
          {
            number: 13,
            personOrTopic: 'Katja',
            correctKey: 'c',
            evidenceQuote: 'kauft heute einen schnellen Laserdrucker für ihre Studienunterlagen.',
            explanationDe: 'Katja kauft einen Laserdrucker fürs Studium.',
            explanationAr: 'تشتري كاتيا طابعة ليزر سريعة لأوراق الدراسة.',
          },
          {
            number: 14,
            personOrTopic: 'Tobias’ Vater',
            correctKey: 'd',
            evidenceQuote: 'er schaut sich gerade eine kleine Digitalkamera an.',
            explanationDe: 'Tobias’ Vater interessiert sich für eine kleine Digitalkamera.',
            explanationAr: 'ينظر والد توبياس إلى كاميرا رقمية صغيرة للإجازة.',
          },
          {
            number: 15,
            personOrTopic: 'Omar',
            correctKey: 'e',
            evidenceQuote: 'mein Cousin Omar wollte noch eine tragbare Powerbank mitnehmen',
            explanationDe: 'Omar möchte eine tragbare Powerbank kaufen.',
            explanationAr: 'يريد عمر شراء شاحن متنقل (Powerbank) لهاتفه.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Technik- & Elektronikmarkt)',
        instructionDe:
          'Sie sind im Technik- und Elektronikmarkt und lesen den Stockwerk-Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في متجر التقنية والإلكترونيات وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'TECHNIK- & ELEKTRONIKMARKT – Wegweiser',
        directoryLocationTag: 'Technik- & Elektronikmarkt',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Reparatur-Werkstatt & Handy-Soforthilfe', 'Umtausch, Garantie & Reklamation', 'Sammelbox für alte Elektrogeräte & Batterien'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Smartphones, Tablets & Handyzubehör', 'Kopfhörer, Bluetooth-Lautsprecher & Smartwatches', 'Online-Abholstation (Schalter 4) & Kassen'],
          },
          {
            levelCode: '1. OG',
            areas: ['Küche & Haushalt: Kaffeemaschinen, Toaster & Mixer', 'Großgeräte: Waschmaschinen, Kühlschränke & Herde', 'Staubsauger & Bügeleisen'],
          },
          {
            levelCode: '2. OG',
            areas: ['Laptops, Desktop-PCs & Monitore', 'Drucker, Scanner, Tinte & Bürobedarf', 'WLAN-Router, Kabel & Speicherkarten'],
          },
          {
            levelCode: '3. OG',
            areas: ['Fernseher, Heimkino & Beamer', 'Digitalkameras, Objektive & Fotodrucker', 'Gaming & Spielkonsolen'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie suchen ein neues Ladekabel und kabellose Kopfhörer für Ihr Smartphone.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Smartphones, Tablets & Handyzubehör · Kopfhörer',
            explanationDe: 'Handyzubehör und Kopfhörer finden Sie im Erdgeschoss.',
            explanationAr: 'ملحقات الهاتف والسماعات في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie möchten einen neuen Kühlschrank und einen Mixer für Ihre Küche kaufen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Küche & Haushalt: Kaffeemaschinen, Toaster & Mixer · Großgeräte: Waschmaschinen, Kühlschränke',
            explanationDe: 'Kühlschränke und Mixer befinden sich im 1. OG.',
            explanationAr: 'الثلاجات والخلاطات ومستلزمات المطبخ في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Ihr Drucker braucht neue Tintenpatronen und Sie suchen einen WLAN-Router.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Drucker, Scanner, Tinte & Bürobedarf · WLAN-Router',
            explanationDe: 'Druckertinte und WLAN-Router gibt es im 2. OG.',
            explanationAr: 'حبر الطابعة وأجهزة الراوتر موجودة في الطابق الثاني (2. OG).',
          },
          {
            number: 4,
            situation: 'Das Display Ihres Handys ist gesprungen und Sie möchten es sofort reparieren lassen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Reparatur-Werkstatt & Handy-Soforthilfe',
            explanationDe: 'Die Reparatur-Werkstatt ist im Untergeschoss (UG) – nicht im EG oder 3. OG, also c.',
            explanationAr: 'ورشة إصلاح الهواتف في الطابق السفلي (UG) وليس في EG أو 3. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten eine neue Digitalkamera für Ihren nächsten Urlaub aussuchen.',
            options: {
              a: 'Im 2. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG: Digitalkameras, Objektive & Fotodrucker',
            explanationDe: 'Digitalkameras befinden sich im 3. OG.',
            explanationAr: 'الكاميرات الرقمية موجودة في الطابق الثالث (3. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Technik & Alltag · Digital leben',
        articleTitle: 'Reparieren statt wegwerfen: Warum generalüberholte Handys immer beliebter werden',
        articleParagraphs: [
          'Früher kauften viele Menschen alle zwei Jahre ein brandneues Smartphone, sobald der alte Akku etwas schwächer wurde. Heute denken immer mehr Verbraucher anders darüber. Ein neues Top-Gerät kostet oft fast tausend Euro, obwohl ältere Modelle im Alltag für Nachrichten, Fotos und Internet noch problemlos ausreichen.',
          'Deshalb entscheiden sich vor allem junge Erwachsene und Familien zunehmend für eine günstige Reparatur oder für ein sogenanntes generalüberholtes Handy. Solche gebrauchten Geräte werden von Fachleuten gründlich gereinigt, getestet und oft mit einem ganz neuen Akku ausgestattet. Käufer sparen dabei nicht selten dreißig bis fünfzig Prozent im Vergleich zum Neupreis und erhalten trotzdem mindestens ein Jahr Garantie.',
          'Auch für die Umwelt ist dieser Trend ein großer Gewinn. Für die Herstellung eines einzigen neuen Smartphones werden seltene Rohstoffe und viel Energie benötigt. Wer sein Gerät ein oder zwei Jahre länger nutzt, schont das Klima und seinen eigenen Geldbeutel zugleich. Immer mehr Städte fördern kleine Reparaturen heute sogar mit einem eigenen Zuschuss.',
        ],
        items: [
          {
            number: 6,
            statement: 'Für Nachrichten, Fotos und Internet reichen auch ältere Smartphones im Alltag meistens noch aus.',
            correctKey: 'richtig',
            evidenceQuote: 'obwohl ältere Modelle im Alltag für Nachrichten, Fotos und Internet noch problemlos ausreichen.',
            explanationDe: 'Laut Text reichen ältere Modelle für alltägliche Aufgaben problemlos aus.',
            explanationAr: 'بحسب النص، تكفي الموديلات الأقدم تماماً للرسائل والصور والإنترنت يومياً.',
          },
          {
            number: 7,
            statement: 'Auf generalüberholte Handys bekommen Käufer überhaupt keine Garantie.',
            correctKey: 'falsch',
            evidenceQuote: 'und erhalten trotzdem mindestens ein Jahr Garantie.',
            explanationDe: 'Käufer erhalten mindestens ein Jahr Garantie.',
            explanationAr: 'يحصل المشتري على ضمان لمدة سنة واحدة على الأقل.',
          },
          {
            number: 8,
            statement: 'Bei einem generalüberholten Gerät kann man oft 30 bis 50 Prozent Geld sparen.',
            correctKey: 'richtig',
            evidenceQuote: 'Käufer sparen dabei nicht selten dreißig bis fünfzig Prozent im Vergleich zum Neupreis',
            explanationDe: 'Man spart oft 30 bis 50 Prozent gegenüber dem Neupreis.',
            explanationAr: 'غالباً ما يوفر المشتري بين 30 إلى 50 بالمئة مقارنة بسعر الجهاز الجديد.',
          },
          {
            number: 9,
            statement: 'Ein Smartphone länger zu benutzen ist schlecht für das Klima.',
            correctKey: 'falsch',
            evidenceQuote: 'Wer sein Gerät ein oder zwei Jahre länger nutzt, schont das Klima und seinen eigenen Geldbeutel zugleich.',
            explanationDe: 'Eine längere Nutzung schont das Klima und spart Geld.',
            explanationAr: 'استخدام الهاتف لفترة أطول يحمي المناخ ويوفر المال في الوقت نفسه.',
          },
          {
            number: 10,
            statement: 'Generalüberholte Handys werden vor dem Verkauf von Fachleuten geprüft und gereinigt.',
            correctKey: 'richtig',
            evidenceQuote: 'Solche gebrauchten Geräte werden von Fachleuten gründlich gereinigt, getestet und oft mit einem ganz neuen Akku ausgestattet.',
            explanationDe: 'Fachleute reinigen und testen die Geräte gründlich.',
            explanationAr: 'يقوم المختصون بتنظيف وفحص الأجهزة المستعملة بدقة قبل بيعها.',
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
            title: 'Secondhand-Laptops „ReTech“',
            body: 'Geprüfte Business-Laptops für Schule, Studium und Homeoffice ab 189 €. Inklusive 12 Monate Garantie und Windows vorinstalliert.',
            meta: 'Technikstraße 5 · Mo–Sa',
          },
          {
            key: 'b',
            title: 'Akku-Wechsel Express',
            body: 'Handy-Akku nach zwei Stunden leer? Wir tauschen Ihren Akku in nur 30 Minuten ohne Datenverlust – für alle gängigen Marken.',
            meta: 'Einkaufspassage EG · ab 39 €',
          },
          {
            key: 'c',
            title: 'WLAN & Drucker-Hilfe zu Hause',
            body: 'Probleme mit dem Internet, dem neuen Fernseher oder dem Drucker? Unser IT-Techniker kommt direkt zu Ihnen nach Hause.',
            meta: 'Termin unter 0172 9081442',
          },
          {
            key: 'd',
            title: 'Prepaid-SIM ohne Vertrag',
            body: 'Telefonieren in alle deutschen Netze + 15 GB schnelles Internet für nur 9,99 € im Monat. Monatlich kündbar, keine Grundgebühr!',
            meta: 'Mobil-Shop am Bahnhof',
          },
          {
            key: 'e',
            title: 'Haushaltsgeräte-Reparatur „Meister Kurz“',
            body: 'Waschmaschine, Spülmaschine oder Backofen defekt? Schnelle Reparatur vor Ort mit fairer Anfahrtspauschale.',
            meta: 'Seit 25 Jahren in der Region',
          },
          {
            key: 'f',
            title: 'Gaming-Treff für Jugendliche',
            body: 'Jeden Freitagnachmittag von 15 bis 18 Uhr gemeinsame Turniere an modernen Konsolen im Jugendhaus. Eintritt frei!',
            meta: 'Ab 12 Jahren',
          },
          {
            key: 'g',
            title: 'Fotodruck & Kalender-Studio',
            body: 'Drucken Sie Ihre schönsten Smartphone-Bilder direkt als Fotoalbum, Poster oder Wandkalender in bester Qualität.',
            meta: 'Abholung am nächsten Tag',
          },
          {
            key: 'h',
            title: 'Sicher im Internet (Abendkurs)',
            body: 'Lernen Sie sichere Passwörter, Schutz vor Betrugs-E-Mails und sicheres Online-Shopping. Zwei Abende à 90 Minuten.',
            meta: 'VHS · 15 €',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Ihre Waschmaschine pumpt das Wasser nicht mehr ab und muss bei Ihnen zu Hause repariert werden.',
            correctKey: 'e',
            evidenceQuote: 'Haushaltsgeräte-Reparatur „Meister Kurz“ · Waschmaschine ... Schnelle Reparatur vor Ort',
            explanationDe: 'Meister Kurz (e) repariert Waschmaschinen direkt zu Hause.',
            explanationAr: 'خدمة إصلاح الأجهزة المنزلية (e) تصلح الغسالات في المنزل.',
          },
          {
            number: 12,
            situation: 'Sie suchen eine günstige SIM-Karte mit mobilem Internet, möchten aber keinen langen 2-Jahres-Vertrag.',
            correctKey: 'd',
            evidenceQuote: 'Prepaid-SIM ohne Vertrag · 15 GB schnelles Internet ... Monatlich kündbar',
            explanationDe: 'Anzeige d bietet eine Prepaid-SIM ohne langen Vertrag an.',
            explanationAr: 'الإعلان d يقدم شريحة إنترنت مسبقة الدفع بدون عقد طويل الأمد.',
          },
          {
            number: 13,
            situation: 'Sie studieren und suchen einen günstigen, geprüften gebrauchten Laptop mit Garantie.',
            correctKey: 'a',
            evidenceQuote: 'Secondhand-Laptops „ReTech“ · Geprüfte Business-Laptops für Schule, Studium ... 12 Monate Garantie',
            explanationDe: 'ReTech (a) verkauft geprüfte gebrauchte Laptops mit 12 Monaten Garantie.',
            explanationAr: 'متجر ReTech (a) يبيع أجهزة لابتوب مستعملة ومفحوصة مع ضمان 12 شهراً.',
          },
          {
            number: 14,
            situation: 'Sie können Ihren neuen Drucker nicht mit dem WLAN verbinden und brauchen Hilfe in Ihrer Wohnung.',
            correctKey: 'c',
            evidenceQuote: 'WLAN & Drucker-Hilfe zu Hause · Unser IT-Techniker kommt direkt zu Ihnen nach Hause.',
            explanationDe: 'Der IT-Techniker aus Anzeige c hilft direkt zu Hause bei WLAN und Drucker.',
            explanationAr: 'الفني في الإعلان c يأتي إلى منزلك لحل مشاكل الواي فاي والطابعة.',
          },
          {
            number: 15,
            situation: 'Sie möchten einen neuen Wintermantel und warme Stiefel kaufen.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige verkauft Kleidung oder Schuhe.',
            explanationDe: 'Keine der acht Anzeigen bietet Winterkleidung an. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لبيع ملابس أو أحذية شتوية، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Reparaturauftrag ausfüllen)',
        instructionDe:
          'Ihr Freund Herr Karim Benali gibt seinen kaputten Laptop zur Reparatur ab. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Reparaturformular.',
        instructionAr:
          'يسلّم صديقك السيد كريم بن علي جهاز اللابتوب المعطل للإصلاح. أكمل البيانات الخمس الناقصة (16–20) في استمارة الصيانة.',
        situationText:
          'Herr Karim Benali bringt seinen Laptop der Marke „ThinkBook 15“ am 12.10. in die Werkstatt. Der Fehler ist: Der Bildschirm bleibt schwarz. Er hat das Gerät noch innerhalb der Garantiezeit gekauft und legt den Kassenbon bei. Wenn der Laptop fertig ist, möchte er per SMS unter der Nummer 0179 4420185 informiert werden.',
        formTitle: 'REPARATURAUFTRAG · TECHNIK- & ELEKTRONIKMARKT',
        staticFields: [
          { label: 'Kunde', value: 'Karim Benali' },
          { label: 'Gerätetyp', value: 'Laptop' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Marke / Modell',
            placeholder: 'z. B. ThinkBook 15',
            acceptedAnswers: ['ThinkBook 15', 'Thinkbook 15'],
            displayAnswer: 'ThinkBook 15',
            evidenceQuote: 'Laptop der Marke „ThinkBook 15“',
            explanationDe: 'Das Modell heißt ThinkBook 15.',
            explanationAr: 'موديل الجهاز هو ThinkBook 15.',
          },
          {
            number: 17,
            fieldLabel: 'Abgabedatum',
            placeholder: 'z. B. 12.10.',
            acceptedAnswers: ['12.10.', '12.10', '12. Oktober'],
            displayAnswer: '12.10.',
            evidenceQuote: 'am 12.10. in die Werkstatt',
            explanationDe: 'Das Abgabedatum ist der 12.10.',
            explanationAr: 'تاريخ تسليم الجهاز هو 12.10.',
          },
          {
            number: 18,
            fieldLabel: 'Fehlerbeschreibung',
            placeholder: 'z. B. Bildschirm bleibt schwarz',
            acceptedAnswers: ['Bildschirm bleibt schwarz', 'Der Bildschirm bleibt schwarz', 'Schwarzer Bildschirm'],
            displayAnswer: 'Bildschirm bleibt schwarz',
            evidenceQuote: 'Der Fehler ist: Der Bildschirm bleibt schwarz.',
            explanationDe: 'Der Bildschirm des Laptops bleibt schwarz.',
            explanationAr: 'العطل هو أن الشاشة تبقى سوداء (Bildschirm bleibt schwarz).',
          },
          {
            number: 19,
            fieldLabel: 'Garantie vorhanden? (Ja / Nein)',
            placeholder: 'z. B. Ja',
            acceptedAnswers: ['Ja', 'ja', 'Ja, mit Kassenbon'],
            displayAnswer: 'Ja',
            evidenceQuote: 'noch innerhalb der Garantiezeit gekauft und legt den Kassenbon bei',
            explanationDe: 'Das Gerät hat noch Garantie (Ja).',
            explanationAr: 'الجهاز لا يزال ضمن فترة الضمان (Ja).',
          },
          {
            number: 20,
            fieldLabel: 'Handynummer (für SMS-Benachrichtigung)',
            placeholder: 'z. B. 0179 4420185',
            acceptedAnswers: ['0179 4420185', '01794420185', '0179-4420185'],
            displayAnswer: '0179 4420185',
            evidenceQuote: 'per SMS unter der Nummer 0179 4420185 informiert werden',
            explanationDe: 'Seine Handynummer lautet 0179 4420185.',
            explanationAr: 'رقم هاتفه المحمول للإشعار هو 0179 4420185.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie haben ein neues Smartphone und eine neue Handynummer. Schreiben Sie Ihrer Freundin Jana eine kurze Nachricht (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'اشتريت هاتفاً جديداً ولديك رقم جديد. اكتب لصديقتك يانا رسالة قصيرة (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Freundin (Jana)',
        situationDe:
          'Ihr altes Handy ist kaputtgegangen, deshalb haben Sie jetzt eine neue Nummer und möchten wieder Kontakt halten.',
        situationAr:
          'تعطل هاتفك القديم ولذلك أصبح لديك رقم جديد وتريد البقاء على تواصل مع صديقتك.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Erklären Sie kurz, warum Sie eine neue Nummer haben.', ar: 'اشرح باختصار سبب حصولك على رقم جديد.' },
          { de: 'Teilen Sie Ihre neue Handynummer mit.', ar: 'أخبرها برقم هاتفك الجديد.' },
          { de: 'Fragen Sie, wann Sie nächste Woche zusammen telefonieren oder einen Kaffee trinken können.', ar: 'اسألها متى يمكنكما الاتصال أو شرب القهوة الأسبوع القادم.' },
        ],
        redemittel: [
          { de: 'Liebe Jana,', ar: 'عزيزتي يانا،' },
          { de: 'mein altes Handy ist leider kaputt, deshalb habe ich jetzt eine neue Nummer:', ar: 'هاتفي القديم تعطل للأسف، لذلك لدي الآن رقم جديد:' },
          { de: 'Bitte speichere meine neue Nummer: 0176 5510982.', ar: 'من فضلك احفظي رقمي الجديد: 0176 5510982.' },
          { de: 'Hast du nächste Woche Zeit für einen Kaffee in der Stadt?', ar: 'هل لديك وقت الأسبوع القادم لشرب القهوة في المدينة؟' },
          { de: 'Liebe Grüße', ar: 'أطيب التحيات' },
        ],
        modelSolutionDe:
          'Liebe Jana,\nmein altes Handy ist leider kaputtgegangen, deshalb habe ich jetzt ein neues Telefon und eine neue Nummer. Bitte speichere dir die 0176 5510982! Wann hast du nächste Woche Zeit, damit wir zusammen Kaffee trinken können?\nLiebe Grüße\nMona',
        modelSolutionAr:
          'عزيزتي يانا،\nتعطل هاتفي القديم للأسف، لذلك لدي الآن هاتف جديد ورقم جديد. من فضلك احفظي الرقم 0176 5510982! متى لديك وقت الأسبوع القادم لنشرب القهوة معاً؟\nأطيب التحيات\nمنى',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Karim Benali.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 27 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Algerien.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit zwei Jahren in Nürnberg.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Französisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich arbeite als IT-Techniker.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich interessiere mich für Computer und spiele Tischtennis.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Nachnamen oder Ihre E-Mail-Adresse buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم عائلتك أو بريدك الإلكتروني؟',
          exampleWord: 'Benali',
          sampleAnswerDe: 'B – E – N – A – L – I.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Handynummer oder Postleitzahl?',
          promptAr: 'ما هو رقم هاتفك المحمول أو الرمز البريدي؟',
          exampleValue: '0179 4420185 · PLZ 90402',
          sampleAnswerDe: 'Meine Postleitzahl ist neun-null-vier-null-zwei.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Smartphone & Internet sowie Einkaufen & Technik. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الهاتف الذكي والإنترنت والتسوق والتقنية، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Smartphone & Internet',
          themeTitleAr: 'الموضوع A: الهاتف الذكي والإنترنت',
          cards: [
            { word: 'Handy', wordAr: 'الهاتف المحمول', sampleQuestionDe: 'Wie viele Stunden pro Tag benutzt du dein Handy?', sampleAnswerDe: 'Ungefähr zwei bis drei Stunden, vor allem für Nachrichten und Lern-Apps.' },
            { word: 'Nachrichten', wordAr: 'الرسائل', sampleQuestionDe: 'Telefonierst du lieber oder schreibst du lieber Sprachnachrichten?', sampleAnswerDe: 'Mit meiner Familie telefoniere ich gern per Video, mit Freunden schreibe ich meistens.' },
            { word: 'Apps', wordAr: 'التطبيقات', sampleQuestionDe: 'Welche App benutzt du jeden Tag?', sampleAnswerDe: 'Jeden Tag benutze ich die Fahrplan-App für Bus und Bahn und mein Wörterbuch.' },
            { word: 'Ohne Internet', wordAr: 'بدون إنترنت', sampleQuestionDe: 'Könntest du ein ganzes Wochenende ohne Handy und Internet verbringen?', sampleAnswerDe: 'Ja, im Urlaub in der Natur tut eine Pause vom Handy richtig gut.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Einkaufen & Technik',
          themeTitleAr: 'الموضوع B: التسوق والتقنية',
          cards: [
            { word: 'Online kaufen', wordAr: 'الشراء عبر الإنترنت', sampleQuestionDe: 'Kaufst du Elektronik lieber im Geschäft oder online?', sampleAnswerDe: 'Große Geräte kaufe ich lieber im Geschäft, weil ich mich dort beraten lassen kann.' },
            { word: 'Computer', wordAr: 'الكمبيوتر', sampleQuestionDe: 'Brauchst du für deinen Beruf oder dein Lernen einen Laptop?', sampleAnswerDe: 'Ja, ich schreibe Bewerbungen und mache Deutschübungen am Laptop.' },
            { word: 'Reparieren', wordAr: 'الإصلاح', sampleQuestionDe: 'Lässt du kaputte Geräte reparieren oder kaufst du sofort neue?', sampleAnswerDe: 'Wenn die Reparatur nicht zu teuer ist, lasse ich das Gerät gern reparieren.' },
            { word: 'Musik hören', wordAr: 'الاستماع للموسيقى', sampleQuestionDe: 'Wann hörst du am liebsten Musik?', sampleAnswerDe: 'Beim Kochen und auf dem Weg im Bus höre ich sehr gern Musik mit Kopfhörern.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Ihr Partner / Ihre Partnerin möchte einen neuen Laptop kaufen und bittet Sie, am Donnerstagnachmittag gemeinsam in den Elektronikmarkt zu gehen. Finden Sie eine gemeinsame Zeit.',
        instructionAr:
          'يريد شريكك شراء لابتوب جديد ويطلب منك الذهاب معه بعد ظهر الخميس إلى متجر الإلكترونيات. ابحثا عن وقت مشترك.',
        taskTitleDe: 'Gemeinsam einen Laptop im Elektronikmarkt aussuchen (Donnerstag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Donnerstag, legen Sie Uhrzeit und Treffpunkt fest und besprechen Sie, wie viel der Laptop ungefähr kosten darf.',
        scenarioAr:
          'قارنا جدولي يوم الخميس، وحددا الموعد ونقطة اللقاء والميزانية التقريبية للجهاز.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Donnerstag', time: '09:00 – 14:30', activity: 'Arbeit', busy: true },
          { day: 'Donnerstag', time: '15:00 – 16:30', activity: 'Friseurtermin', busy: true },
          { day: 'Donnerstag', time: '17:00 – 20:00', activity: 'Frei', busy: false },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Donnerstag', time: '08:30 – 13:00', activity: 'Deutschkurs', busy: true },
          { day: 'Donnerstag', time: '14:00 – 19:30', activity: 'Frei', busy: false },
        ],
        redemittel: [
          { de: 'Kannst du am Donnerstag mit mir in den Elektronikmarkt kommen?', ar: 'هل يمكنك الذهاب معي يوم الخميس إلى متجر الإلكترونيات؟' },
          { de: 'Ich bin bis 16:30 Uhr beim Friseur, aber um 17:00 Uhr habe ich Zeit.', ar: 'أنا عند الحلاق حتى 16:30، لكن لدي وقت في الساعة 17:00.' },
          { de: 'Super! Der Markt ist bis 20 Uhr offen. Treffen wir uns um 17:15 Uhr am Eingang?', ar: 'رائع! المتجر مفتوح حتى الساعة 20. هل نلتقي الساعة 17:15 عند المدخل؟' },
          { de: 'Wie viel möchtest du ungefähr für den neuen Laptop ausgeben?', ar: 'كم تريد تقريباً أن تنفق على اللابتوب الجديد؟' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann kannst du am Donnerstag mit mir einen neuen Laptop aussuchen?' },
          { speaker: 'B', text: 'Nach dem Deutschkurs habe ich ab 14:00 Uhr bis 19:30 Uhr frei. Wann passt es dir?' },
          { speaker: 'A', text: 'Ich habe leider bis 16:30 Uhr einen Friseurtermin. Geht es um 17:00 Uhr?' },
          { speaker: 'B', text: 'Ja, 17:00 Uhr ist prima! Treffen wir uns direkt vor dem Haupteingang vom Elektronikmarkt?' },
          { speaker: 'A', text: 'Perfekt! Ich freue mich, danke für deine Hilfe bei der Auswahl!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * SET 17 · BANK & SPARKASSE
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-17',
    setNumber: 17,
    code: 'A2-SET-17',
    titleDe: 'Modellprüfung Set 17 · Bank & Sparkasse',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Geld, Konto & Einkaufen im Alltag',
    themeAr: 'البنك، الحساب البنكي والتعاملات المالية',
    wegweiserTheme: 'Bank & Sparkasse',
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
          'Sie hören fünf Telefonansagen rund um Bankkonto, Karte und Zahlungen. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول الحساب البنكي والبطاقة والمدفوعات. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Sparkasse Terminbestätigung',
            noteHeader: 'Telefonnotiz · Kontoeröffnung',
            notePrefix: 'Termin in der Filiale am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Montag',
            acceptedAnswers: ['Montag', 'am Montag'],
            displayAnswer: 'Montag',
            transcript: [
              {
                speaker: 'Stadtsparkasse Service',
                text: 'Guten Tag Herr Faris, vielen Dank für Ihre Anfrage zur Eröffnung eines Girokontos. Wir haben Ihren Beratungstermin für Montag um 10 Uhr reserviert. Bitte bringen Sie Ihren Reisepass und Ihre Meldebescheinigung mit.',
              },
            ],
            evidenceQuote: 'Wir haben Ihren Beratungstermin für Montag um 10 Uhr reserviert.',
            explanationDe: 'Der Termin zur Kontoeröffnung ist am Montag.',
            explanationAr: 'موعد فتح الحساب في البنك هو يوم الإثنين (Montag).',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Neue Bankkarte abholen',
            noteHeader: 'Telefonnotiz · EC-Karte',
            notePrefix: 'Filiale geöffnet am Donnerstag bis',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 18:00',
            acceptedAnswers: ['18:00', '18', '18 Uhr', '18.00', '18:00 Uhr'],
            displayAnswer: '18:00',
            transcript: [
              {
                speaker: 'Volksbank Mitte',
                text: 'Guten Tag Frau Dalal, Ihre neue Girokarte liegt ab sofort in unserer Filiale am Marktplatz für Sie bereit. Am Donnerstag haben wir extra lange bis 18:00 Uhr für Sie geöffnet. Bitte zeigen Sie Ihren Ausweis vor.',
              },
            ],
            evidenceQuote: 'Am Donnerstag haben wir extra lange bis 18:00 Uhr für Sie geöffnet.',
            explanationDe: 'Am Donnerstag ist die Bank bis 18:00 Uhr geöffnet.',
            explanationAr: 'الفرع مفتوح يوم الخميس حتى الساعة 18:00.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Monatliche Kontogebühr',
            noteHeader: 'Telefonnotiz · Girokonto-Tarif',
            notePrefix: 'Kontoführung kostet monatlich',
            fieldLabel: 'Betrag',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 5',
            acceptedAnswers: ['5', '5 Euro', '5 €', '5,00'],
            displayAnswer: '5',
            transcript: [
              {
                speaker: 'Kundeninfo Bank',
                text: 'Willkommen bei der Stadtbank. Unser beliebtes Online-Girokonto kostet nur 5 Euro im Monat. Für Auszubildende und Studierende unter 28 Jahren ist die Kontoführung komplett kostenlos.',
              },
            ],
            evidenceQuote: 'Unser beliebtes Online-Girokonto kostet nur 5 Euro im Monat.',
            explanationDe: 'Das Online-Girokonto kostet 5 Euro pro Monat.',
            explanationAr: 'رسوم الحساب البنكي الشهري هي 5 يورو.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Beratungsbüro',
            noteHeader: 'Telefonnotiz · Sparplan-Gespräch',
            notePrefix: 'Gespräch findet statt in Büro',
            fieldLabel: 'Büro-Nummer',
            placeholder: 'z. B. 108',
            acceptedAnswers: ['108', 'Büro 108', 'Zimmer 108'],
            displayAnswer: '108',
            transcript: [
              {
                speaker: 'Sparkasse Empfang',
                text: 'Guten Tag Herr Said, eine kurze Information zu Ihrem morgigen Gespräch über das Bausparen: Bitte gehen Sie direkt in den ersten Stock in Büro 108. Ein Aufzug steht neben dem Haupteingang bereit.',
              },
            ],
            evidenceQuote: 'direkt in den ersten Stock in Büro 108.',
            explanationDe: 'Das Gespräch findet in Büro 108 statt.',
            explanationAr: 'سيُعقد الاجتماع في المكتب رقم 108 (Büro 108).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Kundenberaterin',
            noteHeader: 'Telefonnotiz · Ansprechpartnerin',
            notePrefix: 'Ihre Bankberaterin heißt Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Baumann',
            acceptedAnswers: ['Baumann', 'Frau Baumann'],
            displayAnswer: 'Baumann',
            transcript: [
              {
                speaker: 'Privatkunden-Service',
                text: 'Guten Tag Frau Haddad, Ihre Überweisung ins Ausland wurde heute erfolgreich ausgeführt. Falls Sie noch Fragen zum Online-Banking haben, hilft Ihnen Ihre Beraterin Frau Baumann, B-A-U-M-A-N-N, jederzeit gern weiter.',
              },
            ],
            evidenceQuote: 'Ihre Beraterin Frau Baumann, B-A-U-M-A-N-N',
            explanationDe: 'Die Bankberaterin heißt Frau Baumann.',
            explanationAr: 'اسم المستشارة البنكية هو السيدة Baumann.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Geld und Alltag. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول المال والحياة اليومية. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Bargeld abheben im Supermarkt',
            question: 'Ab welchem Einkaufswert kann man in vielen Supermärkten kostenlos Bargeld abheben?',
            options: {
              a: 'Ab zehn Euro Einkaufswert an der Kasse.',
              b: 'Erst ab zweihundert Euro.',
              c: 'Man kann im Supermarkt kein Bargeld bekommen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Wirtschafts-Tipp',
                text: 'Kein Geldautomat in der Nähe? Kein Problem! In immer mehr Supermärkten und Drogerien können Kunden schon ab einem Einkaufswert von zehn Euro an der Kasse bis zu zweihundert Euro Bargeld völlig gebührenfrei mit ihrer Girokarte abheben.',
              },
            ],
            evidenceQuote: 'schon ab einem Einkaufswert von zehn Euro an der Kasse bis zu zweihundert Euro Bargeld völlig gebührenfrei',
            explanationDe: 'Ab 10 Euro Einkaufswert kann man an der Supermarktkasse Bargeld abheben.',
            explanationAr: 'بدءاً من قيمة مشتريات 10 يورو يمكن سحب النقود مجاناً عند صندوق السوبرماركت.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Verlorene Bankkarte sperren',
            question: 'Was sollte man sofort tun, wenn man seine Bankkarte verloren hat?',
            options: {
              a: 'Zwei Wochen abwarten, ob jemand sie findet.',
              b: 'Sofort den kostenlosen Sperr-Notruf 116 116 anrufen.',
              c: 'Einen Brief per Post an die Bank schreiben.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Sicherheitstipp',
                text: 'Geldbörse weg oder Karte verloren? Handeln Sie sofort! Über den bundesweiten, rund um die Uhr kostenlosen Sperr-Notruf 116 116 lassen Sie Ihre Giro- oder Kreditkarte innerhalb weniger Minuten sicher sperren.',
              },
            ],
            evidenceQuote: 'Über den bundesweiten, rund um die Uhr kostenlosen Sperr-Notruf 116 116 lassen Sie Ihre Giro- oder Kreditkarte innerhalb weniger Minuten sicher sperren.',
            explanationDe: 'Man ruft sofort den kostenlosen Sperr-Notruf 116 116 an.',
            explanationAr: 'يجب الاتصال فوراً برقم الطوارئ المجاني 116 116 لإيقاف البطاقة.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Haushaltsbuch-App',
            question: 'Wobei hilft ein einfaches Haushaltsbuch im Alltag?',
            options: {
              a: 'Es zeigt genau, wofür man jeden Monat sein Geld ausgibt.',
              b: 'Es bezahlt automatisch die Miete.',
              c: 'Es ersetzt den Personalausweis.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Finanz-Alltag',
                text: 'Am Monatsende bleibt oft weniger übrig als gedacht. Verbraucherberater empfehlen ein einfaches Haushaltsbuch auf Papier oder als App: Wer alle Ausgaben für Lebensmittel, Freizeit und Abos notiert, sieht sofort, wo man leicht sparen kann.',
              },
            ],
            evidenceQuote: 'Wer alle Ausgaben für Lebensmittel, Freizeit und Abos notiert, sieht sofort, wo man leicht sparen kann.',
            explanationDe: 'Ein Haushaltsbuch zeigt die monatlichen Ausgaben und Sparmöglichkeiten.',
            explanationAr: 'دفتر المصروفات يوضح أين تنفق أموالك كل شهر وكيف يمكنك التوفير.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Dauerauftrag für die Miete',
            question: 'Welchen Vorteil hat ein Dauerauftrag bei der Bank?',
            options: {
              a: 'Die Miete wird jeden Monat automatisch pünktlich überwiesen.',
              b: 'Man muss keine Miete mehr zahlen.',
              c: 'Die Bank ruft vor jeder Zahlung nachts an.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Service-Info',
                text: 'Nie wieder eine wichtige Zahlung vergessen: Für feste monatliche Beträge wie die Wohnungsmiete oder den Sportverein lohnt sich ein kostenloser Dauerauftrag. Damit überweist die Bank das Geld jeden Monat automatisch zum selben Datum.',
              },
            ],
            evidenceQuote: 'Damit überweist die Bank das Geld jeden Monat automatisch zum selben Datum.',
            explanationDe: 'Ein Dauerauftrag überweist feste Beträge wie die Miete jeden Monat automatisch.',
            explanationAr: 'أمر التحويل الدائم يحوّل الإيجار تلقائياً في موعده كل شهر.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Warnung vor Betrugs-SMS',
            question: 'Was macht eine seriöse Bank niemals per E-Mail oder SMS?',
            options: {
              a: 'Nach Ihrer geheimen PIN oder Ihrem Passwort fragen.',
              b: 'Ihre neuen Öffnungszeiten mitteilen.',
              c: 'Ihnen zum Geburtstag gratulieren.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Polizei-Hinweis',
                text: 'Vorsicht vor gefälschten Nachrichten auf dem Handy: Eine echte Bank fragt Sie per SMS oder E-Mail niemals nach Ihrer geheimen PIN, Ihren TAN-Nummern oder Ihrem Passwort. Löschen Sie solche Nachrichten sofort.',
              },
            ],
            evidenceQuote: 'Eine echte Bank fragt Sie per SMS oder E-Mail niemals nach Ihrer geheimen PIN, Ihren TAN-Nummern oder Ihrem Passwort.',
            explanationDe: 'Eine echte Bank fragt niemals per SMS oder E-Mail nach PIN oder Passwort.',
            explanationAr: 'البنك الحقيقي لا يطلب أبداً رقمك السري (PIN) أو كلمة المرور عبر رسالة نصية أو بريد إلكتروني.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freunden über die Sparziele ihrer Familienmitglieder und Bekannten. Wofür spart welche Person? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقين حول أهداف التوفير لعائلتهما وأصدقائهما. طابق كل شخص (11–15) مع هدف التوفير الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Sparen für einen Wunsch: Wofür spart wer?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Lukas', text: 'Hallo Amina! Du kommst gerade aus der Bank – richtest du ein neues Sparkonto ein?' },
          { speaker: 'Amina', text: 'Hallo Lukas! Ja genau! Ich spare jeden Monat etwas Geld, weil ich nächstes Jahr meinen Führerschein machen möchte.' },
          { speaker: 'Lukas', text: 'Super Ziel! Ich spare zurzeit auch eisern – ich träume von einem guten E-Bike für meinen Arbeitsweg.' },
          { speaker: 'Amina', text: 'Das lohnt sich total! Mein Bruder Walid spart übrigens gerade für eine große Sommerreise nach Italien mit seiner Frau.' },
          { speaker: 'Lukas', text: 'Schön! Und wofür spart deine Schwester Leila? Will sie umziehen?' },
          { speaker: 'Amina', text: 'Ja, fast! Leila spart für eine neue, moderne Einbauküche für ihre Wohnung. Und unser Nachbar Herr Braun spart schon seit Jahren für ein eigenes kleines Segelboot am See.' },
        ],
        options: [
          { key: 'a', label: 'Für den Führerschein nächstes Jahr' },
          { key: 'b', label: 'Für ein E-Bike für den Arbeitsweg' },
          { key: 'c', label: 'Für eine Sommerreise nach Italien' },
          { key: 'd', label: 'Für eine neue Einbauküche' },
          { key: 'e', label: 'Für ein kleines Segelboot am See' },
          { key: 'f', label: 'Für eine teure Gitarre' },
          { key: 'g', label: 'Für ein neues Wohnzimmer-Sofa' },
          { key: 'h', label: 'Für ein Studium im Ausland' },
          { key: 'i', label: 'Für eine große Hochzeitsfeier' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Amina',
            correctKey: 'a',
            evidenceQuote: 'weil ich nächstes Jahr meinen Führerschein machen möchte.',
            explanationDe: 'Amina spart für ihren Führerschein.',
            explanationAr: 'توفر أمينة المال للحصول على رخصة القيادة.',
          },
          {
            number: 12,
            personOrTopic: 'Lukas',
            correctKey: 'b',
            evidenceQuote: 'ich träume von einem guten E-Bike für meinen Arbeitsweg.',
            explanationDe: 'Lukas spart für ein E-Bike.',
            explanationAr: 'يوفر لوكاس لشراء دراجة كهربائية (E-Bike).',
          },
          {
            number: 13,
            personOrTopic: 'Walid',
            correctKey: 'c',
            evidenceQuote: 'Walid spart übrigens gerade für eine große Sommerreise nach Italien',
            explanationDe: 'Walid spart für eine Sommerreise nach Italien.',
            explanationAr: 'يوفر وليد لرحلة صيفية إلى إيطاليا.',
          },
          {
            number: 14,
            personOrTopic: 'Leila',
            correctKey: 'd',
            evidenceQuote: 'Leila spart für eine neue, moderne Einbauküche für ihre Wohnung.',
            explanationDe: 'Leila spart für eine neue Einbauküche.',
            explanationAr: 'توفر ليلى لشراء مطبخ جديد حديث لشقتها.',
          },
          {
            number: 15,
            personOrTopic: 'Herr Braun',
            correctKey: 'e',
            evidenceQuote: 'Herr Braun spart schon seit Jahren für ein eigenes kleines Segelboot am See.',
            explanationDe: 'Herr Braun spart für ein kleines Segelboot.',
            explanationAr: 'يوفر السيد براون لشراء قارب شراعي صغير على البحيرة.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser in der Bank & Sparkasse)',
        instructionDe:
          'Sie sind in der Hauptfiliale der Stadtsparkasse und lesen den Stockwerk-Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في الفرع الرئيسي للبنك وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'STADTSPARKASSE HAUPTFILIALE – Wegweiser',
        directoryLocationTag: 'Bank & Sparkasse',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Kundenschließfächer (Tresorraum)', 'Kundentoiletten', 'Zugang Tiefgarage'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['SB-Zone: Geldautomaten, Kontoauszugsdrucker & Überweisungen', 'Kasse (Bargeld ein- und auszahlen)', 'Empfang, Terminvergabe & neue Bankkarten'],
          },
          {
            levelCode: '1. OG',
            areas: ['Privatkunden-Beratung: Girokonto & Online-Banking', 'Sparen, Bausparen & Geldanlage (Büros 101–115)', 'Jugend- und Studenten-Service'],
          },
          {
            levelCode: '2. OG',
            areas: ['Kredite & Baufinanzierung (Haus- und Wohnungskauf)', 'Versicherungen (Haftpflicht, Hausrat, Auto)', 'Immobilien-Center'],
          },
          {
            levelCode: '3. OG',
            areas: ['Geschäftskunden & Firmenkonten', 'Existenzgründung (Selbstständigkeit)', 'Konferenzraum'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten Geld am Geldautomaten abheben und Ihren Kontoauszug drucken.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): SB-Zone: Geldautomaten, Kontoauszugsdrucker & Überweisungen',
            explanationDe: 'Geldautomaten und Kontoauszugsdrucker stehen im Erdgeschoss.',
            explanationAr: 'أجهزة الصراف الآلي وطابعة كشف الحساب في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie möchten sich über eine Haftpflicht- oder Hausratversicherung beraten lassen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Versicherungen (Haftpflicht, Hausrat, Auto)',
            explanationDe: 'Die Versicherungsberatung ist im 2. OG.',
            explanationAr: 'قسم التأمينات (المسؤولية والمنزل والسيارة) في الطابق الثاني (2. OG).',
          },
          {
            number: 3,
            situation: 'Sie möchten eine eigene kleine Firma gründen und brauchen ein Geschäftskonto.',
            options: {
              a: 'Im 2. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '3. OG: Geschäftskunden & Firmenkonten · Existenzgründung (Selbstständigkeit)',
            explanationDe: 'Geschäftskunden und Existenzgründung befinden sich im 3. OG.',
            explanationAr: 'حسابات الشركات وتأسيس الأعمال في الطابق الثالث (3. OG).',
          },
          {
            number: 4,
            situation: 'Sie möchten wichtigen Schmuck und Urkunden sicher in einem Kundenschließfach aufbewahren.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Kundenschließfächer (Tresorraum)',
            explanationDe: 'Die Kundenschließfächer liegen im Untergeschoss (UG) – nicht im EG oder 2. OG, also c.',
            explanationAr: 'صناديق الأمانات في الطابق السفلي (UG) وليس في EG أو 2. OG، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie haben Fragen zum Online-Banking und möchten ein neues Privat-Girokonto eröffnen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 3. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Privatkunden-Beratung: Girokonto & Online-Banking',
            explanationDe: 'Die Privatkunden-Beratung für Girokonto und Online-Banking ist im 1. OG.',
            explanationAr: 'استشارة الحساب الجاري والخدمات البنكية عبر الإنترنت في الطابق الأول (1. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Alltags-Zeitung · Einkaufen & Bezahlen',
        articleTitle: 'Bar oder mit Karte? Wie Menschen in Deutschland heute am liebsten bezahlen',
        articleParagraphs: [
          'Jahrzehntelang galt in Deutschland eine klare Regel: Beim Bäcker, im Café oder auf dem Wochenmarkt zahlte man fast immer mit Bargeld. In den letzten fünf Jahren hat sich das Zahlungsverhalten jedoch stark verändert. Heute halten immer mehr Kunden an der Kasse einfach kurz ihre Bankkarte oder sogar ihr Smartphone an das Lesegerät.',
          'Vor allem bei Einkäufen im Supermarkt oder bei größeren Beträgen bevorzugen viele Menschen die schnelle Kartenzahlung, weil sie dann kein Kleingeld suchen müssen und alle Ausgaben später übersichtlich auf dem Kontoauszug sehen. Besonders bei jüngeren Käufern unter vierzig Jahren ist das Bezahlen per Handy-App mittlerweile ganz normal geworden.',
          'Trotzdem bleibt Bargeld für viele Deutsche weiterhin wichtig. Ältere Menschen schätzen es, das Geld wirklich in der Hand zu halten und so einen guten Überblick über ihr Wochenbudget zu behalten. Außerdem gibt es noch immer kleine Eisdielen oder Marktstände, die erst ab einem bestimmten Betrag Karten akzeptieren. Deshalb tragen die meisten Menschen heute beides bei sich.',
        ],
        items: [
          {
            number: 6,
            statement: 'Früher bezahlten die meisten Menschen beim Bäcker oder auf dem Wochenmarkt fast immer bar.',
            correctKey: 'richtig',
            evidenceQuote: 'Beim Bäcker, im Café oder auf dem Wochenmarkt zahlte man fast immer mit Bargeld.',
            explanationDe: 'Früher wurde dort fast immer bar bezahlt.',
            explanationAr: 'في السابق كان الناس يدفعون نقداً دائماً تقريباً في المخبز والسوق.',
          },
          {
            number: 7,
            statement: 'Ein Vorteil der Kartenzahlung ist, dass man seine Ausgaben später übersichtlich auf dem Kontoauszug sieht.',
            correctKey: 'richtig',
            evidenceQuote: 'weil sie dann kein Kleingeld suchen müssen und alle Ausgaben später übersichtlich auf dem Kontoauszug sehen.',
            explanationDe: 'Auf dem Kontoauszug bleiben alle Ausgaben übersichtlich sichtbar.',
            explanationAr: 'ميزة الدفع بالبطاقة هي رؤية جميع المصروفات بوضوح في كشف الحساب لاحقاً.',
          },
          {
            number: 8,
            statement: 'In Deutschland darf man heute nirgendwo mehr mit Bargeld bezahlen.',
            correctKey: 'falsch',
            evidenceQuote: 'Trotzdem bleibt Bargeld für viele Deutsche weiterhin wichtig.',
            explanationDe: 'Bargeld ist weiterhin überall verbreitet und für viele wichtig.',
            explanationAr: 'لا يزال الدفع النقدي مهماً ومستخدماً لدى الكثيرين في ألمانيا.',
          },
          {
            number: 9,
            statement: 'Jede kleine Eisdiele akzeptiert heute schon für einen Euro Kartenzahlung.',
            correctKey: 'falsch',
            evidenceQuote: 'Außerdem gibt es noch immer kleine Eisdielen oder Marktstände, die erst ab einem bestimmten Betrag Karten akzeptieren.',
            explanationDe: 'Manche kleine Eisdielen akzeptieren Karten erst ab einem bestimmten Betrag.',
            explanationAr: 'بعض محلات المثلجات الصغيرة تقبل البطاقات فقط ابتداءً من مبلغ معين.',
          },
          {
            number: 10,
            statement: 'Die meisten Menschen in Deutschland haben heute sowohl Bargeld als auch eine Karte dabei.',
            correctKey: 'richtig',
            evidenceQuote: 'Deshalb tragen die meisten Menschen heute beides bei sich.',
            explanationDe: 'Die meisten Menschen tragen heute Bargeld und Karte bei sich.',
            explanationAr: 'يحمل معظم الناس اليوم النقود والبطاقة معاً.',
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
            title: 'Lohnsteuerhilfe-Verein e. V.',
            body: 'Wir helfen Arbeitnehmern, Auszubildenden und Rentnern bei der jährlichen Einkommensteuer-Erklärung. Günstiger Jahresbeitrag.',
            meta: 'Bahnhofsplatz 3 · Beratung nach Termin',
          },
          {
            key: 'b',
            title: 'Geldtransfer „Schnell & Fair“',
            body: 'Senden Sie Geld sicher und günstig an Ihre Familie in über 80 Länder – Auszahlung in Minuten oder direkt aufs Bankkonto.',
            meta: 'Mo–Sa 9–19 Uhr · Niedrige Gebühren',
          },
          {
            key: 'c',
            title: 'Versicherungsbüro „SicherPlus“',
            body: 'Unabhängiger Vergleich für private Haftpflicht-, Kfz- und Auslandskrankenversicherung. Kostenlose Beratung auf Deutsch & Englisch.',
            meta: 'Schillerstraße 10',
          },
          {
            key: 'd',
            title: 'Kostenlose Schuldnerberatung',
            body: 'Rechnungen wachsen Ihnen über den Kopf? Unsere soziale Beratungsstelle hilft vertraulich und kostenlos bei einem neuen Finanzplan.',
            meta: 'Caritas-Haus · Di & Do',
          },
          {
            key: 'e',
            title: 'Studenten-Girokonto 0 €',
            body: 'Kostenloses Konto inklusive kostenloser Visa-Debitkarte für Studierende und Azubis bis 27 Jahre. Weltweit gratis Geld abheben.',
            meta: 'Direkt online eröffnen',
          },
          {
            key: 'f',
            title: 'Gold- & Münzankauf „Krone“',
            body: 'Wir kaufen alten Goldschmuck, Silberbesteck und Sammlermünzen zu tagesaktuellen Preisen – sofortige Barauszahlung.',
            meta: 'Altstadt-Passage',
          },
          {
            key: 'g',
            title: 'Immobilien-Makler „Wohnen Süd“',
            body: 'Sie möchten eine Eigentumswohnung oder ein kleines Einfamilienhaus kaufen? Wir begleiten Sie von der Besichtigung bis zum Notar.',
            meta: 'Tel. 0711 889210',
          },
          {
            key: 'h',
            title: 'Flohmarkt am Hafen',
            body: 'Jeden ersten Samstag im Monat: Günstige Kleidung, Fahrräder, Geschirr und Bücher direkt von Privatpersonen. Eintritt frei!',
            meta: '7 bis 15 Uhr',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie sind Arbeitnehmer und brauchen Hilfe beim Ausfüllen Ihrer jährlichen Steuererklärung.',
            correctKey: 'a',
            evidenceQuote: 'Lohnsteuerhilfe-Verein e. V. · helfen Arbeitnehmern ... bei der jährlichen Einkommensteuer-Erklärung.',
            explanationDe: 'Der Lohnsteuerhilfe-Verein (a) hilft bei der Steuererklärung.',
            explanationAr: 'جمعية مساعدة الضرائب (a) تساعد الموظفين في إعداد الإقرار الضريبي السنوي.',
          },
          {
            number: 12,
            situation: 'Sie möchten schnell und günstig Geld an Ihre Eltern im Ausland überweisen.',
            correctKey: 'b',
            evidenceQuote: 'Geldtransfer „Schnell & Fair“ · Senden Sie Geld sicher und günstig an Ihre Familie in über 80 Länder',
            explanationDe: 'Anzeige b bietet schnellen und günstigen Geldtransfer ins Ausland.',
            explanationAr: 'الإعلان b يقدم تحويل أموال سريع وآمن للعائلة في الخارج.',
          },
          {
            number: 13,
            situation: 'Sie machen eine Ausbildung und suchen ein kostenloses Bankkonto mit kostenloser Karte.',
            correctKey: 'e',
            evidenceQuote: 'Studenten-Girokonto 0 € · Kostenloses Konto inklusive kostenloser Visa-Debitkarte für Studierende und Azubis',
            explanationDe: 'Das Studenten- und Azubi-Konto (e) ist kostenlos inklusive Karte.',
            explanationAr: 'حساب الطلاب والمتدربين (e) مجاني ويشمل بطاقة مجانية.',
          },
          {
            number: 14,
            situation: 'Sie möchten eine private Haftpflichtversicherung abschließen und vorher Preise vergleichen.',
            correctKey: 'c',
            evidenceQuote: 'Versicherungsbüro „SicherPlus“ · Unabhängiger Vergleich für private Haftpflicht- ... Kostenlose Beratung',
            explanationDe: 'SicherPlus (c) vergleicht Haftpflichtversicherungen kostenlos.',
            explanationAr: 'مكتب التأمين (c) يقارن أسعار تأمين المسؤولية الخاصة مجاناً.',
          },
          {
            number: 15,
            situation: 'Sie suchen eine Sprachschule für einen intensiven Deutschkurs B2.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet einen Sprachkurs oder eine Sprachschule an.',
            explanationDe: 'Keine der acht Anzeigen bietet Sprachkurse an. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لمعهد لغة أو دورة ألمانية، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Antrag auf ein Girokonto)',
        instructionDe:
          'Ihre Cousine Frau Nadia Al-Amri möchte ein kostenloses Studenten-Girokonto eröffnen. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Antragsformular.',
        instructionAr:
          'تريد ابنة عمك السيدة نادية العامري فتح حساب جاري مجاني للطلاب. أكمل البيانات الخمس الناقصة (16–20) في الاستمارة.',
        situationText:
          'Frau Nadia Al-Amri ist am 03.04.2001 geboren und studiert Biologie an der Universität Bonn. Sie wohnt in der Bonner Straße 42, 53111 Bonn. Sie möchte das Online-Banking nutzen und eine kostenlose Girokarte bestellen. Ihre Telefonnummer für Rückfragen ist 0157 3391048.',
        formTitle: 'ANTRAG AUF KONTOERÖFFNUNG · STADTSPARKASSE BONN',
        staticFields: [
          { label: 'Antragstellerin', value: 'Nadia Al-Amri' },
          { label: 'PLZ / Stadt', value: '53111 Bonn' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Geburtsdatum',
            placeholder: 'z. B. 03.04.2001',
            acceptedAnswers: ['03.04.2001', '3.4.2001', '3. April 2001'],
            displayAnswer: '03.04.2001',
            evidenceQuote: 'ist am 03.04.2001 geboren',
            explanationDe: 'Ihr Geburtsdatum ist der 03.04.2001.',
            explanationAr: 'تاريخ ميلادها هو 03.04.2001.',
          },
          {
            number: 17,
            fieldLabel: 'Beruf / Status',
            placeholder: 'z. B. Studentin',
            acceptedAnswers: ['Studentin', 'Student', 'studiert Biologie', 'Studierende'],
            displayAnswer: 'Studentin',
            evidenceQuote: 'studiert Biologie an der Universität Bonn',
            explanationDe: 'Sie ist Studentin.',
            explanationAr: 'وضعها المهني هو طالبة جامعية (Studentin).',
          },
          {
            number: 18,
            fieldLabel: 'Straße & Hausnummer',
            placeholder: 'z. B. Bonner Straße 42',
            acceptedAnswers: ['Bonner Straße 42', 'Bonner Str. 42', 'Bonner Strasse 42'],
            displayAnswer: 'Bonner Straße 42',
            evidenceQuote: 'wohnt in der Bonner Straße 42',
            explanationDe: 'Ihre Straße lautet Bonner Straße 42.',
            explanationAr: 'العنوان هو Bonner Straße 42.',
          },
          {
            number: 19,
            fieldLabel: 'Gewünschte Bankkarte',
            placeholder: 'z. B. Girokarte',
            acceptedAnswers: ['Girokarte', 'kostenlose Girokarte'],
            displayAnswer: 'Girokarte',
            evidenceQuote: 'eine kostenlose Girokarte bestellen',
            explanationDe: 'Sie möchte eine Girokarte bestellen.',
            explanationAr: 'تريد طلب بطاقة Girokarte.',
          },
          {
            number: 20,
            fieldLabel: 'Telefonnummer',
            placeholder: 'z. B. 0157 3391048',
            acceptedAnswers: ['0157 3391048', '01573391048', '0157-3391048'],
            displayAnswer: '0157 3391048',
            evidenceQuote: 'Ihre Telefonnummer für Rückfragen ist 0157 3391048.',
            explanationDe: 'Ihre Telefonnummer lautet 0157 3391048.',
            explanationAr: 'رقم هاتفها هو 0157 3391048.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie haben nächste Woche am Montag um 10 Uhr einen Termin bei Ihrer Bankberaterin Frau Baumann, sind aber krank und müssen den Termin verschieben. Schreiben Sie ihr eine höfliche E-Mail (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'لديك موعد يوم الإثنين القادم الساعة 10 مع مستشارتك البنكية السيدة باومان، لكنك مريض وتحتاج لتأجيل الموعد. اكتب لها بريداً مهذباً (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Bankberaterin (Frau Baumann)',
        situationDe:
          'Sie haben starkes Fieber und können am Montag nicht in die Bankfiliale kommen.',
        situationAr:
          'تعاني من حمى شديدة ولا تستطيع الحضور إلى البنك يوم الإثنين.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Entschuldigen Sie sich und nennen Sie den Grund für die Absage.', ar: 'اعتذر واذكر سبب عدم قدرتك على الحضور.' },
          { de: 'Bitten Sie um einen neuen Termin am Ende der Woche.', ar: 'اطلب موعداً جديداً في نهاية الأسبوع.' },
          { de: 'Fragen Sie, ob Sie noch bestimmte Dokumente mitbringen müssen.', ar: 'اسأل إن كان عليك إحضار أي مستندات محددة.' },
        ],
        redemittel: [
          { de: 'Sehr geehrte Frau Baumann,', ar: 'السيدة باومان المحترمة،' },
          { de: 'leider bin ich krank und kann unseren Termin am Montag nicht wahrnehmen.', ar: 'للأسف أنا مريض ولا أستطيع حضور موعدنا يوم الإثنين.' },
          { de: 'Könnten wir bitte einen neuen Termin am Freitagvormittag vereinbaren?', ar: 'هل يمكننا تحديد موعد جديد صباح الجمعة من فضلك؟' },
          { de: 'Muss ich außer meinem Ausweis noch weitere Dokumente mitbringen?', ar: 'هل يجب أن أحضر مستندات أخرى غير هويتي؟' },
          { de: 'Mit freundlichen Grüßen', ar: 'مع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Sehr geehrte Frau Baumann,\nes tut mir sehr leid, aber ich bin leider krank und kann am Montag nicht kommen. Hätten Sie vielleicht am Freitagvormittag einen neuen Termin frei? Muss ich außer meinem Ausweis noch Dokumente mitbringen?\nMit freundlichen Grüßen\nNadia Al-Amri',
        modelSolutionAr:
          'السيدة باومان المحترمة،\nأعتذر بشدة، لكنني مريضة للأسف ولا أستطيع الحضور يوم الإثنين. هل لديكم موعد جديد متاح صباح الجمعة؟ وهل يجب أن أحضر مستندات أخرى غير الهوية؟\nمع أطيب التحيات\nنادية العامري',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Nadia Al-Amri.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 25 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus dem Jemen.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit zwei Jahren in Bonn.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich bin Studentin für Biologie.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich backe gern und fahre am Rhein Fahrrad.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Nachnamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة اسم عائلتك؟',
          exampleWord: 'Amri',
          sampleAnswerDe: 'A – M – R – I.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Postleitzahl oder Ihr Geburtsdatum?',
          promptAr: 'ما هو رمزك البريدي أو تاريخ ميلادك؟',
          exampleValue: '53111 · 03.04.2001',
          sampleAnswerDe: 'Meine Postleitzahl ist fünf-drei-eins-eins-eins.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Geld & Sparen sowie Einkaufen im Alltag. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي المال والتوفير والتسوق اليومي، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Geld & Sparen',
          themeTitleAr: 'الموضوع A: المال والتوفير',
          cards: [
            { word: 'Bargeld / Karte', wordAr: 'نقداً / بالبطاقة', sampleQuestionDe: 'Bezahlst du im Supermarkt lieber bar oder mit Karte?', sampleAnswerDe: 'Ich bezahle meistens mit der Bankkarte, weil es schneller geht.' },
            { word: 'Sparen', wordAr: 'التوفير', sampleQuestionDe: 'Wofür sparst du gerade Geld?', sampleAnswerDe: 'Ich spare für einen schönen Sommerurlaub mit meiner Familie.' },
            { word: 'Taschengeld', wordAr: 'المصروف', sampleQuestionDe: 'Findest du, dass Kinder Taschengeld bekommen sollten?', sampleAnswerDe: 'Ja, dann lernen sie schon früh, gut mit Geld umzugehen.' },
            { word: 'Online-Banking', wordAr: 'البنك عبر الإنترنت', sampleQuestionDe: 'Benutzt du Online-Banking oder gehst du lieber in die Bankfiliale?', sampleAnswerDe: 'Für Überweisungen nutze ich Online-Banking, das ist sehr bequem.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Einkaufen im Alltag',
          themeTitleAr: 'الموضوع B: التسوق اليومي',
          cards: [
            { word: 'Wochenmarkt', wordAr: 'السوق الأسبوعي', sampleQuestionDe: 'Gehst du manchmal auf dem Wochenmarkt einkaufen?', sampleAnswerDe: 'Ja, am Samstag kaufe ich dort gern frisches Obst und Gemüse.' },
            { word: 'Sonderangebot', wordAr: 'عرض خاص / تخفيض', sampleQuestionDe: 'Achtest du beim Einkaufen auf Sonderangebote?', sampleAnswerDe: 'Ja, ich vergleiche oft die Preise und kaufe gern im Angebot.' },
            { word: 'Flohmarkt', wordAr: 'سوق المستعمل', sampleQuestionDe: 'Hast du schon einmal etwas auf einem Flohmarkt gekauft?', sampleAnswerDe: 'Ja, ich habe dort eine schöne Lampe und zwei Bücher gefunden.' },
            { word: 'Einkaufsliste', wordAr: 'قائمة التسوق', sampleQuestionDe: 'Schreibst du vor dem Einkaufen eine Einkaufsliste?', sampleAnswerDe: 'Ja, immer! Sonst vergesse ich wichtige Sachen oder kaufe zu viel.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Ihr gemeinsamer Freund hat Geburtstag und Sie möchten zusammen am Samstagnachmittag ein Geschenk kaufen und vorher einen Kaffee trinken. Finden Sie eine gemeinsame Zeit.',
        instructionAr:
          'عيد ميلاد صديقكما المشترك قريب وتريدان شراء هدية معاً بعد ظهر السبت وشرب قهوة قبل ذلك. ابحثا عن وقت مشترك.',
        taskTitleDe: 'Gemeinsam ein Geburtstagsgeschenk kaufen (Samstag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Samstag, legen Sie eine gemeinsame Uhrzeit fest und einigen Sie sich, was Sie kaufen und wie viel jeder bezahlt.',
        scenarioAr:
          'قارنا جدولي يوم السبت، واتفقا على الموعد ونوع الهدية والمبلغ الذي سيدفعه كل منكما.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Samstag', time: '09:30 – 13:00', activity: 'Wohnung putzen & Einkauf', busy: true },
          { day: 'Samstag', time: '14:00 – 18:00', activity: 'Frei', busy: false },
          { day: 'Samstag', time: '19:00 – 22:00', activity: 'Familienessen', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Samstag', time: '10:00 – 14:30', activity: 'Schwimmen & Mittagessen', busy: true },
          { day: 'Samstag', time: '15:00 – 18:30', activity: 'Frei', busy: false },
        ],
        redemittel: [
          { de: 'Wann hast du am Samstag Zeit, um das Geschenk zusammen zu kaufen?', ar: 'متى لديك وقت يوم السبت لشراء الهدية معاً؟' },
          { de: 'Ab 15:00 Uhr bin ich frei. Treffen wir uns um 15:00 Uhr am Marktplatz?', ar: 'أنا متفرغ من الساعة 15:00. هل نلتقي الساعة 15:00 في ساحة السوق؟' },
          { de: 'Was hältst du von einem schönen Rucksack oder einem Buchgutschein?', ar: 'ما رأيك بحقيبة ظهر جميلة أو قسيمة كتب؟' },
          { de: 'Super, dann zahlt jeder von uns fünfzehn Euro!', ar: 'رائع، إذاً يدفع كل واحد منا خمسة عشر يورو!' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann können wir am Samstag das Geburtstagsgeschenk für Samer kaufen?' },
          { speaker: 'B', text: 'Bis 14:30 Uhr bin ich schwimmen und essen. Ab 15:00 Uhr habe ich Zeit!' },
          { speaker: 'A', text: 'Perfekt, ich habe bis 18:00 Uhr frei! Wollen wir uns um 15:00 Uhr im Einkaufszentrum treffen?' },
          { speaker: 'B', text: 'Sehr gern! Sollen wir ihm eine schicke Sporttasche kaufen? Jeder zahlt etwa zwanzig Euro.' },
          { speaker: 'A', text: 'Tolle Idee! Und danach trinken wir noch einen Kaffee zusammen. Bis Samstag!' },
        ],
      },
    },
  },
];
