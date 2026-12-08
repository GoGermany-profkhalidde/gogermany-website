import type { B2TelcSpezialLesen2Set } from '../types/b2TelcSpezial';

const LESEN2_INSTRUCTION_DE =
  'Lesen Sie den folgenden Text aufmerksam. Entscheiden Sie danach bei den Aufgaben 6–10, welche Lösung (a, b oder c) dem Text entspricht.';
const LESEN2_INSTRUCTION_AR =
  'اقرأ النص التالي بتمعن، ثم قرر في الأسئلة 6–10 أي إجابة (a أو b أو c) تطابق محتوى النص.';

export const B2_TELC_SPEZIAL_TEIL2_LESEN2_SETS: B2TelcSpezialLesen2Set[] = [
  {
    id: 'b2sp-t2-l2-set7',
    part: 'lesen-2',
    setNumber: 7,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 7 · Nachtzüge durch Europa',
    titleAr: 'المجموعة 7 · القطارات الليلية عبر أوروبا',
    themeTag: 'Reisen & Verkehr',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Schlafen auf Schienen: Die Rückkehr der europäischen Nachtzüge',
    articleSubtitle:
      'Warum immer mehr Reisende abends einsteigen, welche Hürden die Bahnen noch lösen müssen und wie moderne Schlafwagen aussehen.',
    paragraphs: [
      'Vor zwanzig Jahren schien das Schicksal der Nachtzüge besiegelt. Billigfluglinien drückten die Ticketpreise auf vielen europäischen Strecken so stark, dass mehrere staatliche Bahngesellschaften ihre Schlafwagenflotten stilllegten oder verkauften. Wer nachts reisen wollte, fand kaum noch durchgehende Verbindungen.',
      'Seit einigen Jahren dreht sich der Wind spürbar. Vor allem die Österreichischen Bundesbahnen übernahmen zahlreiche Linien und bauten in Zusammenarbeit mit Partnern aus Deutschland, der Schweiz und Italien ein neues Netz auf. Inzwischen sind viele Nachtverbindungen in den Ferienmonaten schon Wochen im Voraus ausgebucht.',
      'Die neue Generation der Waggons hat mit engen, lauten Abteilen vergangener Jahrzehnte wenig gemein. Neben klassischen Schlafabteilen mit eigenem Waschbereich gibt es heute kompakte Einzelkabinen, die mehr Privatsphäre zu bezahlbaren Preisen ermöglichen. Steckdosen, WLAN und gedämpfte Beleuchtung gehören inzwischen zur Grundausstattung.',
      'Trotz hoher Nachfrage bleibt der Betrieb wirtschaftlich anspruchsvoll. Ein Nachtzug legt pro Nacht nur eine Fahrt zurück, benötigt aber Personal, Wartung und hohe Trassengebühren für die Nutzung der Gleise in mehreren Ländern. Hinzu kommen unterschiedliche Stromsysteme und Sicherheitsvorschriften an den Staatsgrenzen.',
      'Verkehrsexperten sind dennoch optimistisch: Wenn europäische Staaten die Schienengebühren senken und grenzüberschreitende Buchungsplattformen vereinfachen, könnten Nachtzüge mittelfristig einen erheblichen Teil der Kurzstreckenflüge ersetzen. Für Geschäftsreisende und Familien gilt die Verbindung aus Komfort und Klimaschutz bereits heute als starkes Argument.',
    ],
    questions: [
      {
        number: 6,
        question: 'Weshalb stellten viele Bahnen früher ihre Nachtzüge ein?',
        options: {
          a: 'Weil Fahrgäste nachts grundsätzlich nicht reisen wollten.',
          b: 'Weil günstige Flugangebote den Preisdruck stark erhöhten.',
          c: 'Weil die Gleise nachts ausschließlich für Güterzüge gesperrt waren.',
        },
        solution: 'b',
        evidenceParagraph: 1,
        explanationDe:
          'Absatz [1] nennt Billigfluglinien und den starken Preisdruck als Grund für die damalige Stilllegung.',
        explanationAr:
          'تذكر الفقرة [1] أن شركات الطيران الاقتصادي خفضت الأسعار بشدة مما أدى لإيقاف العديد من القطارات الليلية.',
      },
      {
        number: 7,
        question: 'Was trifft auf die neuen Nachtzug-Waggons zu?',
        options: {
          a: 'Sie bieten nur noch Großraumwagen ohne Schlafplätze.',
          b: 'Sie verzichten zugunsten niedriger Preise auf Steckdosen und WLAN.',
          c: 'Sie verfügen unter anderem über bezahlbare Einzelkabinen mit Privatsphäre.',
        },
        solution: 'c',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] beschreibt kompakte Einzelkabinen für mehr Privatsphäre sowie moderne Grundausstattung.',
        explanationAr:
          'توضح الفقرة [3] وجود مقصورات فردية مدمجة توفر خصوصية أكبر بأسعار مناسبة.',
      },
      {
        number: 8,
        question: 'Warum ist der Betrieb von Nachtzügen für Bahnen noch immer schwierig?',
        options: {
          a: 'Wegen hoher Gebühren, Personalaufwand und unterschiedlicher Ländervorschriften.',
          b: 'Weil die Züge tagsüber nicht gewartet werden dürfen.',
          c: 'Weil es in Österreich und Italien keine Partnerbahnen gibt.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] nennt Trassengebühren, Personal, Wartung sowie abweichende Strom- und Sicherheitsregeln.',
        explanationAr:
          'تذكر الفقرة [4] ارتفاع رسوم السكك الحديدية وتكاليف الصيانة واختلاف الأنظمة بين الدول.',
      },
      {
        number: 9,
        question: 'Welche Maßnahme wünschen sich Verkehrsexperten für die Zukunft?',
        options: {
          a: 'Ein vollständiges Verbot von Nachtfahrten in den Ferien.',
          b: 'Niedrigere Schienengebühren und einfachere länderübergreifende Buchungen.',
          c: 'Höhere Preise für Familienabteile auf internationalen Strecken.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] nennt sinkende Schienengebühren und vereinfachte grenzüberschreitende Buchungsplattformen.',
        explanationAr:
          'تشير الفقرة [5] إلى خفض رسوم السكك الحديدية وتسهيل منصات الحجز العابرة للحدود.',
      },
      {
        number: 10,
        question: 'Wie fällt das Gesamtfazit des Artikels aus?',
        options: {
          a: 'Nachtzüge haben trotz bestehender Hürden gute Zukunftschancen in Europa.',
          b: 'Nachtzüge bleiben dauerhaft ein reines Luxusprodukt für Geschäftsleute.',
          c: 'Nachtzüge werden innerhalb weniger Jahre wieder komplett verschwinden.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Der Artikel endet optimistisch und betont das große Potenzial bei besseren Rahmenbedingungen.',
        explanationAr:
          'يختتم المقال بنظرة متفائلة مؤكداً الفرص القوية للقطارات الليلية رغم التحديات الحالية.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l2-set8',
    part: 'lesen-2',
    setNumber: 8,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 8 · Sprache im Wandel',
    titleAr: 'المجموعة 8 · تغيّر اللغة عبر الزمن',
    themeTag: 'Sprache & Kultur',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Lebendiges Deutsch: Warum sich unser Wortschatz ständig verändert',
    articleSubtitle:
      'Sprachwissenschaftler erklären, weshalb neue Ausdrücke kein Zeichen von Sprachverfall sind, sondern ein ganz normaler Prozess.',
    paragraphs: [
      'Kaum ein Jahr vergeht ohne hitzige Debatten über neue Modewörter aus der Technik-, Berufs- oder Jugendsprache. Kritiker befürchten mitunter, die deutsche Sprache verliere ihre Klarheit, wenn englische Begriffe wie Homeoffice oder Streaming in den Alltag einziehen.',
      'Ein Blick in die Sprachgeschichte relativiert diese Sorge rasch. Schon vor Jahrhunderten übernahm das Deutsche unzählige Wörter aus dem Lateinischen, Französischen und Arabischen – von Fenster und Büro bis hin zu Ziffer und Kaffee. Kaum jemand empfindet diese Ausdrücke heute noch als fremd.',
      'Sprachforscher betonen, dass sich eine Sprache immer dort verändert, wo neue Lebenswelten entstehen. Wenn eine Technologie oder Arbeitsform neu erfunden wird, verbreitet sich oft derjenige Ausdruck am schnellsten, der präzise, kurz und international verständlich ist. Bestehende deutsche Wörter werden dabei selten vollständig verdrängt, sondern erhalten häufig feinere Bedeutungsunterschiede.',
      'Interessant ist zudem, wie kreativ Sprecher fremde Wörter an das eigene Sprachsystem anpassen. Verben erhalten deutsche Endungen und werden ganz regulär gebeugt, etwa bei „googeln“ oder „chatten“. Gleichzeitig entstehen Zusammensetzungen wie „Fitnessstudio“ oder „Handyhülle“, die es im Englischen in dieser Form gar nicht gibt.',
      'Echte Verständigungsprobleme treten nach Ansicht von Linguisten weniger durch Lehnwörter auf, sondern vor allem durch übermäßig komplizierten Behörden- und Fachjargon. Klare Sätze und Rücksicht auf das jeweilige Gegenüber seien daher viel entscheidender für gutes Deutsch als die Frage nach der Herkunft einzelner Vokabeln.',
    ],
    questions: [
      {
        number: 6,
        question: 'Was zeigt laut Absatz [2] der Blick in die Geschichte der deutschen Sprache?',
        options: {
          a: 'Früher wurden fremde Wörter im Deutschen streng verboten.',
          b: 'Wörter aus anderen Sprachen wurden schon immer ins Deutsche aufgenommen.',
          c: 'Nur Fachbegriffe aus der Medizin stammen aus anderen Sprachen.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] führt historische Beispiele aus dem Lateinischen, Französischen und Arabischen an.',
        explanationAr:
          'تذكر الفقرة [2] أن اللغة الألمانية استعارت كلمات من اللاتينية والفرنسية والعربية منذ قرون.',
      },
      {
        number: 7,
        question: 'Warum setzen sich neue Begriffe nach Ansicht von Sprachforschern durch?',
        options: {
          a: 'Weil sie für neue Lebens- oder Technikbereiche oft kurz und treffend sind.',
          b: 'Weil Verlage alte Wörter systematisch aus Wörterbüchern streichen.',
          c: 'Weil Schulen internationale Begriffe vorschreiben.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] erklärt, dass neue Lebenswelten knappe, präzise und international verständliche Ausdrücke begünstigen.',
        explanationAr:
          'توضح الفقرة [3] أن المصطلحات الجديدة تنتشر لأنها قصيرة ودقيقة وتناسب مجالات الحياة الحديثة.',
      },
      {
        number: 8,
        question: 'Welches Beispiel zeigt die kreative Anpassung von Lehnwörtern im Deutschen?',
        options: {
          a: 'Englische Verben dürfen im Deutschen nicht konjugiert werden.',
          b: 'Neue Zusammensetzungen wie „Handyhülle“ entstehen speziell im Deutschen.',
          c: 'Fremdwörter behalten im Deutschen immer ihre ursprüngliche Bedeutung.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] nennt deutsche Beugungsformen und eigene Zusammensetzungen wie „Handyhülle“.',
        explanationAr:
          'تذكر الفقرة [4] ابتكار كلمات مركبة خاصة بالألمانية مثل Handyhülle وتصريف الأفعال وفق القواعد الألمانية.',
      },
      {
        number: 9,
        question: 'Worin sehen Linguisten laut Absatz [5] das eigentliche Hindernis für Verständlichkeit?',
        options: {
          a: 'In umgangssprachlichen Ausdrücken der Jugendlichen.',
          b: 'In zu komplizierter Fach- und Behördensprache.',
          c: 'In der zunehmenden Zahl mehrsprachiger Familien.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] nennt übermäßig komplizierten Behörden- und Fachjargon als Hauptursache für Verständnisprobleme.',
        explanationAr:
          'تشير الفقرة [5] إلى أن اللغة البيروقراطية والتقنية المعقدة هي السبب الحقيقي لصعوبة الفهم.',
      },
      {
        number: 10,
        question: 'Welche Haltung vertritt der Autor gegenüber dem Sprachwandel?',
        options: {
          a: 'Er sieht ihn als natürlichen, lebendigen Prozess statt als Verfall.',
          b: 'Er fordert gesetzliche Grenzen für englische Wörter im Alltag.',
          c: 'Er hält Sprachwandel nur in der Wissenschaft für sinnvoll.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Der gesamte Artikel stellt Sprachwandel als normalen und kreativen Ausdruck einer lebendigen Sprache dar.',
        explanationAr:
          'يرى الكاتب أن تغير اللغة عملية طبيعية وحيوية وليست دليلاً على تدهورها.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l2-set9',
    part: 'lesen-2',
    setNumber: 9,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 9 · Das Recht auf Reparatur',
    titleAr: 'المجموعة 9 · الحق في إصلاح الأجهزة',
    themeTag: 'Verbraucher & Umwelt',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Länger nutzen statt neu kaufen: Wie das Recht auf Reparatur wirkt',
    articleSubtitle:
      'Neue europäische Regeln verpflichten Hersteller zu leichter zugänglichen Ersatzteilen – doch im Alltag bleiben noch offene Fragen.',
    paragraphs: [
      'Wenn eine Waschmaschine kurz nach Ablauf der zweijährigen Gewährleistung den Dienst versagt, stehen viele Haushalte vor einer ernüchternden Rechnung: Eine Reparatur kostet häufig fast so viel wie ein günstiges Neugerät. Bislang entschieden sich Verbraucher deshalb meist für den Neukauf.',
      'Um diese Wegwerfspirale zu durchbrechen, hat die Europäische Union das Recht auf Reparatur gesetzlich gestärkt. Hersteller von Haushaltsgeräten wie Geschirrspülern, Kühlschränken und Smartphones müssen nun sicherstellen, dass gängige Ersatzteile über mehrere Jahre zu angemessenen Preisen verfügbar bleiben.',
      'Zudem sollen verklebte Gehäuse oder Spezialschrauben schrittweise verschwinden, damit nicht nur Vertragswerkstätten, sondern auch unabhängige Techniker Geräte öffnen können. Ein weiterer Anreiz ist die Verlängerung der gesetzlichen Gewährleistung um ein zusätzliches Jahr, sobald ein Produkt während der Garantiezeit repariert statt ersetzt wird.',
      'Handwerksverbände begrüßen die neue Richtung, mahnen aber pragmatische Schritte im Alltag an. Solange Arbeitszeit in Werkstätten voll besteuert wird, während Massenware aus Übersee billig angeboten wird, bleibe der Preisunterschied für viele Kunden spürbar. Einige Städte und Bundesländer reagieren bereits mit Reparaturboni, die einen Teil der Rechnung übernehmen.',
      'Umweltökonomen betonen, dass schon zwei zusätzliche Nutzungsjahre pro Gerät enorme Mengen an Elektroschrott und seltenen Metallen einsparen. Entscheidend sei nun, dass Reparaturbetriebe leicht auffindbar sind und Hersteller ihre technischen Handbücher transparent bereitstellen.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum kauften Verbraucher bisher bei einem Defekt häufig sofort ein neues Gerät?',
        options: {
          a: 'Weil ältere Geräte gesetzlich verboten wurden.',
          b: 'Weil eine Reparatur im Vergleich zum Neukauf oft sehr teuer war.',
          c: 'Weil Werkstätten keine Haushaltsgeräte annehmen durften.',
        },
        solution: 'b',
        evidenceParagraph: 1,
        explanationDe:
          'Absatz [1] schildert, dass Reparaturkosten oft fast dem Preis eines günstigen Neugeräts entsprachen.',
        explanationAr:
          'توضح الفقرة [1] أن تكلفة الإصلاح كانت تقارب غالباً سعر جهاز جديد رخيص.',
      },
      {
        number: 7,
        question: 'Wozu verpflichtet die neue EU-Regelung die Hersteller?',
        options: {
          a: 'Ersatzteile über mehrere Jahre zu fairen Preisen anzubieten.',
          b: 'Jedes defekte Gerät innerhalb von zwei Tagen kostenlos auszutauschen.',
          c: 'Auf elektronische Bauteile in Waschmaschinen zu verzichten.',
        },
        solution: 'a',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] nennt die Pflicht zur mehrjährigen Bereitstellung gängiger Ersatzteile zu angemessenen Preisen.',
        explanationAr:
          'تذكر الفقرة [2] إلزام الشركات المصنعة بتوفير قطع الغيار الشائعة لعدة سنوات بأسعار معقولة.',
      },
      {
        number: 8,
        question: 'Welchen zusätzlichen Vorteil erhalten Kunden, wenn sie ein Gerät in der Garantiezeit reparieren lassen?',
        options: {
          a: 'Sie erhalten automatisch ein zweites Ersatzgerät.',
          b: 'Die gesetzliche Gewährleistung verlängert sich um ein weiteres Jahr.',
          c: 'Die Mehrwertsteuer auf Neugeräte entfällt.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] erklärt die Verlängerung der Gewährleistung um ein zusätzliches Jahr bei Reparatur.',
        explanationAr:
          'تشير الفقرة [3] إلى تمديد الضمان القانوني لسنة إضافية عند اختيار الإصلاح بدلاً من الاستبدال.',
      },
      {
        number: 9,
        question: 'Wie unterstützen einige Städte und Bundesländer Verbraucher bereits konkret?',
        options: {
          a: 'Durch finanzielle Zuschüsse, die einen Teil der Reparaturkosten decken.',
          b: 'Durch kostenlose Lieferung neuer Elektrogeräte.',
          c: 'Durch das Verbot unabhängiger Reparaturwerkstätten.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] verweist auf Reparaturboni, mit denen Städte und Länder einen Teil der Rechnung übernehmen.',
        explanationAr:
          'تذكر الفقرة [4] تقديم مكافآت أو دعم مالي للإصلاح يغطي جزءاً من الفاتورة.',
      },
      {
        number: 10,
        question: 'Worauf kommt es laut Umweltökonomen jetzt besonders an?',
        options: {
          a: 'Dass Verbraucher ihre Geräte selbst im Ausland bestellen.',
          b: 'Dass Werkstätten leicht zu finden sind und Handbücher offen zugänglich werden.',
          c: 'Dass nur noch Großkonzerne Reparaturen durchführen.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] nennt gut auffindbare Reparaturbetriebe und transparente technische Handbücher als entscheidend.',
        explanationAr:
          'تؤكد الفقرة [5] أهمية سهولة العثور على ورش الإصلاح وتوفير الأدلة التقنية بشفافية.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l2-set10',
    part: 'lesen-2',
    setNumber: 10,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 10 · Lebenslanges Lernen im Beruf',
    titleAr: 'المجموعة 10 · التعلم مدى الحياة في العمل',
    themeTag: 'Bildung & Karriere',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Nach der Ausbildung ist vor dem Lernen: Weiterbildung als Berufsalltag',
    articleSubtitle:
      'Warum regelmäßige Qualifizierung für Beschäftigte immer wichtiger wird und wie Betriebe kurze Lerneinheiten in die Arbeitszeit einbauen.',
    paragraphs: [
      'Früher reichte eine fundierte Berufsausbildung oder ein Hochschulabschluss oft aus, um jahrzehntelang im selben Aufgabenfeld sicher zu arbeiten. Heute verändern Software-Updates, neue Umweltstandards und automatisierte Abläufe viele Tätigkeiten bereits innerhalb weniger Jahre spürbar.',
      'Aktuelle Arbeitsmarktstudien zeigen, dass vor allem mittlere Qualifikationen im Wandel sind: Routinetätigkeiten werden zunehmend von Programmen unterstützt, während Beratung, Qualitätskontrolle und Problemlösung an Gewicht gewinnen. Wer seine Fähigkeiten regelmäßig aktualisiert, bleibt deutlich krisenfester.',
      'Gleichzeitig scheitert Weiterbildung im Alltag oft nicht am fehlenden Interesse, sondern an Zeitmangel. Mehrtägige Seminare weit entfernt vom Betrieb lassen sich mit Schichtdienst oder familiären Verpflichtungen schwer vereinbaren. Deshalb setzen viele Arbeitgeber heute auf kompakte Lerneinheiten von zwanzig bis dreißig Minuten direkt während der Arbeitszeit.',
      'Besonders wirksam ist eine Mischung aus digitalen Modulen und persönlichem Erfahrungsaustausch im Team. Wenn Kolleginnen und Kollegen neue Werkzeuge gemeinsam an realen Projekten erproben, bleibt das Gelernte deutlich besser haften als bei bloßen Theorievorträgen.',
      'Personalverantwortliche sehen darin längst keinen reinen Kostenfaktor mehr, sondern eine Investition in Bindung und Motivation. Betriebe, die transparente Lernbudgets und feste Lernzeiten anbieten, finden nicht nur leichter neue Fachkräfte, sondern halten auch ihre bestehenden Teams länger.',
    ],
    questions: [
      {
        number: 6,
        question: 'Was hat sich im Vergleich zu früheren Jahrzehnten in der Arbeitswelt verändert?',
        options: {
          a: 'Eine Berufsausbildung wird heute gar nicht mehr benötigt.',
          b: 'Berufliche Anforderungen ändern sich durch Technik und Standards deutlich schneller.',
          c: 'Arbeitnehmer wechseln heute seltener ihre Aufgaben.',
        },
        solution: 'b',
        evidenceParagraph: 1,
        explanationDe:
          'Absatz [1] betont, dass Software, Umweltstandards und Automatisierung Aufgaben rasch verändern.',
        explanationAr:
          'توضح الفقرة [1] أن التحديثات التقنية والمعايير الجديدة تغير مهام العمل بسرعة أكبر من السابق.',
      },
      {
        number: 7,
        question: 'Welche Aufgaben gewinnen laut Absatz [2] künftig an Bedeutung?',
        options: {
          a: 'Reine Routinearbeiten ohne Kundenkontakt.',
          b: 'Beratung, Qualitätskontrolle und das Lösen von Problemen.',
          c: 'Manuelle Dateneingabe ohne digitale Programme.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] nennt Beratung, Qualitätskontrolle und Problemlösung als wachsende Kompetenzen.',
        explanationAr:
          'تذكر الفقرة [2] أن الاستشارة ومراقبة الجودة وحل المشكلات تزداد أهمية في سوق العمل.',
      },
      {
        number: 8,
        question: 'Wie reagieren viele Unternehmen auf das Zeitproblem bei der Weiterbildung?',
        options: {
          a: 'Sie verlegen alle Kurse verpflichtend ins Wochenende.',
          b: 'Sie bieten kurze Lerneinheiten direkt während der Arbeitszeit an.',
          c: 'Sie schicken Mitarbeitende für mehrere Monate an Universitäten.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] beschreibt kompakte 20- bis 30-minütige Lerneinheiten innerhalb der Arbeitszeit.',
        explanationAr:
          'تشير الفقرة [3] إلى اعتماد وحدات تعليمية قصيرة لمدة 20 إلى 30 دقيقة أثناء وقت العمل.',
      },
      {
        number: 9,
        question: 'Welche Lernform erzielt laut Absatz [4] die nachhaltigsten Ergebnisse?',
        options: {
          a: 'Die Kombination aus Online-Modulen und praktischer Anwendung im Team.',
          b: 'Lange theoretische Vorträge ohne Gruppenarbeit.',
          c: 'Reines Selbststudium ohne Austausch mit Kollegen.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] hebt die Verbindung aus digitalen Modulen und gemeinsamer Anwendung an echten Projekten hervor.',
        explanationAr:
          'تؤكد الفقرة [4] أن الجمع بين الدروس الرقمية والتطبيق العملي المشترك داخل الفريق هو الأكثر فاعلية.',
      },
      {
        number: 10,
        question: 'Welchen Nutzen haben transparente Lernangebote für die Betriebe selbst?',
        options: {
          a: 'Sie senken die Produktqualität, sparen aber Gehälter.',
          b: 'Sie stärken Motivation, Mitarbeiterbindung und Attraktivität für Bewerber.',
          c: 'Sie ersetzen die Einarbeitung neuer Auszubildender.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] nennt stärkere Bindung, Motivation sowie Vorteile bei der Gewinnung von Fachkräften.',
        explanationAr:
          'توضح الفقرة [5] أن ميزانيات التعلم تعزز الدافعية وبقاء الموظفين وتجذب الكفاءات الجديدة.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l2-set11',
    part: 'lesen-2',
    setNumber: 11,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 11 · Lichtverschmutzung in Städten',
    titleAr: 'المجموعة 11 · التلوث الضوئي في المدن',
    themeTag: 'Umwelt & Stadt',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Weniger Glanz, mehr Natur: Warum unsere Nächte wieder dunkler werden sollten',
    articleSubtitle:
      'Künstliches Licht vermittelt Sicherheit, bringt aber den Rhythmus von Menschen, Vögeln und Insekten durcheinander.',
    paragraphs: [
      'Wer nachts über eine europäische Metropole fliegt, sieht ein endloses Meer aus Straßenlaternen, beleuchteten Werbetafeln und hell erstrahlenden Schaufenstern. In vielen Ballungsräumen ist die Milchstraße am Nachthimmel längst nicht mehr mit bloßem Auge erkennbar.',
      'Biologen warnen schon seit Jahren vor den Folgen dieser dauerhaften Aufhellung. Nachtaktive Insekten werden von kaltweißen Lampen magisch angezogen, umkreisen sie bis zur Erschöpfung und fallen als Bestäuber für Pflanzen aus. Auch Zugvögel verlieren bei nebligem Wetter durch angestrahlte Hochhäuser leichter die Orientierung.',
      'Doch nicht nur die Tierwelt reagiert empfindlich auf nächtliche Helligkeit. Wenn Straßenlicht ungehindert ins Schlafzimmer dringt, hemmt besonders der blaue Lichtanteil die Ausschüttung des Schlafhormons Melatonin. Langfristig kann unruhiger Schlaf das Risiko für Konzentrationsprobleme und Erschöpfung erhöhen.',
      'Gute Beleuchtung bedeutet keineswegs, Straßen vollständig im Dunkeln zu lassen. Lichtplaner zeigen, dass gezielt nach unten abgeschirmte Lampen mit warmweißem Licht den Gehweg sogar kontrastreicher ausleuchten als grelle Rundumstrahler. Bewegungsmelder in wenig genutzten Nebenstraßen sparen zudem spürbar Strom.',
      'Erste Gemeinden haben bereits sogenannte Lichtleitlinien beschlossen und schalten die Fassadenbeleuchtung öffentlicher Denkmäler nach Mitternacht ab. Das Ergebnis überzeugt sowohl Naturschützer als auch kommunale Kämmerer: Die Energieausgaben sinken deutlich, während das Sicherheitsgefühl der Bürger erhalten bleibt.',
    ],
    questions: [
      {
        number: 6,
        question: 'Welche Auswirkung hat starkes kaltweißes Kunstlicht auf Insekten?',
        options: {
          a: 'Sie finden schneller neue Blüten in der Innenstadt.',
          b: 'Sie werden angezogen, erschöpfen sich und fehlen als Bestäuber.',
          c: 'Sie meiden beleuchtete Städte vollständig.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] beschreibt, dass Insekten Lampen bis zur Erschöpfung umkreisen und dann als Bestäuber ausfallen.',
        explanationAr:
          'تذكر الفقرة [2] أن الحشرات تنجذب للمصابيح حتى الإرهاق مما يقلل دورها في تلقيح النباتات.',
      },
      {
        number: 7,
        question: 'Wie beeinflusst nächtliches Licht mit hohem Blauanteil den Menschen?',
        options: {
          a: 'Es bremst die Bildung des Schlafhormons Melatonin.',
          b: 'Es sorgt für tieferen und längeren Schlaf.',
          c: 'Es verbessert die Sehkraft bei Dunkelheit.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] erklärt, dass besonders der blaue Lichtanteil die Melatonin-Ausschüttung hemmt.',
        explanationAr:
          'توضح الفقرة [3] أن الضوء ذو الطيف الأزرق يثبط إفراز هرمون النوم الميلاتونين.',
      },
      {
        number: 8,
        question: 'Was empfehlen Lichtplaner für sichere und umweltschonende Straßen?',
        options: {
          a: 'Alle Laternen ab 21 Uhr komplett abzuschalten.',
          b: 'Nach unten gerichtete, warmweiße Lampen und Bewegungsmelder einzusetzen.',
          c: 'Möglichst helle Rundumstrahler an jeder Hausfassade anzubringen.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] empfiehlt nach unten abgeschirmte, warmweiße Leuchten sowie Bewegungsmelder in Nebenstraßen.',
        explanationAr:
          'ينصح مخططو الإضاءة في الفقرة [4] بمصابيح دافئة موجهة للأسفل وحساسات حركة في الشوارع الجانبية.',
      },
      {
        number: 9,
        question: 'Welchen Effekt haben kommunale Lichtleitlinien laut Absatz [5]?',
        options: {
          a: 'Die Gemeinden sparen Stromkosten, ohne dass sich Bürger unsicherer fühlen.',
          b: 'Die Kriminalität steigt wegen der abgeschalteten Denkmäler an.',
          c: 'Die Wartungskosten der Straßenbeleuchtung verdoppeln sich.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] hebt sinkende Energieausgaben bei gleichbleibendem Sicherheitsgefühl hervor.',
        explanationAr:
          'تؤكد الفقرة [5] انخفاض نفقات الطاقة مع الحفاظ على شعور المواطنين بالأمان.',
      },
      {
        number: 10,
        question: 'Was ist die zentrale Botschaft des Artikels?',
        options: {
          a: 'Städte brauchen gar keine nächtliche Beleuchtung mehr.',
          b: 'Klug geplante, maßvolle Beleuchtung schützt Natur, Gesundheit und kommunale Budgets.',
          c: 'Nur ländliche Regionen sind von Lichtverschmutzung betroffen.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Der Artikel plädiert für gezielte, maßvolle Beleuchtung statt übermäßiger Aufhellung.',
        explanationAr:
          'يدعو المقال إلى إضاءة مدروسة ومعتدلة تحمي الطبيعة وصحة الإنسان والميزانيات العامة.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l2-set12',
    part: 'lesen-2',
    setNumber: 12,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 12 · Ehrenamt im Wandel',
    titleAr: 'المجموعة 12 · تطور العمل التطوعي',
    themeTag: 'Gesellschaft & Engagement',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Helfen auf neue Art: Warum sich das freiwillige Engagement wandelt',
    articleSubtitle:
      'Klassische Vereinsvorstände suchen händeringend Nachfolger, gleichzeitig engagieren sich Millionen Menschen in flexiblen Projekten.',
    paragraphs: [
      'In vielen Sport-, Musik- und Kulturvereinen zeigt sich bei der jährlichen Mitgliederversammlung das gleiche Bild: Sobald ein neuer Vorsitzender oder Kassenwart gewählt werden soll, blicken die meisten Anwesenden betreten auf den Tisch. Langfristige Ämter mit festen Sitzungsterminen schrecken viele Berufstätige ab.',
      'Dennoch wäre es falsch zu behaupten, die Hilfsbereitschaft in der Gesellschaft nehme ab. Umfragen belegen, dass rund ein Drittel der Bevölkerung regelmäßig ehrenamtlich aktiv ist – allerdings häufiger außerhalb starrer Vereinsstrukturen.',
      'Besonders beliebt sind zeitlich überschaubare Projekte mit konkretem Ziel: etwa eine gemeinsame Aufräumaktion im Stadtpark, Hausaufgabenhilfe für ein Schulhalbjahr oder die Organisation eines Nachbarschaftsfests. Wer beruflich stark eingespannt ist oder öfter umzieht, kann sich so verlässlich einbringen, ohne sich auf Jahre zu binden.',
      'Digitale Plattformen erleichtern diese neue Form des Engagements erheblich. Über lokale Freiwilligenbörsen lassen sich Einsatzzeiten, Fähigkeiten und Bedarf unkompliziert abgleichen. So findet ein Grafikdesigner problemlos eine Initiative, die für ein Wochenende Hilfe bei einem Flyer benötigt.',
      'Erfolgreiche Traditionsvereine haben diesen Wandel erkannt und teilen große Vorstandsaufgaben heute in kleinere Teams auf. Wenn Verantwortung auf mehreren Schultern ruht und digitale Tools die Verwaltung verschlanken, wächst auch bei jüngeren Mitgliedern wieder die Bereitschaft zur Mitarbeit.',
    ],
    questions: [
      {
        number: 6,
        question: 'Welches Problem erleben viele klassische Vereine bei Mitgliederversammlungen?',
        options: {
          a: 'Es gibt zu wenige interessierte Sportler und Musiker.',
          b: 'Nur wenige Mitglieder möchten langfristige Vorstandsämter übernehmen.',
          c: 'Die Vereinsbeiträge decken die Raummiete nicht mehr.',
        },
        solution: 'b',
        evidenceParagraph: 1,
        explanationDe:
          'Absatz [1] schildert die Zurückhaltung bei der Übernahme langfristiger Ämter wie Vorsitz oder Kassenwart.',
        explanationAr:
          'توضح الفقرة [1] صعوبة إيجاد متطوعين لتولي المناصب الإدارية طويلة الأمد داخل الجمعيات.',
      },
      {
        number: 7,
        question: 'Welche Aussage entspricht den Umfrageergebnissen in Absatz [2]?',
        options: {
          a: 'Die Hilfsbereitschaft ist insgesamt stabil, verlagert sich aber in flexiblere Formen.',
          b: 'Immer weniger Menschen interessieren sich überhaupt für freiwillige Hilfe.',
          c: 'Nur Rentner engagieren sich heute noch ehrenamtlich.',
        },
        solution: 'a',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] betont, dass rund ein Drittel aktiv bleibt, jedoch oft außerhalb starrer Vereinsstrukturen.',
        explanationAr:
          'تذكر الفقرة [2] أن نحو ثلث السكان لا يزالون يتطوعون بانتظام ولكن في أشكال أكثر مرونة.',
      },
      {
        number: 8,
        question: 'Warum bevorzugen viele Menschen projektbezogenes Engagement?',
        options: {
          a: 'Weil es dafür eine steuerfreie Bezahlung gibt.',
          b: 'Weil es zeitlich begrenzt ist und gut zu Beruf und Mobilität passt.',
          c: 'Weil dabei keine Zusammenarbeit mit anderen nötig ist.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] erklärt, dass überschaubare Projekte ohne jahrelange Bindung besser zum Berufsalltag passen.',
        explanationAr:
          'تشير الفقرة [3] إلى أن المشاريع المحدودة زمنياً تتناسب بشكل أفضل مع ضغط العمل والتنقل.',
      },
      {
        number: 9,
        question: 'Welche Rolle spielen digitale Freiwilligenbörsen?',
        options: {
          a: 'Sie vermitteln gezielt passende Fähigkeiten und zeitlich flexible Einsätze.',
          b: 'Sie ersetzen den persönlichen Kontakt bei Stadtteilfesten.',
          c: 'Sie verwalten ausschließlich Geldspenden für Vereine.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] beschreibt den gezielten Abgleich von Fähigkeiten, Bedarf und verfügbaren Zeiten über Plattformen.',
        explanationAr:
          'توضح الفقرة [4] أن المنصات الرقمية تسهل الربط بين مهارات المتطوعين واحتياجات المبادرات.',
      },
      {
        number: 10,
        question: 'Wie gelingt es Traditionsvereinen, wieder jüngere Helfer für Verantwortung zu gewinnen?',
        options: {
          a: 'Indem sie Vorstandsaufgaben auf Teams verteilen und Verwaltung digital vereinfachen.',
          b: 'Indem sie die Mitgliedschaft verpflichtend an ein Amt knüpfen.',
          c: 'Indem sie alle Veranstaltungen auf einmal pro Jahr reduzieren.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] nennt geteilte Verantwortung in kleineren Teams und schlanke digitale Verwaltung.',
        explanationAr:
          'تذكر الفقرة [5] توزيع مهام مجلس الإدارة على فرق أصغر وتبسيط الإدارة بالأدوات الرقمية.',
      },
    ],
  },
];
