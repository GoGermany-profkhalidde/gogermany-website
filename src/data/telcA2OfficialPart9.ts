import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_9: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 15 · NATURPARK & UMWELTZENTRUM
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-15',
    setNumber: 15,
    code: 'A2-SET-15',
    titleDe: 'Modellprüfung Set 15 · Naturpark & Umweltzentrum',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Natur, Umwelt & Freizeit im Grünen',
    themeAr: 'المحمية الطبيعية، البيئة والرحلات في الطبيعة',
    wegweiserTheme: 'Naturpark & Umweltzentrum',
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
          'Sie hören fünf Telefonansagen rund um den Naturpark, Wandern und Umweltschutz. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول المحمية الطبيعية والمشي والبيئة. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Geführte Waldwanderung',
            noteHeader: 'Telefonnotiz · Treffpunkt Wanderung',
            notePrefix: 'Start der Wanderung um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 09:30',
            acceptedAnswers: ['09:30', '9:30', '9.30', '09:30 Uhr', 'halb zehn'],
            displayAnswer: '09:30',
            transcript: [
              {
                speaker: 'Naturpark-Zentrum',
                text: 'Guten Tag, hier ist das Naturpark-Zentrum. Vielen Dank für Ihre Anmeldung zur geführten Frühlingswanderung am Sonntag! Unsere Gruppe startet pünktlich um 09:30 Uhr am Haupteingang beim Waldparkplatz. Bitte ziehen Sie feste Schuhe an.',
              },
            ],
            evidenceQuote: 'Unsere Gruppe startet pünktlich um 09:30 Uhr am Haupteingang',
            explanationDe: 'Die Waldwanderung beginnt um 09:30 Uhr.',
            explanationAr: 'تبدأ جولة المشي في الغابة في الساعة 09:30 صباحاً.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Fahrrad- und E-Bike-Verleih',
            noteHeader: 'Telefonnotiz · Radverleih am See',
            notePrefix: 'Tagesmiete für ein normales Fahrrad:',
            fieldLabel: 'Preis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 14',
            acceptedAnswers: ['14', '14 Euro', '14 €', '14,00'],
            displayAnswer: '14',
            transcript: [
              {
                speaker: 'Radstation Grüntal',
                text: 'Willkommen bei der Radstation am Naturpark. Unsere Leihräder stehen täglich von 9 bis 19 Uhr für Sie bereit. Ein normales Tourenfahrrad kostet 14 Euro am Tag, ein E-Bike 26 Euro. Helme verleihen wir kostenlos.',
              },
            ],
            evidenceQuote: 'Ein normales Tourenfahrrad kostet 14 Euro am Tag',
            explanationDe: 'Ein normales Fahrrad kostet 14 Euro pro Tag.',
            explanationAr: 'تبلغ تكلفة استئجار دراجة عادية ليوم واحد 14 يورو.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Grillplatz-Reservierung',
            noteHeader: 'Telefonnotiz · Familien-Picknick',
            notePrefix: 'Reservierter Grillplatz am',
            fieldLabel: 'Wochentag',
            placeholder: 'z. B. Samstag',
            acceptedAnswers: ['Samstag', 'am Samstag'],
            displayAnswer: 'Samstag',
            transcript: [
              {
                speaker: 'Parkverwaltung',
                text: 'Guten Tag Herr Jabri, Ihre Reservierung für die große Grillhütte Nummer 3 am See ist bestätigt. Der Platz gehört Ihnen am Samstag von 12 bis 20 Uhr. Bitte nehmen Sie am Ende Ihren Müll wieder mit.',
              },
            ],
            evidenceQuote: 'Der Platz gehört Ihnen am Samstag von 12 bis 20 Uhr.',
            explanationDe: 'Der Grillplatz ist für Samstag reserviert.',
            explanationAr: 'مكان الشواء محجوز ليوم السبت (Samstag).',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Umwelt-Workshop',
            noteHeader: 'Telefonnotiz · Kräuter-Kurs',
            notePrefix: 'Kursraum im Umweltzentrum:',
            fieldLabel: 'Raumname / Nr.',
            placeholder: 'z. B. Raum 5',
            acceptedAnswers: ['Raum 5', '5', 'Zimmer 5'],
            displayAnswer: 'Raum 5',
            transcript: [
              {
                speaker: 'Umweltzentrum Service',
                text: 'Hallo Frau Kanaan, wegen der großen Nachfrage findet unser Workshop „Kräuter auf dem Balkon pflanzen“ morgen nicht draußen im Garten statt, sondern im hellen Seminarbereich in Raum 5 im ersten Stock.',
              },
            ],
            evidenceQuote: 'im hellen Seminarbereich in Raum 5 im ersten Stock.',
            explanationDe: 'Der Workshop findet in Raum 5 statt.',
            explanationAr: 'تُقام ورشة الأعشاب في الغرفة رقم 5 (Raum 5).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Förster-Führung',
            noteHeader: 'Telefonnotiz · Naturführer',
            notePrefix: 'Die Führung leitet Herr',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Förster / Hartmann',
            acceptedAnswers: ['Hartmann', 'Herr Hartmann'],
            displayAnswer: 'Hartmann',
            transcript: [
              {
                speaker: 'Waldschule',
                text: 'Guten Tag, hier ist die Waldschule im Naturpark. Ihre Kinder-Gruppe ist für Freitagvormittag angemeldet. Unser erfahrener Naturführer Herr Hartmann, H-A-R-T-M-A-N-N, zeigt den Kindern die Tiere im Wald.',
              },
            ],
            evidenceQuote: 'Unser erfahrener Naturführer Herr Hartmann, H-A-R-T-M-A-N-N',
            explanationDe: 'Der Naturführer heißt Herr Hartmann.',
            explanationAr: 'اسم المرشد البيئي هو السيد Hartmann.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen zum Thema Natur und Umwelt. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول الطبيعة والبيئة. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Autofreier Sonntag im Tal',
            question: 'Wer darf am kommenden Sonntag auf der Talstraße im Naturpark unterwegs sein?',
            options: {
              a: 'Nur Radfahrer, Fußgänger und Skater.',
              b: 'Alle Autos und Motorräder ohne Tempolimit.',
              c: 'Die Straße ist auch für Fußgänger gesperrt.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Regionalradio',
                text: 'Freie Fahrt ohne Abgase: Diesen Sonntag bleibt die fünfzehn Kilometer lange Talstraße im Naturpark von 9 bis 18 Uhr für alle Autos gesperrt. Die gesamte Strecke gehört an diesem Tag nur Radfahrern, Fußgängern und Skatern.',
              },
            ],
            evidenceQuote: 'gehört an diesem Tag nur Radfahrern, Fußgängern und Skatern.',
            explanationDe: 'Am autofreien Sonntag dürfen nur Radfahrer, Fußgänger und Skater auf die Straße.',
            explanationAr: 'يُسمح فقط لراكبي الدراجات والمشاة والمتزلجين باستخدام الطريق يوم الأحد.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Neuer Lehrpfad am See',
            question: 'Wie lang ist der neue Natur-Lehrpfad rund um den Waldsee?',
            options: {
              a: 'Zwanzig Kilometer.',
              b: 'Knapp vier Kilometer und gut für Kinderwagen geeignet.',
              c: 'Nur für erfahrene Bergsteiger begehbar.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Ausflugstipp',
                text: 'Ein schönes Ziel für Familien: Rund um den Waldsee wurde gestern ein neuer Natur-Lehrpfad mit zwölf Infotafeln eröffnet. Der ebene Rundweg ist knapp vier Kilometer lang und auch mit Kinderwagen problemlos zu schaffen.',
              },
            ],
            evidenceQuote: 'Der ebene Rundweg ist knapp vier Kilometer lang und auch mit Kinderwagen problemlos zu schaffen.',
            explanationDe: 'Der Rundweg ist knapp 4 km lang und kinderwagenfreundlich.',
            explanationAr: 'المسار الدائري بطول نحو 4 كيلومترات ومناسب تماماً لعربات الأطفال.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Sauberer Stadtpark',
            question: 'Was bekommen Helfer bei der Müllsammel-Aktion am Samstag gestellt?',
            options: {
              a: 'Handschuhe, Greifzangen und eine warme Suppe danach.',
              b: 'Ein neues Fahrrad.',
              c: 'Nichts, man muss alles selbst kaufen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Umwelt-Aktuell',
                text: 'Gemeinsam für einen sauberen Park: Am Samstag ab 10 Uhr treffen sich freiwillige Helfer am Nordeingang des Stadtparks zum Müllsammeln. Handschuhe und Greifzangen werden gestellt, und mittags gibt es für alle eine kostenlose warme Suppe.',
              },
            ],
            evidenceQuote: 'Handschuhe und Greifzangen werden gestellt, und mittags gibt es für alle eine kostenlose warme Suppe.',
            explanationDe: 'Handschuhe, Greifzangen und eine warme Suppe werden kostenlos bereitgestellt.',
            explanationAr: 'يتم توفير القفازات والملقط وحساء ساخن مجاني لجميع المتطوعين.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Bio-Bauernmarkt',
            question: 'Was ist das Besondere am neuen Bauernmarkt am Umweltzentrum?',
            options: {
              a: 'Alle Produkte kommen direkt von Bauernhöfen aus der Region.',
              b: 'Er findet nur nachts statt.',
              c: 'Dort gibt es nur Blumen und keine Lebensmittel.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Genuss-Tipp',
                text: 'Frisch vom Feld auf den Tisch: Jeden Samstagvormittag laden zwölf Höfe aus der Umgebung zum Bio-Bauernmarkt am Umweltzentrum ein. Ob Äpfel, Käse, Honig oder Brot – alle Produkte stammen direkt aus unserer Region.',
              },
            ],
            evidenceQuote: 'alle Produkte stammen direkt aus unserer Region.',
            explanationDe: 'Alle angebotenen Lebensmittel kommen direkt von regionalen Höfen.',
            explanationAr: 'جميع المنتجات المعروضة في السوق تأتي مباشرة من مزارع المنطقة.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Wetter am Wochenende',
            question: 'Wie wird das Wetter laut Wetterbericht am Sonntagnachmittag?',
            options: {
              a: 'Es schneit den ganzen Tag.',
              b: 'Es bleibt sonnig und warm bei 22 Grad.',
              c: 'Am Nachmittag ziehen Gewitter und starker Regen auf.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Wetterbericht',
                text: 'Perfektes Ausflugswetter: Nach einzelnen Wolken am Samstagmorgen setzt sich die Sonne überall durch. Am Sonntag bleibt es den ganzen Nachmittag über sonnig, trocken und angenehm warm bei bis zu 22 Grad.',
              },
            ],
            evidenceQuote: 'Am Sonntag bleibt es den ganzen Nachmittag über sonnig, trocken und angenehm warm bei bis zu 22 Grad.',
            explanationDe: 'Am Sonntagnachmittag wird es sonnig und 22 Grad warm.',
            explanationAr: 'سيكون الطقس مشمساً ودافئاً بدرجة حرارة تصل إلى 22 درجة بعد ظهر الأحد.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Freundinnen über die Lieblingsaktivitäten ihrer Freunde in der Natur. Was macht welche Person am liebsten? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين صديقتين حول الأنشطة المفضلة لأصدقائهما في الطبيعة. طابق كل شخص (11–15) مع النشاط الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Aktiv im Grünen: Was machen unsere Freunde am liebsten?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Hanna', text: 'Hallo Dounia! Das Wetter wird am Wochenende herrlich. Was machst du denn am liebsten draußen in der Natur?' },
          { speaker: 'Dounia', text: 'Hallo Hanna! Ich liebe es, lange Radtouren entlang des Flusses zu machen – das entspannt mich total.' },
          { speaker: 'Hanna', text: 'Wunderbar! Dein Bruder Sami ist aber eher ein Wanderfan, oder?' },
          { speaker: 'Dounia', text: 'Genau! Sami schnürt am liebsten seine Wanderschuhe und steigt hoch in die Berge.' },
          { speaker: 'Hanna', text: 'Und unsere Freundin Sophie? Sie hat doch jetzt einen eigenen Schrebergarten!' },
          { speaker: 'Dounia', text: 'Stimmt, Sophie pflanzt dort am liebsten eigenes Gemüse und Erdbeeren an. Und ihr Mann Markus geht im Sommer fast jedes Wochenende am See zelten.' },
          { speaker: 'Hanna', text: 'Klingt nach Abenteuer! Und mein kleiner Bruder Jan nimmt immer sein Fernglas mit in den Wald – er beobachtet am liebsten Vögel und Eichhörnchen.' },
        ],
        options: [
          { key: 'a', label: 'Lange Radtouren entlang des Flusses' },
          { key: 'b', label: 'Bergwandern in den Bergen' },
          { key: 'c', label: 'Gemüse und Erdbeeren im Garten anpflanzen' },
          { key: 'd', label: 'Am See zelten' },
          { key: 'e', label: 'Mit dem Fernglas Vögel beobachten' },
          { key: 'f', label: 'Pilze im Herbst sammeln' },
          { key: 'g', label: 'Segeln auf dem großen See' },
          { key: 'h', label: 'Mit dem Hund am Strand joggen' },
          { key: 'i', label: 'Pferde auf dem Bauernhof pflegen' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Dounia',
            correctKey: 'a',
            evidenceQuote: 'Ich liebe es, lange Radtouren entlang des Flusses zu machen',
            explanationDe: 'Dounia macht am liebsten lange Radtouren am Fluss.',
            explanationAr: 'تحب دنيا القيام برحلات طويلة بالدراجة على طول النهر.',
          },
          {
            number: 12,
            personOrTopic: 'Sami',
            correctKey: 'b',
            evidenceQuote: 'Sami schnürt am liebsten seine Wanderschuhe und steigt hoch in die Berge.',
            explanationDe: 'Sami wandert am liebsten in den Bergen.',
            explanationAr: 'يفضل سامي المشي وتسلق الجبال.',
          },
          {
            number: 13,
            personOrTopic: 'Sophie',
            correctKey: 'c',
            evidenceQuote: 'Sophie pflanzt dort am liebsten eigenes Gemüse und Erdbeeren an.',
            explanationDe: 'Sophie baut gern Gemüse und Erdbeeren im Garten an.',
            explanationAr: 'تحب صوفي زراعة الخضروات والفراولة في حديقتها.',
          },
          {
            number: 14,
            personOrTopic: 'Markus',
            correctKey: 'd',
            evidenceQuote: 'ihr Mann Markus geht im Sommer fast jedes Wochenende am See zelten.',
            explanationDe: 'Markus geht am liebsten am See zelten.',
            explanationAr: 'يفضل ماركوس التخييم عند البحيرة في عطلة نهاية الأسبوع.',
          },
          {
            number: 15,
            personOrTopic: 'Jan',
            correctKey: 'e',
            evidenceQuote: 'er beobachtet am liebsten Vögel und Eichhörnchen.',
            explanationDe: 'Jan beobachtet am liebsten Vögel mit dem Fernglas.',
            explanationAr: 'يحب يان مراقبة الطيور والسناجب بالمنظار.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Naturpark & Umweltzentrum)',
        instructionDe:
          'Sie sind im Naturpark- und Umweltzentrum und lesen den Wegweiser. Wohin müssen Sie gehen? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في مركز المحمية الطبيعية والبيئة وتقرأ لوحة الطوابق. إلى أي طابق يجب أن تذهب؟ اختر a أو b أو c.',
        directoryTitle: 'NATURPARK & UMWELTZENTRUM – Wegweiser',
        directoryLocationTag: 'Naturpark & Umweltzentrum',
        floors: [
          {
            levelCode: 'Außenbereich (Vorplatz)',
            areas: ['Fahrrad- und E-Bike-Verleih', 'Startpunkt Waldwanderungen & Lehrpfad', 'Grillhütten 1–4 & Spielplatz'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Besucher-Information & Wanderkarten', 'Bio-Hofladen (Honig, Obst & Käse)', 'Natur-Café & Toiletten'],
          },
          {
            levelCode: '1. OG',
            areas: ['Ausstellung: Waldtiere & Pflanzen der Region', 'Waldschule & Workshop-Räume (Raum 1–6)', 'Kräutergarten-Terrasse'],
          },
          {
            levelCode: '2. OG',
            areas: ['Ausstellung: Klimaschutz & Erneuerbare Energie', 'Natur-Kino (Tierfilme stündlich)', 'Fachbibliothek Umwelt'],
          },
          {
            levelCode: 'Aussichtsturm (Dach)',
            areas: ['360°-Panoramablick über Wald und See', 'Kostenlose Ferngläser zur Vogelbeobachtung'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten regionalen Honig und frisches Obst aus dem Bio-Hofladen kaufen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Bio-Hofladen (Honig, Obst & Käse)',
            explanationDe: 'Der Bio-Hofladen liegt im Erdgeschoss.',
            explanationAr: 'متجر المنتجات العضوية (العسل والفواكه) في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie möchten einen Naturfilm über wilde Tiere im Natur-Kino anschauen.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG: Natur-Kino (Tierfilme stündlich)',
            explanationDe: 'Das Natur-Kino befindet sich im 2. OG.',
            explanationAr: 'سينما الطبيعة لأفلام الحيوانات في الطابق الثاني (2. OG).',
          },
          {
            number: 3,
            situation: 'Sie möchten ein E-Bike ausleihen und eine Tour durch den Park machen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'Außenbereich (Vorplatz): Fahrrad- und E-Bike-Verleih',
            explanationDe: 'Der Fahrrad- und E-Bike-Verleih ist im Außenbereich (Vorplatz) – nicht im EG oder 1. OG, also c.',
            explanationAr: 'تأجير الدراجات الكهربائية في الساحة الخارجية وليس في EG أو 1. OG، لذا الإجابة c.',
          },
          {
            number: 4,
            situation: 'Sie nehmen an einem Kräuter-Workshop in Raum 5 teil.',
            options: {
              a: 'Im 1. OG.',
              b: 'Im 2. OG.',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '1. OG: Waldschule & Workshop-Räume (Raum 1–6)',
            explanationDe: 'Die Workshop-Räume 1–6 liegen im 1. OG.',
            explanationAr: 'غرف الورش (1–6) موجودة في الطابق الأول (1. OG).',
          },
          {
            number: 5,
            situation: 'Sie möchten mit einem Fernglas Vögel beobachten und über den ganzen Waldsee blicken.',
            options: {
              a: 'Im 2. OG.',
              b: 'Auf dem Aussichtsturm (Dach).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: 'Aussichtsturm (Dach): 360°-Panoramablick über Wald und See · Kostenlose Ferngläser zur Vogelbeobachtung',
            explanationDe: 'Panoramablick und Ferngläser finden Sie auf dem Aussichtsturm (Dach).',
            explanationAr: 'برج المراقبة على السطح يوفر إطلالة بانورامية ومناظير مجانية لمراقبة الطيور.',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Grüne Stadt · Umwelt & Gemeinschaft',
        articleTitle: 'Grüne Oasen mitten in der Stadt: Warum Gemeinschaftsgärten immer beliebter werden',
        articleParagraphs: [
          'Viele Menschen in großen Städten wohnen in Mietwohnungen ohne eigenen Garten. Trotzdem wünschen sich immer mehr Nachbarn ein kleines Stück Natur direkt vor der Haustür. Deshalb entstehen in zahlreichen Stadtteilen sogenannte Gemeinschaftsgärten. Dort pflegen Anwohner gemeinsam bunte Blumenbeete, Kräuter und frisches Gemüse wie Tomaten, Salat oder Zucchini.',
          'Um mitzumachen, braucht man weder viel Geld noch jahrelange Erfahrung als Gärtner. Werkzeuge, Gießkannen und Erde werden geteilt, und erfahrene Mitglieder helfen Anfängern gern mit praktischen Tipps weiter. Am Ende der Saison freuen sich alle über die gemeinsame Ernte und feiern oft ein kleines Sommerfest mit selbst gekochten Gerichten.',
          'Die grünen Flächen bringen aber nicht nur frische Lebensmittel auf den Tisch. Sie helfen auch den Bienen und Insekten in der Stadt und sorgen an heißen Sommertagen für angenehme Kühlung. Vor allem aber lernen sich Nachbarn aus verschiedenen Generationen und Kulturen beim Gießen ganz einfach besser kennen. So wird aus einem kleinen Stück Erde schnell ein lebendiger Treffpunkt für das ganze Viertel.',
        ],
        items: [
          {
            number: 6,
            statement: 'In Gemeinschaftsgärten pflanzen Nachbarn zusammen Blumen, Kräuter und Gemüse an.',
            correctKey: 'richtig',
            evidenceQuote: 'Dort pflegen Anwohner gemeinsam bunte Blumenbeete, Kräuter und frisches Gemüse wie Tomaten, Salat oder Zucchini.',
            explanationDe: 'Anwohner pflegen dort gemeinsam Blumen, Kräuter und Gemüse.',
            explanationAr: 'يعتني السكان معاً بأحواض الزهور والأعشاب والخضروات الطازجة.',
          },
          {
            number: 7,
            statement: 'Nur professionelle Gärtner mit langer Erfahrung dürfen in einem Gemeinschaftsgarten mitarbeiten.',
            correctKey: 'falsch',
            evidenceQuote: 'Um mitzumachen, braucht man weder viel Geld noch jahrelange Erfahrung als Gärtner.',
            explanationDe: 'Auch Anfänger ohne Erfahrung sind herzlich willkommen.',
            explanationAr: 'لا يحتاج المشارك إلى خبرة طويلة أو مال كثير للمشاركة في الحدائق المجتمعية.',
          },
          {
            number: 8,
            statement: 'Jedes Mitglied muss seine eigene Gießkanne und alle Werkzeuge selbst kaufen.',
            correctKey: 'falsch',
            evidenceQuote: 'Werkzeuge, Gießkannen und Erde werden geteilt',
            explanationDe: 'Werkzeuge, Gießkannen und Erde werden gemeinsam geteilt.',
            explanationAr: 'يتم مشاركة الأدوات وأباريق السقي والتربة بين جميع الأعضاء.',
          },
          {
            number: 9,
            statement: 'Gemeinschaftsgärten sind auch gut für Bienen und Insekten in der Stadt.',
            correctKey: 'richtig',
            evidenceQuote: 'Sie helfen auch den Bienen und Insekten in der Stadt',
            explanationDe: 'Die grünen Flächen helfen Bienen und Insekten.',
            explanationAr: 'تساعد هذه المساحات الخضراء النحل والحشرات في المدينة أيضاً.',
          },
          {
            number: 10,
            statement: 'Durch die gemeinsame Arbeit im Garten lernen sich verschiedene Nachbarn besser kennen.',
            correctKey: 'richtig',
            evidenceQuote: 'Vor allem aber lernen sich Nachbarn aus verschiedenen Generationen und Kulturen beim Gießen ganz einfach besser kennen.',
            explanationDe: 'Beim Gärtnern kommen Nachbarn verschiedener Generationen und Kulturen leicht ins Gespräch.',
            explanationAr: 'يتعرف الجيران من مختلف الأجيال والثقافات على بعضهم بسهولة أثناء العمل في الحديقة.',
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
            title: 'Fahrrad-Werkstatt „Speiche“',
            body: 'Platter Reifen, Bremsen prüfen oder Licht reparieren? Wir machen Ihr Fahrrad oft noch am selben Tag wieder fit!',
            meta: 'Radweg 8 · Mo–Sa 9–18 Uhr',
          },
          {
            key: 'b',
            title: 'Bio-Gemüsekiste direkt ins Haus',
            body: 'Jeden Donnerstag liefern wir frisches Bio-Gemüse und Obst der Saison direkt an Ihre Wohnungstür. Jederzeit pausierbar.',
            meta: 'Ab 19 € pro Woche',
          },
          {
            key: 'c',
            title: 'Outdoor-Laden „Gipfelglück“',
            body: 'Wasserdichte Wanderjacken, bequeme Wanderschuhe, Rucksäcke und Camping-Zelte. Kompetente Beratung für jede Tour.',
            meta: 'Marktstraße 41',
          },
          {
            key: 'd',
            title: 'Gemeinschaftsgarten „Sonnenblume“',
            body: 'Lust auf eigenes Gemüse mitten in der Stadt? Wir suchen nette Nachbarn für unsere neuen Hochbeete. Treffen jeden Samstag um 11 Uhr.',
            meta: 'Kostenlose Teilnahme',
          },
          {
            key: 'e',
            title: 'Kanu-Verleih am Fluss',
            body: 'Erkunden Sie die Natur vom Wasser aus! 2er- und 4er-Kanus inklusive Schwimmwesten und kurzer Einweisung für Anfänger.',
            meta: 'Bootssteg Nord · ab 18 €',
          },
          {
            key: 'f',
            title: 'Gartencenter „Grüner Daumen“',
            body: 'Balkonblumen, Gemüsepflanzen, Kräutersamen und Bio-Blumenerde. Alles für Ihren Balkon und Garten!',
            meta: 'Am Stadtrand · Großer Parkplatz',
          },
          {
            key: 'g',
            title: 'Hundeschule „Pfote & Herz“',
            body: 'Spaziergänge in der Gruppe und Grundtraining für junge und erwachsene Hunde auf unserer eingezäunten Wiese.',
            meta: 'Schnupperstunde: 10 €',
          },
          {
            key: 'h',
            title: 'Solar-Beratung für Hausbesitzer',
            body: 'Sparen Sie Stromkosten mit Ihrer eigenen Solaranlage auf dem Dach oder dem Balkon. Kostenlose Erstberatung vor Ort.',
            meta: 'Umwelt-Energie GmbH',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Der Reifen an Ihrem Fahrrad ist kaputt und Sie brauchen heute eine schnelle Reparatur.',
            correctKey: 'a',
            evidenceQuote: 'Fahrrad-Werkstatt „Speiche“ · Platter Reifen ... oft noch am selben Tag wieder fit!',
            explanationDe: 'Die Fahrrad-Werkstatt (a) repariert Reifen oft noch am selben Tag.',
            explanationAr: 'ورشة الدراجات (a) تصلح الإطارات الممزقة غالباً في نفس اليوم.',
          },
          {
            number: 12,
            situation: 'Sie möchten wöchentlich frisches Bio-Obst und Bio-Gemüse direkt nach Hause geliefert bekommen.',
            correctKey: 'b',
            evidenceQuote: 'Bio-Gemüsekiste direkt ins Haus · liefern wir frisches Bio-Gemüse und Obst ... direkt an Ihre Wohnungstür.',
            explanationDe: 'Die Bio-Gemüsekiste (b) liefert jede Woche direkt nach Hause.',
            explanationAr: 'صندوق الخضروات العضوية (b) يوصل الفاكهة والخضار الطازجة أسبوعياً إلى باب منزلك.',
          },
          {
            number: 13,
            situation: 'Sie planen eine Bergwanderung und brauchen noch wasserdichte Wanderschuhe und einen Rucksack.',
            correctKey: 'c',
            evidenceQuote: 'Outdoor-Laden „Gipfelglück“ · Wanderschuhe, Rucksäcke',
            explanationDe: 'Im Outdoor-Laden (c) gibt es Wanderschuhe und Rucksäcke.',
            explanationAr: 'متجر مستلزمات الطبيعة (c) يبيع أحذية المشي وحقائب الظهر.',
          },
          {
            number: 14,
            situation: 'Sie möchten am Wochenende eine Kanutour auf dem Fluss machen, haben aber noch nie ein Kanu gepaddelt.',
            correctKey: 'e',
            evidenceQuote: 'Kanu-Verleih am Fluss · inklusive Schwimmwesten und kurzer Einweisung für Anfänger.',
            explanationDe: 'Der Kanu-Verleih (e) bietet eine Einweisung für Anfänger.',
            explanationAr: 'تأجير القوارب (e) يشمل تدريباً قصيراً للمبتدئين وسترات نجاة.',
          },
          {
            number: 15,
            situation: 'Sie möchten für den Winterurlaub Skier und Skistiefel ausleihen.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige verleiht Skier oder Wintersport-Ausrüstung.',
            explanationDe: 'Keine der acht Anzeigen bietet einen Skiverleih an. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لتأجير معدات التزلج على الثلج، لذلك الإجابة X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Anmeldung zur geführten Naturwanderung)',
        instructionDe:
          'Ihr Freund Herr Tarek Soliman möchte mit seiner Frau an der geführten Waldwanderung teilnehmen. Ergänzen Sie die 5 fehlenden Angaben (16–20) im Formular.',
        instructionAr:
          'يريد صديقك السيد طارق سليمان المشاركة مع زوجته في جولة المشي في الغابة. أكمل البيانات الخمس الناقصة (16–20) في الاستمارة.',
        situationText:
          'Herr Tarek Soliman meldet sich und seine Frau (insgesamt 2 Personen) für die Tour „Waldsee & Kräuter“ am Sonntag, den 18.05., an. Beide möchten im Anschluss ein vegetarisches Mittagessen im Natur-Café buchen. Sie reisen mit dem Bus an und brauchen keinen Parkplatz. Seine Handynummer für Wetterhinweise lautet 0160 7734812.',
        formTitle: 'ANMELDUNG · GEFÜHRTE NATURWANDERUNG IM NATURPARK',
        staticFields: [
          { label: 'Teilnehmer (Hauptperson)', value: 'Tarek Soliman' },
          { label: 'Anreise', value: 'Öffentliche Verkehrsmittel (Bus)' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Anzahl der Personen',
            placeholder: 'z. B. 2',
            acceptedAnswers: ['2', '2 Personen', 'zwei'],
            displayAnswer: '2',
            evidenceQuote: 'insgesamt 2 Personen',
            explanationDe: 'Es nehmen 2 Personen teil (Herr Soliman und seine Frau).',
            explanationAr: 'عدد المشاركين هو شخصان (2).',
          },
          {
            number: 17,
            fieldLabel: 'Gewählte Tour',
            placeholder: 'z. B. Waldsee & Kräuter',
            acceptedAnswers: ['Waldsee & Kräuter', 'Waldsee und Kräuter'],
            displayAnswer: 'Waldsee & Kräuter',
            evidenceQuote: 'für die Tour „Waldsee & Kräuter“',
            explanationDe: 'Die gewählte Tour heißt „Waldsee & Kräuter“.',
            explanationAr: 'الجولة المختارة هي Waldsee & Kräuter.',
          },
          {
            number: 18,
            fieldLabel: 'Datum',
            placeholder: 'z. B. 18.05.',
            acceptedAnswers: ['18.05.', '18.05', '18.5.', '18. Mai', 'Sonntag, 18.05.'],
            displayAnswer: '18.05.',
            evidenceQuote: 'am Sonntag, den 18.05.',
            explanationDe: 'Das Datum der Wanderung ist der 18.05.',
            explanationAr: 'تاريخ الجولة هو 18.05.',
          },
          {
            number: 19,
            fieldLabel: 'Essenswunsch (Natur-Café)',
            placeholder: 'z. B. vegetarisch',
            acceptedAnswers: ['vegetarisch', 'vegetarisches Mittagessen', 'Vegetarisch'],
            displayAnswer: 'vegetarisch',
            evidenceQuote: 'ein vegetarisches Mittagessen im Natur-Café buchen',
            explanationDe: 'Beide wünschen ein vegetarisches Mittagessen.',
            explanationAr: 'اختارا وجبة غداء نباتية (vegetarisch).',
          },
          {
            number: 20,
            fieldLabel: 'Handynummer (Wetterinfo)',
            placeholder: 'z. B. 0160 7734812',
            acceptedAnswers: ['0160 7734812', '01607734812', '0160-7734812'],
            displayAnswer: '0160 7734812',
            evidenceQuote: 'Seine Handynummer für Wetterhinweise lautet 0160 7734812.',
            explanationDe: 'Seine Handynummer ist 0160 7734812.',
            explanationAr: 'رقم هاتفه المحمول هو 0160 7734812.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Das Wetter am Samstag wird sonnig und warm. Sie möchten mit Ihrem Freund Felix eine Fahrradtour zum Waldsee machen. Schreiben Sie ihm eine kurze Nachricht (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'سيكون الطقس مشمساً ودافئاً يوم السبت. تريد القيام برحلة بالدراجة إلى البحيرة مع صديقك فيليكس. اكتب له رسالة قصيرة (30–40 كلمة) حول النقاط الثلاث.',
        recipientLabel: 'An: Freund (Felix)',
        situationDe:
          'Sie haben Lust auf einen gemeinsamen Ausflug ins Grüne und ein kleines Picknick am See.',
        situationAr:
          'ترغب في نزهة مشتركة في الطبيعة مع وجبة خفيفة عند البحيرة.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Schlagen Sie die Fahrradtour zum Waldsee für Samstag vor.', ar: 'اقترح رحلة الدراجة إلى البحيرة يوم السبت.' },
          { de: 'Nennen Sie eine Uhrzeit und einen Treffpunkt.', ar: 'حدد الوقت ونقطة اللقاء.' },
          { de: 'Schreiben Sie, was Sie zum Essen oder Trinken mitbringen.', ar: 'اكتب ما ستحضره معك من طعام أو شراب.' },
        ],
        redemittel: [
          { de: 'Lieber Felix,', ar: 'عزيزي فيليكس،' },
          { de: 'am Samstag wird es sonnig! Hast du Lust auf eine Fahrradtour zum Waldsee?', ar: 'سيكون الطقس مشمساً يوم السبت! هل ترغب برحلة دراجة إلى بحيرة الغابة؟' },
          { de: 'Wir könnten uns um 10 Uhr am Stadtpark-Eingang treffen.', ar: 'يمكننا الالتقاء الساعة 10 عند مدخل الحديقة.' },
          { de: 'Ich bringe belegte Brötchen, Äpfel und kaltes Wasser für unser Picknick mit.', ar: 'سأحضر سندويشات وتفاحاً وماءً بارداً لنزهتنا.' },
          { de: 'Viele Grüße', ar: 'أطيب التحيات' },
        ],
        modelSolutionDe:
          'Lieber Felix,\nam Samstag wird das Wetter super! Hast du Lust auf eine gemeinsame Fahrradtour zum Waldsee? Wir können uns um 10 Uhr am Eingang vom Stadtpark treffen. Ich bringe Brötchen, Obst und Getränke für ein Picknick mit.\nViele Grüße\nTarek',
        modelSolutionAr:
          'عزيزي فيليكس،\nسيكون الطقس رائعاً يوم السبت! هل ترغب في رحلة مشتركة بالدراجة إلى بحيرة الغابة؟ يمكننا الالتقاء الساعة 10 عند مدخل حديقة المدينة. سأحضر معي شطائر وفواكه ومشروبات للنزهة.\nأطيب التحيات\nطارق',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Tarek Soliman.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 34 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Marokko.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit fünf Jahren in Freiburg.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Französisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich arbeite als Landschaftsgärtner.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich wandere gern im Schwarzwald und fahre Fahrrad.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihren Wohnort oder Nachnamen buchstabieren?',
          promptAr: 'هل يمكنك تهجئة مدينتك أو اسم عائلتك؟',
          exampleWord: 'Freiburg',
          sampleAnswerDe: 'F – R – E – I – B – U – R – G.',
        },
        followUpNumbers: {
          promptDe: 'Wie weit fahren Sie gern mit dem Fahrrad oder wie lautet Ihre Handynummer?',
          promptAr: 'ما المسافة التي تقطعها بالدراجة أو ما هو رقم جوالك؟',
          exampleValue: '25 Kilometer · 0160 7734812',
          sampleAnswerDe: 'Am Wochenende fahre ich gern fünfundzwanzig Kilometer.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Natur & Wetter sowie Umwelt & Fahrradfahren. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي الطبيعة والطقس والبيئة وركوب الدراجات، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Natur & Wetter',
          themeTitleAr: 'الموضوع A: الطبيعة والطقس',
          cards: [
            { word: 'Lieblingsjahreszeit', wordAr: 'الفصل المفضل', sampleQuestionDe: 'Welche Jahreszeit magst du am liebsten?', sampleAnswerDe: 'Ich mag den Frühling am liebsten, weil alles blüht und es nicht zu heiß ist.' },
            { word: 'Wald', wordAr: 'الغابة', sampleQuestionDe: 'Gehst du oft im Wald oder im Park spazieren?', sampleAnswerDe: 'Ja, fast jeden Sonntag mache ich einen langen Spaziergang im Wald.' },
            { word: 'Regen', wordAr: 'المطر', sampleQuestionDe: 'Was machst du am Wochenende, wenn es den ganzen Tag regnet?', sampleAnswerDe: 'Bei Regen bleibe ich gern zu Hause, koche etwas Warmes und schaue einen Film.' },
            { word: 'Picknick', wordAr: 'النزهة', sampleQuestionDe: 'Was nimmst du bei einem Picknick im Park immer mit?', sampleAnswerDe: 'Eine große Decke, frisches Obst, Käse, Brot und viel Wasser.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Umwelt & Fahrradfahren',
          themeTitleAr: 'الموضوع B: البيئة وركوب الدراجات',
          cards: [
            { word: 'Fahrrad', wordAr: 'الدراجة الهوائية', sampleQuestionDe: 'Fährst du in deiner Stadt oft mit dem Fahrrad?', sampleAnswerDe: 'Ja, bei gutem Wetter erledige ich fast alle Einkäufe mit dem Rad.' },
            { word: 'Energie sparen', wordAr: 'توفير الطاقة', sampleQuestionDe: 'Wie sparst du zu Hause Strom oder Wasser?', sampleAnswerDe: 'Ich schalte das Licht immer aus und benutze Energiesparlampen.' },
            { word: 'Stofftasche', wordAr: 'كيس القماش', sampleQuestionDe: 'Nimmst du zum Einkaufen eine eigene Tasche mit?', sampleAnswerDe: 'Ja, ich habe immer eine Stofftasche dabei, um Plastik zu vermeiden.' },
            { word: 'Tiere', wordAr: 'الحيوانات', sampleQuestionDe: 'Magst du Tiere oder hast du ein Haustier?', sampleAnswerDe: 'Ich mag Katzen sehr gern, aber in meiner Wohnung darf ich leider keine halten.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten am Samstag zusammen mit Ihrem Partner / Ihrer Partnerin und Freunden ein Picknick im Stadtpark organisieren. Finden Sie eine gemeinsame Zeit und teilen Sie die Aufgaben auf.',
        instructionAr:
          'تريد تنظيم نزهة في حديقة المدينة يوم السبت مع شريكك وأصدقائكما. ابحثا عن وقت مشترك ووزّعا المهام.',
        taskTitleDe: 'Picknick im Stadtpark organisieren (Samstag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Samstag, einigen Sie sich auf Uhrzeit und Treffpunkt im Park und klären Sie, wer Decke, Essen und Getränke mitbringt.',
        scenarioAr:
          'قارنا جدولي يوم السبت، واتفقا على الموعد ومكان اللقاء في الحديقة ومن سيحضر البطانية والطعام والمشروبات.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Samstag', time: '09:00 – 11:30', activity: 'Bauernmarkt & Einkaufen', busy: true },
          { day: 'Samstag', time: '12:30 – 17:30', activity: 'Frei', busy: false },
          { day: 'Samstag', time: '18:30 – 21:00', activity: 'Kino mit Bruder', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Samstag', time: '10:00 – 12:30', activity: 'Fahrrad abholen & Putzen', busy: true },
          { day: 'Samstag', time: '13:00 – 18:00', activity: 'Frei', busy: false },
        ],
        redemittel: [
          { de: 'Wann wollen wir am Samstag unser Picknick im Stadtpark machen?', ar: 'متى نريد أن نقوم بنزهتنا في حديقة المدينة يوم السبت؟' },
          { de: 'Ich bin ab 13:00 Uhr frei. Passt dir 13:30 Uhr am großen See?', ar: 'أنا متفرغ من الساعة 13:00. هل يناسبك الساعة 13:30 عند البحيرة الكبيرة؟' },
          { de: 'Ja, perfekt! Ich bringe zwei Picknickdecken, Obst und Salat mit.', ar: 'نعم، ممتاز! سأحضر بطانيتي نزهة وفواكه وسلطة معي.' },
          { de: 'Und ich kaufe frisches Brot, Käse und kalte Getränke auf dem Markt.', ar: 'وأنا سأشتري خبزاً طازجاً وجبناً ومشروبات باردة من السوق.' },
        ],
        sampleDialogue: [
          { speaker: 'A', text: 'Hallo! Wann hast du am Samstag Zeit für unser Picknick im Stadtpark?' },
          { speaker: 'B', text: 'Vormittags muss ich noch mein Fahrrad abholen, aber ab 13:00 Uhr bin ich komplett frei.' },
          { speaker: 'A', text: 'Super, ich habe bis 17:30 Uhr Zeit! Wollen wir uns um 13:30 Uhr auf der großen Wiese am See treffen?' },
          { speaker: 'B', text: 'Gute Idee! Wer bringt was mit? Ich kann Getränke, Becher und eine große Decke mitbringen.' },
          { speaker: 'A', text: 'Dann kaufe ich morgens auf dem Bauernmarkt frisches Obst, Brot und Käse. Bis Samstag!' },
        ],
      },
    },
  },
];
