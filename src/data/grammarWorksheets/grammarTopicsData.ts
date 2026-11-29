import { GrammarWorksheetTopic } from '../../types/grammarWorksheets';

export const GRAMMAR_WORKSHEET_TOPICS: GrammarWorksheetTopic[] = [
  // ======================== NIVEAU A1: THEMA 1 ========================
  {
    id: 'a1-artikel-nominativ-akkusativ',
    topicNumber: 1,
    level: 'A1',
    levelLabel: 'A1 (Grundlagen)',
    title: 'Artikel, Nominativ & Akkusativ im Alltag',
    subtitle:
      'Sichere Verwendung von bestimmten und unbestimmten Artikeln (der, die, das, den, ein, eine, einen) im Subjekt und Objekt.',
    tables: [
      {
        title: 'Kompakt-Tabelle: Nominativ (Wer/Was?) & Akkusativ (Wen/Was?)',
        subtitle:
          'Wichtigste Grundregel auf A1: Nur bei maskulinen Nomen (der / ein) ändert sich die Endung im Akkusativ zu den / einen!',
        columns: [
          { key: 'genus', label: 'Genus / Zahl', tone: 'default' },
          { key: 'nom', label: 'Nominativ (Subjekt)', tone: 'nominativ' },
          { key: 'akk', label: 'Akkusativ (Objekt)', tone: 'akkusativ' },
          { key: 'bsp', label: 'Beispielsatz im Alltag', tone: 'default' },
        ],
        rows: [
          {
            cells: [
              'Maskulin (m.)',
              'der / ein / kein',
              'den / einen / keinen',
              'Der Mann kauft einen Kaffee.',
            ],
            highlightTone: 'blue',
          },
          {
            cells: [
              'Feminin (f.)',
              'die / eine / keine',
              'die / eine / keine',
              'Die Frau liest eine Zeitung.',
            ],
            highlightTone: 'rose',
          },
          {
            cells: [
              'Neutral (n.)',
              'das / ein / kein',
              'das / ein / kein',
              'Das Kind trinkt ein Wasser.',
            ],
            highlightTone: 'emerald',
          },
          {
            cells: [
              'Plural (Pl.)',
              'die / – / keine',
              'die / – / keine',
              'Die Schüler lernen neue Wörter.',
            ],
            highlightTone: 'amber',
          },
        ],
        quickTip:
          'Signalverben für den Akkusativ: haben, kaufen, suchen, brauchen, sehen, besuchen, trinken, lesen, schreiben.',
      },
      {
        title: 'Ausblick: Alle 4 Fälle auf einen Blick (Nominativ · Akkusativ · Dativ · Genitiv)',
        columns: [
          { key: 'genus', label: 'Genus', tone: 'default' },
          { key: 'nom', label: 'Nominativ', tone: 'nominativ' },
          { key: 'akk', label: 'Akkusativ', tone: 'akkusativ' },
          { key: 'dat', label: 'Dativ', tone: 'dativ' },
          { key: 'gen', label: 'Genitiv', tone: 'genitiv' },
        ],
        rows: [
          { cells: ['Maskulin', 'der / ein', 'den / einen', 'dem / einem', 'des / eines'] },
          { cells: ['Feminin', 'die / eine', 'die / eine', 'der / einer', 'der / einer'] },
          { cells: ['Neutral', 'das / ein', 'das / ein', 'dem / einem', 'des / eines'] },
          { cells: ['Plural', 'die / keine', 'die / keine', 'den / keinen (+n)', 'der / keiner'] },
        ],
      },
    ],
    exerciseTitle: 'Übung 1: Artikel im Nominativ & Akkusativ (10 Aufgaben)',
    exerciseInstruction:
      'Setzen Sie den richtigen Artikel ein: der, die, das, den, ein, eine oder einen.',
    items: [
      {
        id: 1,
        type: 'fill',
        segments: ['Ich trinke morgens gern ', ' schwarzen Kaffee.'],
        gaps: [
          {
            id: 'a1-1',
            canonicalAnswer: 'einen',
            acceptedAnswers: ['einen'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„trinken“ verlangt den Akkusativ; „der Kaffee“ ist maskulin → unbestimmter Artikel Akkusativ: „einen“.',
      },
      {
        id: 2,
        type: 'fill',
        segments: ['', ' Zug nach Frankfurt fährt um 8:15 Uhr ab.'],
        gaps: [
          {
            id: 'a1-2',
            canonicalAnswer: 'Der',
            acceptedAnswers: ['Der'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„Der Zug“ ist das Subjekt im Satz (Nominativ, maskulin) → „Der“.',
      },
      {
        id: 3,
        type: 'fill',
        segments: ['Hast du ', ' neuen Kursplan schon gesehen?'],
        gaps: [
          {
            id: 'a1-3',
            canonicalAnswer: 'den',
            acceptedAnswers: ['den'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„sehen“ steht mit Akkusativ; „der Kursplan“ ist maskulin → „den“.',
      },
      {
        id: 4,
        type: 'fill',
        segments: ['Meine Schwester sucht ', ' günstige Wohnung in Berlin.'],
        gaps: [
          {
            id: 'a1-4',
            canonicalAnswer: 'eine',
            acceptedAnswers: ['eine'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„suchen“ + Akkusativ; „die Wohnung“ ist feminin → „eine“.',
      },
      {
        id: 5,
        type: 'fill',
        segments: ['', ' Buch auf dem Tisch gehört dem Lehrer.'],
        gaps: [
          {
            id: 'a1-5',
            canonicalAnswer: 'Das',
            acceptedAnswers: ['Das'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„Das Buch“ ist das Subjekt (Nominativ, neutral) → „Das“.',
      },
      {
        id: 6,
        type: 'fill',
        segments: ['Wir brauchen noch ', ' Brot (n.) und ', ' Milch (f.).'],
        gaps: [
          {
            id: 'a1-6a',
            canonicalAnswer: 'ein',
            acceptedAnswers: ['ein'],
            placeholder: 'n.',
          },
          {
            id: 'a1-6b',
            canonicalAnswer: 'eine',
            acceptedAnswers: ['eine'],
            placeholder: 'f.',
          },
        ],
        explanation:
          'Nach „brauchen“ folgt der Akkusativ: „das Brot“ (neutral) → „ein“, „die Milch“ (feminin) → „eine“.',
      },
      {
        id: 7,
        type: 'fill',
        segments: ['Er besucht am Wochenende ', ' Freund in München.'],
        gaps: [
          {
            id: 'a1-7',
            canonicalAnswer: 'einen',
            acceptedAnswers: ['einen'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„besuchen“ + Akkusativ; „der Freund“ ist maskulin → „einen“.',
      },
      {
        id: 8,
        type: 'fill',
        segments: ['', ' Prüfung beginnt pünktlich um neun Uhr.'],
        gaps: [
          {
            id: 'a1-8',
            canonicalAnswer: 'Die',
            acceptedAnswers: ['Die'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„Die Prüfung“ ist das Subjekt (Nominativ, feminin) → „Die“.',
      },
      {
        id: 9,
        type: 'fill',
        segments: ['Brauchst du ', ' Kugelschreiber für die Notizen?'],
        gaps: [
          {
            id: 'a1-9',
            canonicalAnswer: 'einen',
            acceptedAnswers: ['einen'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„brauchen“ + Akkusativ; „der Kugelschreiber“ ist maskulin → „einen“.',
      },
      {
        id: 10,
        type: 'fill',
        segments: ['Sie schreibt ', ' E-Mail an die Sprachschule.'],
        gaps: [
          {
            id: 'a1-10',
            canonicalAnswer: 'eine',
            acceptedAnswers: ['eine'],
            placeholder: 'Artikel',
          },
        ],
        explanation:
          '„schreiben“ + Akkusativ; „die E-Mail“ ist feminin → „eine“.',
      },
    ],
  },

  // ======================== NIVEAU A2: THEMA 2 ========================
  {
    id: 'a2-perfekt-wechselpraepositionen',
    topicNumber: 2,
    level: 'A2',
    levelLabel: 'A2 (Aufbau)',
    title: 'Perfekt (haben oder sein?) & Wechselpräpositionen',
    subtitle:
      'Die richtige Wahl des Hilfsverbs (haben vs. sein) im Perfekt sowie Orts- und Richtungsangaben mit Wechselpräpositionen.',
    tables: [
      {
        title: 'Kompakt-Tabelle: Perfekt mit „sein“ oder „haben“',
        columns: [
          { key: 'hilfsverb', label: 'Hilfsverb', tone: 'accent' },
          { key: 'regel', label: 'Wann benutzt man es?', tone: 'default' },
          { key: 'verben', label: 'Wichtige Verben', tone: 'nominativ' },
          { key: 'beispiel', label: 'Beispielsatz', tone: 'default' },
        ],
        rows: [
          {
            cells: [
              'Perfekt mit „sein“',
              'Bewegung von A nach B & Zustandsänderung + bleiben, sein, werden',
              'gehen, fahren, fliegen, kommen, aufwachen, einschlafen, passieren, bleiben',
              'Gestern bin ich mit dem Bus in die Stadt gefahren.',
            ],
            highlightTone: 'emerald',
          },
          {
            cells: [
              'Perfekt mit „haben“',
              'Alle anderen Verben (Handlungen, Tätigkeiten, reflexive Verben)',
              'lernen, kaufen, arbeiten, sprechen, schreiben, beginnen, einkaufen',
              'Wir haben den ganzen Nachmittag für den Test gelernt.',
            ],
            highlightTone: 'blue',
          },
        ],
        quickTip:
          'Satzklammer im Perfekt: Hilfsverb (haben/sein) auf Position 2 — Partizip II ganz am Satzende!',
      },
      {
        title: 'Kurz-Überblick: Wechselpräpositionen (in, an, auf, unter, über, vor, hinter, neben, zwischen)',
        columns: [
          { key: 'frage', label: 'Fragewort', tone: 'default' },
          { key: 'kasus', label: 'Kasus', tone: 'akkusativ' },
          { key: 'bedeutung', label: 'Bedeutung', tone: 'default' },
          { key: 'beispiel', label: 'Beispiel', tone: 'dativ' },
        ],
        rows: [
          {
            cells: [
              'Wohin?',
              'Akkusativ (den / die / das)',
              'Richtung / Bewegung zu einem Ort',
              'Ich fahre in die Stadt. / Er legt das Buch auf den Tisch.',
            ],
            highlightTone: 'amber',
          },
          {
            cells: [
              'Wo?',
              'Dativ (dem / der / dem)',
              'Position / Ruhe an einem Ort',
              'Wir gehen im (in dem) Park spazieren. / Das Buch liegt auf dem Tisch.',
            ],
            highlightTone: 'emerald',
          },
        ],
      },
    ],
    exerciseTitle: 'Übung 2: Perfekt mit haben oder sein (10 Aufgaben)',
    exerciseInstruction:
      'Ergänzen Sie das richtige Hilfsverb (haben/sein in der passenden Form) und das Partizip II.',
    items: [
      {
        id: 1,
        type: 'fill',
        segments: ['Gestern ', ' ich mit dem Bus in die Stadt ', '. (fahren)'],
        gaps: [
          { id: 'a2-1a', canonicalAnswer: 'bin', acceptedAnswers: ['bin'], placeholder: 'haben/sein' },
          { id: 'a2-1b', canonicalAnswer: 'gefahren', acceptedAnswers: ['gefahren'], placeholder: 'Partizip II' },
        ],
        hint: 'fahren',
        explanation: 'Bewegung von A nach B → Hilfsverb „sein“ (ich bin) + unregelmäßiges Partizip II „gefahren“.',
      },
      {
        id: 2,
        type: 'fill',
        segments: ['Wir ', ' den ganzen Nachmittag für den Test ', '. (lernen)'],
        gaps: [
          { id: 'a2-2a', canonicalAnswer: 'haben', acceptedAnswers: ['haben'], placeholder: 'haben/sein' },
          { id: 'a2-2b', canonicalAnswer: 'gelernt', acceptedAnswers: ['gelernt'], placeholder: 'Partizip II' },
        ],
        hint: 'lernen',
        explanation: '„lernen“ bildet das Perfekt mit „haben“ (wir haben) + regelmäßiges Partizip II „gelernt“.',
      },
      {
        id: 3,
        type: 'fill',
        segments: ['Wann ', ' der Unterricht heute Morgen ', '? (beginnen)'],
        gaps: [
          { id: 'a2-3a', canonicalAnswer: 'hat', acceptedAnswers: ['hat'], placeholder: 'haben/sein' },
          { id: 'a2-3b', canonicalAnswer: 'begonnen', acceptedAnswers: ['begonnen'], placeholder: 'Partizip II' },
        ],
        hint: 'beginnen',
        explanation: '„beginnen“ steht mit „haben“ (hat); nicht-trennbares Verb mit „be-“ ohne ge- → „begonnen“.',
      },
      {
        id: 4,
        type: 'fill',
        segments: ['Meine Eltern ', ' letztes Jahr nach Deutschland ', '. (fliegen)'],
        gaps: [
          { id: 'a2-4a', canonicalAnswer: 'sind', acceptedAnswers: ['sind'], placeholder: 'haben/sein' },
          { id: 'a2-4b', canonicalAnswer: 'geflogen', acceptedAnswers: ['geflogen'], placeholder: 'Partizip II' },
        ],
        hint: 'fliegen',
        explanation: 'Ortswechsel (nach Deutschland) → „sind“ + „geflogen“.',
      },
      {
        id: 5,
        type: 'fill',
        segments: ['Er ', ' gestern Abend sehr spät ', '. (einschlafen)'],
        gaps: [
          { id: 'a2-5a', canonicalAnswer: 'ist', acceptedAnswers: ['ist'], placeholder: 'haben/sein' },
          { id: 'a2-5b', canonicalAnswer: 'eingeschlafen', acceptedAnswers: ['eingeschlafen'], placeholder: 'Partizip II' },
        ],
        hint: 'einschlafen',
        explanation: 'Zustandsänderung (wach → schlafend) → „ist“ + trennbares Verb „eingeschlafen“.',
      },
      {
        id: 6,
        type: 'fill',
        segments: ['Warum ', ' ihr gestern zu Hause ', '? (bleiben)'],
        gaps: [
          { id: 'a2-6a', canonicalAnswer: 'seid', acceptedAnswers: ['seid'], placeholder: 'haben/sein' },
          { id: 'a2-6b', canonicalAnswer: 'geblieben', acceptedAnswers: ['geblieben'], placeholder: 'Partizip II' },
        ],
        hint: 'bleiben',
        explanation: '„bleiben“ bildet das Perfekt immer mit „sein“ (ihr seid) + „geblieben“.',
      },
      {
        id: 7,
        type: 'fill',
        segments: ['Ich ', ' dir gestern eine lange Nachricht ', '. (schreiben)'],
        gaps: [
          { id: 'a2-7a', canonicalAnswer: 'habe', acceptedAnswers: ['habe'], placeholder: 'haben/sein' },
          { id: 'a2-7b', canonicalAnswer: 'geschrieben', acceptedAnswers: ['geschrieben'], placeholder: 'Partizip II' },
        ],
        hint: 'schreiben',
        explanation: '„schreiben“ verlangt „haben“ (ich habe) + unregelmäßiges Partizip II „geschrieben“.',
      },
      {
        id: 8,
        type: 'fill',
        segments: ['Was ', ' auf der Straße ', '? (passieren)'],
        gaps: [
          { id: 'a2-8a', canonicalAnswer: 'ist', acceptedAnswers: ['ist'], placeholder: 'haben/sein' },
          { id: 'a2-8b', canonicalAnswer: 'passiert', acceptedAnswers: ['passiert'], placeholder: 'Partizip II' },
        ],
        hint: 'passieren',
        explanation: '„passieren“ (Ereignis/Veränderung) bildet das Perfekt mit „sein“ (ist); Verben auf -ieren ohne ge- → „passiert“.',
      },
      {
        id: 9,
        type: 'fill',
        segments: ['Sie ', ' im Supermarkt Obst und Gemüse ', '. (einkaufen)'],
        gaps: [
          { id: 'a2-9a', canonicalAnswer: 'hat', acceptedAnswers: ['hat'], placeholder: 'haben/sein' },
          { id: 'a2-9b', canonicalAnswer: 'eingekauft', acceptedAnswers: ['eingekauft'], placeholder: 'Partizip II' },
        ],
        hint: 'einkaufen',
        explanation: '„einkaufen“ (Singular „Sie …“) steht mit „hat“ + trennbares Partizip II „eingekauft“.',
      },
      {
        id: 10,
        type: 'fill',
        segments: ['Am Wochenende ', ' wir lange im Park ', '. (spazieren gehen)'],
        gaps: [
          { id: 'a2-10a', canonicalAnswer: 'sind', acceptedAnswers: ['sind'], placeholder: 'haben/sein' },
          {
            id: 'a2-10b',
            canonicalAnswer: 'spazieren gegangen',
            acceptedAnswers: ['spazieren gegangen', 'spazierengegangen'],
            placeholder: 'Partizip II',
          },
        ],
        hint: 'spazieren gehen',
        explanation: 'Bewegungsverb „gehen“ → „wir sind … spazieren gegangen“.',
      },
    ],
  },

  // ======================== NIVEAU B1: THEMA 3 ========================
  {
    id: 'b1-nebensaetze-passiv',
    topicNumber: 3,
    level: 'B1',
    levelLabel: 'B1 (Mittelstufe)',
    title: 'Nebensätze (weil, obwohl, dass, wenn, damit) & Passiv',
    subtitle:
      'Konjunktionen sicher unterscheiden (Grund, Gegensatz, Bedingung, Zweck, indirekte Frage) und Vorgangspassiv im Präsens & Präteritum.',
    tables: [
      {
        title: 'Kompakt-Tabelle: Wichtige B1-Nebensätze (Verb steht am Satzende!)',
        columns: [
          { key: 'konj', label: 'Konjunktion', tone: 'accent' },
          { key: 'funktion', label: 'Bedeutung / Funktion', tone: 'nominativ' },
          { key: 'beispiel', label: 'Beispielsatz', tone: 'default' },
        ],
        rows: [
          {
            cells: ['weil', 'Grund (Kausal)', 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.'],
            highlightTone: 'blue',
          },
          {
            cells: ['obwohl', 'Gegensatz (Konzessiv)', 'Obwohl es stark regnete, gingen wir zu Fuß zum Bahnhof.'],
            highlightTone: 'rose',
          },
          {
            cells: ['dass / ob', 'Inhalt / Meinung / Ja-Nein-Frage', 'Ich bin sicher, dass du bestehst. / Ich weiß nicht, ob er kommt.'],
            highlightTone: 'violet',
          },
          {
            cells: ['wenn', 'Bedingung oder Zeit', 'Ruf mich bitte an, wenn du angekommen bist.'],
            highlightTone: 'amber',
          },
          {
            cells: ['damit', 'Zweck / Ziel (Final)', 'Er spart Geld, damit er sich bald ein Auto kaufen kann.'],
            highlightTone: 'emerald',
          },
        ],
      },
      {
        title: 'Kompakt-Tabelle: Vorgangspassiv (Handlung steht im Mittelpunkt)',
        columns: [
          { key: 'zeit', label: 'Zeitform', tone: 'default' },
          { key: 'bildung', label: 'Bildung', tone: 'akkusativ' },
          { key: 'beispiel', label: 'Beispielsatz', tone: 'dativ' },
        ],
        rows: [
          {
            cells: [
              'Präsens Passiv',
              'wird / werden + Partizip II',
              'Hier wird ein Krankenhaus gebaut. / Die Unterlagen werden geprüft.',
            ],
            highlightTone: 'blue',
          },
          {
            cells: [
              'Präteritum Passiv',
              'wurde / wurden + Partizip II',
              'Der Brief wurde gestern vom Sekretariat verschickt.',
            ],
            highlightTone: 'amber',
          },
        ],
        quickTip:
          'Merke: „wird“ = Singular (ein Krankenhaus), „werden“ = Plural (die Bewerbungsunterlagen), „wurde“ = Vergangenheit (gestern).',
      },
    ],
    exerciseTitle: 'Übung 3: Nebensätze & Passiv (10 Multiple-Choice-Aufgaben)',
    exerciseInstruction:
      'Wählen Sie jeweils die richtige Konjunktion oder Passivform (a, b oder c).',
    items: [
      {
        id: 1,
        type: 'mc',
        sentenceBefore: 'Ich lerne intensiv Deutsch, ',
        sentenceAfter: ' ich in Deutschland eine Ausbildung machen möchte.',
        options: [
          { key: 'a', label: 'obwohl' },
          { key: 'b', label: 'weil' },
          { key: 'c', label: 'damit' },
        ],
        correctKey: 'b',
        explanation: 'Der Nebensatz nennt den Grund (kausal) für das Deutschlernen → „weil“.',
      },
      {
        id: 2,
        type: 'mc',
        sentenceBefore: '',
        sentenceAfter: ' es stark regnete, gingen wir zu Fuß zum Bahnhof.',
        options: [
          { key: 'a', label: 'Weil' },
          { key: 'b', label: 'Damit' },
          { key: 'c', label: 'Obwohl' },
        ],
        correctKey: 'c',
        explanation: 'Starker Regen und trotzdem zu Fuß gehen ist ein Gegensatz (konzessiv) → „Obwohl“.',
      },
      {
        id: 3,
        type: 'mc',
        sentenceBefore: 'Er spart jeden Monat Geld, ',
        sentenceAfter: ' er sich bald ein Auto kaufen kann.',
        options: [
          { key: 'a', label: 'damit' },
          { key: 'b', label: 'dass' },
          { key: 'c', label: 'obwohl' },
        ],
        correctKey: 'a',
        explanation: 'Der Nebensatz nennt den Zweck / das Ziel des Sparens (final) → „damit“.',
      },
      {
        id: 4,
        type: 'mc',
        sentenceBefore: 'Der Brief ',
        sentenceAfter: ' gestern vom Sekretariat verschickt.',
        options: [
          { key: 'a', label: 'wird' },
          { key: 'b', label: 'wurde' },
          { key: 'c', label: 'worden' },
        ],
        correctKey: 'b',
        explanation: 'Signalwort „gestern“ verlangt Vorgangspassiv im Präteritum Singular → „wurde“.',
      },
      {
        id: 5,
        type: 'mc',
        sentenceBefore: 'Ich bin sicher, ',
        sentenceAfter: ' du die B1-Prüfung beim ersten Versuch bestehst.',
        options: [
          { key: 'a', label: 'ob' },
          { key: 'b', label: 'weil' },
          { key: 'c', label: 'dass' },
        ],
        correctKey: 'c',
        explanation: 'Nach „Ich bin sicher“ folgt eine feste Überzeugung / Aussage → „dass“.',
      },
      {
        id: 6,
        type: 'mc',
        sentenceBefore: 'Hier ',
        sentenceAfter: ' ab nächstem Monat ein neues Krankenhaus gebaut.',
        options: [
          { key: 'a', label: 'wird' },
          { key: 'b', label: 'wurde' },
          { key: 'c', label: 'ist' },
        ],
        correctKey: 'a',
        explanation: '„ab nächstem Monat“ (Gegenwart/Zukunft) + Singular „ein neues Krankenhaus“ → Vorgangspassiv Präsens „wird“.',
      },
      {
        id: 7,
        type: 'mc',
        sentenceBefore: 'Ruf mich bitte an, ',
        sentenceAfter: ' du am Bahnhof angekommen bist.',
        options: [
          { key: 'a', label: 'wenn' },
          { key: 'b', label: 'obwohl' },
          { key: 'c', label: 'damit' },
        ],
        correctKey: 'a',
        explanation: 'Zeitpunkt / Bedingung in der Zukunft („sobald / wann“) → „wenn“.',
      },
      {
        id: 8,
        type: 'mc',
        sentenceBefore: 'Die Bewerbungsunterlagen ',
        sentenceAfter: ' sorgfältig geprüft.',
        options: [
          { key: 'a', label: 'werden' },
          { key: 'b', label: 'wird' },
          { key: 'c', label: 'hat' },
        ],
        correctKey: 'a',
        explanation: '„Die Bewerbungsunterlagen“ steht im Plural → Passiv Präsens Plural: „werden“.',
      },
      {
        id: 9,
        type: 'mc',
        sentenceBefore: 'Sie geht trotzdem zur Arbeit, ',
        sentenceAfter: ' sie leicht erkältet ist.',
        options: [
          { key: 'a', label: 'weil' },
          { key: 'b', label: 'obwohl' },
          { key: 'c', label: 'damit' },
        ],
        correctKey: 'b',
        explanation: 'Das Signalwort „trotzdem“ zeigt einen klaren Gegensatz an → „obwohl“.',
      },
      {
        id: 10,
        type: 'mc',
        sentenceBefore: 'Wir wissen noch nicht genau, ',
        sentenceAfter: ' der Kurs am Montag startet.',
        options: [
          { key: 'a', label: 'dass' },
          { key: 'b', label: 'ob' },
          { key: 'c', label: 'weil' },
        ],
        correctKey: 'b',
        explanation: 'Unsicherheit / indirekte Ja-Nein-Frage („Startet der Kurs am Montag?“) → „ob“.',
      },
    ],
  },

  // ======================== NIVEAU B2: THEMA 4 ========================
  {
    id: 'b2-nomen-verb-verbindungen',
    topicNumber: 4,
    level: 'B2',
    levelLabel: 'B2 (Prüfungsniveau)',
    title: 'Nomen-Verb-Verbindungen & Prüfungswortschatz',
    subtitle:
      'Hochfrequente Funktionsverbgefüge für telc Deutsch B2 (Sprachbausteine, formelle Briefe und Diskussionen).',
    tables: [
      {
        title: 'Kompakt-Tabelle: Wichtige telc-B2-Nomen-Verb-Verbindungen',
        columns: [
          { key: 'nvv', label: 'Nomen-Verb-Verbindung', tone: 'nominativ' },
          { key: 'bedeutung', label: 'Einfache Bedeutung', tone: 'akkusativ' },
          { key: 'beispiel', label: 'Prüfungsbeispiel', tone: 'default' },
        ],
        rows: [
          {
            cells: [
              'eine Entscheidung treffen',
              'entscheiden',
              'Sie hat endlich eine endgültige Entscheidung getroffen.',
            ],
            highlightTone: 'blue',
          },
          {
            cells: [
              'zur Verfügung stehen / stellen',
              'bereit sein / anbieten',
              'Bei Fragen steht Ihnen unser Team jederzeit zur Verfügung.',
            ],
            highlightTone: 'emerald',
          },
          {
            cells: [
              'Rücksicht nehmen auf + Akk.',
              'beachten / respektieren',
              'Man muss auf Kinder und ältere Menschen Rücksicht nehmen.',
            ],
            highlightTone: 'amber',
          },
          {
            cells: [
              'in Frage kommen',
              'möglich sein / geeignet sein',
              'Für diese Stelle kommen nur Bewerber mit B2 in Frage.',
            ],
            highlightTone: 'neutral',
          },
          {
            cells: [
              'eine Rolle spielen',
              'wichtig sein',
              'Die Digitalisierung spielt eine immer größere Rolle.',
            ],
            highlightTone: 'neutral',
          },
          {
            cells: [
              'Kritik üben an + Dat.',
              'kritisieren',
              'Viele Bürger üben scharfe Kritik an den Mietpreisen.',
            ],
            highlightTone: 'rose',
          },
          {
            cells: [
              'Maßnahmen ergreifen',
              'aktiv handeln',
              'Die Regierung muss Maßnahmen gegen den Fachkräftemangel ergreifen.',
            ],
            highlightTone: 'violet',
          },
          {
            cells: [
              'auf dem Laufenden halten',
              'regelmäßig informieren',
              'Bitte halten Sie uns über den Stand auf dem Laufenden.',
            ],
            highlightTone: 'blue',
          },
        ],
        quickTip:
          'Auch sehr beliebt in B2-Briefen: „eine Auskunft erteilen / geben“ und „Fortschritte erzielen / machen“.',
      },
    ],
    exerciseTitle: 'Übung 4: Nomen-Verb-Verbindungen einsetzen (10 Aufgaben)',
    exerciseInstruction:
      'Setzen Sie das passende Verb bzw. Wort in der grammatikalisch richtigen Form ein.',
    items: [
      {
        id: 1,
        type: 'fill',
        segments: ['Bei Fragen zum Vertrag ', ' Ihnen unser Team jederzeit gerne zur Verfügung.'],
        gaps: [
          { id: 'b2-4-1', canonicalAnswer: 'steht', acceptedAnswers: ['steht'], placeholder: 'Verb' },
        ],
        explanation: 'Feste Wendung: „jemandem zur Verfügung stehen“ (3. Person Singular „unser Team“ → „steht“).',
      },
      {
        id: 2,
        type: 'fill',
        segments: ['Nach langen Überlegungen hat sie endlich eine endgültige Entscheidung ', '.'],
        gaps: [
          { id: 'b2-4-2', canonicalAnswer: 'getroffen', acceptedAnswers: ['getroffen'], placeholder: 'Partizip II' },
        ],
        explanation: 'Feste Verbindung: „eine Entscheidung treffen“ → Perfekt mit „hat … getroffen“.',
      },
      {
        id: 3,
        type: 'fill',
        segments: ['Im Straßenverkehr muss man besonders auf Kinder und ältere Menschen Rücksicht ', '.'],
        gaps: [
          { id: 'b2-4-3', canonicalAnswer: 'nehmen', acceptedAnswers: ['nehmen'], placeholder: 'Infinitiv' },
        ],
        explanation: 'Nach dem Modalverb „muss“ steht der Infinitiv: „Rücksicht nehmen auf + Akk.“.',
      },
      {
        id: 4,
        type: 'fill',
        segments: ['Für diese Stelle ', ' nur Bewerber mit guten Deutschkenntnissen in Frage.'],
        gaps: [
          { id: 'b2-4-4', canonicalAnswer: 'kommen', acceptedAnswers: ['kommen'], placeholder: 'Verb' },
        ],
        explanation: 'Feste Wendung: „in Frage kommen“; Subjekt „nur Bewerber“ steht im Plural → „kommen“.',
      },
      {
        id: 5,
        type: 'fill',
        segments: ['Die Digitalisierung ', ' in der modernen Arbeitswelt eine immer größere Rolle.'],
        gaps: [
          { id: 'b2-4-5', canonicalAnswer: 'spielt', acceptedAnswers: ['spielt'], placeholder: 'Verb' },
        ],
        explanation: 'Feste Verbindung: „eine Rolle spielen“ (Singular „Die Digitalisierung“ → „spielt“).',
      },
      {
        id: 6,
        type: 'fill',
        segments: ['Die Regierung muss dringend Maßnahmen gegen den Fachkräftemangel ', '.'],
        gaps: [
          { id: 'b2-4-6', canonicalAnswer: 'ergreifen', acceptedAnswers: ['ergreifen'], placeholder: 'Infinitiv' },
        ],
        explanation: 'Gehobener Prüfungswortschatz: „Maßnahmen ergreifen“ (nach Modalverb „muss“ im Infinitiv).',
      },
      {
        id: 7,
        type: 'fill',
        segments: ['Viele Bürger ', ' scharfe Kritik an den steigenden Mietpreisen.'],
        gaps: [
          { id: 'b2-4-7', canonicalAnswer: 'üben', acceptedAnswers: ['üben'], placeholder: 'Verb' },
        ],
        explanation: 'Feste Verbindung: „Kritik üben an + Dativ“ (Plural „Viele Bürger“ → „üben“).',
      },
      {
        id: 8,
        type: 'fill',
        segments: ['Bitte halten Sie uns über den aktuellen Stand Ihrer Bewerbung auf dem ', '.'],
        gaps: [
          { id: 'b2-4-8', canonicalAnswer: 'Laufenden', acceptedAnswers: ['Laufenden'], placeholder: 'Wort' },
        ],
        explanation: 'Feste Formel (großgeschrieben, da substantiviert): „jemanden auf dem Laufenden halten“.',
      },
      {
        id: 9,
        type: 'fill',
        segments: ['Könnten Sie mir bitte bis Freitag eine verbindliche Auskunft ', '?'],
        gaps: [
          {
            id: 'b2-4-9',
            canonicalAnswer: 'erteilen',
            acceptedAnswers: ['erteilen', 'geben'],
            placeholder: 'Verb',
          },
        ],
        explanation: 'Formell besonders typisch auf B2: „eine Auskunft erteilen“ (auch „geben“ ist richtig).',
      },
      {
        id: 10,
        type: 'fill',
        segments: ['Durch regelmäßiges Üben kann man große Fortschritte beim Sprechen ', '.'],
        gaps: [
          {
            id: 'b2-4-10',
            canonicalAnswer: 'erzielen',
            acceptedAnswers: ['erzielen', 'machen'],
            placeholder: 'Verb',
          },
        ],
        explanation: 'Auf B2-Niveau sehr stark: „Fortschritte erzielen“ (ebenso korrekt: „Fortschritte machen“).',
      },
    ],
  },

  // ======================== NIVEAU B2: THEMA 5 ========================
  {
    id: 'b2-verben-praepositionen-pronominaladverbien',
    topicNumber: 5,
    level: 'B2',
    levelLabel: 'B2 (Prüfungsniveau)',
    title: 'Verben mit festen Präpositionen & Pronominaladverbien',
    subtitle:
      'Präpositionalverben mit sicherem Kasus (Akkusativ/Dativ) sowie da(r)-Pronominaladverbien vor Nebensätzen und Infinitivsätzen.',
    tables: [
      {
        title: 'Kompakt-Tabelle: Wichtige Verben mit festen Präpositionen',
        columns: [
          { key: 'verb', label: 'Verb + Präposition', tone: 'nominativ' },
          { key: 'kasus', label: 'Kasus', tone: 'akkusativ' },
          { key: 'pron', label: 'Pronominaladverb (Sachen)', tone: 'genitiv' },
          { key: 'beispiel', label: 'Beispielsatz', tone: 'default' },
        ],
        rows: [
          {
            cells: ['sich bewerben um', '+ Akkusativ', 'darum', 'Er bewirbt sich um eine Ausbildungsstelle.'],
            highlightTone: 'blue',
          },
          {
            cells: ['sich interessieren für / sich eignen für', '+ Akkusativ', 'dafür', 'Ich eigne mich sehr gut für diese Aufgabe.'],
            highlightTone: 'blue',
          },
          {
            cells: ['sich freuen auf (Zukunft) / warten auf', '+ Akkusativ', 'darauf', 'Ich freue mich darauf, bald in Deutschland zu arbeiten.'],
            highlightTone: 'amber',
          },
          {
            cells: ['sich freuen über (Gegenwart/Verg.) / nachdenken über', '+ Akkusativ', 'darüber', 'Hast du schon darüber nachgedacht?'],
            highlightTone: 'amber',
          },
          {
            cells: ['abhängen von / erzählen von', '+ Dativ', 'davon', 'Das hängt vom Wetter ab. / Er erzählte davon.'],
            highlightTone: 'emerald',
          },
          {
            cells: ['teilnehmen an', '+ Dativ', 'daran', 'Ich nehme sehr gerne an der Veranstaltung teil.'],
            highlightTone: 'emerald',
          },
          {
            cells: ['beitragen zu', '+ Dativ', 'dazu', 'Lesen trägt wesentlich zur Erweiterung bei.'],
            highlightTone: 'violet',
          },
        ],
        quickTip:
          'Faustregel für da(r)-Wörter: Beginnt die Präposition mit einem Vokal (an, auf, über, um), steht ein „-r-“ dazwischen (daran, darauf, darüber, darum)!',
      },
    ],
    exerciseTitle: 'Übung 5: Präpositionen & Pronominaladverbien (10 Aufgaben)',
    exerciseInstruction:
      'Ergänzen Sie die richtige Präposition (ggf. verschmolzen wie vom / zur) oder das passende Pronominaladverb (darüber, davon …).',
    items: [
      {
        id: 1,
        type: 'fill',
        segments: ['Er bewirbt sich ', ' eine Ausbildungsstelle als Mechatroniker.'],
        gaps: [
          { id: 'b2-5-1', canonicalAnswer: 'um', acceptedAnswers: ['um'], placeholder: 'Präp.' },
        ],
        explanation: 'Feste Rektion: „sich bewerben um + Akkusativ“.',
      },
      {
        id: 2,
        type: 'fill',
        segments: ['Wir freuen uns schon sehr ', ' den Beginn unseres Kurses im Oktober.'],
        gaps: [
          { id: 'b2-5-2', canonicalAnswer: 'auf', acceptedAnswers: ['auf'], placeholder: 'Präp.' },
        ],
        explanation: 'Zukünftiges Ereignis („im Oktober“) → „sich freuen auf + Akkusativ“.',
      },
      {
        id: 3,
        type: 'fill',
        segments: ['Ob wir am Wochenende einen Ausflug machen, hängt ', ' dem Wetter ab.'],
        gaps: [
          {
            id: 'b2-5-3',
            canonicalAnswer: 'von',
            acceptedAnswers: ['von', 'vom'],
            placeholder: 'Präp.',
          },
        ],
        explanation: 'Feste Rektion: „abhängen von + Dativ“ (vor „dem Wetter“ steht „von“; ohne Artikel wäre es „vom Wetter“ – beide werden anerkannt).',
      },
      {
        id: 4,
        type: 'fill',
        segments: ['Vielen Dank für Ihre Einladung – ich nehme sehr gerne ', ' der Veranstaltung teil.'],
        gaps: [
          { id: 'b2-5-4', canonicalAnswer: 'an', acceptedAnswers: ['an'], placeholder: 'Präp.' },
        ],
        explanation: 'Feste Verbindung: „teilnehmen an + Dativ“.',
      },
      {
        id: 5,
        type: 'fill',
        segments: ['Hast du schon ', ' nachgedacht, welches Studienfach du wählen möchtest?'],
        gaps: [
          { id: 'b2-5-5', canonicalAnswer: 'darüber', acceptedAnswers: ['darüber'], placeholder: 'da(r)-' },
        ],
        explanation: '„nachdenken über“ vor einem Nebensatz verlangt das Pronominaladverb „darüber“.',
      },
      {
        id: 6,
        type: 'fill',
        segments: ['Regelmäßiges Lesen trägt wesentlich ', ' Erweiterung des Wortschatzes bei.'],
        gaps: [
          { id: 'b2-5-6', canonicalAnswer: 'zur', acceptedAnswers: ['zur'], placeholder: 'Präp.' },
        ],
        explanation: '„beitragen zu + Dativ“ + feminin „der Erweiterung“ → verschmolzen zu „zur“.',
      },
      {
        id: 7,
        type: 'fill',
        segments: ['Sie hat sich sehr ', ' das positive Feedback ihres Chefs gefreut.'],
        gaps: [
          { id: 'b2-5-7', canonicalAnswer: 'über', acceptedAnswers: ['über'], placeholder: 'Präp.' },
        ],
        explanation: 'Bereits erhaltenes Feedback (Gegenwart/Vergangenheit) → „sich freuen über + Akkusativ“.',
      },
      {
        id: 8,
        type: 'fill',
        segments: ['Ich bin mir nicht sicher, ob ich mich ', ' diese Aufgabe eigne.'],
        gaps: [
          { id: 'b2-5-8', canonicalAnswer: 'für', acceptedAnswers: ['für'], placeholder: 'Präp.' },
        ],
        explanation: 'Feste Rektion: „sich eignen für + Akkusativ“.',
      },
      {
        id: 9,
        type: 'fill',
        segments: ['Wir warten schon seit zwei Wochen ', ' eine Antwort von der Behörde.'],
        gaps: [
          { id: 'b2-5-9', canonicalAnswer: 'auf', acceptedAnswers: ['auf'], placeholder: 'Präp.' },
        ],
        explanation: 'Feste Rektion: „warten auf + Akkusativ“.',
      },
      {
        id: 10,
        type: 'fill',
        segments: ['Mein Bruder hat mir gestern ', ' erzählt, dass er die B2-Prüfung bestanden hat.'],
        gaps: [
          { id: 'b2-5-10', canonicalAnswer: 'davon', acceptedAnswers: ['davon'], placeholder: 'da(r)-' },
        ],
        explanation: '„erzählen von“ vor einem „dass“-Nebensatz verlangt das Pronominaladverb „davon“.',
      },
    ],
  },
];
