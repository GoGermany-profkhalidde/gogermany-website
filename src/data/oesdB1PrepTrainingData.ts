import type {
  OesdB1PrepDachEntry,
  OesdB1PrepGrammarUnit,
  OesdB1PrepRedemittelGroup,
  OesdB1PrepStrategyItem,
  OesdB1PrepTrainingQuizItem,
  OesdB1PrepTrainingTranscript,
  OesdB1PrepVocabTopic,
} from '../types/oesdB1Prep';

export const OESD_B1_TRAINING_EXCERPT_NOTICE =
  'Auszug / Teilbestand: Ausgewählte prüfungsrelevante Trainingseinheiten für das Goethe-/ÖSD-Zertifikat B1 (komplett lokal auf gogermany.club).';

export const OESD_B1_PREP_STRATEGIES: readonly OesdB1PrepStrategyItem[] = [
  {
    id: 'strat-lesen',
    skill: 'lesen',
    skillLabel: 'Lesen (65 Min. · 5 Teile)',
    duration: 'ca. 10–15 Min. pro Teil',
    coreTips: [
      'Zuerst immer die Aufgabenstellung und Schlüsselwörter (Namen, Zeiten, Verneinungen wie „nicht“, „nur“, „kaum“) markieren.',
      'Unbekannte Einzelwörter nicht blockieren lassen – der Zusammenhang im Absatz reicht fast immer aus.',
      'Bei Teil 3 (Anzeigen) zuerst die Situationen genau lesen und auf Ausschlusskriterien (Alter, Uhrzeit, Kosten) achten.',
      'Am Ende 5 Minuten zum Übertragen auf den Antwortbogen einplanen.',
    ],
    commonPitfalls: [
      'Wortgleiche Fallen: Oft steht ein bekanntes Wort im Text, aber mit verneinter Aussage.',
      'Bei Teil 4 (Leserbriefe) nicht die eigene Meinung wählen, sondern strikt die Position der genannten Person.',
    ],
    checklist: [
      'Ich lese zuerst die Fragen, dann den Text gezielt.',
      'Ich prüfe Signalwörter wie „erst ab“, „außer“, „höchstens“.',
      'Ich lasse keine Aufgabe leer (bei Unsicherheit ausschließen und raten).',
    ],
  },
  {
    id: 'strat-hoeren',
    skill: 'hoeren',
    skillLabel: 'Hören (40 Min. · 4 Teile)',
    duration: 'Vorlaufzeit aktiv nutzen',
    coreTips: [
      'Nutzen Sie jede Vorlesepause, um die Aussagen vorab zu überfliegen und Kernwörter zu unterstreichen.',
      'Achten Sie auf Korrekturen im Gespräch („Eigentlich um 15 Uhr – ach nein, lieber um 16 Uhr!“).',
      'Teil 2 (Führung/Vortrag) und Teil 3 (Gespräch) werden in der Prüfung nur EINMAL gehört – sofort beim Hören ankreuzen.',
      'Bei Teil 4 (Diskussion) vorab notieren, welche Person welche Rolle hat (Moderator, Gast 1, Gast 2).',
    ],
    commonPitfalls: [
      'Wenn man eine Stelle verpasst hat, nicht hängen bleiben – sofort zur nächsten Nummer weitergehen.',
      'Österreichische und schweizerische Aussprache/Varianten (z. B. Jänner, Matura, Velo) vorher trainieren.',
    ],
    checklist: [
      'Ich unterstreiche in der Vorlaufzeit die wichtigsten Stichwörter.',
      'Ich achte auf Stimmenwechsel und Meinungs-Signale („meiner Ansicht nach“).',
      'Ich übertrage alle Kreuze sauber am Ende der Hörzeit.',
    ],
  },
  {
    id: 'strat-schreiben',
    skill: 'schreiben',
    skillLabel: 'Schreiben (60 Min. · 3 Aufgaben)',
    duration: '20 + 25 + 15 Min.',
    coreTips: [
      'Jeden einzelnen Leitpunkt der Aufgabe abhaken – fehlende Inhaltspunkte kosten die meisten Punkte.',
      'Auf Register achten: Aufgabe 1 = informell (Du / Liebe …), Aufgabe 2 = neutral-sachlich (Forum), Aufgabe 3 = formell/halbformell (Sie / Sehr geehrte …).',
      'Satzanfänge abwechseln und Konnektoren nutzen (weil, obwohl, deshalb, außerdem, einerseits … andererseits).',
      'Die letzten 5 Minuten für Verbposition, Groß-/Kleinschreibung und Artikelendungen reservieren.',
    ],
    commonPitfalls: [
      'Zu viele Wörter in Aufgabe 1 schreiben und dann keine Zeit mehr für Aufgabe 3 haben.',
      'Informelle Grüße („Liebe Grüße“) in einer formellen Entschuldigung (Aufgabe 3) verwenden.',
    ],
    checklist: [
      'Alle Inhaltspunkte sind klar beantwortet.',
      'Anrede und Grußformel passen zur Situation.',
      'Nebensatz-Verbstellung (weil … am Ende) wurde kontrolliert.',
    ],
  },
  {
    id: 'strat-sprechen',
    skill: 'sprechen',
    skillLabel: 'Sprechen (ca. 15 Min. · 3 Teile)',
    duration: '15 Min. Vorbereitungszeit',
    coreTips: [
      'In der 15-minütigen Vorbereitung nur kurze Stichpunkte notieren – keine ausformulierten Sätze ablesen.',
      'In Teil 1 (Planen) aktiv auf die Vorschläge der Partnerin / des Partners reagieren („Gute Idee, aber …“).',
      'In Teil 2 (Präsentation) alle 5 Folien-Punkte klar mit Übergängen strukturieren.',
      'In Teil 3 zuerst ein echtes Kompliment geben, dann eine konkrete offene W-Frage stellen.',
    ],
    commonPitfalls: [
      'Monologisieren in Teil 1 statt echter Interaktion.',
      'Bei einem fehlenden Wort schweigen – stattdessen einfach umschreiben.',
    ],
    checklist: [
      'Ich nutze feste Redemittel für Einleitung, Übergänge und Schluss.',
      'Ich stelle meiner Partnerin / meinem Partner aktiv Fragen.',
      'Ich spreche ruhig, deutlich und mit Blickkontakt.',
    ],
  },
];

export const OESD_B1_PREP_VOCAB_TOPICS: readonly OesdB1PrepVocabTopic[] = [
  {
    id: 'vocab-wohnen',
    title: 'Wohnen, Umzug & Nachbarschaft',
    titleAr: 'السكن والانتقال والجيرة',
    keyWords: [
      {
        de: 'die Nebenkosten (Pl.)',
        ar: 'التكاليف الإضافية (ماء/تدفئة)',
        example: 'Die Kaltmiete beträgt 620 Euro zuzüglich Nebenkosten.',
      },
      {
        de: 'die Kaution',
        ar: 'التأمين (الوديعة)',
        example: 'Vor dem Einzug überweist man meistens zwei bis drei Monatsmieten Kaution.',
      },
      {
        de: 'die Hausordnung',
        ar: 'قانون البناية',
        example: 'Laut Hausordnung gilt ab 22 Uhr Nachtruhe.',
      },
      {
        de: 'sich einigen (auf + Akk.)',
        ar: 'يتفق على',
        example: 'Die Nachbarn haben sich auf einen gemeinsamen Putzplan geeinigt.',
      },
    ],
    exercises: [
      {
        id: 'voc-w1',
        number: 1,
        topicTag: 'Wohnen',
        prompt: 'Für Heizung, Wasser und Müllabfuhr zahlt man monatlich die ___.',
        options: [
          { key: 'a', label: 'a) Nebenkosten' },
          { key: 'b', label: 'b) Quittungen' },
          { key: 'c', label: 'c) Öffnungszeiten' },
        ],
        correctKey: 'a',
        explanationDe: 'Nebenkosten decken laufende Betriebskosten wie Heizung, Wasser und Müll ab.',
      },
      {
        id: 'voc-w2',
        number: 2,
        topicTag: 'Wohnen',
        prompt: 'Wenn der Mietvertrag endet und die Wohnung sauber ist, bekommt man die ___ zurück.',
        options: [
          { key: 'a', label: 'a) Kündigung' },
          { key: 'b', label: 'b) Kaution' },
          { key: 'c', label: 'c) Anzeige' },
        ],
        correctKey: 'b',
        explanationDe: 'Die Kaution ist eine Sicherheitsleistung, die beim Auszug zurückgezahlt wird.',
      },
    ],
  },
  {
    id: 'vocab-arbeit',
    title: 'Arbeit, Ausbildung & Bewerbung',
    titleAr: 'العمل والتدريب المهني والتقديم',
    keyWords: [
      {
        de: 'das Vorstellungsgespräch',
        ar: 'مقابلة العمل',
        example: 'Ich bereite mich gut auf mein Vorstellungsgespräch vor.',
      },
      {
        de: 'die Berufserfahrung',
        ar: 'الخبرة المهنية',
        example: 'Sie hat bereits vier Jahre Berufserfahrung in der Pflege.',
      },
      {
        de: 'die Überstunden (Pl.)',
        ar: 'ساعات العمل الإضافية',
        example: 'Überstunden werden entweder bezahlt oder als Freizeit ausgeglichen.',
      },
      {
        de: 'die Fortbildung / Weiterbildung',
        ar: 'التدريب المستمر / التأهيل',
        example: 'Die Firma unterstützt regelmäßige Fortbildungen.',
      },
    ],
    exercises: [
      {
        id: 'voc-a1',
        number: 3,
        topicTag: 'Arbeit',
        prompt: 'Um nach der Ausbildung neue Fähigkeiten zu lernen, besucht Herr Karim eine ___.',
        options: [
          { key: 'a', label: 'a) Kündigung' },
          { key: 'b', label: 'b) Fortbildung' },
          { key: 'c', label: 'c) Verspätung' },
        ],
        correctKey: 'b',
        explanationDe: 'Eine Fortbildung erweitert berufliche Kenntnisse und Qualifikationen.',
      },
      {
        id: 'voc-a2',
        number: 4,
        topicTag: 'Arbeit',
        prompt: 'Wer mehr Stunden arbeitet als im Vertrag vereinbart, macht ___.',
        options: [
          { key: 'a', label: 'a) Überstunden' },
          { key: 'b', label: 'b) Ferien' },
          { key: 'c', label: 'c) Pausen' },
        ],
        correctKey: 'a',
        explanationDe: 'Zusätzliche Arbeitszeit über den Vertrag hinaus nennt man Überstunden.',
      },
    ],
  },
  {
    id: 'vocab-umwelt-reisen',
    title: 'Mobilität, Umwelt & Alltag',
    titleAr: 'التنقل والبيئة والحياة اليومية',
    isExcerpt: true,
    excerptHint: 'Auszug / Teilbestand – ausgewählte Kernbegriffe für B1 Lesen & Sprechen',
    keyWords: [
      {
        de: 'klimafreundlich',
        ar: 'صديق للمناخ',
        example: 'Bahnfahren ist deutlich klimafreundlicher als Kurzstreckenflüge.',
      },
      {
        de: 'die Mülltrennung',
        ar: 'فرز النفايات',
        example: 'In Deutschland, Österreich und der Schweiz ist Mülltrennung Pflicht.',
      },
      {
        de: 'die Ermäßigung',
        ar: 'التخفيض / الخصم',
        example: 'Studierende erhalten im Museum eine Ermäßigung von 30 Prozent.',
      },
      {
        de: 'ehrenamtlich',
        ar: 'تطوعي',
        example: 'Er arbeitet samstags ehrenamtlich im Repair-Café.',
      },
    ],
    exercises: [
      {
        id: 'voc-u1',
        number: 5,
        topicTag: 'Alltag & Umwelt',
        prompt: 'Wenn man freiwillig und ohne Bezahlung für einen Verein hilft, arbeitet man ___.',
        options: [
          { key: 'a', label: 'a) ehrenamtlich' },
          { key: 'b', label: 'b) kostenpflichtig' },
          { key: 'c', label: 'c) ausverkauft' },
        ],
        correctKey: 'a',
        explanationDe: '„Ehrenamtlich“ bezeichnet freiwilliges gesellschaftliches Engagement ohne Lohn.',
      },
      {
        id: 'voc-u2',
        number: 6,
        topicTag: 'Reisen & Kultur',
        prompt: 'Mit einem Schülerausweis bekommt man an der Kasse oft eine ___.',
        options: [
          { key: 'a', label: 'a) Verspätung' },
          { key: 'b', label: 'b) Ermäßigung' },
          { key: 'c', label: 'c) Beschwerde' },
        ],
        correctKey: 'b',
        explanationDe: 'Eine Ermäßigung ist ein reduzierter Preis (Rabatt).',
      },
    ],
  },
];

export const OESD_B1_PREP_GRAMMAR_UNITS: readonly OesdB1PrepGrammarUnit[] = [
  {
    id: 'gram-konnektoren',
    title: '1. Nebensätze & Konnektoren (weil, obwohl, damit, um … zu)',
    ruleSummaryDe:
      'In Nebensätzen mit weil, obwohl, dass, wenn und damit steht das konjugierte Verb am Satzende. Bei gleichem Subjekt im Hauptsatz und Nebensatz nutzt man „um … zu + Infinitiv“.',
    examples: [
      'Ich fahre mit dem Zug, weil die Autobahn voll ist.',
      'Obwohl es stark regnete, gingen wir spazieren.',
      'Sie lernt jeden Tag, um die B1-Prüfung sicher zu bestehen.',
    ],
    exercises: [
      {
        id: 'gr-1',
        number: 1,
        topicTag: 'Konnektoren',
        prompt: '___ er wenig Zeit hatte, half er seinem Nachbarn beim Umzug.',
        options: [
          { key: 'a', label: 'a) Weil' },
          { key: 'b', label: 'b) Obwohl' },
          { key: 'c', label: 'c) Deshalb' },
        ],
        correctKey: 'b',
        explanationDe: '„Obwohl“ drückt einen Gegensatz (Konzessivsatz) aus.',
      },
      {
        id: 'gr-2',
        number: 2,
        topicTag: 'Finalsatz',
        prompt: 'Ich besuche einen Abendkurs, ___ mein Deutsch für den Beruf zu verbessern.',
        options: [
          { key: 'a', label: 'a) um' },
          { key: 'b', label: 'b) damit' },
          { key: 'c', label: 'c) weil' },
        ],
        correctKey: 'a',
        explanationDe: 'Bei gleichem Subjekt (ich) steht „um … zu + Infinitiv“.',
      },
    ],
  },
  {
    id: 'gram-passiv-konjunktiv',
    title: '2. Passiv (Präsens & Präteritum) & Konjunktiv II',
    ruleSummaryDe:
      'Passiv bildet man mit „werden + Partizip II“ (Präteritum: „wurde + Partizip II“). Den Konjunktiv II (würde, könnte, hätte, wäre) nutzt man für höfliche Bitten, Ratschläge und Wünsche.',
    examples: [
      'Das Gebäude wird seit letztem Monat renoviert.',
      'Der Kursraum wurde kurzfristig geändert.',
      'Könnten Sie mir bitte einen neuen Termin geben?',
    ],
    exercises: [
      {
        id: 'gr-3',
        number: 3,
        topicTag: 'Passiv',
        prompt: 'Die Bibliothek ___ im letzten Jahr komplett modernisiert.',
        options: [
          { key: 'a', label: 'a) wurde' },
          { key: 'b', label: 'b) hat' },
          { key: 'c', label: 'c) wird werden' },
        ],
        correctKey: 'a',
        explanationDe: 'Passiv Präteritum für abgeschlossene Vorgänge in der Vergangenheit: wurde + Partizip II.',
      },
      {
        id: 'gr-4',
        number: 4,
        topicTag: 'Konjunktiv II',
        prompt: '___ es möglich, unseren Termin auf Donnerstag zu verschieben?',
        options: [
          { key: 'a', label: 'a) Ist wäre' },
          { key: 'b', label: 'b) Wäre' },
          { key: 'c', label: 'c) Würde sein' },
        ],
        correctKey: 'b',
        explanationDe: 'Die höfliche Standardformel auf B1 lautet „Wäre es möglich, …?“.',
      },
    ],
  },
  {
    id: 'gram-relativ-praep',
    title: '3. Relativsätze & Verben mit festen Präpositionen',
    ruleSummaryDe:
      'Das Relativpronomen richtet sich im Genus/Numerus nach dem Bezugswort und im Kasus nach dem Verb im Relativsatz. Wichtige B1-Verben mit Präposition: sich freuen auf/über, teilnehmen an (+ Dat.), sich interessieren für (+ Akk.).',
    examples: [
      'Das ist die Kollegin, mit der ich das Projekt plane.',
      'Ich freue mich sehr auf unser Treffen am Samstag.',
      'Sie nimmt erfolgreich an einem Sprachkurs teil.',
    ],
    isExcerpt: true,
    exercises: [
      {
        id: 'gr-5',
        number: 5,
        topicTag: 'Relativsatz',
        prompt: 'Das ist der Kollege, ___ ich gestern die Unterlagen gegeben habe.',
        options: [
          { key: 'a', label: 'a) den' },
          { key: 'b', label: 'b) dem' },
          { key: 'c', label: 'c) der' },
        ],
        correctKey: 'b',
        explanationDe: '„geben“ verlangt bei der Person den Dativ (maskulin → dem).',
      },
      {
        id: 'gr-6',
        number: 6,
        topicTag: 'Verben mit Präposition',
        prompt: 'Wir bedanken uns herzlich ___ Ihre schnelle Hilfe!',
        options: [
          { key: 'a', label: 'a) für' },
          { key: 'b', label: 'b) über' },
          { key: 'c', label: 'c) auf' },
        ],
        correctKey: 'a',
        explanationDe: 'Es heißt fest: „sich bedanken für + Akkusativ“.',
      },
    ],
  },
];

export const OESD_B1_PREP_REDEMITTEL: readonly OesdB1PrepRedemittelGroup[] = [
  {
    id: 'rm-schreiben-email',
    category: 'schreiben',
    title: 'Schreiben · E-Mail & Mitteilung (Aufgabe 1 & 3)',
    subtitle: 'Sichere Anfänge, Begründungen, Entschuldigungen & Abschlüsse',
    phrases: [
      {
        de: 'Ich wollte dir unbedingt erzählen, dass …',
        ar: 'أردت بالتأكيد أن أخبرك أن ...',
        usageHint: 'Persönliche E-Mail (Aufgabe 1)',
      },
      {
        de: 'Hast du am kommenden Wochenende Lust und Zeit, …?',
        ar: 'هل لديك رغبة ووقت في عطلة نهاية الأسبوع القادمة ...؟',
        usageHint: 'Vorschlag / Einladung (Aufgabe 1)',
      },
      {
        de: 'Es tut mir sehr leid, aber ich kann den Termin leider nicht wahrnehmen, weil …',
        ar: 'أعتذر بشدة، لكن للأسف لا أستطيع حضور الموعد لأن ...',
        usageHint: 'Formelle Absage (Aufgabe 3)',
      },
      {
        de: 'Wäre es möglich, einen neuen Termin zu vereinbaren?',
        ar: 'هل من الممكن تحديد موعد جديد؟',
        usageHint: 'Höfliche Bitte (Aufgabe 3)',
      },
    ],
  },
  {
    id: 'rm-schreiben-meinung',
    category: 'schreiben',
    title: 'Schreiben · Meinungsäußerung im Forum (Aufgabe 2)',
    subtitle: 'Argumentieren, abwägen und eigene Erfahrungen schildern',
    phrases: [
      {
        de: 'Das Thema finde ich sehr aktuell und wichtig.',
        ar: 'أرى أن هذا الموضوع معاصر ومهم جداً.',
        usageHint: 'Einstieg',
      },
      {
        de: 'Einerseits …, andererseits darf man nicht vergessen, dass …',
        ar: 'من ناحية ...، ومن ناحية أخرى لا يجب أن ننسى أن ...',
        usageHint: 'Vor- und Nachteile abwägen',
      },
      {
        de: 'Aus eigener Erfahrung kann ich sagen, dass …',
        ar: 'من تجربتي الشخصية أستطيع القول إن ...',
        usageHint: 'Persönliches Beispiel',
      },
      {
        de: 'Zusammenfassend bin ich der Meinung, dass …',
        ar: 'خلاصة القول، أنا أرى أن ...',
        usageHint: 'Schlussfazit',
      },
    ],
  },
  {
    id: 'rm-sprechen-planen',
    category: 'sprechen',
    title: 'Sprechen · Gemeinsam planen (Teil 1)',
    subtitle: 'Vorschläge machen, zustimmen, Kompromisse finden',
    phrases: [
      {
        de: 'Was hältst du davon, wenn wir …?',
        ar: 'ما رأيك لو قمنا بـ ...؟',
        usageHint: 'Vorschlag einbringen',
      },
      {
        de: 'Das ist eine tolle Idee, aber wir sollten auch an … denken.',
        ar: 'هذه فكرة رائعة، ولكن يجب أن نفكر أيضاً في ...',
        usageHint: 'Ergänzen / abwägen',
      },
      {
        de: 'Ich kann mich gern um … kümmern, und du besorgst …',
        ar: 'يمكنني بكل سرور الاهتمام بـ ... وأنت تحضر ...',
        usageHint: 'Aufgaben verteilen',
      },
      {
        de: 'Super, dann sind wir uns einig!',
        ar: 'رائع، إذاً نحن متفقون!',
        usageHint: 'Abschluss des Gesprächs',
      },
    ],
  },
  {
    id: 'rm-sprechen-praesentation',
    category: 'sprechen',
    title: 'Sprechen · Präsentation & Rückmeldung (Teil 2 & 3)',
    subtitle: 'Klare Struktur von Folie 1 bis zur Anschlussfrage',
    phrases: [
      {
        de: 'Heute möchte ich über das Thema „…“ sprechen. Zuerst erzähle ich von …',
        ar: 'اليوم أود التحدث عن موضوع «...». أولاً سأتحدث عن ...',
        usageHint: 'Einstieg Teil 2',
      },
      {
        de: 'Jetzt komme ich zu den Vor- und Nachteilen.',
        ar: 'الآن أنتقل إلى الإيجابيات والسلبيات.',
        usageHint: 'Übergang',
      },
      {
        de: 'Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
        ar: 'شكراً جزيلاً لانتباهكم! هل لديكم أي أسئلة؟',
        usageHint: 'Schluss Teil 2',
      },
      {
        de: 'Deine Präsentation hat mir gut gefallen. Besonders interessant fand ich …',
        ar: 'لقد أعجبني عرضك كثيراً. وجدتُ ... مثيراً للاهتمام بشكل خاص.',
        usageHint: 'Rückmeldung Teil 3',
      },
    ],
  },
];

export const OESD_B1_PREP_DACH_ENTRIES: readonly OesdB1PrepDachEntry[] = [
  {
    id: 'dach-1',
    topic: 'Kalender',
    de: 'der Januar / Februar',
    at: 'der Jänner / Feber',
    ch: 'der Januar / Februar',
    meaningAr: 'يناير / فبراير',
    exampleSentence: 'In Österreich beginnt der neue Kurs im Jänner.',
  },
  {
    id: 'dach-2',
    topic: 'Einkaufen',
    de: 'die Tüte / Plastiktüte',
    at: 'das Sackerl',
    ch: 'der Sack / das Säckli',
    meaningAr: 'كيس التسوق',
    exampleSentence: 'Brauchen Sie an der Kassa ein Sackerl?',
  },
  {
    id: 'dach-3',
    topic: 'Essen',
    de: 'die Kartoffeln / Tomaten',
    at: 'die Erdäpfel / Paradeiser',
    ch: 'die Kartoffeln / Tomaten',
    meaningAr: 'البطاطا / الطماطم',
    exampleSentence: 'Am Markt kaufen wir frische Erdäpfel und Paradeiser.',
  },
  {
    id: 'dach-4',
    topic: 'Gesundheit',
    de: 'das Krankenhaus',
    at: 'das Spital / Krankenhaus',
    ch: 'das Spital',
    meaningAr: 'المستشفى',
    exampleSentence: 'Sie arbeitet seit drei Jahren als Pflegekraft im Spital.',
  },
  {
    id: 'dach-5',
    topic: 'Schule & Bildung',
    de: 'das Abitur',
    at: 'die Matura',
    ch: 'die Matur / Matura',
    meaningAr: 'الثانوية العامة / البكالوريا',
    exampleSentence: 'Nach der Matura möchte mein Bruder Informatik studieren.',
  },
  {
    id: 'dach-6',
    topic: 'Verkehr',
    de: 'das Fahrrad / parken',
    at: 'das Fahrrad / parken',
    ch: 'das Velo / parkieren',
    meaningAr: 'الدراجة الهوائية / يركن السيارة',
    exampleSentence: 'In Zürich fahren viele Menschen mit dem Velo zur Arbeit.',
  },
  {
    id: 'dach-7',
    topic: 'Alltag & Arbeit',
    de: 'die Pause / Brotzeit / der Urlaub',
    at: 'die Jause / der Urlaub / die Karenz',
    ch: 'der Znüni / die Ferien',
    meaningAr: 'الاستراحة / وجبة خفيفة / الإجازة',
    exampleSentence: 'Um 10 Uhr machen wir gemeinsam eine kurze Jause.',
  },
  {
    id: 'dach-8',
    topic: 'Wohnen',
    de: 'das Treppenhaus / die Treppe',
    at: 'die Stiege / das Stiegenhaus',
    ch: 'das Treppenhaus / die Treppe',
    meaningAr: 'الدرج / بيت الدرج',
    exampleSentence: 'Meine Wohnung befindet sich auf Stiege 2 im dritten Stock.',
  },
];

export const OESD_B1_PREP_DACH_QUIZ: readonly OesdB1PrepTrainingQuizItem[] = [
  {
    id: 'dach-q1',
    number: 1,
    topicTag: 'D/A/CH · Österreich',
    prompt: 'In einer Wiener Anzeige steht: „Wohnung auf Stiege 3, verfügbar ab Jänner.“ Was bedeutet das?',
    options: [
      { key: 'a', label: 'a) Aufgang/Treppenhaus 3, frei ab Januar' },
      { key: 'b', label: 'b) Stockwerk 3, frei ab Juni' },
      { key: 'c', label: 'c) Straße 3, frei ab Juli' },
    ],
    correctKey: 'a',
    explanationDe: 'Österreichisch: „Stiege“ = Treppenhaus/Aufgang, „Jänner“ = Januar.',
  },
  {
    id: 'dach-q2',
    number: 2,
    topicTag: 'D/A/CH · Schweiz',
    prompt: 'In Zürich sagt eine Kollegin: „Ich fahre heute mit dem Velo ins Spital.“ Wohin und womit fährt sie?',
    options: [
      { key: 'a', label: 'a) Mit dem Zug zum Sportplatz' },
      { key: 'b', label: 'b) Mit dem Fahrrad ins Krankenhaus' },
      { key: 'c', label: 'c) Mit dem Auto zum Supermarkt' },
    ],
    correctKey: 'b',
    explanationDe: 'Schweizerisch/Österreichisch: „Velo“ = Fahrrad, „Spital“ = Krankenhaus.',
  },
  {
    id: 'dach-q3',
    number: 3,
    topicTag: 'D/A/CH · Alltag',
    prompt: 'An der Kassa in Graz werden Sie gefragt: „Brauchen Sie ein Sackerl?“ Gemeint ist:',
    options: [
      { key: 'a', label: 'a) eine Einkaufstüte' },
      { key: 'b', label: 'b) ein Kassenbon' },
      { key: 'c', label: 'c) eine Kundenkarte' },
    ],
    correctKey: 'a',
    explanationDe: '„Das Sackerl“ ist die österreichische Bezeichnung für die Tüte.',
  },
];

export const OESD_B1_PREP_TRAINING_TRANSCRIPTS: readonly OesdB1PrepTrainingTranscript[] = [
  {
    id: 'tr-1',
    title: 'Hörtraining 1 · D/A/CH-Durchsage im Bahnhof & Supermarkt',
    context: 'Auszug / Teilbestand · Training österreichischer und schweizerischer Alltagsvarianten',
    isExcerpt: true,
    lines: [
      {
        speaker: 'Durchsage (Wien)',
        text: 'Achtung, bitte! Unser Supermarkt schließt am Samstag bereits um 18 Uhr. Frische Paradeiser und Erdäpfel aus der Region finden Sie heute im Angebot gleich beim Eingang. Sackerl aus Papier liegen an jeder Kassa bereit.',
      },
      {
        speaker: 'Gespräch (Zürich)',
        text: 'Hast du dein Velo schon vor dem Spital abgestellt? Super, dann gehen wir noch schnell einen Kaffee trinken, bevor unsere Schicht um halb zwei beginnt.',
      },
    ],
  },
  {
    id: 'tr-2',
    title: 'Hörtraining 2 · Strategie-Übung: Korrekturen im Gespräch erkennen',
    context: 'Auszug / Teilbestand · Typische Ablenker bei Terminen und Uhrzeiten sicher meistern',
    isExcerpt: true,
    lines: [
      {
        speaker: 'Herr Wagner',
        text: 'Guten Tag, Frau Al-Hassan! Passt Ihnen das Beratungsgespräch am Montag um 14 Uhr?',
      },
      {
        speaker: 'Frau Al-Hassan',
        text: 'Am Montag habe ich leider bis 15 Uhr Deutschkurs. Geht es auch am Dienstagvormittag?',
      },
      {
        speaker: 'Herr Wagner',
        text: 'Lassen Sie mich kurz nachsehen … Dienstag um 10 Uhr ist noch frei. Ach nein, entschuldigen Sie, da habe ich eine Teamsitzung. Aber um 11:30 Uhr passt es perfekt!',
      },
      {
        speaker: 'Frau Al-Hassan',
        text: 'Wunderbar, dann notiere ich Dienstag, 11:30 Uhr. Vielen Dank!',
      },
    ],
  },
];

export function getAllTrainingQuizItems(): OesdB1PrepTrainingQuizItem[] {
  return [
    ...OESD_B1_PREP_VOCAB_TOPICS.flatMap((t) => t.exercises),
    ...OESD_B1_PREP_GRAMMAR_UNITS.flatMap((u) => u.exercises),
    ...OESD_B1_PREP_DACH_QUIZ,
  ];
}
