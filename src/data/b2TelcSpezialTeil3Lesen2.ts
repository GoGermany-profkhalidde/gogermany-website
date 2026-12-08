import type { B2TelcSpezialLesen2Set } from '../types/b2TelcSpezial';

const LESEN2_INSTRUCTION_DE =
  'Lesen Sie den folgenden Text aufmerksam. Entscheiden Sie danach bei den Aufgaben 6–10, welche Lösung (a, b oder c) dem Text entspricht.';
const LESEN2_INSTRUCTION_AR =
  'اقرأ النص التالي بتمعن، ثم قرر في الأسئلة 6–10 أي إجابة (a أو b أو c) تطابق محتوى النص.';

export const B2_TELC_SPEZIAL_TEIL3_LESEN2_SETS: B2TelcSpezialLesen2Set[] = [
  {
    id: 'b2sp-t3-l2-set13',
    part: 'lesen-2',
    setNumber: 13,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 13 · Bürgerforschung im Aufwind',
    titleAr: 'المجموعة 13 · صعود علم المواطن والمشاركة البحثية',
    themeTag: 'Wissenschaft & Gesellschaft',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Forschen ohne Doktortitel: Wie Bürgerinnen und Bürger die Wissenschaft bereichern',
    articleSubtitle:
      'Ob Insektenzählung oder historische Tagebücher – immer mehr Forschungsinstitute setzen auf die Mitarbeit engagierter Laien.',
    paragraphs: [
      'Lange Zeit schien wissenschaftliche Forschung ausschließlich in verschlossenen Laboren und Universitätsbibliotheken stattzufinden. Heute öffnen zahlreiche Institute ihre Projekte bewusst für interessierte Bürgerinnen und Bürger, die in ihrer Freizeit Beobachtungen melden oder alte Dokumente entziffern.',
      'Ein bekanntes Beispiel sind bundesweite Naturbeobachtungen per Smartphone-App. Wenn tausende Menschen im Frühling fotografieren, wann bestimmte Wildpflanzen blühen oder welche Vogelarten im Park landen, entsteht ein feinmaschiges Datennetz über das gesamte Land hinweg. Ein einzelnes Forscherteam könnte solche Datenmengen weder personell noch finanziell allein erheben.',
      'Kritiker fragten anfangs skeptisch, ob die Angaben von Laien überhaupt den strengen Qualitätsmaßstäben der Wissenschaft genügen. Inzwischen begegnen Projektleiter dieser Sorge mit klaren Leitfäden, kurzen Online-Schulungen und mehrstufigen Prüfverfahren: Ungewöhnliche Meldungen werden stets zusätzlich von Fachleuten kontrolliert, bevor sie in eine Studie einfließen.',
      'Doch der Nutzen geht weit über bloße Datensammlungen hinaus. Viele Teilnehmende berichten, dass sie ihre eigene Umgebung viel aufmerksamer wahrnehmen und ein tieferes Verständnis dafür entwickeln, wie wissenschaftliche Erkenntnisse entstehen – einschließlich der Tatsache, dass Ergebnisse oft Schritt für Schritt überprüft werden müssen.',
      'Forschungsförderer bauen die Programme deshalb gezielt aus und beziehen Freiwillige zunehmend schon bei der Entwicklung neuer Fragestellungen ein. Wer vor Ort lebt, kennt lokale Besonderheiten häufig am besten und liefert Anstöße, die vom Schreibtisch aus leicht übersehen würden.',
    ],
    questions: [
      {
        number: 6,
        question: 'Welchen entscheidenden Vorteil bieten Naturbeobachtungen per App durch Bürger?',
        options: {
          a: 'Sie ersetzen sämtliche Universitätslabore im Land.',
          b: 'Sie liefern flächendeckende Datenmengen, die einzelne Forscherteams allein nicht sammeln könnten.',
          c: 'Sie machen wissenschaftliche Prüfverfahren überflüssig.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] betont, dass ein einzelnes Team solche landesweiten Daten weder personell noch finanziell allein erheben könnte.',
        explanationAr:
          'تؤكد الفقرة [2] أن مشاركة المواطنين توفر بيانات واسعة النطاق لا يستطيع فريق بحثي واحد جمعها بمفرده.',
      },
      {
        number: 7,
        question: 'Wie sichern Projektleiter die wissenschaftliche Qualität der gemeldeten Daten?',
        options: {
          a: 'Durch Leitfäden, Online-Schulungen und fachliche Kontrolle ungewöhnlicher Meldungen.',
          b: 'Indem nur Personen mit abgeschlossenem Naturwissenschaftsstudium teilnehmen dürfen.',
          c: 'Indem die Hälfte der eingereichten Beobachtungen zufällig gelöscht wird.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] nennt klare Leitfäden, Online-Schulungen und zusätzliche Prüfungen durch Fachleute.',
        explanationAr:
          'توضح الفقرة [3] ضمان الجودة عبر إرشادات واضحة ودورات قصيرة ومراجعة الخبراء للبيانات غير المعتادة.',
      },
      {
        number: 8,
        question: 'Was verändert sich laut Absatz [4] häufig bei den freiwilligen Teilnehmenden selbst?',
        options: {
          a: 'Sie wechseln beruflich sofort an eine Universität.',
          b: 'Sie nehmen ihre Umwelt bewusster wahr und verstehen wissenschaftliche Arbeitsweisen besser.',
          c: 'Sie verlieren das Interesse an klassischen Forschungsberichten.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] beschreibt eine aufmerksamere Wahrnehmung der Umgebung und tieferes Verständnis für Forschungsprozesse.',
        explanationAr:
          'تذكر الفقرة [4] أن المشاركين يراقبون بيئتهم بوعي أكبر ويفهمون طرق البحث العلمي بشكل أعمق.',
      },
      {
        number: 9,
        question: 'Welche neue Rolle übernehmen Freiwillige zunehmend laut Absatz [5]?',
        options: {
          a: 'Sie finanzieren die Forschungseinrichtungen aus eigener Tasche.',
          b: 'Sie bringen bereits bei der Entwicklung neuer Forschungsfragen lokale Impulse ein.',
          c: 'Sie prüfen ausschließlich die Buchhaltung der Institute.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] hebt hervor, dass Freiwillige zunehmend schon bei der Entwicklung neuer Fragestellungen einbezogen werden.',
        explanationAr:
          'تشير الفقرة [5] إلى إشراك المتطوعين مبكراً في صياغة الأسئلة البحثية بفضل معرفتهم ببيئتهم المحلية.',
      },
      {
        number: 10,
        question: 'Wie bewertet der Artikel die Entwicklung der Bürgerforschung insgesamt?',
        options: {
          a: 'Als gewinnbringende Partnerschaft zwischen Gesellschaft und Wissenschaft.',
          b: 'Als kurzlebigen Trend ohne nachhaltigen wissenschaftlichen Wert.',
          c: 'Als reine Freizeitbeschäftigung für Kinder und Jugendliche.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe:
          'Der Artikel stellt den beiderseitigen Gewinn für Forschung und Gesellschaft klar in den Mittelpunkt.',
        explanationAr:
          'يُظهر المقال علم المواطن كشراكة مثمرة تعود بالفائدة على المجتمع والبحث العلمي معاً.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l2-set14',
    part: 'lesen-2',
    setNumber: 14,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 14 · Innenstädte im Wandel',
    titleAr: 'المجموعة 14 · تحول مراكز المدن وإحياء المتاجر',
    themeTag: 'Stadt & Wirtschaft',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Mehr als Einkaufen: Wie sich Fußgängerzonen neu erfinden',
    articleSubtitle:
      'Weil der Online-Handel wächst, stehen viele Ladenlokale leer. Erfolgreiche Städte setzen nun auf Kultur, Handwerk und Begegnung.',
    paragraphs: [
      'Über Jahrzehnte folgten deutsche Innenstädte einem vertrauten Muster: Große Kaufhäuser bildeten die Magneten, um die sich Bekleidungsgeschäfte, Schuhläden und Drogerien gruppierten. Wer etwas Neues brauchte, fuhr samstags in die Stadt.',
      'Mit dem rasanten Wachstum des Online-Handels geriet dieses einseitige Modell unter erheblichen Druck. Gerade standardisierte Massenware bestellen viele Kundinnen und Kunden heute bequem am Bildschirm. In zahlreichen Mittelstädten zeigen vernagelte Schaufenster, dass reiner Einzelhandel allein die Zentren nicht mehr trägt.',
      'Stadtplaner sprechen deshalb von der Rückkehr der gemischten Innenstadt. Wo früher vier Etagen voller Textilien standen, ziehen heute eine Stadtbücherei, eine Musikschule, eine Arztpraxis und bezahlbare Wohnungen unter ein Dach ein. Wer tagsüber oder abends dort wohnt, lernt oder arbeitet, belebt Straßen und Cafés ganz natürlich.',
      'Auch für den verbleibenden Handel eröffnen sich neue Chancen, wenn er auf Stärken setzt, die kein Paketdienst bieten kann: persönliche Beratung, Reparaturservice, kleine Werkstätten im Laden oder regionale Spezialitäten zum Probieren. Pop-up-Läden mit flexiblen Kurzzeitmieten erlauben es zudem jungen Gründern, ihre Ideen ohne hohes Risiko zu testen.',
      'Entscheidend bleibt die Aufenthaltsqualität im öffentlichen Raum. Sitzbänke ohne Konsumzwang, schattige Bäume, Trinkbrunnen und kleine Spielangebote sorgen dafür, dass Familien und ältere Menschen wieder gern Zeit im Zentrum verbringen – selbst dann, wenn sie gar nichts einkaufen möchten.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum geriet das klassische Modell vieler Innenstädte unter Druck?',
        options: {
          a: 'Weil die Menschen samstags nicht mehr arbeiten dürfen.',
          b: 'Weil standardisierte Waren immer häufiger online bestellt werden.',
          c: 'Weil große Kaufhäuser gesetzlich verboten wurden.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] nennt das Wachstum des Online-Handels bei standardisierter Massenware als Ursache.',
        explanationAr:
          'توضح الفقرة [2] أن التوسع السريع في التسوق عبر الإنترنت ضغط على نموذج التسوق التقليدي.',
      },
      {
        number: 7,
        question: 'Was verstehen Stadtplaner laut Absatz [3] unter der „gemischten Innenstadt“?',
        options: {
          a: 'Eine Kombination aus Wohnen, Bildung, Kultur, Gesundheit und Handel im Zentrum.',
          b: 'Die ausschließliche Ansiedlung großer Logistikzentren in Fußgängerzonen.',
          c: 'Die Trennung von Wohnvierteln und Einkaufsstraßen durch Autobahnen.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] nennt Bücherei, Musikschule, Arztpraxen und Wohnungen direkt in ehemaligen Kaufhäusern.',
        explanationAr:
          'تذكر الفقرة [3] دمج السكن والمكتبات ومدارس الموسيقى والعيادات في قلب المدينة.',
      },
      {
        number: 8,
        question: 'Wie können stationäre Geschäfte gegenüber dem Online-Handel punkten?',
        options: {
          a: 'Durch höhere Preise bei identischen Standardprodukten.',
          b: 'Durch persönliche Beratung, Reparaturen, Werkstatt-Angebote und Probieren vor Ort.',
          c: 'Indem sie ausschließlich nachts öffnen.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] nennt Beratung, Reparaturservice, Werkstätten und regionale Spezialitäten zum Probieren.',
        explanationAr:
          'تشير الفقرة [4] إلى الاستشارة الشخصية وخدمات الإصلاح وتجربة المنتجات المحلية.',
      },
      {
        number: 9,
        question: 'Welchen Vorteil bieten Pop-up-Läden für junge Gründer?',
        options: {
          a: 'Sie dürfen dort dauerhaft mietfrei wohnen.',
          b: 'Sie können Geschäftsideen mit flexibler Kurzzeitmiete risikoarm ausprobieren.',
          c: 'Sie erhalten automatisch staatliche Kredite.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] erklärt, dass Kurzzeitmieten jungen Gründern risikofreie Tests ermöglichen.',
        explanationAr:
          'توضح الفقرة [4] أن المتاجر المؤقتة تتيح لرواد الأعمال تجربة أفكارهم دون مخاطرة مالية كبيرة.',
      },
      {
        number: 10,
        question: 'Was ist laut Absatz [5] wichtig, damit Menschen wieder gern ins Zentrum kommen?',
        options: {
          a: 'Möglichst viele Parkplätze direkt auf dem Marktplatz.',
          b: 'Einladende öffentliche Plätze mit Schatten, Bänken ohne Konsumzwang und Spielangeboten.',
          c: 'Die Schließung aller Cafés und Restaurants am Wochenende.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] hebt Bänke ohne Konsumzwang, Bäume, Trinkbrunnen und Spielangebote hervor.',
        explanationAr:
          'تؤكد الفقرة [5] أهمية المقاعد المجانية والأشجار والفضاءات المريحة للعائلات وكبار السن.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l2-set15',
    part: 'lesen-2',
    setNumber: 15,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 15 · Schichtarbeit & innere Uhr',
    titleAr: 'المجموعة 15 · العمل بالمناوبات والساعة البيولوجية',
    themeTag: 'Gesundheit & Arbeit',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Gegen den eigenen Takt: Was die Chronobiologie bei Schichtdienst rät',
    articleSubtitle:
      'Krankenhäuser, Bahnen und Fabriken laufen rund um die Uhr. Moderne Schichtpläne können die Belastung für den Körper jedoch spürbar abmildern.',
    paragraphs: [
      'Wenn die meisten Menschen abends das Licht löschen, beginnt für Millionen Beschäftigte in Kliniken, bei der Polizei, im Nahverkehr oder in der Logistik erst die Arbeit. Ohne Schichtdienst stünde das öffentliche Leben über Nacht still.',
      'Biologisch gesehen bleibt der Mensch jedoch ein tagaktives Wesen. Unsere innere Uhr steuert Körpertemperatur, Verdauung und Hormonausschüttung im festen Rhythmus von Tageslicht und Dunkelheit. Wer regelmäßig gegen diesen Takt arbeitet, klagt häufiger über Schlafstörungen, Magenprobleme und anhaltende Müdigkeit.',
      'Arbeitswissenschaftler haben inzwischen klare Empfehlungen für gesundheitsverträglichere Dienstpläne entwickelt. Entscheidend ist die sogenannte Vorwärtsrotation: Statt von der Nacht- direkt in die Frühschicht zu wechseln, sollte der Plan stets im Uhrzeigersinn von früh über spät nach nacht verlaufen. Dem Körper fällt es deutlich leichter, später ins Bett zu gehen als immer früher aufzustehen.',
      'Ebenso hilfreich sind kurze Blöcke von höchstens zwei bis drei Nachtschichten hintereinander statt ganzer Nachtwochen. Danach braucht der Organismus mindestens zwei vollständig freie Tage, um das Schlafdefizit auszugleichen und soziale Kontakte zu Familie und Freunden zu pflegen.',
      'Erste Kliniken und Industriebetriebe berücksichtigen darüber hinaus individuelle Chronotypen: Ausgeprägte Frühaufsteher übernehmen lieber die morgendlichen Dienste, während ausgesprochene Abendmenschen Spät- und Nachtschichten spürbar besser verkraften. Wo Betriebe diese Erkenntnisse umsetzen, sinken sowohl Fehlerquoten als auch krankheitsbedingte Ausfälle.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum belastet regelmäßige Nachtarbeit den menschlichen Körper?',
        options: {
          a: 'Weil der Mensch biologisch auf einen festen Tag-Nacht-Rhythmus eingestellt ist.',
          b: 'Weil nachts in Krankenhäusern keine Pausen erlaubt sind.',
          c: 'Weil der Körper nachts keinerlei Hormone produziert.',
        },
        solution: 'a',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] erklärt, dass der Mensch tagaktiv ist und die innere Uhr Körperfunktionen nach Licht und Dunkelheit steuert.',
        explanationAr:
          'توضح الفقرة [2] أن الإنسان كائن نهاري بيولوجياً وأن العمل عكس الساعة الداخلية يسبب إرهاقاً واضطرابات.',
      },
      {
        number: 7,
        question: 'Was bedeutet „Vorwärtsrotation“ bei der Schichtplanung?',
        options: {
          a: 'Der Wechsel erfolgt in der Reihenfolge Frühschicht → Spätschicht → Nachtschicht.',
          b: 'Mitarbeitende arbeiten dauerhaft nur noch in der Nachtschicht.',
          c: 'Die Arbeitszeit wird jede Woche um zwei Stunden verlängert.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] definiert Vorwärtsrotation als Wechsel im Uhrzeigersinn von früh über spät nach nacht.',
        explanationAr:
          'تعرف الفقرة [3] التناوب الأمامي بالانتقال من المناوبة الصباحية إلى المسائية ثم الليلية.',
      },
      {
        number: 8,
        question: 'Welche Länge für Nachtschicht-Blöcke empfehlen Arbeitswissenschaftler?',
        options: {
          a: 'Mindestens sieben Nächte am Stück zur Gewöhnung.',
          b: 'Höchstens zwei bis drei Nachtschichten hintereinander mit anschließender Erholung.',
          c: 'Einen kompletten Monat Nachtdienst gefolgt von einer Woche Urlaub.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] empfiehlt kurze Blöcke von maximal zwei bis drei Nächten und mindestens zwei freien Tagen danach.',
        explanationAr:
          'توصي الفقرة [4] بألا تزيد المناوبات الليلية المتتالية عن ليلتين أو ثلاث تليها يومان للراحة.',
      },
      {
        number: 9,
        question: 'Wie nutzen fortschrittliche Betriebe das Wissen über Chronotypen?',
        options: {
          a: 'Sie teilen Frühaufsteher bevorzugt für Morgendienste und Abendmenschen für spätere Schichten ein.',
          b: 'Sie stellen ausschließlich Abendmenschen für alle Abteilungen ein.',
          c: 'Sie verzichten vollständig auf feste Dienstpläne.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] schildert die angepasste Einteilung von Frühaufstehern und Abendmenschen.',
        explanationAr:
          'تذكر الفقرة [5] توزيع المناوبات الصباحية على محبي الاستيقاظ المبكر والمسائية والليلية على الأشخاص المسائيين.',
      },
      {
        number: 10,
        question: 'Welche positiven Folgen zeigen sich in Betrieben mit modernen Schichtmodellen?',
        options: {
          a: 'Es treten weniger Fehler und weniger Krankmeldungen auf.',
          b: 'Die Betriebe können komplett auf Nachtarbeit verzichten.',
          c: 'Die Löhne steigen automatisch um das Doppelte.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] nennt sinkende Fehlerquoten und geringere krankheitsbedingte Ausfälle.',
        explanationAr:
          'تؤكد الفقرة [5] انخفاض معدلات الأخطاء والغيابات المرضية عند تطبيق هذه التوصيات.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l2-set16',
    part: 'lesen-2',
    setNumber: 16,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 16 · Wälder im Klimawandel',
    titleAr: 'المجموعة 16 · الغابات في ظل التغير المناخي',
    themeTag: 'Natur & Klima',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Vom Fichtenforst zum Mischwald: Wie Förster die Wälder der Zukunft pflegen',
    articleSubtitle:
      'Dürrejahre und Käfer haben große Nadelholzflächen geschädigt. Nun entsteht vielerorts ein widerstandsfähigerer Wald aus vielen Baumarten.',
    paragraphs: [
      'Wer in den vergangenen Jahren durch den Harz, das Sauerland oder Teile Thüringens wanderte, sah vielerorts graue Baumstämme und kahle Hänge. Nach mehreren ungewöhnlich trockenen Sommern konnten sich geschwächte Fichten kaum noch gegen den Borkenkäfer wehren.',
      'Dass die Schäden so groß ausfielen, hat auch historische Gründe. Nach dem Zweiten Weltkrieg pflanzte man vielerorts schnell wachsende Fichten in reinen Monokulturen an, um den gewaltigen Bedarf an Bau- und Brennholz rasch zu decken. Weil Fichten flache Wurzeln bilden, geraten sie bei langen Hitzeperioden jedoch schnell in Wassernot.',
      'Forstfachleute setzen heute konsequent auf Vielfalt statt auf eine einzige Baumart. Auf den kahlen Flächen entstehen artenreiche Mischwälder aus Eichen, Buchen, Ahorn, Linden und klimaresistenten Tannen. Schadet ein Sturm oder ein Schädling einer Art, bleiben die benachbarten Bäume unversehrt und halten den Boden schattig und feucht.',
      'Überraschend für viele Laien ist, dass Förster nicht jede Fläche komplett neu bepflanzen. Wo genügend gesunde Samenbäume in der Nähe stehen, übernimmt oft die Natur selbst einen Großteil der Arbeit: Wind und Vögel tragen Samen heran, und junge Bäumchen wachsen genau dort auf, wo die Bodenbedingungen am besten passen.',
      'Bis aus den kniehohen Setzlingen wieder ein stattlicher Wald wird, vergehen allerdings Jahrzehnte. Förster denken daher zwingend in Generationen – ihre heutigen Entscheidungen bestimmen, wie gut unsere Wälder im Jahr 2080 Wasser speichern, Holz liefern und Erholung bieten können.',
    ],
    questions: [
      {
        number: 6,
        question: 'Warum litten reine Fichtenwälder besonders stark unter den trockenen Sommern?',
        options: {
          a: 'Weil Fichten flache Wurzeln haben und geschwächt dem Borkenkäfer kaum standhalten.',
          b: 'Weil Fichten ausschließlich in tropischen Klimazonen wachsen.',
          c: 'Weil Fichten im Sommer keine Nadeln tragen.',
        },
        solution: 'a',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [1] und [2] nennen flache Wurzeln, Wassernot und die Anfälligkeit geschwächter Fichten für den Borkenkäfer.',
        explanationAr:
          'تشرح الفقرتان [1] و[2] أن جذور التنوب السطحية تجعله ضعيفاً أمام الجفاف وخنفساء اللحاء.',
      },
      {
        number: 7,
        question: 'Weshalb wurden nach dem Zweiten Weltkrieg so viele Fichten-Monokulturen angelegt?',
        options: {
          a: 'Weil andere Baumarten damals in Europa ausgestorben waren.',
          b: 'Weil schnell wachsende Fichten den hohen Bedarf an Bau- und Brennholz decken sollten.',
          c: 'Weil Fichten besonders viel Schatten für Wanderwege spenden.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] begründet die Pflanzung mit dem raschen Wachstum und dem großen Holzbedarf der Nachkriegszeit.',
        explanationAr:
          'تذكر الفقرة [2] أن زراعة التنوب السريع النمو كانت لتلبية الطلب الكبير على خشب البناء والتدفئة بعد الحرب.',
      },
      {
        number: 8,
        question: 'Welchen Vorteil bietet ein artenreicher Mischwald bei Stürmen oder Schädlingen?',
        options: {
          a: 'Wenn eine Baumart betroffen ist, schützen die anderen Arten den Waldboden weiter.',
          b: 'Stürme treten in Mischwäldern grundsätzlich nicht mehr auf.',
          c: 'Alle Baumarten im Mischwald wachsen innerhalb von drei Jahren aus.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] erklärt, dass benachbarte Baumarten unversehrt bleiben und Boden schattig und feucht halten.',
        explanationAr:
          'توضح الفقرة [3] أن بقاء الأنواع المجاورة سليمة يحافظ على ظل التربة ورطوبتها.',
      },
      {
        number: 9,
        question: 'Warum bepflanzen Förster laut Absatz [4] manche kahlen Flächen nicht künstlich?',
        options: {
          a: 'Weil dafür keine geeigneten Werkzeuge existieren.',
          b: 'Weil Wind und Vögel oft selbst Samen gesunder Nachbarbäume verbreiten.',
          c: 'Weil kahlen Flächen zu Parkplätzen umgebaut werden sollen.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] beschreibt die natürliche Verjüngung durch Wind, Vögel und gesunde Samenbäume.',
        explanationAr:
          'تذكر الفقرة [4] أن الرياح والطيور تنشر البذور طبيعياً حيث تناسب ظروف التربة نمو الأشجار الجديدة.',
      },
      {
        number: 10,
        question: 'Worauf weist der letzte Absatz hin?',
        options: {
          a: 'Der Waldumbau ist ein langfristiger Prozess, der über Generationen hinweg wirkt.',
          b: 'In fünf Jahren werden alle geschädigten Wälder vollständig ausgewachsen sein.',
          c: 'Wälder spielen künftig für den Wasserhaushalt keine Rolle mehr.',
        },
        solution: 'a',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] betont den Zeithorizont von Jahrzehnten und Generationen bis ins Jahr 2080.',
        explanationAr:
          'تؤكد الفقرة [5] أن تجديد الغابات يحتاج عقوداً وأن قرارات اليوم تحدد مستقبل الأجيال القادمة.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l2-set17',
    part: 'lesen-2',
    setNumber: 17,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 17 · Mehrsprachig aufwachsen',
    titleAr: 'المجموعة 17 · النشأة متعددة اللغات في الأسرة',
    themeTag: 'Familie & Sprache',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Zwei Sprachen, doppelter Schatz: Was die Forschung über mehrsprachige Kinder weiß',
    articleSubtitle:
      'Warum Eltern ihre Familiensprache selbstbewusst weitergeben sollten und wie Kinder beide Sprachen spielerisch meistern.',
    paragraphs: [
      'In vielen Familien treffen heute ganz selbstverständlich mehrere Sprachen aufeinander: Zu Hause wird Arabisch, Türkisch, Spanisch oder Polnisch gesprochen, während in der Kita und in der Grundschule Deutsch den Alltag prägt. Manche Eltern sorgen sich dennoch, zwei Sprachen könnten ihr Kind überfordern.',
      'Die moderne Sprachwissenschaft räumt mit diesem alten Vorurteil gründlich auf. Das kindliche Gehirn ist von Geburt an hervorragend darauf vorbereitet, zwei oder sogar drei Sprachsysteme parallel aufzubauen. Wenn Kleinkinder anfangs gelegentlich Wörter aus beiden Sprachen in einem Satz mischen, ist das kein Zeichen von Verwirrung, sondern eine clevere Übergangsstrategie.',
      'Besonders wichtig für einen erfolgreichen Spracherwerb ist die Qualität des sprachlichen Vorbilds. Fachleute raten Eltern ausdrücklich dazu, mit ihrem Kind in derjenigen Sprache zu sprechen, in der sie selbst am sichersten Gefühle ausdrücken, Geschichten erzählen und Witze machen können. Eine starke Basis in der Erstsprache erleichtert später nachweislich auch das Erlernen der deutschen Bildungssprache.',
      'Damit Kinder den Wert ihrer Herkunftssprache spüren, braucht es neben der Familie auch Anerkennung im Umfeld. Kitas und Schulen, die mehrsprachige Bilderbücher auslegen und unterschiedliche Familiensprachen wertschätzend einbeziehen, stärken das Selbstbewusstsein der Kinder erheblich.',
      'Im späteren Berufsleben erweist sich gelebte Mehrsprachigkeit ohnehin als Trumpf: Wer sich sicher zwischen verschiedenen Sprachen und kulturellen Blickwinkeln bewegt, übernimmt in internationalen Teams, im Gesundheitswesen oder im Handel oft wichtige Brückenfunktionen.',
    ],
    questions: [
      {
        number: 6,
        question: 'Wie bewertet die Sprachwissenschaft das gelegentliche Mischen zweier Sprachen bei Kleinkindern?',
        options: {
          a: 'Als deutliches Zeichen für eine dauerhafte Überforderung.',
          b: 'Als normale und clevere Übergangsphase im Spracherwerb.',
          c: 'Als Grund, sofort eine Sprache komplett wegzulassen.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] bezeichnet das Mischen von Wörtern als clevere Übergangsstrategie, nicht als Verwirrung.',
        explanationAr:
          'تصف الفقرة [2] خلط الكلمات لدى الأطفال الصغار بأنه استراتيجية انتقالية ذكية وليس علامة ارتباك.',
      },
      {
        number: 7,
        question: 'Welche Sprache sollten Eltern laut Absatz [3] zu Hause mit ihren Kindern sprechen?',
        options: {
          a: 'Die Sprache, die sie selbst am sichersten und lebendigsten beherrschen.',
          b: 'Ausschließlich die Sprache der Grundschule, auch wenn sie diese kaum sprechen.',
          c: 'Jede Woche eine andere Sprache nach einem strengen Plan.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] rät zur eigenen stärksten Sprache für Gefühle, Geschichten und lebendige Kommunikation.',
        explanationAr:
          'ينصح الخبراء في الفقرة [3] بأن يتحدث الأهل مع أطفالهم باللغة التي يتقنونها ويعبرون بها بطلاقة.',
      },
      {
        number: 8,
        question: 'Wie wirkt sich eine gut entwickelte Familiensprache auf das Deutschlernen aus?',
        options: {
          a: 'Sie verlangsamt den Einstieg in die deutsche Grammatik dauerhaft.',
          b: 'Sie bildet eine stabile Grundlage, die das Erlernen des Deutschen erleichtert.',
          c: 'Sie hat keinerlei Verbindung zu weiteren Sprachen.',
        },
        solution: 'b',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] betont, dass eine starke Basis in der Erstsprache das Erlernen der deutschen Bildungssprache erleichtert.',
        explanationAr:
          'تؤكد الفقرة [3] أن الأساس القوي في اللغة الأم يسهل لاحقاً تعلم اللغة الألمانية الأكاديمية.',
      },
      {
        number: 9,
        question: 'Wie können Kitas und Schulen mehrsprachige Kinder unterstützen?',
        options: {
          a: 'Indem sie Familiensprachen wertschätzen und mehrsprachige Bücher einbeziehen.',
          b: 'Indem sie mehrsprachige Kinder getrennt von anderen unterrichten.',
          c: 'Indem sie auf Vorlesen ganz verzichten.',
        },
        solution: 'a',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] nennt mehrsprachige Bilderbücher und wertschätzende Einbeziehung von Familiensprachen.',
        explanationAr:
          'تذكر الفقرة [4] توفير كتب مصورة متعددة اللغات وتقدير لغات الأسر لتعزيز ثقة الأطفال.',
      },
      {
        number: 10,
        question: 'Welchen Vorteil bringt Mehrsprachigkeit laut Absatz [5] im späteren Beruf?',
        options: {
          a: 'Sie ist nur für Übersetzungsbüros interessant.',
          b: 'Sie befähigt zu wichtigen Brückenfunktionen in vielen Branchen und internationalen Teams.',
          c: 'Sie ersetzt jede fachliche Berufsausbildung.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] nennt Brückenfunktionen in internationalen Teams, im Gesundheitswesen und im Handel.',
        explanationAr:
          'توضح الفقرة [5] أن إتقان عدة لغات يمنح دوراً مهماً كجسر تواصل في الفرق الدولية والصحة والتجارة.',
      },
    ],
  },
  {
    id: 'b2sp-t3-l2-set18',
    part: 'lesen-2',
    setNumber: 18,
    collectionLabel: 'B2 telc Spezial – Teil 3',
    titleDe: 'Set 18 · Carsharing auf dem Land',
    titleAr: 'المجموعة 18 · مشاركة السيارات في المناطق الريفية',
    themeTag: 'Mobilität & Landleben',
    durationMinutes: 18,
    maxPoints: 25,
    instructionDe: LESEN2_INSTRUCTION_DE,
    instructionAr: LESEN2_INSTRUCTION_AR,
    articleTitle: 'Ein Auto für zehn Haushalte: Warum Dorf-Carsharing immer besser funktioniert',
    articleSubtitle:
      'Gemeinsam genutzte Elektroautos sparen im ländlichen Raum hohe Fixkosten – vorausgesetzt, Buchung und Standort sind durchdacht.',
    paragraphs: [
      'Während in Großstädten an jeder zweiten Straßenecke Mietwagen per App bereitstehen, schien Carsharing auf dem Land lange kaum vorstellbar. Da Busse abends selten fahren, hielten die meisten Familien außerhalb der Metropolen bislang wie selbstverständlich zwei eigene Fahrzeuge vor der Tür.',
      'Steigende Kosten für Versicherung, Wartung und Kraftstoff bringen jedoch immer mehr Haushalte zum Nachrechnen. Besonders der Zweitwagen steht statistisch oft mehr als dreiundzwanzig Stunden am Tag ungenutzt in der Einfahrt – verursacht aber Jahr für Jahr mehrere tausend Euro Fixkosten.',
      'In zahlreichen Dörfern in Süd- und Westdeutschland entstehen deshalb bürgerschaftliche Carsharing-Vereine oder kommunale Kooperationen. Ein bis zwei moderne Elektroautos stehen zentral am Rathausplatz oder Bahnhof an einer eigenen Ladesäule. Mitglieder reservieren das Fahrzeug per App oder telefonisch für den Großeinkauf, den Arztbesuch oder den Wochenendausflug.',
      'Ein cleverer Baustein vieler erfolgreicher Projekte ist die Zusammenarbeit mit der Gemeindeverwaltung oder örtlichen Pflegediensten: Werktags vormittags nutzen Mitarbeitende das Fahrzeug für Dienstfahrten, während abends und am Wochenende die Dorfbewohner günstig darauf zugreifen. So wird das Auto wirtschaftlich ausgelastet.',
      'Voraussetzung für dauerhaften Erfolg ist vor allem Verlässlichkeit: Wenn Mitglieder ein Fahrzeug für wichtige Termine problemlos eine Woche im Voraus buchen können und das Auto stets geladen sowie sauber bereitsteht, verzichten immer mehr Haushalte dauerhaft auf einen teuren Zweitwagen.',
    ],
    questions: [
      {
        number: 6,
        question: 'Was veranlasst laut Absatz [2] viele Familien auf dem Land zum Umdenken beim Zweitwagen?',
        options: {
          a: 'Ein gesetzliches Verbot von Privatfahrzeugen in Dörfern.',
          b: 'Die hohen laufenden Kosten bei gleichzeitig sehr geringer täglicher Nutzung.',
          c: 'Der vollständige Ausbau von U-Bahn-Linien in ländlichen Gemeinden.',
        },
        solution: 'b',
        evidenceParagraph: 2,
        explanationDe:
          'Absatz [2] verweist auf steigende Fixkosten bei einem Zweitwagen, der meist über 23 Stunden täglich steht.',
        explanationAr:
          'تذكر الفقرة [2] ارتفاع التكاليف الثابتة للسيارة الثانية رغم توقفها أكثر من 23 ساعة يومياً.',
      },
      {
        number: 7,
        question: 'Wo werden die gemeinschaftlichen Elektroautos in den Dörfern häufig abgestellt?',
        options: {
          a: 'Zentral am Rathausplatz oder Bahnhof an einer eigenen Ladesäule.',
          b: 'Wechselnd in den privaten Garagen einzelner Mitglieder.',
          c: 'Nur außerhalb des Ortes an Autobahnraststätten.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] nennt zentrale Standorte am Rathausplatz oder Bahnhof mit eigener Ladesäule.',
        explanationAr:
          'توضح الفقرة [3] وقوف السيارات الكهربائية في مواقع مركزية مثل ساحة البلدية أو المحطة مع نقطة شحن.',
      },
      {
        number: 8,
        question: 'Wie sichern viele Projekte die wirtschaftliche Auslastung der Fahrzeuge?',
        options: {
          a: 'Durch hohe Strafgebühren bei jeder Buchung.',
          b: 'Durch gemeinsame Nutzung mit Gemeindeverwaltung oder Pflegediensten tagsüber und Bürgern abends.',
          c: 'Indem jedes Dorf mindestens zwanzig Fahrzeuge anschafft.',
        },
        solution: 'b',
        evidenceParagraph: 4,
        explanationDe:
          'Absatz [4] beschreibt die doppelte Nutzung werktags durch Verwaltung/Pflegedienste und abends/am Wochenende durch Bürger.',
        explanationAr:
          'توضح الفقرة [4] التعاون مع البلدية أو خدمات الرعاية نهاراً وإتاحة السيارة للسكان مساءً وفي العطلات.',
      },
      {
        number: 9,
        question: 'Wie können ältere Dorfbewohner ohne Smartphone das Angebot häufig nutzen?',
        options: {
          a: 'Sie können das Fahrzeug auch telefonisch reservieren.',
          b: 'Sie sind von der Nutzung ausgeschlossen.',
          c: 'Sie müssen jede Fahrt schriftlich beim Landratsamt beantragen.',
        },
        solution: 'a',
        evidenceParagraph: 3,
        explanationDe:
          'Absatz [3] erwähnt ausdrücklich die Reservierung per App oder telefonisch.',
        explanationAr:
          'تذكر الفقرة [3] إمكانية حجز السيارة عبر التطبيق أو عبر الهاتف.',
      },
      {
        number: 10,
        question: 'Was ist laut Absatz [5] besonders wichtig, damit Haushalte dauerhaft auf einen Zweitwagen verzichten?',
        options: {
          a: 'Dass die Fahrzeuge kostenlos verliehen werden.',
          b: 'Planbare Vorausbuchung sowie verlässlich geladene und saubere Autos.',
          c: 'Dass das Fahrzeug nur einmal im Monat ausgeliehen werden darf.',
        },
        solution: 'b',
        evidenceParagraph: 5,
        explanationDe:
          'Absatz [5] nennt Verlässlichkeit, Vorausbuchung sowie geladene und saubere Fahrzeuge als Schlüssel.',
        explanationAr:
          'تؤكد الفقرة [5] أن الموثوقية وإمكانية الحجز المسبق ونظافة وشحن السيارة هي مفتاح الاستمرارية.',
      },
    ],
  },
];
