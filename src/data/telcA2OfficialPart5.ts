import type { TelcA2OfficialSet } from '../types/telcA2Official';

export const TELC_A2_OFFICIAL_PART_5: TelcA2OfficialSet[] = [
  /* ==========================================================================
   * SET 08 · HOTEL & WELLNESS-RESORT
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-08',
    setNumber: 8,
    code: 'A2-SET-08',
    titleDe: 'Modellprüfung Set 08 · Hotel & Wellness-Resort',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Urlaub, Hotel & Ausflüge',
    themeAr: 'الفندق، الإجازات والرحلات السياحية',
    wegweiserTheme: 'Hotel & Wellness-Resort',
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
          'Sie hören fünf Telefonansagen rund um Urlaub, Hotel und Ausflüge. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول العطلات والفنادق والرحلات. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Hotel Alpenblick',
            noteHeader: 'Telefonnotiz · Zimmerreservierung',
            notePrefix: 'Ihre Zimmernummer ist',
            fieldLabel: 'Zimmernummer',
            placeholder: 'z. B. 308',
            acceptedAnswers: ['308', 'Zimmer 308'],
            displayAnswer: '308',
            transcript: [
              {
                speaker: 'Hotel Alpenblick',
                text: 'Guten Tag Herr Nabil, hier spricht die Rezeption vom Hotel Alpenblick. Ihr Doppelzimmer mit Balkon ist ab 14 Uhr bezugsfertig. Sie wohnen im Zimmer 308 mit direktem Blick auf die Berge.',
              },
            ],
            evidenceQuote: 'Sie wohnen im Zimmer 308 mit direktem Blick auf die Berge.',
            explanationDe: 'Das reservierte Zimmer hat die Nummer 308.',
            explanationAr: 'رقم الغرفة المحجوزة هو 308.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Reisebüro Sonnenschein',
            noteHeader: 'Telefonnotiz · Reiseunterlagen',
            notePrefix: 'Abholung möglich bis',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 17:30',
            acceptedAnswers: ['17:30', '17.30', '17:30 Uhr', 'halb sechs'],
            displayAnswer: '17:30',
            transcript: [
              {
                speaker: 'Reisebüro Sonnenschein',
                text: 'Hallo Frau Berger, hier ist das Reisebüro Sonnenschein. Ihre Flugtickets und der Hotelgutschein für Mallorca sind fertig ausgedruckt. Sie können die Unterlagen heute noch bis 17:30 Uhr bei uns abholen.',
              },
            ],
            evidenceQuote: 'können die Unterlagen heute noch bis 17:30 Uhr bei uns abholen',
            explanationDe: 'Die Reiseunterlagen können bis 17:30 Uhr abgeholt werden.',
            explanationAr: 'يمكن استلام وثائق السفر اليوم حتى الساعة 17:30.',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Autovermietung Mobil',
            noteHeader: 'Telefonnotiz · Mietwagen-Preis',
            notePrefix: 'Preis für das Wochenende:',
            fieldLabel: 'Gesamtpreis',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 89',
            acceptedAnswers: ['89', '89 Euro', '89 €', '89,00'],
            displayAnswer: '89',
            transcript: [
              {
                speaker: 'Autovermietung Mobil',
                text: 'Guten Tag, hier spricht die Autovermietung Mobil am Hauptbahnhof. Ihr kleiner Mietwagen steht ab Freitagmittag bereit. Der Wochenendtarif inklusive Versicherung beträgt 89 Euro.',
              },
            ],
            evidenceQuote: 'Der Wochenendtarif inklusive Versicherung beträgt 89 Euro.',
            explanationDe: 'Der Mietwagen kostet für das Wochenende 89 Euro.',
            explanationAr: 'تبلغ تكلفة استئجار السيارة لعطلة نهاية الأسبوع 89 يورو.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Stadtführung Altstadt',
            noteHeader: 'Telefonnotiz · Treffpunkt',
            notePrefix: 'Treffpunkt am Brunnen vor dem',
            fieldLabel: 'Gebäude / Ort',
            placeholder: 'z. B. Dom',
            acceptedAnswers: ['Dom', 'alten Dom'],
            displayAnswer: 'Dom',
            transcript: [
              {
                speaker: 'Touristeninformation',
                text: 'Guten Tag, vielen Dank für Ihre Buchung der Altstadtführung morgen um 11 Uhr. Wegen des Wochenmarkts treffen wir uns ausnahmsweise nicht am Rathaus, sondern am großen Brunnen vor dem Dom.',
              },
            ],
            evidenceQuote: 'sondern am großen Brunnen vor dem Dom',
            explanationDe: 'Der Treffpunkt für die Stadtführung ist am Brunnen vor dem Dom.',
            explanationAr: 'نقطة اللقاء للجولة السياحية هي عند النافورة أمام الكاتدرائية (Dom).',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Restaurant Seeterrasse',
            noteHeader: 'Telefonnotiz · Tischreservierung',
            notePrefix: 'Reserviert auf den Namen Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Richter',
            acceptedAnswers: ['Richter', 'Frau Richter'],
            displayAnswer: 'Richter',
            transcript: [
              {
                speaker: 'Restaurant Seeterrasse',
                text: 'Hallo, hier spricht das Restaurant Seeterrasse. Wir bestätigen gern Ihren Tisch für vier Personen heute Abend um 19:30 Uhr auf der Terrasse. Die Reservierung läuft auf den Namen Frau Richter, R-I-C-H-T-E-R.',
              },
            ],
            evidenceQuote: 'läuft auf den Namen Frau Richter, R-I-C-H-T-E-R',
            explanationDe: 'Der Tisch ist auf den Namen Frau Richter reserviert.',
            explanationAr: 'تم حجز الطاولة باسم السيدة Richter.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen für Reisende und Urlauber. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو للمسافرين والسياح. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Schifffahrt auf dem Bodensee',
            question: 'Wann fährt das Ausflugsschiff am Samstag ab?',
            options: {
              a: 'Alle zwei Stunden ab 9 Uhr.',
              b: 'Nur einmal am Tag um 14 Uhr.',
              c: 'Jede Stunde ab 10 Uhr.',
            },
            correctKey: 'c',
            transcript: [
              {
                speaker: 'Urlaubsradio',
                text: 'Sommerfahrplan auf dem See: Ab diesem Samstag legen unsere weißen Ausflugsschiffe wieder jede Stunde ab 10 Uhr am Hafen ab. Die letzte Rückfahrt startet um 18 Uhr.',
              },
            ],
            evidenceQuote: 'legen unsere weißen Ausflugsschiffe wieder jede Stunde ab 10 Uhr am Hafen ab',
            explanationDe: 'Die Schiffe fahren ab 10 Uhr stündlich ab.',
            explanationAr: 'تنطلق سفن الرحلات كل ساعة ابتداءً من الساعة العاشرة صباحاً.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Gästekarte der Region',
            question: 'Welchen Vorteil haben Hotelgäste mit der kostenlosen Gästekarte?',
            options: {
              a: 'Sie bekommen kostenlose Flugtickets.',
              b: 'Sie fahren umsonst mit allen regionalen Bussen und Bahnen.',
              c: 'Sie essen kostenlos in jedem Restaurant.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Tourismus-Info',
                text: 'Tipp für alle Urlauber in unserer Ferienregion: Fragen Sie in Ihrem Hotel nach der kostenlosen Gästekarte! Damit nutzen Sie während Ihres gesamten Aufenthalts alle regionalen Busse und Nahverkehrszüge völlig gratis.',
              },
            ],
            evidenceQuote: 'nutzen Sie während Ihres gesamten Aufenthalts alle regionalen Busse und Nahverkehrszüge völlig gratis',
            explanationDe: 'Mit der Gästekarte sind alle regionalen Busse und Züge kostenlos.',
            explanationAr: 'بواسطة بطاقة الضيف يمكن ركوب جميع الحافلات والقطارات الإقليمية مجاناً.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Verkehr zum Ferienbeginn',
            question: 'Wann erwartet der Verkehrsdienst auf der Autobahn A8 die längsten Staus?',
            options: {
              a: 'Am Freitagnachmittag.',
              b: 'Am Dienstagvormittag.',
              c: 'Am Sonntagmorgen um 6 Uhr.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Verkehrsservice',
                text: 'Die Sommerferien beginnen! Besonders am Freitagnachmittag zwischen 14 und 19 Uhr rechnet der Verkehrsdienst auf der Autobahn A8 Richtung Süden mit langen Staus. Wer kann, sollte lieber früh am Samstagmorgen starten.',
              },
            ],
            evidenceQuote: 'Besonders am Freitagnachmittag zwischen 14 und 19 Uhr rechnet der Verkehrsdienst ... mit langen Staus',
            explanationDe: 'Die längsten Staus werden am Freitagnachmittag erwartet.',
            explanationAr: 'تُتوقع أطول الازدحامات المرورية بعد ظهر يوم الجمعة.',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Lange Nacht der Museen',
            question: 'Wie kommen Besucher am Samstagabend zwischen den Museen hin und her?',
            options: {
              a: 'Nur zu Fuß.',
              b: 'Mit speziellen kostenlosen Shuttle-Bussen.',
              c: 'Mit einem Taxi zum halben Preis.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Kulturfunk',
                text: 'Diesen Samstag öffnen zwanzig Museen der Stadt bis Mitternacht ihre Türen. Mit dem Eintrittsticket können alle Besucher kostenlos unsere speziellen Shuttle-Busse nutzen, die alle zehn Minuten zwischen den Häusern pendeln.',
              },
            ],
            evidenceQuote: 'können alle Besucher kostenlos unsere speziellen Shuttle-Busse nutzen',
            explanationDe: 'Kostenlose Shuttle-Busse verbinden die teilnehmenden Museen.',
            explanationAr: 'تتوفر حافلات نقل خاصة مجانية تربط بين المتاحف المشاركة.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Wetter in den Bergen',
            question: 'Was sollten Wanderer heute Nachmittag in den Bergen beachten?',
            options: {
              a: 'Es kann ab 16 Uhr kurze Gewitter geben.',
              b: 'Die Seilbahnen sind den ganzen Tag geschlossen.',
              c: 'Es gibt schweren Schneefall.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Bergwetter',
                text: 'Bis zum frühen Nachmittag bleibt es in den Bergen sonnig und klar. Ab 16 Uhr bilden sich jedoch dunkle Wolken und es kann örtlich kurze Gewitter geben. Planen Sie Ihren Abstieg bitte rechtzeitig ein.',
              },
            ],
            evidenceQuote: 'Ab 16 Uhr bilden sich jedoch dunkle Wolken und es kann örtlich kurze Gewitter geben.',
            explanationDe: 'Ab 16 Uhr sind in den Bergen kurze Gewitter möglich.',
            explanationAr: 'ابتداءً من الساعة 16 قد تحدث عواصف رعدية قصيرة في الجبال.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Nachbarn über ihre Urlaubspläne im Sommer. Wohin fährt oder fliegt welche Person? Ordnen Sie (11–15) die passende Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين جارين حول خطط إجازة الصيف. طابق كل شخص (11–15) مع خطة سفره الصحيحة من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Sommerurlaub: Wer fährt wohin?',
        maxPlays: 2,
        transcript: [
          { speaker: 'Herr Vogel', text: 'Hallo Frau Aziz! Nur noch zwei Wochen bis zu den Sommerferien. Habt ihr schon etwas gebucht?' },
          { speaker: 'Frau Aziz', text: 'Ja, wir freuen uns riesig! Ich fahre mit meinem Mann eine Woche an die Ostsee in ein kleines Strandhotel.' },
          { speaker: 'Herr Vogel', text: 'Wunderbar! Und kommt euer Sohn Youssef auch mit ans Meer?' },
          { speaker: 'Frau Aziz', text: 'Nein, Youssef macht dieses Jahr mit seinen Schulfreunden ein Zeltlager in den Bergen.' },
          { speaker: 'Herr Vogel', text: 'Das ist bestimmt ein großes Abenteuer! Meine Frau und ich besuchen im August unsere Tochter in Wien und schauen uns dort Museen an.' },
          { speaker: 'Frau Aziz', text: 'Wien ist eine Traumstadt! Was machen denn Ihre Nachbarn aus dem dritten Stock, Familie Schulz?' },
          { speaker: 'Herr Vogel', text: 'Familie Schulz macht eine Radreise entlang der Donau. Und unsere nette Hausmeisterin Frau Kaya fliegt für zwei Wochen zu ihrer Familie in die Türkei.' },
        ],
        options: [
          { key: 'a', label: 'Eine Woche Strandhotel an der Ostsee' },
          { key: 'b', label: 'Ein Zeltlager mit Freunden in den Bergen' },
          { key: 'c', label: 'Eine Städtereise nach Wien zur Tochter' },
          { key: 'd', label: 'Eine Radreise entlang der Donau' },
          { key: 'e', label: 'Familienbesuch in der Türkei' },
          { key: 'f', label: 'Eine Kreuzfahrt nach Norwegen' },
          { key: 'g', label: 'Urlaub auf einem Bauernhof' },
          { key: 'h', label: 'Sprachreise nach London' },
          { key: 'i', label: 'Zwei Wochen Urlaub zu Hause im Garten' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Frau Aziz',
            correctKey: 'a',
            evidenceQuote: 'Ich fahre mit meinem Mann eine Woche an die Ostsee in ein kleines Strandhotel.',
            explanationDe: 'Frau Aziz verbringt eine Woche in einem Strandhotel an der Ostsee.',
            explanationAr: 'تقضي السيدة عزيز أسبوعاً في فندق شاطئي على بحر البلطيق (Ostsee).',
          },
          {
            number: 12,
            personOrTopic: 'Youssef',
            correctKey: 'b',
            evidenceQuote: 'Youssef macht dieses Jahr mit seinen Schulfreunden ein Zeltlager in den Bergen.',
            explanationDe: 'Youssef fährt in ein Zeltlager in den Bergen.',
            explanationAr: 'يذهب يوسف إلى مخيم في الجبال مع أصدقاء المدرسة.',
          },
          {
            number: 13,
            personOrTopic: 'Herr Vogel',
            correctKey: 'c',
            evidenceQuote: 'Meine Frau und ich besuchen im August unsere Tochter in Wien',
            explanationDe: 'Herr Vogel besucht seine Tochter in Wien.',
            explanationAr: 'يزور السيد فوغل ابنته في فيينا في شهر أغسطس.',
          },
          {
            number: 14,
            personOrTopic: 'Familie Schulz',
            correctKey: 'd',
            evidenceQuote: 'Familie Schulz macht eine Radreise entlang der Donau.',
            explanationDe: 'Familie Schulz unternimmt eine Radreise entlang der Donau.',
            explanationAr: 'تقوم عائلة شولتس برحلة بالدراجات على طول نهر الدانوب.',
          },
          {
            number: 15,
            personOrTopic: 'Frau Kaya',
            correctKey: 'e',
            evidenceQuote: 'fliegt für zwei Wochen zu ihrer Familie in die Türkei.',
            explanationDe: 'Frau Kaya besucht zwei Wochen lang ihre Familie in der Türkei.',
            explanationAr: 'تسافر السيدة كايا جواً لزيارة عائلتها في تركيا لمدة أسبوعين.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Hotel & Wellness-Resort)',
        instructionDe:
          'Sie sind Gast im Hotel & Wellness-Resort „Sonnental“ und lesen die Hotel-Informationstafel. Wo finden Sie den gesuchten Bereich? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت نزيل في فندق ومنتجع «Sonnental» وتقرأ لوحة الإرشاد. أين تجد القسم المطلوب؟ اختر a أو b أو c.',
        directoryTitle: 'HOTEL & WELLNESS-RESORT SONNENTAL – Wegweiser',
        directoryLocationTag: 'Hotel & Wellness-Resort',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Hallenbad & Thermalbecken', 'Sauna & Massagen', 'Tiefgarage & Fahrrad-Abstellraum'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Rezeption (24h) & Gepäckraum', 'Frühstücksrestaurant „Morgensonne“', 'Hotelbar & Lobby-Lounge'],
          },
          {
            levelCode: '1. OG (1. Stock)',
            areas: ['Gästezimmer 101–125', 'Kinderspielzimmer „Sonneninsel“', 'Wäscherei-Service'],
          },
          {
            levelCode: '2. OG (2. Stock)',
            areas: ['Gästezimmer 201–225', 'Konferenzräume A & B', 'Leseraum & Bibliothek'],
          },
          {
            levelCode: '3. OG (3. Stock)',
            areas: ['Suiten 301–310', 'Panorama-Restaurant „Alpenblick“', 'Dachterrasse'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie sind früh angekommen und möchten Ihren Koffer vor dem Check-in im Gepäckraum abstellen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Rezeption (24h) & Gepäckraum',
            explanationDe: 'Der Gepäckraum befindet sich bei der Rezeption im Erdgeschoss.',
            explanationAr: 'غرفة حفظ الأمتعة موجودة بجوار الاستقبال في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Ihre kleinen Kinder möchten bei Regen im Kinderspielzimmer spielen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '1. OG (1. Stock): Kinderspielzimmer „Sonneninsel“',
            explanationDe: 'Das Kinderspielzimmer liegt im 1. Stock.',
            explanationAr: 'غرفة ألعاب الأطفال تقع في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie möchten am Abend in Ruhe im Leseraum ein Buch lesen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG (2. Stock): Leseraum & Bibliothek',
            explanationDe: 'Der Leseraum befindet sich im 2. Stock.',
            explanationAr: 'غرفة القراءة والمكتبة في الطابق الثاني (2. OG).',
          },
          {
            number: 4,
            situation: 'Sie möchten nach Ihrer Wanderung eine Massage buchen und im Thermalbecken schwimmen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 3. Stock (3. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'UG (Untergeschoss): Hallenbad & Thermalbecken · Sauna & Massagen',
            explanationDe: 'Thermalbecken und Massagen liegen im Untergeschoss (UG) – nicht im 1. oder 3. OG, also c.',
            explanationAr: 'المسبح الحراري والمساج في الطابق السفلي (UG) وليسا في الطابق الأول أو الثالث، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten abends im Panorama-Restaurant mit Ausblick auf der Dachterrasse essen.',
            options: {
              a: 'Im 3. Stock (3. OG).',
              b: 'Im Erdgeschoss (EG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: '3. OG (3. Stock): Panorama-Restaurant „Alpenblick“ · Dachterrasse',
            explanationDe: 'Das Panorama-Restaurant und die Dachterrasse befinden sich im 3. Stock.',
            explanationAr: 'مطعم البانوراما والتراس العلوي يقعان في الطابق الثالث (3. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Reisejournal · Deutschland entdecken',
        articleTitle: 'Urlaub ganz in der Nähe: Warum Radreisen immer beliebter werden',
        articleParagraphs: [
          'Immer mehr Urlauber in Deutschland lassen im Sommer das Auto in der Garage stehen und entdecken das Land gemütlich mit dem Fahrrad. Besonders Familien mit Kindern und ältere Paare wählen gut ausgebaute Radwege entlang von Flüssen wie der Elbe, dem Rhein oder der Mosel. Auf diesen flachen Strecken gibt es kaum steile Berge, sodass auch ungeübte Fahrer entspannt dreißig bis vierzig Kilometer am Tag schaffen und unterwegs kleine Cafés besuchen können.',
          'Viele kleine Hotels und gemütliche Pensionen haben sich längst auf diese Gäste eingestellt. Sie bieten sichere Fahrradgaragen, Ladestationen für E-Bikes und oft sogar einen Gepäcktransport an. Dabei bringt ein Lieferwagen die schweren Koffer morgens direkt zum nächsten Hotel, sodass die Reisenden tagsüber nur einen leichten Rucksack tragen müssen.',
          'Laut dem Allgemeinen Deutschen Fahrrad-Club haben im vergangenen Jahr mehr als vier Millionen Menschen eine mehrtägige Radtour unternommen. Wer bei schlechtem Wetter flexibel bleiben möchte, kann die meisten Etappen heute einfach mit dem Regionalzug kombinieren, denn in fast allen Zügen gibt es spezielle Fahrradabteile.',
        ],
        items: [
          {
            number: 6,
            statement: 'Radwege entlang von Flüssen sind flach und deshalb auch für weniger geübte Fahrer gut geeignet.',
            correctKey: 'richtig',
            evidenceQuote: 'Auf diesen flachen Strecken gibt es kaum steile Berge, sodass auch ungeübte Fahrer entspannt dreißig bis vierzig Kilometer am Tag schaffen',
            explanationDe: 'Die flachen Flussradwege sind auch für ungeübte Fahrer entspannt machbar.',
            explanationAr: 'المسارات المسطحة على طول الأنهار مناسبة أيضاً لمن ليس لديهم خبرة كبيرة.',
          },
          {
            number: 7,
            statement: 'Radurlauber müssen ihre schweren Koffer immer selbst auf dem Fahrrad transportieren.',
            correctKey: 'falsch',
            evidenceQuote: 'Dabei bringt ein Lieferwagen die schweren Koffer morgens direkt zum nächsten Hotel, sodass die Reisenden tagsüber nur einen leichten Rucksack tragen müssen.',
            explanationDe: 'Viele Hotels bieten einen Gepäcktransport per Lieferwagen zum nächsten Hotel an.',
            explanationAr: 'توفر العديد من الفنادق خدمة نقل الحقائب الثقيلة بالسيارة إلى الفندق التالي.',
          },
          {
            number: 8,
            statement: 'In den kleinen Hotels gibt es keine Möglichkeit, E-Bikes aufzuladen.',
            correctKey: 'falsch',
            evidenceQuote: 'Sie bieten sichere Fahrradgaragen, Ladestationen für E-Bikes und oft sogar einen Gepäcktransport an.',
            explanationDe: 'Die Hotels bieten ausdrücklich Ladestationen für E-Bikes an.',
            explanationAr: 'توفر الفنادق محطات شحن مخصصة للدراجات الكهربائية.',
          },
          {
            number: 9,
            statement: 'Letztes Jahr machten über vier Millionen Menschen eine mehrtägige Radtour.',
            correctKey: 'richtig',
            evidenceQuote: 'haben im vergangenen Jahr mehr als vier Millionen Menschen eine mehrtägige Radtour unternommen.',
            explanationDe: 'Die Zahl von über vier Millionen Radreisenden wird direkt genannt.',
            explanationAr: 'قام أكثر من أربعة ملايين شخص العام الماضي برحلة بالدراجة لعدة أيام.',
          },
          {
            number: 10,
            statement: 'Es ist verboten, Fahrräder in Regionalzügen mitzunehmen.',
            correctKey: 'falsch',
            evidenceQuote: 'denn in fast allen Zügen gibt es spezielle Fahrradabteile.',
            explanationDe: 'Fast alle Regionalzüge haben spezielle Fahrradabteile zur Mitnahme.',
            explanationAr: 'توجد مقصورات خاصة للدراجات في أغلب القطارات الإقليمية.',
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
            title: 'Ferienwohnung „Seeblick“',
            body: 'Gemütliche 2-Zimmer-Wohnung mit Küche und Balkon für bis zu 4 Personen, 200 m vom Strand entfernt. Hunde willkommen!',
            meta: 'Ab 75 Euro / Nacht',
          },
          {
            key: 'b',
            title: 'Stadtrundfahrt im Cabrio-Bus',
            body: 'Entdecken Sie 15 Sehenswürdigkeiten in 90 Minuten mit Audioguide in 8 Sprachen (auch Arabisch & Englisch). Kinder bis 6 Jahre frei.',
            meta: 'Start alle 30 Min. am Hauptbahnhof',
          },
          {
            key: 'c',
            title: 'Campingplatz Waldwiese',
            body: 'Ruhige Stellplätze für Zelte und Wohnmobile direkt am Fluss. Brötchenservice jeden Morgen ab 7:30 Uhr.',
            meta: 'Geöffnet April–Oktober',
          },
          {
            key: 'd',
            title: 'Koffer-Shop & Reisegepäck',
            body: 'Leichte Hartschalenkoffer, Reiserucksäcke und Kulturbeutel im Sommer-Sale bis zu 30 % reduziert.',
            meta: 'Einkaufspassage Nord',
          },
          {
            key: 'e',
            title: 'Geführte Bergwanderung für Familien',
            body: 'Leichte 3-Stunden-Tour mit erfahrenem Bergführer, ideal für Kinder ab 7 Jahren. Festes Schuhwerk erforderlich.',
            meta: 'Jeden Donnerstag 10 Uhr',
          },
          {
            key: 'f',
            title: 'Restaurant „Alte Mühle“',
            body: 'Regionale Küche, vegetarische Spezialitäten und großer Biergarten unter Kastanien. Warme Küche 11:30–21:30 Uhr.',
            meta: 'Reservierung empfohlen',
          },
          {
            key: 'g',
            title: 'Wohnungstausch im Sommer',
            body: 'Wir bieten unsere helle 3-Zimmer-Wohnung in München für 2 Wochen im August und suchen im Tausch eine Wohnung an der Nordsee.',
            meta: 'Privatkontakt',
          },
          {
            key: 'h',
            title: 'Gepäckaufbewahrung am Hafen',
            body: 'Reisen Sie leicht durch die Stadt! Schließfächer für große Koffer ab 4 Euro pro Tag, geöffnet von 7 bis 22 Uhr.',
            meta: 'Hafenpromenade 2',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie möchten mit Ihrer Familie und Ihrem Hund eine Ferienwohnung nahe am Strand mieten.',
            correctKey: 'a',
            evidenceQuote: 'Ferienwohnung „Seeblick“ ... 200 m vom Strand entfernt. Hunde willkommen!',
            explanationDe: 'Die Ferienwohnung „Seeblick“ (a) liegt strandnah und erlaubt Hunde.',
            explanationAr: 'شقة العطلات Seeblick (a) قريبة من الشاطئ وتسمح باصطحاب الكلاب.',
          },
          {
            number: 12,
            situation: 'Ihre Eltern sind zu Besuch und möchten eine Stadtrundfahrt mit arabischem Audioguide machen.',
            correctKey: 'b',
            evidenceQuote: 'Stadtrundfahrt im Cabrio-Bus ... mit Audioguide in 8 Sprachen (auch Arabisch & Englisch).',
            explanationDe: 'Die Stadtrundfahrt (b) bietet einen Audioguide auf Arabisch an.',
            explanationAr: 'الجولة السياحية بالحافلة (b) توفر دليلاً صوتياً باللغة العربية.',
          },
          {
            number: 13,
            situation: 'Ihr großer Koffer ist kaputtgegangen und Sie möchten günstig einen neuen kaufen.',
            correctKey: 'd',
            evidenceQuote: 'Koffer-Shop & Reisegepäck · Leichte Hartschalenkoffer ... bis zu 30 % reduziert.',
            explanationDe: 'Im Koffer-Shop (d) sind Reisekoffer um bis zu 30 % reduziert.',
            explanationAr: 'متجر الحقائب (d) يقدم خصماً يصل إلى 30% على حقائب السفر.',
          },
          {
            number: 14,
            situation: 'Sie checken morgens aus dem Hotel aus und möchten Ihren Koffer bis zum Abend sicher einschließen.',
            correctKey: 'h',
            evidenceQuote: 'Gepäckaufbewahrung am Hafen · Schließfächer für große Koffer ab 4 Euro pro Tag',
            explanationDe: 'Die Gepäckaufbewahrung am Hafen (h) bietet Schließfächer bis 22 Uhr.',
            explanationAr: 'خدمة حفظ الأمتعة في الميناء (h) توفر خزائن لحقائب السفر حتى الساعة 22.',
          },
          {
            number: 15,
            situation: 'Sie suchen ein günstiges Flugticket nach Japan für Dezember.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet Flugtickets nach Japan an.',
            explanationDe: 'Keine der acht Anzeigen verkauft Flugtickets. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان لتذاكر طيران إلى اليابان، لذا الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Hotel-Buchungsformular ausfüllen)',
        instructionDe:
          'Ihre Kollegin Frau Nadia Al-Hakim möchte ein Zimmer im Hotel Sonnental reservieren. Ergänzen Sie die 5 fehlenden Angaben (16–20).',
        instructionAr:
          'تريد زميلتك السيدة نادية الحكيم حجز غرفة في فندق Sonnental. أكمل البيانات الخمس الناقصة (16–20).',
        situationText:
          'Frau Nadia Al-Hakim reist zusammen mit ihrem Ehemann (2 Erwachsene) vom 18.07. bis zum 21.07. ins Hotel Sonnental. Sie möchte ein ruhiges Doppelzimmer mit Frühstück buchen. Sie reisen mit dem Auto an und brauchen einen Parkplatz in der Tiefgarage. Ihre E-Mail für die Buchungsbestätigung ist nadia.hakim@web.de.',
        formTitle: 'ZIMMERRESERVIERUNG · Hotel & Wellness-Resort Sonnental',
        staticFields: [
          { label: 'Gast (Name)', value: 'Nadia Al-Hakim' },
          { label: 'Anzahl Personen', value: '2 Erwachsene' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Anreisedatum',
            placeholder: 'z. B. 18.07.',
            acceptedAnswers: ['18.07.', '18.07', '18.7.', '18.7', '18. Juli'],
            displayAnswer: '18.07.',
            evidenceQuote: 'vom 18.07. bis zum 21.07.',
            explanationDe: 'Das Anreisedatum ist der 18.07.',
            explanationAr: 'تاريخ الوصول هو 18.07.',
          },
          {
            number: 17,
            fieldLabel: 'Abreisedatum',
            placeholder: 'z. B. 21.07.',
            acceptedAnswers: ['21.07.', '21.07', '21.7.', '21.7', '21. Juli'],
            displayAnswer: '21.07.',
            evidenceQuote: 'bis zum 21.07.',
            explanationDe: 'Das Abreisedatum ist der 21.07.',
            explanationAr: 'تاريخ المغادرة هو 21.07.',
          },
          {
            number: 18,
            fieldLabel: 'Zimmertyp',
            placeholder: 'z. B. Doppelzimmer',
            acceptedAnswers: ['Doppelzimmer', 'ruhiges Doppelzimmer', 'DZ'],
            displayAnswer: 'Doppelzimmer',
            evidenceQuote: 'möchte ein ruhiges Doppelzimmer mit Frühstück buchen',
            explanationDe: 'Gewünschter Zimmertyp: Doppelzimmer.',
            explanationAr: 'نوع الغرفة المطلوب: غرفة مزدوجة (Doppelzimmer).',
          },
          {
            number: 19,
            fieldLabel: 'Verpflegung (mit / ohne Frühstück)',
            placeholder: 'z. B. mit Frühstück',
            acceptedAnswers: ['mit Frühstück', 'Frühstück', 'ja'],
            displayAnswer: 'mit Frühstück',
            evidenceQuote: 'Doppelzimmer mit Frühstück buchen',
            explanationDe: 'Sie bucht das Zimmer mit Frühstück.',
            explanationAr: 'تريد الحجز مع وجبة الإفطار (mit Frühstück).',
          },
          {
            number: 20,
            fieldLabel: 'E-Mail-Adresse',
            placeholder: 'name@beispiel.de',
            acceptedAnswers: ['nadia.hakim@web.de'],
            displayAnswer: 'nadia.hakim@web.de',
            evidenceQuote: 'Ihre E-Mail für die Buchungsbestätigung ist nadia.hakim@web.de.',
            explanationDe: 'Die E-Mail-Adresse lautet nadia.hakim@web.de.',
            explanationAr: 'البريد الإلكتروني لتأكيد الحجز هو nadia.hakim@web.de.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie haben nächste Woche ein Zimmer im Hotel Sonnental gebucht. Schreiben Sie eine kurze E-Mail (ca. 30–40 Wörter) an die Rezeption zu allen drei Punkten.',
        instructionAr:
          'لقد حجزت غرفة الأسبوع القادم في فندق Sonnental. اكتب بريداً إلكترونياً قصيراً (30–40 كلمة) إلى الاستقبال يغطي النقاط الثلاث.',
        recipientLabel: 'An: Rezeption Hotel Sonnental',
        situationDe:
          'Ihr Zug kommt am Freitag leider erst spät am Abend um 22 Uhr an. Informieren Sie das Hotel und stellen Sie eine Frage.',
        situationAr:
          'سيصل قطارك مساء الجمعة متأخراً الساعة 22. أبلغ الفندق واطرح سؤالاً.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Nennen Sie Ihre Reservierung und schreiben Sie, dass Sie erst um 22 Uhr ankommen.', ar: 'اذكر حجزك وأخبرهم أنك ستصل الساعة 22 فقط.' },
          { de: 'Fragen Sie, ob die Rezeption um diese Uhrzeit noch geöffnet ist.', ar: 'اسأل عما إذا كان الاستقبال لا يزال مفتوحاً في هذا الوقت.' },
          { de: 'Fragen Sie nach den Frühstückszeiten am Samstag.', ar: 'اسأل عن أوقات وجبة الإفطار يوم السبت.' },
        ],
        redemittel: [
          { de: 'Sehr geehrte Damen und Herren,', ar: 'السيدات والسادة المحترمون،' },
          { de: 'ich habe ab Freitag ein Zimmer bei Ihnen gebucht, komme aber erst um 22 Uhr an.', ar: 'لقد حجزت غرفة لديكم بدءاً من الجمعة، لكنني سأصل الساعة 22 فقط.' },
          { de: 'Ist die Rezeption abends um 22 Uhr noch geöffnet?', ar: 'هل يكون الاستقبال مفتوحاً الساعة 22 مساءً؟' },
          { de: 'Außerdem möchte ich fragen, von wann bis wann es am Samstag Frühstück gibt.', ar: 'كما أود أن أسأل من متى إلى متى يُقدم الإفطار يوم السبت.' },
          { de: 'Mit freundlichen Grüßen', ar: 'مع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Sehr geehrte Damen und Herren,\nich habe vom 18. bis 20. Juli ein Einzelzimmer in Ihrem Hotel reserviert. Leider kommt mein Zug erst um 22 Uhr an. Ist die Rezeption dann noch besetzt? Wann gibt es am Samstag Frühstück?\nMit freundlichen Grüßen\nKarim Benali',
        modelSolutionAr:
          'السيدات والسادة المحترمون،\nلقد حجزت غرفة مفردة في فندقكم من 18 إلى 20 يوليو. للأسف يصل قطاري الساعة 22 مساءً فقط. هل يكون موظف الاستقبال موجوداً في هذا الوقت؟ ومتى يُقدم الإفطار يوم السبت؟\nمع أطيب التحيات\nكريم بن علي',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie heißen Sie?', sampleAnswerDe: 'Ich heiße Salma Benjelloun.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 31 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Marokko.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit anderthalb Jahren in München.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Französisch und Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was sind Sie von Beruf?', sampleAnswerDe: 'Ich arbeite als Hotelfachfrau.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich reise gern und fotografiere Landschaften.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihr Lieblings-Urlaubsziel buchstabieren?',
          promptAr: 'هل يمكنك تهجئة وجهتك السياحية المفضلة؟',
          exampleWord: 'Bodensee',
          sampleAnswerDe: 'B – O – D – E – N – S – E – E.',
        },
        followUpNumbers: {
          promptDe: 'Wann haben Sie Geburtstag (Datum)?',
          promptAr: 'متى تاريخ ميلادك؟',
          exampleValue: '18.07.1994',
          sampleAnswerDe: 'Ich habe am achtzehnten Juli neunzehnhundertvierundneunzig Geburtstag.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Urlaub & Reisen sowie Übernachten & Essen im Urlaub. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي العطلة والسفر والمبيت والطعام في السفر، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Urlaub & Reisen',
          themeTitleAr: 'الموضوع A: العطلات والسفر',
          cards: [
            { word: 'Meer oder Berge', wordAr: 'البحر أم الجبال', sampleQuestionDe: 'Machst du lieber Urlaub am Meer oder in den Bergen?', sampleAnswerDe: 'Ich fahre im Sommer am liebsten ans Meer, weil ich gern schwimme.' },
            { word: 'Koffer packen', wordAr: 'توضيب الحقيبة', sampleQuestionDe: 'Was vergisst du beim Kofferpacken nie?', sampleAnswerDe: 'Meinen Reisepass, das Handyladegerät und bequeme Schuhe.' },
            { word: 'Reisezeit', wordAr: 'وقت السفر', sampleQuestionDe: 'In welchem Monat machst du am liebsten Urlaub?', sampleAnswerDe: 'Am liebsten im Juni oder September, wenn es nicht zu heiß ist.' },
            { word: 'Fotos', wordAr: 'الصور', sampleQuestionDe: 'Machst du im Urlaub viele Fotos?', sampleAnswerDe: 'Ja, ich mache Fotos mit meinem Smartphone und zeige sie meiner Familie.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Hotel & Essen im Urlaub',
          themeTitleAr: 'الموضوع B: الفندق والطعام في الإجازة',
          cards: [
            { word: 'Hotel', wordAr: 'الفندق', sampleQuestionDe: 'Übernachtest du lieber im Hotel oder in einer Ferienwohnung?', sampleAnswerDe: 'Für kurze Reisen mag ich ein Hotel mit gutem Frühstücksbuffet.' },
            { word: 'Frühstücksbuffet', wordAr: 'بوفيه الإفطار', sampleQuestionDe: 'Was isst du im Hotel gern zum Frühstück?', sampleAnswerDe: 'Frische Brötchen, Obst, Käse und eine große Tasse Kaffee.' },
            { word: 'Restaurant', wordAr: 'المطعم', sampleQuestionDe: 'Probierst du im Urlaub gern lokale Gerichte?', sampleAnswerDe: 'Ja, das Essen ist für mich ein wichtiger Teil jeder Reise!' },
            { word: 'Souvenirs', wordAr: 'الهدايا التذكارية', sampleQuestionDe: 'Kaufst du im Urlaub kleine Geschenke für Freunde?', sampleAnswerDe: 'Ja, meistens kaufe ich lokale Süßigkeiten oder Postkarten.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie möchten am Samstag gemeinsam einen Tagesausflug an den See machen. Vergleichen Sie Ihre Kalender und planen Sie Abfahrt, Verkehrsmittel und Verpflegung.',
        instructionAr:
          'تريدان القيام برحلة يوم واحد إلى البحيرة يوم السبت. قارنا جدولي الوقت وخططا للانطلاق ووسيلة النقل والطعام.',
        taskTitleDe: 'Tagesausflug an den See planen (Samstag)',
        scenarioDe:
          'Finden Sie am Samstag einen gemeinsamen Zeitraum von mindestens vier Stunden und besprechen Sie, wie Sie hinkommen (Zug oder Auto) und was Sie mitnehmen.',
        scenarioAr:
          'ابحثا يوم السبت عن وقت مشترك لا يقل عن أربع ساعات، وناقشا وسيلة النقل وما ستحضرانه معكما.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Samstag', time: '08:00 – 10:00', activity: 'Wohnung aufräumen', busy: true },
          { day: 'Samstag', time: '10:30 – 17:30', activity: 'Frei', busy: false },
          { day: 'Samstag', time: '18:30 – 21:00', activity: 'Geburtstag meiner Schwester', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Samstag', time: '09:00 – 11:00', activity: 'Bäckerei & Einkaufen', busy: true },
          { day: 'Samstag', time: '11:30 – 18:00', activity: 'Frei', busy: false },
          { day: 'Samstag', time: '19:00 – 21:30', activity: 'Kino', busy: true },
        ],
        redemittel: [
          { de: 'Wollen wir am Samstag einen Ausflug an den See machen?', ar: 'هل نقوم برحلة إلى البحيرة يوم السبت؟' },
          { de: 'Ich habe von 10:30 bis 17:30 Uhr Zeit.', ar: 'لدي وقت من الساعة 10:30 حتى 17:30.' },
          { de: 'Fahren wir mit dem Regionalzug oder mit dem Auto?', ar: 'هل نذهب بالقطار الإقليمي أم بالسيارة؟' },
          { de: 'Der Zug um 11:45 Uhr ist sehr bequem, dann brauchen wir keinen Parkplatz.', ar: 'قطار الساعة 11:45 مريح جداً، وعندها لا نحتاج لموقف سيارات.' },
          { de: 'Ich bringe Getränke und Sandwiches für uns beide mit.', ar: 'سأحضر المشروبات والسندويتشات لكلينا.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Hallo! Wollen wir am Samstag zusammen an den See fahren? Wann passt es dir?' },
          { speaker: 'Teilnehmer/in B', text: 'Tolle Idee! Ich bin morgens noch einkaufen, aber ab 11:30 Uhr bin ich komplett frei.' },
          { speaker: 'Teilnehmer/in A', text: 'Super! Ich muss um 18:30 Uhr bei meiner Schwester sein. Dann können wir von 11:30 bis 17:00 Uhr bleiben!' },
          { speaker: 'Teilnehmer/in B', text: 'Perfekt! Fahren wir mit dem Zug? Der fährt um 11:45 Uhr ab Gleis 3.' },
          { speaker: 'Teilnehmer/in A', text: 'Ja, das ist entspannt. Ich bringe Wasser und Obst mit, und du?' },
          { speaker: 'Teilnehmer/in B', text: 'Ich mache leckere Käsebrötchen für uns. Bis Samstag am Bahnhof!' },
        ],
      },
    },
  },

  /* ==========================================================================
   * SET 09 · UNIVERSITÄT & CAMPUS-ZENTRUM
   * ======================================================================== */
  {
    id: 'telc-a2-official-set-09',
    setNumber: 9,
    code: 'A2-SET-09',
    titleDe: 'Modellprüfung Set 09 · Universität & Campus-Zentrum',
    subtitleDe:
      'Offizielles telc Deutsch A2 (Start Deutsch 2) Format · 70 Min. schriftlich + 15 Min. mündlich · 60 Punkte',
    themeDe: 'Studium, Beruf & Weiterbildung',
    themeAr: 'الجامعة، الحرم الجامعي والدراسة والعمل',
    wegweiserTheme: 'Universität & Campus-Zentrum',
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
          'Sie hören fünf Telefonansagen rund um Universität, Bewerbung und Kurse. Ergänzen Sie die fehlende Information (1–5). Sie hören jede Ansage zweimal.',
        instructionAr:
          'ستسمع خمس رسائل هاتفية حول الجامعة والتقدم للعمل والدورات. أكمل المعلومة الناقصة (1–5). يمكنك سماع كل رسالة مرتين.',
        maxPlays: 2,
        items: [
          {
            number: 1,
            announcementTitle: 'Ansage 1 · Studienberatung',
            noteHeader: 'Telefonnotiz · Beratungstermin',
            notePrefix: 'Gespräch am Donnerstag in Raum',
            fieldLabel: 'Raumnummer',
            placeholder: 'z. B. 204',
            acceptedAnswers: ['204', 'Raum 204'],
            displayAnswer: '204',
            transcript: [
              {
                speaker: 'Studienberatung',
                text: 'Guten Tag Herr Tarek, hier spricht die allgemeine Studienberatung der Universität. Ihr persönliches Beratungsgespräch findet am Donnerstag um 10:30 Uhr in Raum 204 statt. Bitte bringen Sie Ihre Zeugnisse mit.',
              },
            ],
            evidenceQuote: 'findet am Donnerstag um 10:30 Uhr in Raum 204 statt',
            explanationDe: 'Das Beratungsgespräch findet in Raum 204 statt.',
            explanationAr: 'تُعقد جلسة الاستشارة الدراسية في الغرفة رقم 204.',
          },
          {
            number: 2,
            announcementTitle: 'Ansage 2 · Universitätsbibliothek',
            noteHeader: 'Telefonnotiz · Vorgemerktes Fachbuch',
            notePrefix: 'Abholung möglich bis zum',
            fieldLabel: 'Datum',
            placeholder: 'z. B. 19. November',
            acceptedAnswers: ['19. November', '19.11.', '19.11', '19 November'],
            displayAnswer: '19. November',
            transcript: [
              {
                speaker: 'Uni-Bibliothek',
                text: 'Hallo, hier spricht die Ausleihe der Universitätsbibliothek. Das von Ihnen bestellte Buch „Einführung in die Informatik“ liegt jetzt abholbereit für Sie da. Wir reservieren es bis einschließlich 19. November.',
              },
            ],
            evidenceQuote: 'Wir reservieren es bis einschließlich 19. November.',
            explanationDe: 'Das Buch bleibt bis zum 19. November reserviert.',
            explanationAr: 'يبقى الكتاب محجوزاً للاستلام حتى 19 نوفمبر (19. November).',
          },
          {
            number: 3,
            announcementTitle: 'Ansage 3 · Studentenwohnheim Nord',
            noteHeader: 'Telefonnotiz · Warmmiete',
            notePrefix: 'Monatliche Miete für das Zimmer:',
            fieldLabel: 'Betrag',
            noteSuffix: 'Euro',
            placeholder: 'z. B. 340',
            acceptedAnswers: ['340', '340 Euro', '340 €', '340,00'],
            displayAnswer: '340',
            transcript: [
              {
                speaker: 'Studentenwerk',
                text: 'Guten Tag Frau Amira, gute Nachrichten vom Studentenwerk! Wir können Ihnen ab Oktober ein möbliertes Einzelzimmer im Wohnheim Nord anbieten. Die Warmmiete inklusive Internet beträgt 340 Euro im Monat.',
              },
            ],
            evidenceQuote: 'Die Warmmiete inklusive Internet beträgt 340 Euro im Monat.',
            explanationDe: 'Die monatliche Warmmiete beträgt 340 Euro.',
            explanationAr: 'الإيجار الشهري الشامل للغرفة هو 340 يورو.',
          },
          {
            number: 4,
            announcementTitle: 'Ansage 4 · Firma Nova Technik',
            noteHeader: 'Telefonnotiz · Bewerbungsgespräch',
            notePrefix: 'Ansprechpartnerin ist Frau',
            fieldLabel: 'Nachname',
            placeholder: 'z. B. Lorenz',
            acceptedAnswers: ['Lorenz', 'Frau Lorenz'],
            displayAnswer: 'Lorenz',
            transcript: [
              {
                speaker: 'Firma Nova Technik',
                text: 'Guten Tag, hier spricht die Personalabteilung der Firma Nova Technik. Vielen Dank für Ihre Bewerbung als Werkstudent! Wir laden Sie herzlich zum Gespräch am Freitag um 14 Uhr ein. Bitte melden Sie sich am Empfang bei Frau Lorenz, L-O-R-E-N-Z.',
              },
            ],
            evidenceQuote: 'melden Sie sich am Empfang bei Frau Lorenz, L-O-R-E-N-Z',
            explanationDe: 'Die Ansprechpartnerin heißt Frau Lorenz.',
            explanationAr: 'الشخص المسؤول في المقابلة هي السيدة Lorenz.',
          },
          {
            number: 5,
            announcementTitle: 'Ansage 5 · Sprachzentrum der Uni',
            noteHeader: 'Telefonnotiz · Einstufungstest',
            notePrefix: 'Der Test beginnt pünktlich um',
            fieldLabel: 'Uhrzeit',
            noteSuffix: 'Uhr',
            placeholder: 'z. B. 09:00',
            acceptedAnswers: ['09:00', '9:00', '9', '09', '9 Uhr', '09:00 Uhr'],
            displayAnswer: '09:00',
            transcript: [
              {
                speaker: 'Sprachzentrum',
                text: 'Hallo liebe Studierende, eine wichtige Erinnerung an den Deutsch-Einstufungstest morgen im Hörsaal B. Der Test beginnt pünktlich um 9:00 Uhr. Bitte erscheinen Sie fünfzehn Minuten vorher mit Ihrem Ausweis.',
              },
            ],
            evidenceQuote: 'Der Test beginnt pünktlich um 9:00 Uhr.',
            explanationDe: 'Der Einstufungstest beginnt um 09:00 Uhr.',
            explanationAr: 'يبدأ اختبار تحديد المستوى في تمام الساعة 09:00 صباحاً.',
          },
        ],
      },
      teil2: {
        titleDe: 'Hören · Teil 2 (Aufgaben 6–10 · Radioinformationen)',
        instructionDe:
          'Sie hören fünf kurze Radioinformationen aus der Universitätsstadt. Wählen Sie a, b oder c. Sie hören jeden Text nur einmal.',
        instructionAr:
          'ستسمع خمس معلومات قصيرة من الراديو حول المدينة الجامعية. اختر a أو b أو c. يُسمع كل نص مرة واحدة فقط.',
        maxPlays: 1,
        items: [
          {
            number: 6,
            radioTitle: 'Radio 6 · Tag der offenen Tür an der Uni',
            question: 'Was können Besucher am Samstag auf dem Campus erleben?',
            options: {
              a: 'Vorlesungen testen, Labore besichtigen und mit Studierenden sprechen.',
              b: 'Nur Bücher in der Bibliothek kaufen.',
              c: 'Kostenlose Prüfungen ablegen.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Campus-Radio',
                text: 'Am Samstag öffnet unsere Universität von 10 bis 16 Uhr ihre Türen für Schüler, Eltern und Interessierte. Sie können kurze Probe-Vorlesungen besuchen, moderne Labore anschauen und direkt mit Studierenden ins Gespräch kommen.',
              },
            ],
            evidenceQuote: 'können kurze Probe-Vorlesungen besuchen, moderne Labore anschauen und direkt mit Studierenden ins Gespräch kommen',
            explanationDe: 'Besucher können Probe-Vorlesungen hören, Labore ansehen und mit Studierenden sprechen.',
            explanationAr: 'يمكن للزوار تجربة المحاضرات وزيارة المختبرات والتحدث مع الطلاب.',
          },
          {
            number: 7,
            radioTitle: 'Radio 7 · Fahrradwerkstatt auf dem Campus',
            question: 'Was müssen Studierende in der Selbsthilfe-Werkstatt bezahlen?',
            options: {
              a: '20 Euro Eintritt pro Besuch.',
              b: 'Nur neue Ersatzteile, Werkzeug ist kostenlos.',
              c: 'Gar nichts, auch neue Fahrräder sind gratis.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Stadtradio',
                text: 'Kette kaputt oder Licht defekt? Jeden Mittwoch von 14 bis 18 Uhr öffnet die Fahrrad-Selbsthilfe-Werkstatt hinter der Mensa. Alle Werkzeuge und die Hilfe durch erfahrene Studenten sind kostenlos – man bezahlt nur neue Ersatzteile.',
              },
            ],
            evidenceQuote: 'man bezahlt nur neue Ersatzteile',
            explanationDe: 'Werkzeug und Hilfe sind gratis, nur Ersatzteile werden bezahlt.',
            explanationAr: 'الأدوات والمساعدة مجانية، ويدفع الطالب ثمن قطع الغيار الجديدة فقط.',
          },
          {
            number: 8,
            radioTitle: 'Radio 8 · Jobmesse im Audimax',
            question: 'Was sollten Besucher zur Jobmesse unbedingt mitbringen?',
            options: {
              a: 'Ihren Reisepass und ein Passfoto.',
              b: 'Einen aktuellen Lebenslauf.',
              c: 'Ein eigenes Notebook.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Beruf & Karriere',
                text: 'Mehr als fünfzig regionale Unternehmen suchen morgen auf der Jobmesse im Audimax Praktikanten und Berufseinsteiger. Experten prüfen dort auch Ihre Unterlagen – bringen Sie deshalb unbedingt einen aktuellen Lebenslauf mit.',
              },
            ],
            evidenceQuote: 'bringen Sie deshalb unbedingt einen aktuellen Lebenslauf mit',
            explanationDe: 'Besucher sollen unbedingt einen aktuellen Lebenslauf mitbringen.',
            explanationAr: 'يجب على الزوار إحضار سيرة ذاتية محدثة (aktuellen Lebenslauf).',
          },
          {
            number: 9,
            radioTitle: 'Radio 9 · Mensa-Aktionswoche',
            question: 'Was ist diese Woche in der Universitäts-Mensa besonders?',
            options: {
              a: 'Die Mensa bleibt wegen Umbau geschlossen.',
              b: 'Es gibt jeden Tag internationale vegetarische Gerichte.',
              c: 'Das Essen wird nur abends serviert.',
            },
            correctKey: 'b',
            transcript: [
              {
                speaker: 'Campus-News',
                text: 'Kulinarische Weltreise in der Mensa: In dieser Aktionswoche kocht das Mensa-Team täglich frische internationale vegetarische Gerichte – von marokkanischem Couscous bis zu indischem Linsencurry, zum normalen Studierendenpreis.',
              },
            ],
            evidenceQuote: 'kocht das Mensa-Team täglich frische internationale vegetarische Gerichte',
            explanationDe: 'Es gibt täglich internationale vegetarische Gerichte.',
            explanationAr: 'يقدم مطعم الجامعة يومياً أطباقاً عالمية نباتية طازجة.',
          },
          {
            number: 10,
            radioTitle: 'Radio 10 · Verlängerte Öffnungszeiten Bibliothek',
            question: 'Warum bleibt die Hauptbibliothek im Juli bis Mitternacht geöffnet?',
            options: {
              a: 'Wegen der Prüfungsphase der Studierenden.',
              b: 'Wegen eines Musikfestivals.',
              c: 'Weil die Heizung repariert wird.',
            },
            correctKey: 'a',
            transcript: [
              {
                speaker: 'Lokalnachrichten',
                text: 'Lernen bis spät in die Nacht: Pünktlich zur Prüfungsphase verlängert die Universitätsbibliothek im gesamten Juli ihre Öffnungszeiten und bleibt von Montag bis Samstag bis 24 Uhr geöffnet.',
              },
            ],
            evidenceQuote: 'Pünktlich zur Prüfungsphase verlängert die Universitätsbibliothek ... ihre Öffnungszeiten',
            explanationDe: 'Die längeren Öffnungszeiten gelten wegen der Prüfungsphase.',
            explanationAr: 'تمدد المكتبة ساعات عملها حتى منتصف الليل بسبب فترة الامتحانات.',
          },
        ],
      },
      teil3: {
        titleDe: 'Hören · Teil 3 (Aufgaben 11–15 · Alltagsgespräch)',
        instructionDe:
          'Sie hören ein Gespräch zwischen zwei Studierenden über die Nebenjobs in ihrer Lerngruppe. Wo arbeitet welche Person neben dem Studium? Ordnen Sie (11–15) die richtige Antwort (a–i) zu. Sie hören das Gespräch zweimal.',
        instructionAr:
          'ستسمع محادثة بين طالبين حول الأعمال الجزئية لأعضاء مجموعة الدراسة. طابق كل شخص (11–15) مع عمله الصحيح من (a–i). يمكنك السماع مرتين.',
        conversationTitle: 'Nebenjobs neben dem Studium',
        maxPlays: 2,
        transcript: [
          { speaker: 'Clara', text: 'Hallo Sami! Wie schaffst du es eigentlich, Studium und Nebenjob unter einen Hut zu bringen?' },
          { speaker: 'Sami', text: 'Es klappt ganz gut! Ich arbeite zweimal pro Woche abends als Kellner in einem kleinen Café direkt am Campus.' },
          { speaker: 'Clara', text: 'Toll! Ich habe dieses Semester einen ruhigen Job gefunden: Ich helfe montags und mittwochs in der Universitätsbibliothek beim Büchersortieren.' },
          { speaker: 'Sami', text: 'Das passt perfekt zu dir! Und was macht unser Kommilitone Lukas nach den Vorlesungen?' },
          { speaker: 'Clara', text: 'Lukas gibt Schülern Nachhilfe in Mathematik – das macht ihm total Spaß.' },
          { speaker: 'Sami', text: 'Super! Und weißt du, wo Layla und Daniel gerade jobben?' },
          { speaker: 'Clara', text: 'Ja, Layla arbeitet samstags an der Kasse in einer Buchhandlung. Und Daniel programmiert als Werkstudent Websites in einer IT-Firma!' },
        ],
        options: [
          { key: 'a', label: 'Als Kellner in einem Café am Campus arbeiten' },
          { key: 'b', label: 'In der Universitätsbibliothek Bücher sortieren' },
          { key: 'c', label: 'Schülern Nachhilfe in Mathematik geben' },
          { key: 'd', label: 'Samstags an der Kasse einer Buchhandlung arbeiten' },
          { key: 'e', label: 'Als Werkstudent in einer IT-Firma programmieren' },
          { key: 'f', label: 'Pakete mit dem Fahrrad ausliefern' },
          { key: 'g', label: 'Kinder im Kindergarten betreuen' },
          { key: 'h', label: 'Karten im Kino verkaufen' },
          { key: 'i', label: 'Im Supermarkt Regale auffüllen' },
        ],
        items: [
          {
            number: 11,
            personOrTopic: 'Sami',
            correctKey: 'a',
            evidenceQuote: 'Ich arbeite zweimal pro Woche abends als Kellner in einem kleinen Café direkt am Campus.',
            explanationDe: 'Sami arbeitet als Kellner in einem Café am Campus.',
            explanationAr: 'يعمل سامي نادلاً في مقهى صغير بالقرب من الحرم الجامعي.',
          },
          {
            number: 12,
            personOrTopic: 'Clara',
            correctKey: 'b',
            evidenceQuote: 'Ich helfe montags und mittwochs in der Universitätsbibliothek beim Büchersortieren.',
            explanationDe: 'Clara sortiert Bücher in der Universitätsbibliothek.',
            explanationAr: 'تساعد كلارا في ترتيب الكتب داخل مكتبة الجامعة.',
          },
          {
            number: 13,
            personOrTopic: 'Lukas',
            correctKey: 'c',
            evidenceQuote: 'Lukas gibt Schülern Nachhilfe in Mathematik',
            explanationDe: 'Lukas gibt Nachhilfe in Mathematik.',
            explanationAr: 'يعطي لوكاس دروس تقوية للطلاب في مادة الرياضيات.',
          },
          {
            number: 14,
            personOrTopic: 'Layla',
            correctKey: 'd',
            evidenceQuote: 'Layla arbeitet samstags an der Kasse in einer Buchhandlung.',
            explanationDe: 'Layla arbeitet samstags in einer Buchhandlung an der Kasse.',
            explanationAr: 'تعمل ليلى أيام السبت عند صندوق المحاسبة في متجر للكتب.',
          },
          {
            number: 15,
            personOrTopic: 'Daniel',
            correctKey: 'e',
            evidenceQuote: 'Daniel programmiert als Werkstudent Websites in einer IT-Firma!',
            explanationDe: 'Daniel arbeitet als Werkstudent in einer IT-Firma.',
            explanationAr: 'يعمل دانيال كطالب متدرب في البرمجة بشركة تقنية معلومات.',
          },
        ],
      },
    },
    lesen: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Lesen · Teil 1 (Aufgaben 1–5 · Wegweiser im Universität & Campus-Zentrum)',
        instructionDe:
          'Sie sind zum ersten Mal auf dem Universitätscampus und lesen den Gebäude-Wegweiser. Wo finden Sie das richtige Büro oder den richtigen Raum? Wählen Sie a, b oder c.',
        instructionAr:
          'أنت في الحرم الجامعي لأول مرة وتقرأ لوحة الإرشاد. أين تجد المكتب أو القاعة المناسبة؟ اختر a أو b أو c.',
        directoryTitle: 'UNIVERSITÄT & CAMPUS-ZENTRUM – Wegweiser',
        directoryLocationTag: 'Universität & Campus-Zentrum',
        floors: [
          {
            levelCode: 'UG (Untergeschoss)',
            areas: ['Copy-Shop & Druckzentrum', 'Schließfächer', 'Fahrradwerkstatt (Zugang Hof)'],
          },
          {
            levelCode: 'EG (Erdgeschoss)',
            areas: ['Infopunkt & Studentenausweis', 'Hauptmensa & Cafeteria', 'Hörsaal A (Audimax)'],
          },
          {
            levelCode: '1. OG (1. Stock)',
            areas: ['Studienberatung & Immatrikulationsamt', 'International Office (Auslandsstudium & Deutschkurse)', 'Prüfungsamt'],
          },
          {
            levelCode: '2. OG (2. Stock)',
            areas: ['Universitätsbibliothek & Gruppen-Lernräume', 'Computer-Pool (WLAN & PCs)', 'Sprachlabor'],
          },
          {
            levelCode: 'Nebengebäude (Haus C)',
            areas: ['Studentenwerk & Wohnheim-Büro', 'Jobvermittlung für Studierende', 'Kindertagesstätte Campus-Zwerge'],
          },
        ],
        items: [
          {
            number: 1,
            situation: 'Sie möchten Ihren neuen Studentenausweis abholen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'EG (Erdgeschoss): Infopunkt & Studentenausweis',
            explanationDe: 'Den Studentenausweis erhält man am Infopunkt im Erdgeschoss.',
            explanationAr: 'يتم استلام بطاقة الطالب من نقطة المعلومات في الطابق الأرضي (EG).',
          },
          {
            number: 2,
            situation: 'Sie möchten sich nach Deutschkursen für internationale Studierende erkundigen.',
            options: {
              a: 'Im Erdgeschoss (EG).',
              b: 'Im 1. Stock (1. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '1. OG (1. Stock): International Office (Auslandsstudium & Deutschkurse)',
            explanationDe: 'Das International Office liegt im 1. Stock.',
            explanationAr: 'المكتب الدولي المسؤول عن دورات الألمانية يقع في الطابق الأول (1. OG).',
          },
          {
            number: 3,
            situation: 'Sie müssen Ihre fertige Seminararbeit ausdrucken und binden lassen.',
            options: {
              a: 'Im Untergeschoss (UG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'a',
            evidenceQuote: 'UG (Untergeschoss): Copy-Shop & Druckzentrum',
            explanationDe: 'Copy-Shop und Druckzentrum befinden sich im Untergeschoss.',
            explanationAr: 'مركز الطباعة والنسخ (Copy-Shop) موجود في الطابق السفلي (UG).',
          },
          {
            number: 4,
            situation: 'Sie suchen ein günstiges Zimmer im Studentenwohnheim und möchten das Wohnheim-Büro besuchen.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'c',
            evidenceQuote: 'Nebengebäude (Haus C): Studentenwerk & Wohnheim-Büro',
            explanationDe: 'Das Wohnheim-Büro befindet sich im Nebengebäude (Haus C) – nicht im 1. oder 2. OG, also c.',
            explanationAr: 'مكتب السكن الطلابي موجود في المبنى الجانبي (Haus C) وليس في الطابق الأول أو الثاني، لذا الإجابة c.',
          },
          {
            number: 5,
            situation: 'Sie möchten mit drei Kommilitonen in einem ruhigen Gruppen-Lernraum arbeiten.',
            options: {
              a: 'Im 1. Stock (1. OG).',
              b: 'Im 2. Stock (2. OG).',
              c: 'Anderes Stockwerk / anderer Ort.',
            },
            correctKey: 'b',
            evidenceQuote: '2. OG (2. Stock): Universitätsbibliothek & Gruppen-Lernräume',
            explanationDe: 'Die Gruppen-Lernräume der Bibliothek liegen im 2. Stock.',
            explanationAr: 'غرف الدراسة الجماعية في المكتبة تقع في الطابق الثاني (2. OG).',
          },
        ],
      },
      teil2: {
        titleDe: 'Lesen · Teil 2 (Aufgaben 6–10 · Zeitungsartikel)',
        instructionDe:
          'Lesen Sie den folgenden Zeitungsartikel und entscheiden Sie, ob die Aussagen 6–10 richtig (+) oder falsch (–) sind.',
        instructionAr:
          'اقرأ المقال الصحفي التالي وحدد ما إذا كانت العبارات 6–10 صحيحة (+) أم خاطئة (–).',
        sourceLabel: 'Campus-Zeitung · Studium & Lernen',
        articleTitle: 'Lernen im Team: Die neue Lernwerkstatt in der Universitätsbibliothek',
        articleParagraphs: [
          'Früher galt in der Universitätsbibliothek vor allem eine strenge Regel: absolute Ruhe zwischen den Bücherregalen. Seit diesem Semester gibt es im zweiten Stock jedoch eine moderne Lernwerkstatt, in der Studierende ausdrücklich miteinander sprechen und gemeinsam an Projekten arbeiten dürfen. Zwölf helle Gruppenräume mit großen Bildschirmen, bequemen Stühlen und Whiteboards stehen dafür von morgens bis abends bereit.',
          'Besonders hilfreich ist das neue Beratungsangebot für Erstsemester und internationale Studierende aus aller Welt. Jeden Dienstagnachmittag und Donnerstagnachmittag sitzen dort erfahrene Tutorinnen und Tutoren, die kostenlos bei Fragen zu Hausarbeiten, Präsentationen oder der richtigen Literatursuche helfen. Wer seinen eigenen Laptop zu Hause vergessen hat, kann an der Ausleihe für vier Stunden gratis ein Gerät ausleihen.',
          'Die ersten Rückmeldungen auf dem Campus sind hervorragend: Schon im ersten Monat wurden die Gruppenräume mehr als achthundert Mal gebucht. Da die Nachfrage kurz vor den Prüfungen stark steigt, empfiehlt die Bibliotheksleitung, die Räume ein bis zwei Tage vorher über die kostenlose Uni-App zu reservieren.',
        ],
        items: [
          {
            number: 6,
            statement: 'In der neuen Lernwerkstatt dürfen Studierende gemeinsam sprechen und an Projekten arbeiten.',
            correctKey: 'richtig',
            evidenceQuote: 'in der Studierende ausdrücklich miteinander sprechen und gemeinsam an Projekten arbeiten dürfen.',
            explanationDe: 'In der Lernwerkstatt ist gemeinsames Sprechen und Arbeiten ausdrücklich erlaubt.',
            explanationAr: 'في ورشة التعلم الجديدة يُسمح صراحةً للطلاب بالتحدث والعمل معاً على المشاريع.',
          },
          {
            number: 7,
            statement: 'Die Hilfe der Tutorinnen und Tutoren für Hausarbeiten kostet eine kleine Gebühr.',
            correctKey: 'falsch',
            evidenceQuote: 'die kostenlos bei Fragen zu Hausarbeiten, Präsentationen oder der richtigen Literatursuche helfen.',
            explanationDe: 'Die Beratung durch die Tutoren ist kostenlos.',
            explanationAr: 'مساعدة المرشدين الطلابيين في الأبحاث والعروض مجانية تماماً.',
          },
          {
            number: 8,
            statement: 'Studierende können in der Bibliothek kostenlos einen Laptop für vier Stunden ausleihen.',
            correctKey: 'richtig',
            evidenceQuote: 'kann an der Ausleihe für vier Stunden gratis ein Gerät ausleihen.',
            explanationDe: 'Laptops können für vier Stunden gratis ausgeliehen werden.',
            explanationAr: 'يمكن استعارة حاسوب محمول مجاناً لمدة أربع ساعات.',
          },
          {
            number: 9,
            statement: 'Die neuen Gruppenräume werden bisher nur sehr selten genutzt.',
            correctKey: 'falsch',
            evidenceQuote: 'Schon im ersten Monat wurden die Gruppenräume mehr als achthundert Mal gebucht.',
            explanationDe: 'Über 800 Buchungen im ersten Monat zeigen eine sehr starke Nutzung.',
            explanationAr: 'تم حجز الغرف الجماعية أكثر من 800 مرة في الشهر الأول فقط، أي أن الإقبال كبير جداً.',
          },
          {
            number: 10,
            statement: 'Man kann die Gruppenräume bequem über die Uni-App im Voraus reservieren.',
            correctKey: 'richtig',
            evidenceQuote: 'empfiehlt die Bibliotheksleitung, die Räume ein bis zwei Tage vorher über die kostenlose Uni-App zu reservieren.',
            explanationDe: 'Die Reservierung ist über die kostenlose Uni-App möglich.',
            explanationAr: 'يمكن حجز الغرف مسبقاً بسهولة عبر تطبيق الجامعة المجاني.',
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
            title: 'WG-Zimmer nahe Uni ab 01.10.',
            body: 'Helles 16-m²-Zimmer in freundlicher 3er-WG, 5 Minuten zu Fuß zum Campus. Miete 390 € warm. Nichtraucher erwünscht.',
            meta: 'Besichtigung am Freitag',
          },
          {
            key: 'b',
            title: 'Sprachtandem Deutsch ↔ Arabisch',
            body: 'Studentin (23) lernt Arabisch und hilft dir gern beim Deutschsprechen und bei Referaten. Treffen 1× pro Woche im Café.',
            meta: 'Kontakt: hanna.uni@mail.de',
          },
          {
            key: 'c',
            title: 'Gebrauchte Fachbücher & Wörterbücher',
            body: 'Großer Büchertisch im Foyer: Lehrbücher für Medizin, Informatik, BWL und Deutsch A1–C1 ab 5 Euro.',
            meta: 'Dienstag 11–15 Uhr',
          },
          {
            key: 'd',
            title: 'Bewerbungsfotos zum Studentenpreis',
            body: 'Professionelle Fotos für Lebenslauf und Online-Bewerbungen inkl. digitaler Datei für nur 19 Euro mit Studentenausweis.',
            meta: 'Foto-Atelier Campusstraße 6',
          },
          {
            key: 'e',
            title: 'Aushilfe für Stadtbibliothek gesucht',
            body: 'Wir suchen zuverlässige Studierende für 8 Stunden pro Woche (Bücher sortieren & Ausleihe). Bezahlung: 14 Euro/Stunde.',
            meta: 'Bewerbung per E-Mail',
          },
          {
            key: 'f',
            title: 'Laptop-Reparatur & IT-Hilfe',
            body: 'Display kaputt oder Computer zu langsam? Schnelle Diagnose und Studentenrabatt auf alle Reparaturen.',
            meta: 'PC-Service West',
          },
          {
            key: 'g',
            title: 'Uni-Chor sucht neue Stimmen',
            body: 'Wir singen Pop, Film- und Chormusik jeden Montag um 19 Uhr. Keine Notenkenntnisse nötig!',
            meta: 'Musikraum 102',
          },
          {
            key: 'h',
            title: 'Umzugstransporter mieten',
            body: 'Kleintransporter ab 39 Euro am Tag für deinen Umzug. Führerschein Klasse B genügt.',
            meta: 'Campus-Verleih',
          },
        ],
        items: [
          {
            number: 11,
            situation: 'Sie möchten regelmäßig Ihr gesprochenes Deutsch mit einer Studentin üben und im Gegenzug Arabisch beibringen.',
            correctKey: 'b',
            evidenceQuote: 'Sprachtandem Deutsch ↔ Arabisch · lernt Arabisch und hilft dir gern beim Deutschsprechen',
            explanationDe: 'Das Sprachtandem (b) passt genau zu diesem Austausch.',
            explanationAr: 'إعلان التبادل اللغوي الألماني-العربي (b) يناسب تماماً هذا الموقف.',
          },
          {
            number: 12,
            situation: 'Sie brauchen professionelle Bewerbungsfotos für Ihren Lebenslauf zum günstigen Studentenpreis.',
            correctKey: 'd',
            evidenceQuote: 'Bewerbungsfotos zum Studentenpreis · inkl. digitaler Datei für nur 19 Euro',
            explanationDe: 'Anzeige d bietet Bewerbungsfotos zum Studentenpreis.',
            explanationAr: 'الإعلان d يقدم صور تقديم للوظائف بسعر مخفض للطلاب.',
          },
          {
            number: 13,
            situation: 'Sie suchen ein Zimmer in einer Wohngemeinschaft ganz in der Nähe der Universität.',
            correctKey: 'a',
            evidenceQuote: 'WG-Zimmer nahe Uni ... 5 Minuten zu Fuß zum Campus.',
            explanationDe: 'Anzeige a bietet ein WG-Zimmer nur 5 Gehminuten vom Campus entfernt.',
            explanationAr: 'الإعلان a يعرض غرفة في سكن مشترك على بعد 5 دقائق مشياً من الجامعة.',
          },
          {
            number: 14,
            situation: 'Ihr Computer stürzt ständig ab und Sie brauchen eine schnelle Reparatur mit Studentenrabatt.',
            correctKey: 'f',
            evidenceQuote: 'Laptop-Reparatur & IT-Hilfe · Studentenrabatt auf alle Reparaturen.',
            explanationDe: 'Der PC-Service West (f) repariert Laptops mit Studentenrabatt.',
            explanationAr: 'خدمة إصلاح الحواسيب (f) تصلح الأجهزة بسرعة مع خصم للطلاب.',
          },
          {
            number: 15,
            situation: 'Sie möchten eine kostenlose Sprachreise nach Spanien im Sommer gewinnen.',
            correctKey: 'x',
            evidenceQuote: 'Keine Anzeige bietet eine Sprachreise nach Spanien an.',
            explanationDe: 'Keine der acht Anzeigen bezieht sich auf Spanien oder Sprachreisen. Daher ist X richtig.',
            explanationAr: 'لا يوجد أي إعلان عن رحلة لغوية إلى إسبانيا، لذا الإجابة الصحيحة هي X.',
          },
        ],
      },
    },
    schreiben: {
      maxPoints: 15,
      teil1: {
        titleDe: 'Schreiben · Teil 1 (Aufgaben 16–20 · Antrag Bibliotheksausweis ausfüllen)',
        instructionDe:
          'Ihr Kommilitone Herr Adam El-Mansouri beantragt einen Bibliotheksausweis an der Universität. Ergänzen Sie die 5 fehlenden Angaben (16–20).',
        instructionAr:
          'يتقدم زميلك في الدراسة السيد آدم المنصوري بطلب بطاقة مكتبة في الجامعة. أكمل البيانات الخمس الناقصة (16–20).',
        situationText:
          'Herr Adam El-Mansouri ist am 25.02.2001 geboren und studiert Maschinenbau (Matrikelnummer 482910). Er wohnt im Campusweg 19, 30167 Hannover. Für Erinnerungen an Rückgabefristen möchte er Benachrichtigungen per E-Mail an adam.mansouri@uni-hannover.de erhalten.',
        formTitle: 'ANTRAG AUF BIBLIOTHEKSAUSWEIS · Universitätsbibliothek Hannover',
        staticFields: [
          { label: 'Vor- und Nachname', value: 'Adam El-Mansouri' },
          { label: 'PLZ / Wohnort', value: '30167 Hannover' },
        ],
        gaps: [
          {
            number: 16,
            fieldLabel: 'Geburtsdatum',
            placeholder: 'TT.MM.JJJJ',
            acceptedAnswers: ['25.02.2001', '25.2.2001', '25.02.01'],
            displayAnswer: '25.02.2001',
            evidenceQuote: 'ist am 25.02.2001 geboren',
            explanationDe: 'Geburtsdatum laut Text: 25.02.2001.',
            explanationAr: 'تاريخ الميلاد هو 25.02.2001.',
          },
          {
            number: 17,
            fieldLabel: 'Studienfach',
            placeholder: 'z. B. Maschinenbau',
            acceptedAnswers: ['Maschinenbau'],
            displayAnswer: 'Maschinenbau',
            evidenceQuote: 'studiert Maschinenbau',
            explanationDe: 'Er studiert das Fach Maschinenbau.',
            explanationAr: 'يدرس تخصص الهندسة الميكانيكية (Maschinenbau).',
          },
          {
            number: 18,
            fieldLabel: 'Matrikelnummer',
            placeholder: 'z. B. 482910',
            acceptedAnswers: ['482910'],
            displayAnswer: '482910',
            evidenceQuote: 'Matrikelnummer 482910',
            explanationDe: 'Seine Matrikelnummer ist 482910.',
            explanationAr: 'رقمه الجامعي هو 482910.',
          },
          {
            number: 19,
            fieldLabel: 'Straße und Hausnummer',
            placeholder: 'z. B. Campusweg 19',
            acceptedAnswers: ['Campusweg 19'],
            displayAnswer: 'Campusweg 19',
            evidenceQuote: 'wohnt im Campusweg 19',
            explanationDe: 'Die Adresse lautet Campusweg 19.',
            explanationAr: 'الشارع ورقم المنزل هما Campusweg 19.',
          },
          {
            number: 20,
            fieldLabel: 'E-Mail-Adresse',
            placeholder: 'name@uni.de',
            acceptedAnswers: ['adam.mansouri@uni-hannover.de'],
            displayAnswer: 'adam.mansouri@uni-hannover.de',
            evidenceQuote: 'per E-Mail an adam.mansouri@uni-hannover.de',
            explanationDe: 'Die E-Mail-Adresse lautet adam.mansouri@uni-hannover.de.',
            explanationAr: 'البريد الإلكتروني هو adam.mansouri@uni-hannover.de.',
          },
        ],
      },
      teil2: {
        titleDe: 'Schreiben · Teil 2 (Kurze Nachricht / E-Mail · ca. 30–40 Wörter)',
        instructionDe:
          'Sie können morgen leider nicht am Seminar von Frau Dr. Klein teilnehmen. Schreiben Sie ihr eine kurze E-Mail (ca. 30–40 Wörter) zu allen drei Punkten.',
        instructionAr:
          'لا يمكنك غداً حضور محاضرة الدكتورة كلاين للأسف. اكتب لها رسالة قصيرة (30–40 كلمة) تغطي النقاط الثلاث.',
        recipientLabel: 'An: Frau Dr. Klein (Dozentin)',
        situationDe:
          'Morgen findet Ihr Seminar um 10 Uhr statt, aber Sie haben einen wichtigen Termin bei der Ausländerbehörde.',
        situationAr:
          'تُعقد محاضرتك غداً الساعة 10، ولكن لديك موعد مهم في دائرة الأجانب.',
        targetWordRange: [30, 40],
        contentPoints: [
          { de: 'Entschuldigen Sie sich für Ihr Fehlen und nennen Sie den Grund.', ar: 'اعتذر عن غيابك واذكر السبب.' },
          { de: 'Fragen Sie nach den Materialien oder Aufgaben aus dem Seminar.', ar: 'اسأل عن المواد الدراسية أو الواجبات الخاصة بالمحاضرة.' },
          { de: 'Sagen Sie, wann Sie wieder am Seminar teilnehmen.', ar: 'أخبرها متى ستحضر المحاضرة مجدداً.' },
        ],
        redemittel: [
          { de: 'Sehr geehrte Frau Dr. Klein,', ar: 'سيدتي الدكتورة كلاين المحترمة،' },
          { de: 'leider kann ich morgen nicht ins Seminar kommen, weil ich einen wichtigen Termin habe.', ar: 'للأسف لا أستطيع حضور المحاضرة غداً لأن لدي موعداً مهماً.' },
          { de: 'Könnten Sie mir bitte die Aufgaben per E-Mail schicken?', ar: 'هل يمكنك إرسال الواجبات لي عبر البريد الإلكتروني من فضلك؟' },
          { de: 'Nächste Woche bin ich natürlich wieder dabei.', ar: 'الأسبوع القادم سأكون موجوداً بالتأكيد.' },
          { de: 'Vielen Dank und mit freundlichen Grüßen', ar: 'شكراً جزيلاً ومع أطيب التحيات' },
        ],
        modelSolutionDe:
          'Sehr geehrte Frau Dr. Klein,\nleider kann ich morgen um 10 Uhr nicht zu Ihrem Seminar kommen, weil ich einen wichtigen Termin bei der Behörde habe. Können Sie mir bitte die Arbeitsblätter per E-Mail schicken? Nächsten Dienstag bin ich wieder pünktlich da.\nMit freundlichen Grüßen\nYassine Farah',
        modelSolutionAr:
          'سيدتي الدكتورة كلاين المحترمة،\nللأسف لا أستطيع حضور محاضرتك غداً الساعة 10 لأن لدي موعداً مهماً في الدائرة الحكومية. هل يمكنك إرسال أوراق العمل لي عبر البريد الإلكتروني من فضلك؟ يوم الثلاثاء القادم سأحضر في الوقت المحدد.\nمع أطيب التحيات\nياسين فرح',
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
          { keyword: 'Name', keywordAr: 'الاسم', sampleQuestionDe: 'Wie ist Ihr Name?', sampleAnswerDe: 'Ich heiße Hamza Al-Badr.' },
          { keyword: 'Alter', keywordAr: 'العمر', sampleQuestionDe: 'Wie alt sind Sie?', sampleAnswerDe: 'Ich bin 24 Jahre alt.' },
          { keyword: 'Land', keywordAr: 'البلد', sampleQuestionDe: 'Woher kommen Sie?', sampleAnswerDe: 'Ich komme aus Jordanien.' },
          { keyword: 'Wohnort', keywordAr: 'مكان السكن', sampleQuestionDe: 'Wo wohnen Sie?', sampleAnswerDe: 'Ich wohne seit acht Monaten in Hannover.' },
          { keyword: 'Sprachen', keywordAr: 'اللغات', sampleQuestionDe: 'Welche Sprachen sprechen Sie?', sampleAnswerDe: 'Ich spreche Arabisch, Englisch und lerne intensiv Deutsch.' },
          { keyword: 'Beruf', keywordAr: 'المهنة', sampleQuestionDe: 'Was machen Sie beruflich oder im Studium?', sampleAnswerDe: 'Ich bin Informatikstudent.' },
          { keyword: 'Hobby', keywordAr: 'الهواية', sampleQuestionDe: 'Was machen Sie gern in der Freizeit?', sampleAnswerDe: 'Ich programmiere kleine Apps und spiele Basketball.' },
        ],
        followUpSpelling: {
          promptDe: 'Können Sie bitte Ihr Studienfach oder Ihren Beruf buchstabieren?',
          promptAr: 'هل يمكنك تهجئة تخصصك الدراسي أو مهنتك؟',
          exampleWord: 'Informatik',
          sampleAnswerDe: 'I – N – F – O – R – M – A – T – I – K.',
        },
        followUpNumbers: {
          promptDe: 'Wie lautet Ihre Matrikelnummer oder Ihre Postleitzahl?',
          promptAr: 'ما هو رقمك الجامعي أو رمزك البريدي؟',
          exampleValue: '482910 · PLZ 30167',
          sampleAnswerDe: 'Meine Postleitzahl ist drei-null-eins-sechs-sieben.',
        },
      },
      teil2: {
        titleDe: 'Sprechen · Teil 2 (Alltagsgespräch · 2×4 Themen-Wortkarten)',
        instructionDe:
          'Ziehen Sie abwechselnd Wortkarten zu den Themen Lernen & Studium sowie Beruf & Arbeitsalltag. Stellen und beantworten Sie Fragen.',
        instructionAr:
          'اسحب بطاقات الكلمات بالتناوب حول موضوعي التعلم والدراسة والعمل اليومي، وتبادلا الأسئلة والأجوبة.',
        themeA: {
          themeTitleDe: 'Thema A: Lernen & Studium',
          themeTitleAr: 'الموضوع A: التعلم والدراسة',
          cards: [
            { word: 'Bibliothek', wordAr: 'المكتبة', sampleQuestionDe: 'Lernst du lieber zu Hause oder in der Bibliothek?', sampleAnswerDe: 'In der Bibliothek kann ich mich besser konzentrieren, weil es dort ruhig ist.' },
            { word: 'Deutsch lernen', wordAr: 'تعلم الألمانية', sampleQuestionDe: 'Wie lernst du neue deutsche Wörter?', sampleAnswerDe: 'Ich schreibe jeden Tag zehn Wörter in ein Heft und höre deutsche Podcasts.' },
            { word: 'Prüfung', wordAr: 'الامتحان', sampleQuestionDe: 'Wann machst du deine nächste Deutschprüfung?', sampleAnswerDe: 'Ich möchte im nächsten Monat die telc-A2-Prüfung ablegen.' },
            { word: 'Computer', wordAr: 'الحاسوب', sampleQuestionDe: 'Benutzt du beim Lernen oft den Computer?', sampleAnswerDe: 'Ja, ich mache online Übungen und schaue Erklärvideos.' },
          ],
        },
        themeB: {
          themeTitleDe: 'Thema B: Beruf & Arbeitsalltag',
          themeTitleAr: 'الموضوع B: المهنة والعمل اليومي',
          cards: [
            { word: 'Arbeitszeit', wordAr: 'أوقات العمل', sampleQuestionDe: 'Wann beginnst du morgens mit der Arbeit oder dem Kurs?', sampleAnswerDe: 'Meistens fange ich um 8:30 Uhr an und arbeite bis 16:30 Uhr.' },
            { word: 'Kollegen', wordAr: 'الزملاء', sampleQuestionDe: 'Verstehst du dich gut mit deinen Kollegen oder Mitschülern?', sampleAnswerDe: 'Ja, wir sind ein nettes Team und essen oft zusammen zu Mittag.' },
            { word: 'Pause', wordAr: 'الاستراحة', sampleQuestionDe: 'Was machst du in der Mittagspause?', sampleAnswerDe: 'Ich gehe kurz an die frische Luft und trinke einen Kaffee.' },
            { word: 'Traumberuf', wordAr: 'مهنة الأحلام', sampleQuestionDe: 'Was ist dein Traumberuf in Deutschland?', sampleAnswerDe: 'Ich möchte gern als Softwareentwickler in einer internationalen Firma arbeiten.' },
          ],
        },
      },
      teil3: {
        titleDe: 'Sprechen · Teil 3 (Gemeinsam etwas planen · Terminkalender)',
        instructionDe:
          'Sie müssen zusammen ein kurzes Referat für Ihren Deutschkurs vorbereiten. Finden Sie am Dienstag eine gemeinsame Zeit in der Bibliothek und verteilen Sie die Aufgaben.',
        instructionAr:
          'عليكما تحضير عرض تقديمي قصير معاً لدورة اللغة الألمانية. ابحثا عن وقت مشترك يوم الثلاثاء في المكتبة ووزعا المهام.',
        taskTitleDe: 'Gemeinsames Referat in der Bibliothek vorbereiten (Dienstag)',
        scenarioDe:
          'Vergleichen Sie Ihre Kalender für Dienstag, einigen Sie sich auf eine Uhrzeit und besprechen Sie, wer die Präsentation erstellt und wer die Fotos sucht.',
        scenarioAr:
          'قارنا جدولي يوم الثلاثاء واتفقا على الساعة ومن سيعد الشرائح ومن سيبحث عن الصور.',
        calendarOwnerA: 'Ihr Terminkalender (Teilnehmer/in A)',
        calendarA: [
          { day: 'Dienstag', time: '09:00 – 12:30', activity: 'Vorlesung / Kurs', busy: true },
          { day: 'Dienstag', time: '13:00 – 14:00', activity: 'Mittagessen in der Mensa', busy: true },
          { day: 'Dienstag', time: '14:30 – 17:30', activity: 'Frei', busy: false },
          { day: 'Dienstag', time: '18:00 – 20:00', activity: 'Nebenjob im Café', busy: true },
        ],
        calendarOwnerB: 'Terminkalender Partner/in (Teilnehmer/in B)',
        calendarB: [
          { day: 'Dienstag', time: '08:30 – 13:00', activity: 'Arbeit im Büro', busy: true },
          { day: 'Dienstag', time: '13:30 – 15:00', activity: 'Termin Studienberatung', busy: true },
          { day: 'Dienstag', time: '15:15 – 18:30', activity: 'Frei', busy: false },
          { day: 'Dienstag', time: '19:00 – 20:30', activity: 'Sportkurs', busy: true },
        ],
        redemittel: [
          { de: 'Wann können wir am Dienstag unser Referat vorbereiten?', ar: 'متى يمكننا يوم الثلاثاء تحضير عرضنا التقديمي؟' },
          { de: 'Um 14 Uhr habe ich noch einen Termin bei der Studienberatung.', ar: 'الساعة 14 لا يزال لدي موعد في الاستشارة الدراسية.' },
          { de: 'Passt dir 15:30 Uhr in der Lernwerkstatt der Bibliothek?', ar: 'هل تناسبك الساعة 15:30 في ورشة التعلم بالمكتبة؟' },
          { de: 'Ich bringe meinen Laptop mit und schreibe die Texte.', ar: 'سأحضر حاسوبي المحمول وأكتب النصوص.' },
          { de: 'Dann suche ich passende Bilder und wir üben gemeinsam den Vortrag.', ar: 'عندها سأبحث عن صور مناسبة ونتدرب معاً على الإلقاء.' },
        ],
        sampleDialogue: [
          { speaker: 'Teilnehmer/in A', text: 'Hallo! Wann treffen wir uns am Dienstag, um unser Referat vorzubereiten?' },
          { speaker: 'Teilnehmer/in B', text: 'Ich habe bis 15 Uhr einen Termin bei der Studienberatung. Geht es um 15:30 Uhr?' },
          { speaker: 'Teilnehmer/in A', text: 'Ja, 15:30 Uhr passt super! Ich muss erst um 18 Uhr zur Arbeit, wir haben also zwei Stunden Zeit.' },
          { speaker: 'Teilnehmer/in B', text: 'Perfekt! Sollen wir einen Gruppenraum in der Bibliothek reservieren?' },
          { speaker: 'Teilnehmer/in A', text: 'Ja, gern! Ich schreibe die Stichpunkte am Laptop und du suchst schöne Fotos.' },
          { speaker: 'Teilnehmer/in B', text: 'Abgemacht! Bis Dienstag um 15:30 Uhr vor der Bibliothek.' },
        ],
      },
    },
  },
];
