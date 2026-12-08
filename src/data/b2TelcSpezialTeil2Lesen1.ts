import type { B2TelcSpezialLesen1Set } from '../types/b2TelcSpezial';

const LESEN1_INSTRUCTION_DE =
  'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Jede Überschrift darf nur einmal verwendet werden.';
const LESEN1_INSTRUCTION_AR =
  'اقرأ العناوين العشرة (a–j) أولاً، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص. يُستخدم كل عنوان مرة واحدة فقط.';

export const B2_TELC_SPEZIAL_TEIL2_LESEN1_SETS: B2TelcSpezialLesen1Set[] = [
  {
    id: 'b2sp-t2-l1-set7',
    part: 'lesen-1',
    setNumber: 7,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 7 · Stadtgrün, Architektur & Klima',
    titleAr: 'المجموعة 7 · الخضرة الحضرية والعمارة والمناخ',
    themeTag: 'Stadt & Architektur',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Begrünte Dächer bremsen Starkregen in Innenstädten',
      b: 'Warum Glasfassaden im Winter mehr Heizkosten sparen',
      c: 'Mehrstöckige Neubauten aus heimischem Holz auf dem Vormarsch',
      d: 'Versiegelte Plätze werden zu Wasserspeichern umgebaut',
      e: 'Stadtbäume brauchen spezielle Bewässerung in Trockenjahren',
      f: 'Historische Parkanlagen verlieren immer mehr Besucher',
      g: 'Pflanzen an Hauswänden senken die Raumtemperatur spürbar',
      h: 'Architekten fordern breitere Straßen für den Lieferverkehr',
      i: 'Kleingärten am Stadtrand dürfen künftig bebaut werden',
      j: 'Neue Pflicht zur Solarheizung in Altbauwohnungen',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Nach heftigen Sommergewittern geraten städtische Kanalisationen oft innerhalb weniger Minuten an ihre Grenzen. Flachdächer mit einer dicken Schicht aus Moosen, Gräsern und speziellem Substrat wirken hier wie ein natürlicher Puffer.',
          'Messungen aus mehreren deutschen Großstädten zeigen, dass intensiv begrünte Dachflächen mehr als die Hälfte des Regenwassers zurückhalten und zeitversetzt verdunsten lassen. Dadurch sinkt das Risiko überfluteter Keller erheblich.',
        ],
        solution: 'a',
        explanationDe:
          'Text 1 beschreibt, wie begrünte Flachdächer Regenwasser wie ein Puffer zurückhalten und so Starkregen abbremsen.',
        explanationAr:
          'يشرح النص 1 كيف تمتص الأسطح الخضراء مياه الأمطار الغزيرة وتخفف الضغط عن شبكات الصرف.',
      },
      {
        id: 2,
        paragraphs: [
          'Lange Zeit galt Beton als unverzichtbares Material für höhere Wohn- und Bürogebäude. Inzwischen entstehen in Hamburg, München und Wien jedoch immer mehr sechs- bis achtgeschossige Häuser, deren tragende Elemente aus verleimtem Fichten- und Buchenholz gefertigt werden.',
          'Die Bauteile werden millimetergenau im Werk vorgefertigt und auf der Baustelle in wenigen Wochen montiert. Neben der kurzen Bauzeit schätzen Investoren vor allem, dass das Material dauerhaft Kohlenstoff bindet.',
        ],
        solution: 'c',
        explanationDe:
          'Text 2 stellt mehrstöckige Neubauten aus heimischem Holz und ihre wachsende Verbreitung vor.',
        explanationAr:
          'يتناول النص 2 انتشار المباني متعددة الطوابق المصنوعة من الخشب المحلي ومزاياها.',
      },
      {
        id: 3,
        paragraphs: [
          'Unter dem Leitbild der sogenannten Schwammstadt öffnen zahlreiche Kommunen heute alte Asphaltflächen wieder. Statt Niederschlag sofort in Rohre abzuleiten, fließen die Wassermassen in begrünte Mulden und unterirdische Zisternen.',
          'Während längerer Hitzeperioden steht das gesammelte Wasser dann wieder zur Verfügung, um Grünflächen zu versorgen und die Umgebung durch Verdunstung abzukühlen.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 erklärt den Umbau versiegelter Flächen in Wasserspeicher nach dem Schwammstadt-Prinzip.',
        explanationAr:
          'يوضح النص 3 تحويل الساحات الإسفلتية إلى خزانات طبيعية لمياه الأمطار وفق مبدأ المدينة الإسفنجية.',
      },
      {
        id: 4,
        paragraphs: [
          'Wenn zwischen Juni und August wochenlang kein Regen fällt, leiden besonders junge Alleebäume unter extremem Trockenstress. Ihre Wurzeln reichen im verdichteten Straßenboden noch nicht tief genug ins Grundwasser.',
          'Viele Grünflächenämter setzen deshalb auf wiederbefüllbare Bewässerungssäcke, die über Stunden hinweg tropfenweise Wasser abgeben. Anwohner können zudem über kommunale Patenschaften direkt mithelfen.',
        ],
        solution: 'e',
        explanationDe:
          'Text 4 schildert, warum Stadtbäume in trockenen Sommern gezielte Bewässerung benötigen.',
        explanationAr:
          'يبين النص 4 حاجة أشجار الشوارع في سنوات الجفاف إلى أساليب ري خاصة ومساعدة السكان.',
      },
      {
        id: 5,
        paragraphs: [
          'Kletterpflanzen wie Wilder Wein oder Efeu sind weit mehr als bloßer Schmuck für graue Hausfronten. Eine dichte Blattschicht schirmt die Mauer vor direkter Sonneneinstrahlung ab und verhindert, dass sich der Stein bis spät in die Nacht aufheizt.',
          'Bauphysiker konnten nachweisen, dass Innenräume hinter begrünten Fassaden an heißen Tagen bis zu vier Grad kühler bleiben als vergleichbare Zimmer ohne Pflanzenschutz.',
        ],
        solution: 'g',
        explanationDe:
          'Text 5 zeigt, wie Fassadenbegrünung Gebäude vor Hitze schützt und Raumtemperaturen senkt.',
        explanationAr:
          'يشرح النص 5 كيف تخفض النباتات على واجهات المباني درجة الحرارة داخل الغرف بوضوح.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l1-set8',
    part: 'lesen-1',
    setNumber: 8,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 8 · Medien, Lesen & Alltagskultur',
    titleAr: 'المجموعة 8 · الإعلام والقراءة والثقافة اليومية',
    themeTag: 'Medien & Kultur',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Öffentliche Bibliotheken wandeln sich zu offenen Nachbarschaftstreffs',
      b: 'Schulbücher sollen künftig komplett durch Tablets ersetzt werden',
      c: 'Immer mehr Berufspendler entdecken Hörbücher für unterwegs',
      d: 'Warum handschriftliche Notizen das Gedächtnis stärker fördern',
      e: 'Regionale Zeitungen suchen neue Wege für junge Leserschaft',
      f: 'Kinos verzeichnen stark rückläufige Ticketpreise im Sommer',
      g: 'Freier Eintritt an ausgewählten Tagen lockt neue Gäste ins Museum',
      h: 'Buchhandlungen verzichten zunehmend auf gedruckte Romane',
      i: 'Sprachlern-Apps verdrängen klassische Volkshochschulkurse',
      j: 'Theater schließen wegen fehlender technischer Ausstattung',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Zwischen Morgenkaffee im Regionalzug und dem Heimweg im Berufsverkehr bleibt vielen Menschen kaum Ruhe zum Blättern. Stattdessen greifen Berufstätige zunehmend zu professionell eingelesenen Romanen und Sachbüchern auf dem Smartphone.',
          'Verlage berichten von zweistelligen Zuwachsraten im Audiosegment. Besonders geschätzt wird die Möglichkeit, lange Fahrzeiten sinnvoll zu nutzen, ohne die Augen nach einem Bildschirmtag zusätzlich anzustrengen.',
        ],
        solution: 'c',
        explanationDe:
          'Text 1 handelt vom wachsenden Erfolg von Hörbüchern bei Berufspendlern.',
        explanationAr:
          'يتحدث النص 1 عن إقبال الموظفين المتنقلين على الكتب الصوتية أثناء رحلاتهم اليومية.',
      },
      {
        id: 2,
        paragraphs: [
          'Früher herrschte zwischen den Regalen strikte Stille, doch heute surren in vielen Stadtbüchereien 3D-Drucker, während nebenan Sprachtandems üben. Moderne Bibliotheken verstehen sich längst nicht mehr nur als reine Ausleihstellen für Medien.',
          'Ohne Konsumzwang bieten sie Arbeitsplätze, Lesecafés und Workshops für alle Altersgruppen an. Gerade in Vierteln mit wenig Gemeinschaftsraum werden sie so zu einem unverzichtbaren sozialen Treffpunkt.',
        ],
        solution: 'a',
        explanationDe:
          'Text 2 beschreibt den Wandel öffentlicher Bibliotheken zu vielseitigen Nachbarschaftstreffpunkten.',
        explanationAr:
          'يصف النص 2 تحول المكتبات العامة إلى مراكز لقاء مجتمعية مفتوحة للجميع.',
      },
      {
        id: 3,
        paragraphs: [
          'Wer in einer Vorlesung oder Besprechung mitschreibt, tippt auf dem Laptop meist deutlich schneller als mit dem Stift. Neurowissenschaftliche Studien deuten jedoch darauf hin, dass das Schreiben per Hand tiefere Spuren im Gehirn hinterlässt.',
          'Da man beim handschriftlichen Notieren Inhalte automatisch zusammenfassen und strukturieren muss, lassen sich komplexe Zusammenhänge später wesentlich zuverlässiger abrufen.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 begründet, weshalb handschriftliche Notizen das Behalten von Wissen stärker unterstützen.',
        explanationAr:
          'يوضح النص 3 لماذا تعزز الكتابة اليدوية للملاحظات الذاكرة والفهم بشكل أعمق.',
      },
      {
        id: 4,
        paragraphs: [
          'Viele Lokalredaktionen stehen vor der Aufgabe, neben ihrer treuen Abonnentenschaft auch Menschen unter dreißig für kommunale Themen zu gewinnen. Gedruckte Ausgaben allein reichen dafür längst nicht mehr aus.',
          'Mit kurzen Videoformaten, interaktiven Stadtteil-Newslettern und lokalen Podcasts versuchen Redaktionen nun, über Verkehr, Wohnungsbau und Vereinsleben genau dort zu berichten, wo sich das jüngere Publikum informiert.',
        ],
        solution: 'e',
        explanationDe:
          'Text 4 zeigt neue digitale Strategien regionaler Zeitungen, um junge Leser zu erreichen.',
        explanationAr:
          'يعرض النص 4 الطرق الجديدة التي تتبعها الصحف المحلية لجذب القراء الشباب.',
      },
      {
        id: 5,
        paragraphs: [
          'In Berlin, Frankfurt und anderen Kulturmetropolen öffnen zahlreiche Ausstellungshäuser an einem Sonntag im Monat ihre Türen kostenlos. Die Initiative richtet sich ausdrücklich an Menschen, für die ein Museumsbesuch sonst eine finanzielle Hürde darstellt.',
          'Die Besucherzahlen übertreffen an diesen Aktionstagen oft den regulären Durchschnitt um ein Vielfaches, und viele Erstbesucher kehren später auch zu regulären Sonderführungen zurück.',
        ],
        solution: 'g',
        explanationDe:
          'Text 5 berichtet, wie kostenlose Aktionstage neue Besuchergruppen in Museen anziehen.',
        explanationAr:
          'يتناول النص 5 نجاح أيام الدخول المجاني في جذب زوار جدد إلى المتاحف.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l1-set9',
    part: 'lesen-1',
    setNumber: 9,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 9 · Reisen, Tourismus & Bahnverkehr',
    titleAr: 'المجموعة 9 · السفر والسياحة وحركة القطارات',
    themeTag: 'Reisen & Mobilität',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Bergregionen setzen auf sanften Tourismus ohne Massenanreise',
      b: 'Fluggesellschaften bauen Inlandsverbindungen massiv aus',
      c: 'Radfernwege bringen wirtschaftliche Impulse für ländliche Orte',
      d: 'Städtereisen in der Nebensaison werden immer beliebter',
      e: 'Grenzenlose Zugtickets für Jugendliche sollen abgeschafft werden',
      f: 'Hotels verzichten künftig auf digitale Buchungssysteme',
      g: 'Barrierefreie Reiseangebote erleichtern Urlaub mit Einschränkungen',
      h: 'Kreuzfahrtschiffe dürfen europäische Häfen nicht mehr anlaufen',
      i: 'Nachtzüge gewinnen als klimafreundliche Alternative wieder an Bedeutung',
      j: 'Campingplätze schließen wegen sinkender Nachfrage im Sommer',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Abends am Hauptbahnhof in den Schlafwagen steigen und am nächsten Morgen entspannt in Wien, Mailand oder Zürich aufwachen: Jahrzehntelang galten Nachtverbindungen als unrentabel, doch nun bestellen europäische Bahnbetreiber wieder neue Liege- und Schlafwagen.',
          'Reisende schätzen nicht nur die eingesparte Hotelübernachtung, sondern auch die deutlich geringere Klimabelastung im Vergleich zu Kurzstreckenflügen.',
        ],
        solution: 'i',
        explanationDe:
          'Text 1 beschreibt das Comeback der Nachtzüge als klimafreundliche Reiseform.',
        explanationAr:
          'يشرح النص 1 عودة القطارات الليلية كبديل مريح وصديق للمناخ للسفر داخل أوروبا.',
      },
      {
        id: 2,
        paragraphs: [
          'Entlang von Elbe, Donau und Weser rollen zwischen Frühjahr und Herbst Hunderttausende Urlauber auf gut ausgeschilderten Radrouten. Besonders kleine Gemeinden abseits der Autobahnen profitieren spürbar von diesem Trend.',
          'Kleine Pensionen, Bäckereien und Fahrradwerkstätten erzielen durch die mehrtägigen Touren stabile Einnahmen, weshalb viele Landkreise weiter in Rastplätze und Ladestationen für E-Bikes investieren.',
        ],
        solution: 'c',
        explanationDe:
          'Text 2 zeigt, wie Radfernwege ländlichen Regionen wirtschaftliche Vorteile bringen.',
        explanationAr:
          'يوضح النص 2 كيف تنعش مسارات الدراجات البعيدة اقتصاد القرى والبلدات الريفية.',
      },
      {
        id: 3,
        paragraphs: [
          'Statt im Juli bei dreißig Grad durch überfüllte Altstadtgassen zu drängen, verlegen viele Urlauber ihren Städtetrip gezielt in den November oder Februar. Museen, Cafés und Sehenswürdigkeiten lassen sich dann ohne lange Warteschlangen erleben.',
          'Gleichzeitig freuen sich Tourismusverbände über eine gleichmäßigere Auslastung der Hotels, wodurch saisonale Überlastungen für die einheimische Bevölkerung abgemildert werden.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 erläutert die wachsende Beliebtheit von Städtereisen außerhalb der Hauptsaison.',
        explanationAr:
          'يبين النص 3 تزايد الإقبال على رحلات المدن خارج موسم الذروة السياحية.',
      },
      {
        id: 4,
        paragraphs: [
          'Mehrere Alpengemeinden haben sich zusammengeschlossen, um Urlaubern eine autofreie Anreise schmackhaft zu machen. Wer mit der Bahn anreist, nutzt örtliche Wanderbusse und Seilbahnen oft kostenfrei mit der Gästekarte.',
          'Auf diese Weise möchten die Dörfer enge Bergtäler vor Dauerstaus schützen und den Erholungswert der Natur langfristig erhalten.',
        ],
        solution: 'a',
        explanationDe:
          'Text 4 stellt Bergregionen vor, die nachhaltigen, verkehrsarmen Tourismus fördern.',
        explanationAr:
          'يتحدث النص 4 عن المناطق الجبلية التي تشجع السياحة المستدامة وتحد من ازدحام السيارات.',
      },
      {
        id: 5,
        paragraphs: [
          'Ein Urlaub mit Rollstuhl, Sehbehinderung oder eingeschränkter Mobilität erfordert oft gründliche Vorabinformationen. Einheitliche Prüfsiegel geben heute verlässlich Auskunft über stufenlose Eingänge, breite Türen und taktile Leitsysteme.',
          'Immer mehr Reiseveranstalter, Nationalparks und Unterkünfte gestalten ihre Angebote entsprechend um, damit wirklich alle Gäste selbstbestimmt verreisen können.',
        ],
        solution: 'g',
        explanationDe:
          'Text 5 informiert über geprüfte barrierefreie Angebote für Reisende mit Einschränkungen.',
        explanationAr:
          'يشرح النص 5 كيف تسهل العروض السياحية المهيأة لذوي الاحتياجات الخاصة السفر باستقلالية.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l1-set10',
    part: 'lesen-1',
    setNumber: 10,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 10 · Arbeitswelt, Handwerk & Ehrenamt',
    titleAr: 'المجموعة 10 · عالم العمل والحرف والعمل التطوعي',
    themeTag: 'Beruf & Gesellschaft',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Quereinsteiger entdecken moderne Handwerksberufe für sich',
      b: 'Reparaturcafés verbinden praktisches Wissen mit Nachbarschaftshilfe',
      c: 'Unternehmen streichen betriebliche Weiterbildung komplett',
      d: 'Freiwillige Feuerwehren werben gezielt um neue Mitglieder',
      e: 'Generationen-Tandems sichern wichtiges Erfahrungswissen im Betrieb',
      f: 'Studienabbrecher finden kaum Zugang zu Ausbildungsplätzen',
      g: 'Vier-Tage-Woche sorgt in Handwerksbetrieben für mehr Bewerbungen',
      h: 'Längere Ladenöffnungszeiten sollen das Ehrenamt stärken',
      i: 'Automatisierung macht technische Berufe bald überflüssig',
      j: 'Ruheständler dürfen künftig nicht mehr ehrenamtlich tätig sein',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Ein Toaster heizt nicht mehr, am Fahrrad schleift die Bremse oder ein Reißverschluss klemmt: In immer mehr Stadtteilen treffen sich einmal im Monat ehrenamtliche Tüftler, um gemeinsam mit Besuchern defekte Alltagsgegenstände instand zu setzen.',
          'Niemand gibt hier sein Gerät einfach ab, sondern man schaut zu, lernt kleine Handgriffe selbst und kommt bei einer Tasse Kaffee mit Menschen aus der Umgebung ins Gespräch.',
        ],
        solution: 'b',
        explanationDe:
          'Text 1 schildert, wie Reparaturcafés gemeinsames Reparieren und Nachbarschaftshilfe verbinden.',
        explanationAr:
          'يصف النص 1 مقاهي الإصلاح التي تجمع بين تعلم الصيانة ومساعدة الجيران.',
      },
      {
        id: 2,
        paragraphs: [
          'Nach zehn Jahren im Büro entschied sich Tobias Keller für eine verkürzte Lehre als Elektroniker für Gebäudetechnik. Er steht damit nicht allein: Handwerkskammern verzeichnen zunehmend Bewerber mit abgeschlossenem Studium oder früherer kaufmännischer Laufbahn.',
          'Viele suchen eine greifbare Tätigkeit mit sichtbarem Ergebnis, zumal moderne Betriebe heute stark mit digitaler Messtechnik und nachhaltiger Energietechnik arbeiten.',
        ],
        solution: 'a',
        explanationDe:
          'Text 2 berichtet von Quereinsteigern, die bewusst ins moderne Handwerk wechseln.',
        explanationAr:
          'يتحدث النص 2 عن الأشخاص الذين يغيرون مسارهم المهني ويتجهون نحو الحرف الحديثة.',
      },
      {
        id: 3,
        paragraphs: [
          'Wenn erfahrene Fachkräfte in den Ruhestand gehen, droht vielen mittelständischen Firmen der Verlust jahrelanger Praxis. Einige Betriebe bilden deshalb bereits ein Jahr vor dem Abschied feste Tandems aus älteren Profis und neuen Mitarbeitenden.',
          'Im täglichen Austausch werden nicht nur knifflige Abläufe weitergegeben, sondern auch jüngere Impulse bei digitalen Werkzeugen produktiv eingebracht.',
        ],
        solution: 'e',
        explanationDe:
          'Text 3 beschreibt Generationen-Tandems zur Weitergabe von Erfahrungswissen im Betrieb.',
        explanationAr:
          'يوضح النص 3 كيف تحافظ الفرق الثنائية بين الأجيال على الخبرات العملية داخل الشركات.',
      },
      {
        id: 4,
        paragraphs: [
          'In den meisten deutschen Gemeinden wird der Brandschutz fast vollständig von Freiwilligen getragen, die bei Alarm ihren Arbeitsplatz oder ihre Freizeit unterbrechen. Doch tagsüber fehlt es in vielen Orten inzwischen an einsatzbereiten Helfern.',
          'Mit offenen Übungsabenden, Jugendgruppen und klaren Vereinbarungen mit örtlichen Arbeitgebern versuchen Wehren nun, mehr Frauen und Männer für dieses lebenswichtige Ehrenamt zu begeistern.',
        ],
        solution: 'd',
        explanationDe:
          'Text 4 behandelt die gezielte Mitgliedergewinnung der freiwilligen Feuerwehren.',
        explanationAr:
          'يشرح النص 4 جهود فرق الإطفاء التطوعية لجذب متطوعين جدد.',
      },
      {
        id: 5,
        paragraphs: [
          'Um im Wettbewerb um Fachkräfte attraktiv zu bleiben, erproben mehrere Tischlereien, Dachdecker und Sanitärbetriebe eine verkürzte Arbeitswoche von Montag bis Donnerstag. Die tägliche Arbeitszeit wird leicht angepasst, dafür bleibt der Freitag frei.',
          'In den teilnehmenden Betrieben stieg die Zahl der Initiativbewerbungen deutlich an, während die Termintreue dank strafferer Tourenplanung unverändert hoch blieb.',
        ],
        solution: 'g',
        explanationDe:
          'Text 5 zeigt, wie die Vier-Tage-Woche Handwerksbetrieben mehr Bewerbungen bringt.',
        explanationAr:
          'يبين النص 5 أن نظام أربعة أيام عمل في الحرف اليدوية أدى إلى زيادة طلبات التوظيف.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l1-set11',
    part: 'lesen-1',
    setNumber: 11,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 11 · Psychologie, Schlaf & Konzentration',
    titleAr: 'المجموعة 11 · علم النفس والنوم والتركيز',
    themeTag: 'Gesundheit & Geist',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Spaziergänge ohne Bildschirm regen kreative Ideen an',
      b: 'Kurze Ruhepausen am Nachmittag steigern die Leistungsfähigkeit',
      c: 'Laute Musik verbessert das logische Denken im Büro',
      d: 'Bewusste Smartphone-Pausen am Wochenende reduzieren Stress',
      e: 'Schlafmangel lässt sich durch starken Kaffee vollständig ausgleichen',
      f: 'Mehrsprachigkeit hält das Gehirn bis ins hohe Alter flexibel',
      g: 'Gleichmäßige Hintergrundgeräusche stören immer das Lernen',
      h: 'Akustische Maßnahmen verbessern die Konzentration in offenen Büros',
      i: 'Wer früh aufsteht, verdient statistisch deutlich weniger',
      j: 'Gedächtnistraining am Computer ersetzt echte Gespräche',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Nach dem Mittagessen sinkt bei den meisten Menschen die Aufmerksamkeit spürbar ab. Statt gegen die Müdigkeit anzukämpfen, richten fortschrittliche Unternehmen heute stille Ruheräume für ein fünfzehnminütiges Powernapping ein.',
          'Arbeitsmediziner bestätigen, dass eine kurze Entspannungsphase ohne Tiefschlaf die Reaktionsgeschwindigkeit erhöht und Flüchtigkeitsfehler am Nachmittag merklich verringert.',
        ],
        solution: 'b',
        explanationDe:
          'Text 1 erklärt, wie kurze Nachmittagspausen (Powernapping) die Leistungsfähigkeit steigern.',
        explanationAr:
          'يوضح النص 1 أن فترات الراحة القصيرة بعد الظهر ترفع التركيز والقدرة على الأداء.',
      },
      {
        id: 2,
        paragraphs: [
          'Kaum etwas reißt Mitarbeitende so häufig aus einem Gedankengang wie parallele Telefonate am Nachbartisch. Während völlige Stille in großen Teams kaum umsetzbar ist, erzielen schallschluckende Deckenpaneele und abgegrenzte Telefonkabinen erstaunliche Wirkung.',
          'Befragungen zeigen, dass gezielte Akustikplanung die gefühlte Erschöpfung am Feierabend spürbar senkt und die Zufriedenheit im Team erhöht.',
        ],
        solution: 'h',
        explanationDe:
          'Text 2 beschreibt akustische Maßnahmen zur besseren Konzentration in offenen Büros.',
        explanationAr:
          'يتحدث النص 2 عن الحلول الصوتية التي تحسن التركيز داخل المكاتب المفتوحة.',
      },
      {
        id: 3,
        paragraphs: [
          'Ständige Push-Nachrichten halten das Nervensystem selbst am Sonntag in Alarmbereitschaft. Immer mehr Berufstätige vereinbaren deshalb feste Offline-Zeiten, in denen das Mobiltelefon für vierundzwanzig Stunden in der Schublade bleibt.',
          'Schon nach wenigen Wochenenden berichten Teilnehmende von ruhigerem Schlaf, intensiveren Gesprächen und einem klareren Gefühl für freie Zeit.',
        ],
        solution: 'd',
        explanationDe:
          'Text 3 schildert, wie bewusste Smartphone-Pausen am Wochenende Stress abbauen.',
        explanationAr:
          'يبين النص 3 أن الاستراحة الواعية من الهاتف الذكي في عطلة نهاية الأسبوع تخفف التوتر.',
      },
      {
        id: 4,
        paragraphs: [
          'Wer vor einem kniffligen Problem sitzt und starr auf den Monitor blickt, tritt gedanklich oft auf der Stelle. Psychologische Experimente zeigen, dass ein zwanzigminütiger Gang an der frischen Luft die Ideenfindung deutlich stärker ankurbelt als bloßes Sitzenbleiben.',
          'Entscheidend ist dabei, das Handy in der Tasche zu lassen, damit die Gedanken frei schweifen und neue Verknüpfungen bilden können.',
        ],
        solution: 'a',
        explanationDe:
          'Text 4 belegt, dass Spaziergänge ohne Bildschirm kreatives Denken fördern.',
        explanationAr:
          'يشرح النص 4 كيف يحفز المشي في الهواء الطلق دون شاشة تدفق الأفكار الإبداعية.',
      },
      {
        id: 5,
        paragraphs: [
          'Wer im Alltag regelmäßig zwischen zwei oder mehr Sprachen wechselt, trainiert das Gehirn wie einen Muskel. Beim Auswählen der passenden Wörter muss das Arbeitsgedächtnis ständig kontrollieren und umschalten.',
          'Langzeituntersuchungen legen nahe, dass diese geistige Beweglichkeit dazu beiträgt, kognitive Fähigkeiten auch im höheren Lebensalter länger stabil zu halten.',
        ],
        solution: 'f',
        explanationDe:
          'Text 5 beschreibt die positiven Langzeiteffekte von Mehrsprachigkeit auf das Gehirn.',
        explanationAr:
          'يوضح النص 5 أن تعدد اللغات يحافظ على مرونة الدماغ حتى في مراحل العمر المتقدمة.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l1-set12',
    part: 'lesen-1',
    setNumber: 12,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 12 · Energie, Recycling & Kreislaufwirtschaft',
    titleAr: 'المجموعة 12 · الطاقة وإعادة التدوير والاقتصاد الدائري',
    themeTag: 'Umwelt & Technik',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN1_INSTRUCTION_DE,
    instructionAr: LESEN1_INSTRUCTION_AR,
    headings: {
      a: 'Generalüberholte Elektronikgeräte gewinnen das Vertrauen der Käufer',
      b: 'Stecker-Solaranlagen ermöglichen Mietern eigenen Strom vom Balkon',
      c: 'Einwegbecher aus Kunststoff werden künftig wieder subventioniert',
      d: 'Abwärme aus der Kanalisation heizt ganze Wohnquartiere',
      e: 'Neue Verfahren machen aus alter Kleidung wieder hochwertige Fasern',
      f: 'Haushalte sollen komplett auf Warmwasser verzichten',
      g: 'Mehrwegpfand im Café reduziert Verpackungsmüll im Alltag',
      h: 'Windräder dürfen nur noch auf privaten Hausdächern stehen',
      i: 'Batterien für Smartphones halten künftig zwanzig Jahre ohne Laden',
      j: 'Altpapier wird in Deutschland nicht mehr getrennt gesammelt',
    },
    texts: [
      {
        id: 1,
        paragraphs: [
          'Kaffee zum Mitnehmen hinterlässt in Innenstädten jeden Tag riesige Berge an Einwegbechern. Einheitliche Pfandsysteme bieten eine unkomplizierte Lösung: Gegen einen kleinen Einsatz erhalten Gäste einen stabilen Becher, den sie in hunderten teilnehmenden Bäckereien und Cafés zurückgeben können.',
          'Da ein einziger Mehrwegbecher mehrere hundert Spülgänge übersteht, sinkt der Abfallberg bereits nach wenigen Wochen spürbar.',
        ],
        solution: 'g',
        explanationDe:
          'Text 1 erklärt, wie Mehrwegpfandsysteme für Kaffeebecher Verpackungsmüll vermeiden.',
        explanationAr:
          'يشرح النص 1 كيف تقلل أنظمة الأكواب القابلة للإعادة مع الرهن من نفايات التغليف اليومية.',
      },
      {
        id: 2,
        paragraphs: [
          'Ein neues Smartphone oder Notebook muss längst nicht mehr fabrikneu aus der Verpackung kommen. Fachbetriebe prüfen zurückgegebene Firmengeräte gründlich, tauschen verschlissene Akkus aus und verkaufen sie mit mindestens zwölf Monaten Garantie weiter.',
          'Für viele Verbraucher ist diese Kombination aus geringerem Preis, geprüfter Qualität und geschonten Rohstoffen mittlerweile die erste Wahl.',
        ],
        solution: 'a',
        explanationDe:
          'Text 2 zeigt, warum generalüberholte Elektronikgeräte mit Garantie immer stärker nachgefragt werden.',
        explanationAr:
          'يبين النص 2 تزايد ثقة المستهلكين بالأجهزة الإلكترونية المجددة والمضمونة.',
      },
      {
        id: 3,
        paragraphs: [
          'Photovoltaik war über Jahre fast ausschließlich Eigenheimbesitzern vorbehalten. Mit kompakten Balkonkraftwerken können nun auch Mieter ein oder zwei Solarmodule am Geländer befestigen und über eine gewöhnliche Steckdose direkt in das eigene Wohnungsnetz einspeisen.',
          'Die vereinfachte Anmeldung und gesunkene Modulpreise haben dazu geführt, dass inzwischen Hunderttausende Haushalte tagsüber einen Teil ihres Grundbedarfs selbst decken.',
        ],
        solution: 'b',
        explanationDe:
          'Text 3 beschreibt Stecker-Solaranlagen, mit denen auch Mieter Solarstrom am Balkon erzeugen.',
        explanationAr:
          'يتناول النص 3 ألواح الطاقة الشمسية للشرفات التي تتيح للمستأجرين إنتاج جزء من كهربائهم.',
      },
      {
        id: 4,
        paragraphs: [
          'Abgetragene T-Shirts und zerrissene Jeans landeten bislang häufig als Putzlappen oder in der Verbrennung, weil Mischgewebe schwer zu trennen waren. Neue Sortieranlagen mit optischen Sensoren erkennen heute jedoch präzise den Anteil von Baumwolle und Polyester.',
          'Chemische und mechanische Rückgewinnungsprozesse ermöglichen es anschließend, aus den aussortierten Textilien wieder reißfeste Garne für neue Kollektionen zu spinnen.',
        ],
        solution: 'e',
        explanationDe:
          'Text 4 stellt neue Recyclingverfahren vor, die aus Alttextilien wieder hochwertige Fasern gewinnen.',
        explanationAr:
          'يوضح النص 4 التقنيات الجديدة التي تحول الملابس القديمة إلى ألياف عالية الجودة من جديد.',
      },
      {
        id: 5,
        paragraphs: [
          'Durch unterirdische Abwasserrohre fließt täglich warmes Wasser aus Duschen, Waschmaschinen und Küchen ungenutzt davon. Moderne Wärmetauscher im Kanal fangen einen Teil dieser Energie auf und leiten sie an große Wärmepumpen weiter.',
          'Auf diese Weise lassen sich Schulen, Schwimmbäder und ganze Neubaugebiete zuverlässig und weitgehend unabhängig von fossilen Brennstoffen beheizen.',
        ],
        solution: 'd',
        explanationDe:
          'Text 5 berichtet über die Nutzung von Kanalabwärme zum Heizen von Gebäuden und Wohnquartieren.',
        explanationAr:
          'يشرح النص 5 استغلال حرارة مياه الصرف الصحي لتدفئة أحياء سكنية ومبانٍ كاملة.',
      },
    ],
  },
];
