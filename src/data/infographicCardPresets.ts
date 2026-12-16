import type {
  InfographicCardData,
  InfographicLevel,
  InfographicPresetTopicId,
  InfographicTopicId,
  InfographicTopicOption,
} from '../types/infographicCard';

export const INFOGRAPHIC_LEVELS: readonly InfographicLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
] as const;

export const INFOGRAPHIC_LEVEL_LABELS: Record<InfographicLevel, string> = {
  A1: 'Anfänger',
  A2: 'Grundlagen erweitern',
  B1: 'Mittelstufe & telc B1',
  B2: 'Prüfungsvorbereitung telc B2 / Goethe B2',
  C1: 'Fortgeschritten & Hochschule',
};

interface LibraryCardDefinition {
  option: InfographicTopicOption;
  title: string;
  subtitleBase: string;
  leftColumn: {
    title: string;
    items: Array<{ term: string; explanation: string }>;
  };
  rightColumn: {
    title: string;
    items: Array<{ term: string; explanation: string }>;
  };
  examples: string[];
}

const INFOGRAPHIC_CARD_LIBRARY: readonly LibraryCardDefinition[] = [
  // =========================================================================
  // NIVEAU A1 (ANFÄNGER) – 5 SOFORT VERFÜGBARE KARTEN
  // =========================================================================
  {
    option: {
      id: 'a1-verben-praesens',
      level: 'A1',
      order: 1,
      label: 'Verben im Präsens (sein, haben, machen, lernen, heißen)',
      shortLabel: 'Verben im Präsens',
      defaultSubtitleHint: 'Die wichtigsten Verben für den Alltag',
    },
    title: 'Verben im Präsens',
    subtitleBase: 'Die 5 wichtigsten Verben sicher konjugieren',
    leftColumn: {
      title: 'sein & haben (Unregelmäßig)',
      items: [
        { term: 'sein · ich bin / du bist', explanation: 'er/sie/es ist · wir sind · ihr seid · sie sind' },
        { term: 'haben · ich habe / du hast', explanation: 'er/sie/es hat · wir haben · ihr habt · sie haben' },
        { term: 'ich bin aus Marokko', explanation: 'Herkunft, Beruf & Befinden mit „sein“' },
        { term: 'ich habe Zeit / Hunger', explanation: 'Besitz, Familie & Termine mit „haben“' },
        { term: 'Merksatz: du → -st / er → -t', explanation: 'fast alle Verben folgen dieser Endung' },
      ],
    },
    rightColumn: {
      title: 'machen, lernen & heißen',
      items: [
        { term: 'machen · ich mache / du machst', explanation: 'er macht · wir machen · ihr macht' },
        { term: 'lernen · ich lerne / du lernst', explanation: 'er lernt · wir lernen · ihr lernt' },
        { term: 'heißen · ich heiße / du heißt', explanation: 'er heißt · Achtung: kein extra -s bei „du“!' },
        { term: 'Regel: Stamm + Endung', explanation: 'ich -e · du -st · er/sie -t · wir/sie -en · ihr -t' },
        { term: 'Verb immer auf Position 2', explanation: 'Im Aussagesatz steht das Verb an Stelle 2' },
      ],
    },
    examples: [
      'Hallo! Ich **heiße** Amina und ich **bin** neu in Berlin.',
      'Wir **lernen** heute Deutsch und **machen** viele leichte Übungen.',
      'Er **hat** am Montag einen Kurs und **lernt** jeden Tag fleißig.',
    ],
  },
  {
    option: {
      id: 'a1-artikel',
      level: 'A1',
      order: 2,
      label: 'Bestimmte & unbestimmte Artikel (der, die, das / ein, eine)',
      shortLabel: 'Artikel (der/die/das)',
      defaultSubtitleHint: 'Maskulin, Feminin, Neutral & Plural im Überblick',
    },
    title: 'Bestimmte & unbestimmte Artikel',
    subtitleBase: 'der, die, das · ein, eine & kein einfach erklärt',
    leftColumn: {
      title: 'Bestimmte Artikel (konkret)',
      items: [
        { term: 'der (maskulin · männlich)', explanation: 'der Tisch, der Lehrer, der Tag, der Kaffee' },
        { term: 'die (feminin · weiblich)', explanation: 'die Lampe, die Schule, die Tasche, die Frau' },
        { term: 'das (neutral · sächlich)', explanation: 'das Buch, das Haus, das Kind, das Wasser' },
        { term: 'die (Plural · Mehrzahl)', explanation: 'die Tische, die Lampen, die Bücher' },
        { term: 'Lern-Tipp: Immer mit Artikel', explanation: 'Nomen nie allein, sondern direkt als „der Tisch“ lernen' },
      ],
    },
    rightColumn: {
      title: 'Unbestimmt & Verneinung',
      items: [
        { term: 'ein (maskulin & neutral)', explanation: 'ein Tisch, ein Buch · neu oder unbestimmt' },
        { term: 'eine (feminin)', explanation: 'eine Lampe, eine Frage, eine Wohnung' },
        { term: 'Plural: kein „ein“!', explanation: 'Das sind Bücher. (ohne unbestimmten Artikel)' },
        { term: 'kein / keine (Verneinung)', explanation: 'kein Tisch, kein Buch, keine Lampe, keine Kinder' },
        { term: 'Endungs-Trick (-ung, -heit, -keit)', explanation: 'Wörter auf -ung/-heit/-keit sind immer „die“!' },
      ],
    },
    examples: [
      'Das ist **ein** Buch. **Das** Buch ist sehr interessant.',
      'Ich habe **eine** Frage, aber ich habe **keine** Zeit.',
      'Hier steht **der** Tisch und dort hängen **die** Lampen.',
    ],
  },
  {
    option: {
      id: 'a1-zahlen-uhrzeit-wochentage',
      level: 'A1',
      order: 3,
      label: 'Zahlen, Uhrzeit & Wochentage (Alltag & Termine)',
      shortLabel: 'Zahlen, Uhrzeit & Tage',
      defaultSubtitleHint: 'Termine verstehen & sicher nach der Zeit fragen',
    },
    title: 'Zahlen, Uhrzeit & Wochentage',
    subtitleBase: 'Zeitangaben für Alltag, Kurs & Termine',
    leftColumn: {
      title: 'Uhrzeit (Alltag & Offiziell)',
      items: [
        { term: 'Es ist acht Uhr (08:00)', explanation: 'volle Stunde · offiziell & im Alltag gleich' },
        { term: 'Es ist Viertel nach acht (08:15)', explanation: '15 Minuten nach der vollen Stunde' },
        { term: 'Es ist halb neun (08:30)', explanation: 'Achtung: halbe Stunde VOR neun Uhr!' },
        { term: 'Es ist Viertel vor neun (08:45)', explanation: '15 Minuten vor der nächsten Stunde' },
        { term: '14:30 Uhr (vierzehn Uhr dreißig)', explanation: 'offizielle Uhrzeit bei Bahn, Arzt & Amt' },
      ],
    },
    rightColumn: {
      title: 'Wochentage & wichtige Zahlen',
      items: [
        { term: 'Montag bis Freitag', explanation: 'Montag, Dienstag, Mittwoch, Donnerstag, Freitag' },
        { term: 'am Wochenende', explanation: 'Samstag und Sonntag · Präposition: „am“' },
        { term: 'um + Uhrzeit / am + Tag', explanation: 'um 9 Uhr · am Montag · am Morgen' },
        { term: '21 = einundzwanzig', explanation: 'im Deutschen erst die Einer, dann die Zehner!' },
        { term: '100 = hundert · 1000 = tausend', explanation: 'Preise, Hausnummern & Jahreszahlen' },
      ],
    },
    examples: [
      'Der Deutschkurs beginnt **am Montag** pünktlich **um halb neun** (08:30 Uhr).',
      'Mein Zug fährt offiziell **um vierzehn Uhr dreißig** ab.',
      'Am **Wochenende** habe ich frei und besuche meine Familie.',
    ],
  },
  {
    option: {
      id: 'a1-alltagswoerter',
      level: 'A1',
      order: 4,
      label: 'Wichtige Alltagswörter (Familie, Stadt, Essen, Arbeit)',
      shortLabel: 'Wichtige Alltagswörter',
      defaultSubtitleHint: 'Grundwortschatz mit Artikel & Plural für jeden Tag',
    },
    title: 'Wichtige Alltagswörter',
    subtitleBase: 'Familie, Stadt, Essen & Arbeit auf einen Blick',
    leftColumn: {
      title: 'Familie & Essen',
      items: [
        { term: 'die Eltern / die Geschwister', explanation: 'Vater & Mutter · Bruder & Schwester (Plural)' },
        { term: 'das Frühstück / das Abendessen', explanation: 'Essen am Morgen · Essen am Abend' },
        { term: 'das Brot, die Brote', explanation: 'Grundnahrungsmittel beim Bäcker' },
        { term: 'das Wasser / der Kaffee', explanation: 'wichtige Getränke zu Hause und im Café' },
        { term: 'das Obst & das Gemüse', explanation: 'Äpfel, Bananen, Tomaten, Kartoffeln' },
      ],
    },
    rightColumn: {
      title: 'Stadt, Wohnen & Arbeit',
      items: [
        { term: 'die Wohnung, die Wohnungen', explanation: 'Zimmer, Küche, Bad – hier wohnt man' },
        { term: 'der Bahnhof, die Bahnhöfe', explanation: 'hier fahren die Züge ab und kommen an' },
        { term: 'der Supermarkt, die Supermärkte', explanation: 'dort kauft man Lebensmittel ein' },
        { term: 'die Arbeit / der Beruf', explanation: 'was man täglich beruflich macht' },
        { term: 'der Termin, die Termine', explanation: 'feste Zeit beim Arzt, Amt oder Lehrer' },
      ],
    },
    examples: [
      'Morgens esse ich **Brot** mit Käse und trinke einen **Kaffee**.',
      'Unsere **Wohnung** liegt ganz nah am **Bahnhof** und am **Supermarkt**.',
      'Am Dienstag habe ich einen wichtigen **Termin** bei meiner **Arbeit**.',
    ],
  },
  {
    option: {
      id: 'a1-hoefliche-fragen',
      level: 'A1',
      order: 5,
      label: 'Höfliche Fragen & Begrüßungen (Im Café & Alltag)',
      shortLabel: 'Höfliche Fragen & Café',
      defaultSubtitleHint: 'Freundlich grüßen, bestellen & nachfragen',
    },
    title: 'Höfliche Fragen & Begrüßungen',
    subtitleBase: 'Sympathisch sprechen im Café, Kurs & Alltag',
    leftColumn: {
      title: 'Begrüßung & Abschied',
      items: [
        { term: 'Guten Morgen / Guten Tag!', explanation: 'höfliche Begrüßung bis ca. 18 Uhr' },
        { term: 'Guten Abend! / Hallo!', explanation: 'abends formell · „Hallo“ unter Freunden' },
        { term: 'Wie geht es Ihnen / dir?', explanation: 'Danke, gut! Und Ihnen / dir?' },
        { term: 'Auf Wiedersehen! / Tschüss!', explanation: 'formeller Abschied · lockerer Abschied' },
        { term: 'Schönen Tag noch!', explanation: 'freundlicher Wunsch beim Gehen' },
      ],
    },
    rightColumn: {
      title: 'Im Café & höflich fragen',
      items: [
        { term: 'Ich möchte bitte einen Kaffee.', explanation: 'höflich bestellen (nie „ich will“ sagen!)' },
        { term: 'Haben Sie auch Tee?', explanation: 'freundliche Ja/Nein-Frage im Café' },
        { term: 'Die Rechnung, bitte! / Zahlen, bitte!', explanation: 'wenn man im Café bezahlen möchte' },
        { term: 'Entschuldigung, wie bitte?', explanation: 'höflich nachfragen, wenn man etwas nicht hört' },
        { term: 'Vielen Dank! – Gern geschehen!', explanation: 'sich bedanken und freundlich antworten' },
      ],
    },
    examples: [
      '**Guten Tag!** Ich **möchte bitte** einen Tee und ein Stück Kuchen.',
      '**Entschuldigung**, können Sie das bitte langsam wiederholen?',
      '**Zahlen, bitte!** – Vielen Dank und einen **schönen Tag noch**!',
    ],
  },

  // =========================================================================
  // NIVEAU A2 (GRUNDLAGEN ERWEITERN) – 5 SOFORT VERFÜGBARE KARTEN
  // =========================================================================
  {
    option: {
      id: 'a2-dativ-akkusativ',
      level: 'A2',
      order: 1,
      label: 'Dativ & Akkusativ (Verben & Ergänzungen)',
      shortLabel: 'Dativ & Akkusativ',
      defaultSubtitleHint: 'Wen/Was? (Akkusativ) vs. Wem? (Dativ) sicher unterscheiden',
    },
    title: 'Dativ & Akkusativ',
    subtitleBase: 'Verben, Artikel & typische Ergänzungen im Überblick',
    leftColumn: {
      title: 'Akkusativ (Wen? / Was?)',
      items: [
        { term: 'den · die · das · die (Pl.)', explanation: 'nur maskulin ändert sich: der → den / ein → einen' },
        { term: 'haben / kaufen / suchen', explanation: 'Ich kaufe einen Laptop für den Kurs.' },
        { term: 'brauchen / finden / nehmen', explanation: 'Er braucht den Schlüssel und eine Jacke.' },
        { term: 'besuchen / kennen / fragen', explanation: 'Wir besuchen morgen unseren Lehrer.' },
        { term: 'Pronomen im Akkusativ', explanation: 'mich, dich, ihn, sie, es, uns, euch, sie' },
      ],
    },
    rightColumn: {
      title: 'Dativ (Wem?)',
      items: [
        { term: 'dem · der · dem · den (+n)', explanation: 'der/das → dem · die → der · Plural → den + -n' },
        { term: 'helfen / danken / antworten', explanation: 'Ich helfe dem Nachbarn und danke der Frau.' },
        { term: 'gefallen / schmecken / passen', explanation: 'Der Kurs gefällt mir und die Suppe schmeckt uns.' },
        { term: 'gehören / gratulieren / zuhören', explanation: 'Wir gratulieren dir herzlich zum Geburtstag!' },
        { term: 'Verben mit Dativ + Akkusativ', explanation: 'geben, schenken, zeigen: Person = Dat., Sache = Akk.' },
      ],
    },
    examples: [
      'Ich schenke **meiner Schwester** (Dat.) **einen neuen Rucksack** (Akk.).',
      'Kannst du **mir** (Dat.) bitte helfen? Ich finde **den Bahnhof** (Akk.) nicht.',
      'Der Deutschkurs gefällt **den Teilnehmern** (Dat.) sehr gut.',
    ],
  },
  {
    option: {
      id: 'a2-wechselpraepositionen',
      level: 'A2',
      order: 2,
      label: 'Wechselpräpositionen (Wohin? + Akkusativ / Wo? + Dativ)',
      shortLabel: 'Wechselpräpositionen',
      defaultSubtitleHint: 'Die 9 Präpositionen: Bewegung vs. Position klar trennen',
    },
    title: 'Wechselpräpositionen',
    subtitleBase: 'Wohin? (+ Akkusativ) vs. Wo? (+ Dativ) auf einen Blick',
    leftColumn: {
      title: 'Wohin? → Akkusativ (Bewegung)',
      items: [
        { term: 'stellen / legen / setzen + Akk.', explanation: 'aktiv bewegen: Ich stelle die Tasse auf den Tisch.' },
        { term: 'hängen (aktiv) + Akk.', explanation: 'Wir hängen das Poster an die Wand.' },
        { term: 'gehen / fahren / fliegen + Akk.', explanation: 'Sie geht in die Bibliothek / ins Kino.' },
        { term: 'Artikel-Check Akkusativ', explanation: 'in den Park · auf die Straße · ins (in das) Haus' },
        { term: 'Die 9 Wechselpräpositionen', explanation: 'an, auf, hinter, in, neben, über, unter, vor, zwischen' },
      ],
    },
    rightColumn: {
      title: 'Wo? → Dativ (Position / Ruhe)',
      items: [
        { term: 'stehen / liegen / sitzen + Dat.', explanation: 'fester Ort: Die Tasse steht auf dem Tisch.' },
        { term: 'hängen (Ruhe) + Dat.', explanation: 'Das Poster hängt schon an der Wand.' },
        { term: 'sein / bleiben / wohnen + Dat.', explanation: 'Sie lernt in der Bibliothek / im Büro.' },
        { term: 'Artikel-Check Dativ', explanation: 'im (in dem) Park · an der Haltestelle · auf dem Sofa' },
        { term: 'Kurzformen merken!', explanation: 'in + dem = im · an + dem = am · in + das = ins' },
      ],
    },
    examples: [
      'Ich lege mein Handy **auf den Tisch** (Wohin? Akk.) – jetzt liegt es **auf dem Tisch** (Wo? Dat.).',
      'Wir gehen heute **ins Kino** (Wohin? Akk.) und sitzen ganz hinten **im Saal** (Wo? Dat.).',
      'Stell bitte die Schuhe **neben die Tür**, nicht **vor das Bett**!',
    ],
  },
  {
    option: {
      id: 'a2-perfekt',
      level: 'A2',
      order: 3,
      label: 'Perfekt mit haben & sein (Vergangenheit im Alltag)',
      shortLabel: 'Perfekt (haben & sein)',
      defaultSubtitleHint: 'Gesprochene Vergangenheit sicher mit Partizip II bilden',
    },
    title: 'Perfekt mit haben & sein',
    subtitleBase: 'Vergangenheit im Alltag sicher & fehlerfrei sprechen',
    leftColumn: {
      title: 'Perfekt mit „haben“ (Standard)',
      items: [
        { term: 'Regelmäßige Verben (ge-…-t)', explanation: 'lernen → hat gelernt · kaufen → hat gekauft' },
        { term: 'Unregelmäßige Verben (ge-…-en)', explanation: 'essen → hat gegessen · schreiben → hat geschrieben' },
        { term: 'Verben auf -ieren (ohne ge-!)', explanation: 'studieren → hat studiert · telefonieren → hat telefoniert' },
        { term: 'Untrennbare Präfixe (ohne ge-!)', explanation: 'verstehen → hat verstanden · besuchen → hat besucht' },
        { term: 'Trennbare Verben (-ge- in der Mitte)', explanation: 'einkaufen → hat eingekauft · anrufen → hat angerufen' },
      ],
    },
    rightColumn: {
      title: 'Perfekt mit „sein“ (Ausnahmen)',
      items: [
        { term: 'Ortswechsel (von A nach B)', explanation: 'gehen → ist gegangen · fahren → ist gefahren' },
        { term: 'Fliegen, kommen, laufen', explanation: 'ist geflogen · ist angekommen · ist gelaufen' },
        { term: 'Zustandswechsel (Veränderung)', explanation: 'aufwachen → ist aufgewacht · einschlafen → ist eingeschlafen' },
        { term: 'Wichtige Sonderfälle', explanation: 'sein → ist gewesen · bleiben → ist geblieben · passieren → ist passiert' },
        { term: 'Satzklammer beachten!', explanation: 'Hilfsverb auf Position 2, Partizip II ganz ans Satzende!' },
      ],
    },
    examples: [
      'Gestern **habe** ich lange Deutsch **gelernt** und meine Freundin **angerufen**.',
      'Am Samstag **sind** wir früh **aufgestanden** und mit dem Zug nach Köln **gefahren**.',
      'Letztes Jahr **ist** er drei Monate in München **geblieben** und **hat** viel **erlebt**.',
    ],
  },
  {
    option: {
      id: 'a2-trennbare-verben',
      level: 'A2',
      order: 4,
      label: 'Trennbare & untrennbare Verben (anfangen, verstehen, einladen)',
      shortLabel: 'Trennbare Verben',
      defaultSubtitleHint: 'Welche Vorsilben wandern ans Satzende und welche bleiben fest?',
    },
    title: 'Trennbare & untrennbare Verben',
    subtitleBase: 'Vorsilben erkennen & richtig im Satz positionieren',
    leftColumn: {
      title: 'Trennbar (Präfix betont → ans Ende)',
      items: [
        { term: 'ab-, an-, auf-, aus-, ein-, mit-, zu-', explanation: 'Vorsilbe wird betont und steht im Präsens ganz hinten' },
        { term: 'anfangen → fängt … an', explanation: 'Der Deutschkurs fängt um neun Uhr an.' },
        { term: 'einladen → lädt … ein', explanation: 'Wir laden unsere Freunde zum Essen ein.' },
        { term: 'aufstehen / einkaufen / anrufen', explanation: 'Ich stehe früh auf und kaufe Obst ein.' },
        { term: 'Perfekt mit „-ge-“ in der Mitte', explanation: 'angefangen · eingeladen · aufgestanden · eingekauft' },
      ],
    },
    rightColumn: {
      title: 'Untrennbar (Präfix bleibt fest)',
      items: [
        { term: 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer-', explanation: 'Merkhilfe: Diese 8 Vorsilben trennt man NIE!' },
        { term: 'verstehen → versteht', explanation: 'Ich verstehe die neue Grammatikregel gut.' },
        { term: 'besuchen / bezahlen / bekommen', explanation: 'Sie besucht am Wochenende ihre Großeltern.' },
        { term: 'erklären / erzählen / empfehlen', explanation: 'Prof. Khalid erklärt den Unterschied sehr klar.' },
        { term: 'Perfekt OHNE „ge-“!', explanation: 'verstanden · besucht · bezahlt · erklärt · empfohlen' },
      ],
    },
    examples: [
      'Der Unterricht **fängt** pünktlich um acht Uhr **an**, bitte komm rechtzeitig!',
      'Ich **lade** dich herzlich zu meiner Feier **ein** – ich **habe** alles schon **vorbereitet**.',
      'Er **hat** die Aufgabe sofort **verstanden** und sie seiner Gruppe **erklärt**.',
    ],
  },
  {
    option: {
      id: 'a2-einkaufen-alltag',
      level: 'A2',
      order: 5,
      label: 'Alltagswortschatz & Einkaufen (Im Geschäft & unterwegs)',
      shortLabel: 'Einkaufen & Alltag',
      defaultSubtitleHint: 'Sicher einkaufen, reklamieren & nach dem Weg fragen',
    },
    title: 'Alltagswortschatz & Einkaufen',
    subtitleBase: 'Praktische Wendungen im Geschäft, Supermarkt & unterwegs',
    leftColumn: {
      title: 'Im Geschäft & an der Kasse',
      items: [
        { term: 'Kann ich das anprobieren?', explanation: 'Kleidung in der Umkleidekabine testen' },
        { term: 'Haben Sie das eine Nummer größer?', explanation: 'nach passender Größe oder Farbe fragen' },
        { term: 'im Angebot / der Rabatt', explanation: 'reduzierter Preis · günstiger als normal' },
        { term: 'bar oder mit Karte bezahlen', explanation: 'Zahlungsmittel an der Kasse angeben' },
        { term: 'der Kassenbon / umtauschen', explanation: 'Quittung behalten, falls etwas nicht passt' },
      ],
    },
    rightColumn: {
      title: 'Unterwegs in der Stadt',
      items: [
        { term: 'die Fahrkarte / das Ticket lösen', explanation: 'Fahrschein für Bus, Straßenbahn oder Zug kaufen' },
        { term: 'umsteigen / die Haltestelle', explanation: 'Linie wechseln · Ort, wo Bus/Bahn hält' },
        { term: 'geradeaus / links / rechts abbiegen', explanation: 'klare Wegbeschreibungen verstehen' },
        { term: 'gegenüber von / an der Ecke', explanation: 'Gebäude in der Stadt genau lokalisieren' },
        { term: 'die Öffnungszeiten', explanation: 'von wann bis wann ein Laden geöffnet ist' },
      ],
    },
    examples: [
      'Entschuldigung, **kann ich** diese Jacke in Größe M **anprobieren**?',
      'Ich möchte gern **mit Karte bezahlen** – bekomme ich bitte den **Kassenbon**?',
      'Gehen Sie hier **geradeaus** und biegen Sie **an der nächsten Ecke links ab**!',
    ],
  },

  // =========================================================================
  // NIVEAU B1 (MITTELSTUFE & TELC B1) – 5 SOFORT VERFÜGBARE KARTEN
  // =========================================================================
  {
    option: {
      id: 'b1-konnektoren-satzbau',
      level: 'B1',
      order: 1,
      label: 'Konnektoren & Satzbau (weil, obwohl, trotzdem, deshalb)',
      shortLabel: 'Konnektoren & Satzbau',
      defaultSubtitleHint: 'Hauptsatz, Inversion & Nebensatz sicher verbinden',
    },
    title: 'Konnektoren & Satzbau',
    subtitleBase: 'weil, obwohl, trotzdem & deshalb sicher anwenden',
    leftColumn: {
      title: 'Hauptsatz (Position 0 & Inversion)',
      items: [
        { term: 'denn (Pos. 0 – Grund)', explanation: 'Verb bleibt auf Pos. 2: …, denn ich habe Zeit.' },
        { term: 'aber / sondern (Pos. 0)', explanation: 'Gegensatz / Korrektur ohne Verbverschiebung' },
        { term: 'deshalb / daher (Pos. 1 – Folge)', explanation: 'Inversion! Verb steht direkt danach: …, deshalb lerne ich.' },
        { term: 'trotzdem (Pos. 1 – Gegengrund)', explanation: 'Verb direkt auf Pos. 2: …, trotzdem gehe ich raus.' },
        { term: 'außerdem / danach (Pos. 1)', explanation: 'Reihenfolge & Zusatz: …, außerdem brauche ich Ruhe.' },
      ],
    },
    rightColumn: {
      title: 'Nebensatz (Verb am Ende!)',
      items: [
        { term: 'weil / da (Begründung)', explanation: 'konjugiertes Verb steht ganz am Satzende' },
        { term: 'obwohl (Widerspruch)', explanation: 'Gegenstück zu „trotzdem“ mit Verb am Ende' },
        { term: 'wenn / falls (Bedingung)', explanation: 'Wenn ich Zeit habe, besuche ich dich.' },
        { term: 'dass (Aussage / Meinung)', explanation: 'Ich finde, dass dieser Kurs sehr hilfreich ist.' },
        { term: 'damit / um … zu (Ziel)', explanation: '„um … zu“ bei gleichem Subjekt, „damit“ bei zwei Subjekten' },
      ],
    },
    examples: [
      'Ich lerne intensiv Deutsch, **weil** ich die telc-B1-Prüfung sicher **bestehen möchte**.',
      'Es regnet heute stark, **trotzdem fahre** ich mit dem Fahrrad zur Sprachschule.',
      '**Obwohl** die Aufgabe anspruchsvoll **war**, hat sie alle Fragen richtig beantwortet.',
    ],
  },
  {
    option: {
      id: 'b1-tekamolo',
      level: 'B1',
      order: 2,
      label: 'TeKaMoLo-Wortstellung (Temporal, Kausal, Modal, Lokal)',
      shortLabel: 'TeKaMoLo-Wortstellung',
      defaultSubtitleHint: 'Die natürliche Reihenfolge aller Angaben im deutschen Satz',
    },
    title: 'TeKaMoLo-Wortstellung',
    subtitleBase: 'Temporal · Kausal · Modal · Lokal leicht gemerkt',
    leftColumn: {
      title: 'Die 4 Bausteine (Te · Ka · Mo · Lo)',
      items: [
        { term: 'Te – Temporal (Wann? Wie oft?)', explanation: 'heute, um 8 Uhr, jeden Abend, am Montag' },
        { term: 'Ka – Kausal (Warum? Weshalb?)', explanation: 'wegen der Prüfung, aus Freude, wegen des Regens' },
        { term: 'Mo – Modal (Wie? Womit?)', explanation: 'schnell, sehr gern, mit dem Zug, allein' },
        { term: 'Lo – Lokal (Wo? Wohin?)', explanation: 'nach Berlin, in die Bibliothek, zu Hause' },
        { term: 'Goldener Merksatz', explanation: 'Erst Zeit, dann Grund, dann Art & Weise, zuletzt der Ort!' },
      ],
    },
    rightColumn: {
      title: 'Satzbau-Tricks für die Prüfung',
      items: [
        { term: 'Verb fest auf Position 2', explanation: 'Auch bei vielen Angaben bleibt das Verb auf Stelle 2' },
        { term: 'Betonung auf Position 1', explanation: 'Ein Baustein (oft Temporal) darf nach vorn rutschen' },
        { term: 'Satzklammer schließen', explanation: 'Infinitiv, Partizip II oder trennbares Präfix ans Ende' },
        { term: 'Pronomen zuerst!', explanation: 'Personalpronomen stehen VOR den TeKaMoLo-Angaben' },
        { term: 'Nicht alle 4 sind Pflicht', explanation: 'Auch 2 oder 3 Angaben folgen exakt derselben Ordnung' },
      ],
    },
    examples: [
      'Er fährt **heute** (Te) **wegen eines Termins** (Ka) **mit dem Zug** (Mo) **nach München** (Lo).',
      'Wir lernen **jeden Abend** (Te) **mit großer Motivation** (Mo) **in der Bibliothek** (Lo).',
      '**Morgen** (Te) bleibe ich **wegen meiner Erkältung** (Ka) **leider** (Mo) **zu Hause** (Lo).',
    ],
  },
  {
    option: {
      id: 'b1-verben-praepositionen',
      level: 'B1',
      order: 3,
      label: 'Verben mit Präpositionen (warten auf, sich freuen über/auf)',
      shortLabel: 'Verben + Präpositionen',
      defaultSubtitleHint: 'Feste Verbindungen mit dem richtigen Kasus & da-/wo-Wörtern',
    },
    title: 'Verben mit Präpositionen',
    subtitleBase: 'Akkusativ, Dativ & der Unterschied „freuen auf / über“',
    leftColumn: {
      title: 'Mit Akkusativ',
      items: [
        { term: 'warten auf + Akk.', explanation: 'Ich warte schon lange auf die Antwort.' },
        { term: 'sich freuen auf + Akk.', explanation: 'Zukunft (Vorfreude): Ich freue mich auf den Urlaub.' },
        { term: 'sich freuen über + Akk.', explanation: 'Gegenwart/Vergangenheit: Ich freue mich über das Geschenk.' },
        { term: 'denken an + Akk.', explanation: 'Sie denkt oft an ihre Familie in Marokko.' },
        { term: 'sich interessieren für / bewerben um', explanation: 'Er bewirbt sich um einen Ausbildungsplatz.' },
      ],
    },
    rightColumn: {
      title: 'Mit Dativ & Pronominaladverbien',
      items: [
        { term: 'teilnehmen an + Dat.', explanation: 'Ich nehme regelmäßig am B1-Kurs teil.' },
        { term: 'träumen von + Dat.', explanation: 'Sie träumt von einer Karriere in Deutschland.' },
        { term: 'fragen nach / telefonieren mit + Dat.', explanation: 'Er fragt nach dem Weg zum Bahnhof.' },
        { term: 'zufrieden sein mit + Dat.', explanation: 'Wir sind mit dem Ergebnis sehr zufrieden.' },
        { term: 'Sachen: da(r)- / wo(r)-', explanation: 'Worauf wartest du? – Ich warte darauf!' },
      ],
    },
    examples: [
      'Ich **freue mich sehr auf** die Prüfung und **nehme intensiv am** Vorbereitungskurs teil.',
      'Sie **freut sich über** die Zusage und **wartet auf** den Arbeitsvertrag.',
      '**Wofür** interessierst du dich? – Ich interessiere mich sehr **für** Pflege und Medizin.',
    ],
  },
  {
    option: {
      id: 'b1-relativsaetze-adjektive',
      level: 'B1',
      order: 4,
      label: 'Relativsätze & Adjektivdeklination (im Alltag & Beruf)',
      shortLabel: 'Relativsätze & Adjektive',
      defaultSubtitleHint: 'Personen & Dinge präzise beschreiben (telc B1)',
    },
    title: 'Relativsätze & Adjektivdeklination',
    subtitleBase: 'Präziser beschreiben in Briefen, Berichten & Gesprächen',
    leftColumn: {
      title: 'Relativsätze (Nebensatz → Verb am Ende)',
      items: [
        { term: 'Nominativ: der / die / das / die', explanation: 'Der Kollege, der neben mir sitzt, ist sehr nett.' },
        { term: 'Akkusativ: den / die / das / die', explanation: 'Die E-Mail, die ich gestern schrieb, war wichtig.' },
        { term: 'Dativ: dem / der / dem / denen', explanation: 'Die Freunde, denen ich helfe, lernen schnell.' },
        { term: 'Mit Präposition: in dem / mit der', explanation: 'Die Stadt, in der ich wohne, ist sehr ruhig.' },
        { term: 'Genus vom Bezugswort, Kasus vom Verb!', explanation: 'Erst Geschlecht suchen, dann Kasus im Relativsatz prüfen' },
      ],
    },
    rightColumn: {
      title: 'Adjektivendungen (Kurz-System)',
      items: [
        { term: 'Nach der/die/das (Nom.): immer -e', explanation: 'der neue Job · die nette Chefin · das große Büro' },
        { term: 'Nach der/die/das (Dat. & Pl.): immer -en', explanation: 'mit dem neuen Kollegen · die guten Ergebnisse' },
        { term: 'Nach ein/kein (Nom.): Signal zeigen!', explanation: 'ein neuer Job (-er) · eine nette Frau (-e) · ein gutes Buch (-es)' },
        { term: 'Maskulin Akkusativ: immer -en', explanation: 'Ich suche einen zuverlässigen Partner.' },
        { term: 'Ohne Artikel: Artikel-Endung ans Adjektiv', explanation: 'frischer Kaffee · kaltes Wasser · nette Menschen' },
      ],
    },
    examples: [
      'Ich suche **einen interessanten Ausbildungsplatz**, **der** gute Perspektiven bietet.',
      'Die Lehrerin, **mit der** wir jeden Tag üben, erklärt auch **schwierige Themen** leicht.',
      'Das sind die wichtigsten Unterlagen, **die** wir für **den neuen Vertrag** brauchen.',
    ],
  },
  {
    option: {
      id: 'b1-redewendungen-beruf',
      level: 'B1',
      order: 5,
      label: 'Redewendungen & Ausdrücke im Beruf / Ausbildung',
      shortLabel: 'Ausdrücke Beruf & Ausbildung',
      defaultSubtitleHint: 'Natürlich & professionell am Arbeitsplatz kommunizieren',
    },
    title: 'Ausdrücke im Beruf & in der Ausbildung',
    subtitleBase: 'Typische Wendungen für Vorstellungsgespräch & Teamalltag',
    leftColumn: {
      title: 'Teamwork & Verantwortung',
      items: [
        { term: 'Verantwortung übernehmen', explanation: 'zuverlässig für eine Aufgabe einstehen' },
        { term: 'am Ball bleiben', explanation: 'konsequent weiterüben und nicht aufgeben' },
        { term: 'eine Lösung finden', explanation: 'ein Problem konstruktiv im Team klären' },
        { term: 'Hand in Hand arbeiten', explanation: 'im Team sehr eng und gut zusammenarbeiten' },
        { term: 'auf dem Laufenden bleiben', explanation: 'immer über aktuelle Neuigkeiten informiert sein' },
      ],
    },
    rightColumn: {
      title: 'Termine, Planung & Bewerbung',
      items: [
        { term: 'unter Zeitdruck stehen', explanation: 'eine Aufgabe sehr schnell erledigen müssen' },
        { term: 'einen guten Eindruck machen', explanation: 'positiv und professionell wirken' },
        { term: 'Bescheid geben / sagen', explanation: 'jemanden kurz und verbindlich informieren' },
        { term: 'auf Nummer sicher gehen', explanation: 'vorher genau prüfen, kein Risiko eingehen' },
        { term: 'Erfahrungen sammeln', explanation: 'durch Praxis neues Wissen erwerben' },
      ],
    },
    examples: [
      'In meiner Ausbildung möchte ich viel **Erfahrung sammeln** und **Verantwortung übernehmen**.',
      'Bitte **gib mir kurz Bescheid**, sobald der Termin mit dem Chef feststeht.',
      'Im Krankenhaus arbeiten Pflegekräfte und Ärzte jeden Tag **Hand in Hand**.',
    ],
  },

  // =========================================================================
  // NIVEAU B2 (PRÜFUNGSVORBEREITUNG TELC B2 / GOETHE B2) – 5 KARTEN
  // =========================================================================
  {
    option: {
      id: 'b2-redewendungen-alltag',
      level: 'B2',
      order: 1,
      label: 'Redewendungen – Umgangssprache im Alltag (wie „Redewendungen.jpeg“)',
      shortLabel: 'Redewendungen (Alltag)',
      defaultSubtitleHint: 'Beliebte deutsche Redewendungen sofort verstehen & anwenden',
    },
    title: 'Redewendungen & Umgangssprache',
    subtitleBase: 'Häufige Alltagsausdrücke verstehen & natürlich anwenden',
    leftColumn: {
      title: 'Glück, Pech & Verstehen',
      items: [
        { term: 'Ich verstehe nur Bahnhof', explanation: 'gar nichts verstehen, völlig ratlos sein' },
        { term: 'Schwein haben', explanation: 'unerwartet sehr viel Glück haben' },
        { term: 'jemandem die Daumen drücken', explanation: 'jemandem viel Glück und Erfolg wünschen' },
        { term: 'auf dem Schlauch stehen', explanation: 'etwas im Moment einfach nicht begreifen' },
        { term: 'Tomaten auf den Augen haben', explanation: 'etwas ganz Offensichtliches übersehen' },
      ],
    },
    rightColumn: {
      title: 'Fehler, Ärger & Ehrlichkeit',
      items: [
        { term: 'ins Fettnäpfchen treten', explanation: 'aus Versehen etwas Peinliches sagen oder tun' },
        { term: 'die Nase voll haben', explanation: 'von einer Sache genervt sein, genug haben' },
        { term: 'den Nagel auf den Kopf treffen', explanation: 'genau das Richtige sagen oder erkennen' },
        { term: 'aus einer Mücke einen Elefanten machen', explanation: 'eine Kleinigkeit stark übertreiben' },
        { term: 'etwas auf die lange Bank schieben', explanation: 'eine wichtige Aufgabe immer wieder aufschieben' },
      ],
    },
    examples: [
      'Bei diesem schnellen Dialekt **habe ich nur Bahnhof verstanden**, aber du **drückst mir ja die Daumen**!',
      'Da **hast du wirklich Schwein gehabt** – du bist fast **ins Fettnäpfchen getreten**.',
      'Schieb die Prüfungsvorbereitung nicht **auf die lange Bank**, sonst wird es knapp!',
    ],
  },
  {
    option: {
      id: 'b2-redewendungen-beruf',
      level: 'B2',
      order: 2,
      label: 'Redewendungen – Diskussion, Meinung & Beruf',
      shortLabel: 'Redewendungen (Beruf)',
      defaultSubtitleHint: 'Stark argumentieren in telc B2 Sprechen & Schreiben',
    },
    title: 'Redewendungen: Diskussion & Beruf',
    subtitleBase: 'Überzeugend argumentieren, verhandeln & Stellung beziehen',
    leftColumn: {
      title: 'Organisation & Entscheidung',
      items: [
        { term: 'alles unter einen Hut bringen', explanation: 'Familie, Beruf und Lernen gut koordinieren' },
        { term: 'etwas in Kauf nehmen', explanation: 'einen Nachteil für ein größeres Ziel akzeptieren' },
        { term: 'einen Kompromiss eingehen', explanation: 'beide Seiten geben nach, um sich zu einigen' },
        { term: 'auf dem Spiel stehen', explanation: 'etwas Wichtiges ist ernsthaft in Gefahr' },
        { term: 'eine tragende Rolle spielen', explanation: 'besonders wichtig und entscheidend sein' },
      ],
    },
    rightColumn: {
      title: 'Gespräch, Kritik & Klarheit',
      items: [
        { term: 'etwas zur Sprache bringen', explanation: 'ein wichtiges Thema offen ansprechen' },
        { term: 'auf den Punkt kommen', explanation: 'ohne Umwege das Wichtigste sagen' },
        { term: 'unter vier Augen sprechen', explanation: 'ein vertrauliches Gespräch zu zweit führen' },
        { term: 'Stellung zu etwas beziehen', explanation: 'seine eigene Meinung klar begründen' },
        { term: 'ins Gewicht fallen', explanation: 'einen großen Einfluss auf das Ergebnis haben' },
      ],
    },
    examples: [
      'Es ist nicht leicht, Beruf und Sprachkurs **unter einen Hut zu bringen**, aber man muss Opfer **in Kauf nehmen**.',
      'In der Sitzung möchte ich das Thema Homeoffice offen **zur Sprache bringen**.',
      'Wenn beide Seiten **einen Kompromiss eingehen**, finden wir eine faire Lösung für alle.',
    ],
  },
  {
    option: {
      id: 'b2-konjunktiv2',
      level: 'B2',
      order: 3,
      label: 'Konjunktiv II & Höflichkeit / Irrealität (könnte, würde, hätte, wäre)',
      shortLabel: 'Konjunktiv II (B2)',
      defaultSubtitleHint: 'Höfliche Bitten, irreale Wünsche & Vergangenheit im Konjunktiv II',
    },
    title: 'Konjunktiv II: Höflichkeit & Irrealität',
    subtitleBase: 'könnte, würde, hätte, wäre & Konjunktiv II der Vergangenheit',
    leftColumn: {
      title: 'Gegenwart (Höflichkeit & Wünsche)',
      items: [
        { term: 'wäre / hätte (direkte Formen)', explanation: 'Wenn ich Zeit hätte, wäre ich sofort dabei.' },
        { term: 'könnte / müsste / sollte / dürfte', explanation: 'Könnten Sie mir bitte weiterhelfen? (sehr höflich)' },
        { term: 'würde + Infinitiv (Standard)', explanation: 'Ich würde gern in Deutschland arbeiten.' },
        { term: 'Irrealer Wunsch (wenn … doch / nur)', explanation: 'Hätte ich doch bloß mehr Zeit zum Üben!' },
        { term: 'Irrealer Vergleich (als ob + Verb Ende)', explanation: 'Er spricht Deutsch, als ob er hier geboren wäre.' },
      ],
    },
    rightColumn: {
      title: 'Vergangenheit (Rückblick & Kritik)',
      items: [
        { term: 'hätte / wäre + Partizip II', explanation: 'Wenn ich früher gelernt hätte, wäre ich ruhiger gewesen.' },
        { term: 'hätte + Infinitiv + Modalverb', explanation: 'Du hättest mich vorher anrufen können!' },
        { term: 'Ohne „wenn“: Verb auf Position 1!', explanation: 'Hätte ich das gewusst, hätte ich anders reagiert.' },
        { term: 'B2-Beschwerde & Bitte', explanation: 'Ich wäre Ihnen sehr dankbar, wenn Sie dies prüfen könnten.' },
        { term: 'Ratschlag geben (An deiner Stelle …)', explanation: 'An deiner Stelle würde ich die Prüfung im Mai ablegen.' },
      ],
    },
    examples: [
      '**Könnten** Sie mir bitte mitteilen, ob ein früherer Prüfungstermin möglich **wäre**?',
      '**Hätte** ich den Vertrag genauer gelesen, **wäre** dieses Missverständnis nicht **passiert**.',
      'An Ihrer Stelle **würde** ich direkt eine schriftliche Beschwerde einreichen.',
    ],
  },
  {
    option: {
      id: 'b2-passiv-fvg',
      level: 'B2',
      order: 4,
      label: 'Passiv & Funktionsverbgefüge (wird durchgeführt, zur Verfügung stehen)',
      shortLabel: 'Passiv & FVG (B2)',
      defaultSubtitleHint: 'Sachlicher Prüfungsstil für formelle Briefe & Sprachbausteine',
    },
    title: 'Passiv & Funktionsverbgefüge',
    subtitleBase: 'Sachlicher Stil für telc B2 Schreiben & Sprachbausteine',
    leftColumn: {
      title: 'Passivformen & Ersatzformen',
      items: [
        { term: 'Vorgangspassiv: werden + Partizip II', explanation: 'Der Antrag wird heute geprüft / wurde genehmigt.' },
        { term: 'Zustandspassiv: sein + Partizip II', explanation: 'Das Formular ist bereits ausgefüllt (Ergebnis).' },
        { term: 'Passiv mit Modalverb', explanation: 'Die Unterlagen müssen pünktlich eingereicht werden.' },
        { term: 'sich lassen + Infinitiv (= können)', explanation: 'Das Problem lässt sich schnell lösen.' },
        { term: 'sein + zu + Infinitiv (= müssen/können)', explanation: 'Die Frist ist unbedingt einzuhalten.' },
      ],
    },
    rightColumn: {
      title: 'Wichtige Funktionsverbgefüge (B2)',
      items: [
        { term: 'zur Verfügung stehen / stellen', explanation: 'vorhanden sein / jemandem bereitstellen' },
        { term: 'eine Entscheidung treffen', explanation: 'statt einfach „entscheiden“ (gehobener Stil)' },
        { term: 'in Anspruch nehmen', explanation: 'eine Leistung oder Hilfe offiziell nutzen' },
        { term: 'Rücksicht nehmen auf + Akk.', explanation: 'andere beachten und respektieren' },
        { term: 'eine Maßnahme durchführen', explanation: 'eine geplante Aktion offiziell umsetzen' },
      ],
    },
    examples: [
      'Alle wichtigen Unterlagen **werden** rechtzeitig geprüft und **stehen** Ihnen online **zur Verfügung**.',
      'Für Fragen **lässt sich** jederzeit ein persönlicher Beratungstermin **vereinbaren**.',
      'Bevor wir **eine Entscheidung treffen**, sollten wir alle Angebote **in Anspruch nehmen**.',
    ],
  },
  {
    option: {
      id: 'b2-nominalisierung',
      level: 'B2',
      order: 5,
      label: 'Nominalisierung & gehobener Ausdruck (Schreiben & Sprechen B2)',
      shortLabel: 'Nominalisierung (B2)',
      defaultSubtitleHint: 'Nebensätze elegant in kompakte Nomen-Strukturen umwandeln',
    },
    title: 'Nominalisierung & gehobener Ausdruck',
    subtitleBase: 'Verbalstil vs. Nominalstil für B2-Briefe & Vorträge',
    leftColumn: {
      title: 'Präposition + Nomen (Nominalstil)',
      items: [
        { term: 'wegen + Genitiv (statt „weil“)', explanation: 'wegen der hohen Kosten · wegen des schlechten Wetters' },
        { term: 'trotz + Genitiv (statt „obwohl“)', explanation: 'trotz der intensiven Vorbereitung · trotz des Stresses' },
        { term: 'während + Genitiv (statt „während“)', explanation: 'während des gesamten Kurses · während der Arbeitszeit' },
        { term: 'bei + Dativ (statt „wenn“)', explanation: 'bei Interesse · bei weiteren Rückfragen' },
        { term: 'zur + Nomen (statt „um … zu“)', explanation: 'zur Verbesserung der Sprachkenntnisse' },
      ],
    },
    rightColumn: {
      title: 'Typische Nomen-Bildungen (B2)',
      items: [
        { term: 'Verb + -ung (immer „die“)', explanation: 'prüfen → die Prüfung · verbessern → die Verbesserung' },
        { term: 'Infinitiv als Nomen (immer „das“)', explanation: 'lernen → das Lernen · teilnehmen → das Teilnehmen' },
        { term: 'Adjektiv + -heit / -keit (immer „die“)', explanation: 'sicher → die Sicherheit · pünktlich → die Pünktlichkeit' },
        { term: 'nach Abschluss / vor Beginn', explanation: 'nach Abschluss des Studiums · vor Beginn der Arbeit' },
        { term: 'aufgrund + Genitiv', explanation: 'aufgrund Ihrer Anzeige bewerbe ich mich um die Stelle' },
      ],
    },
    examples: [
      '**Aufgrund Ihrer Anzeige** bewerbe ich mich um die ausgeschriebene Ausbildungsstelle.',
      '**Trotz des hohen Zeitdrucks** gelang dem Team **die pünktliche Fertigstellung** des Projekts.',
      '**Bei weiteren Rückfragen** stehe ich Ihnen **nach Abschluss** des Kurses gern zur Verfügung.',
    ],
  },

  // =========================================================================
  // NIVEAU C1 (FORTGESCHRITTEN) – 5 SOFORT VERFÜGBARE KARTEN
  // =========================================================================
  {
    option: {
      id: 'c1-wendungen-stilmittel',
      level: 'C1',
      order: 1,
      label: 'Gehobene Wendungen & Stilmittel (Argumentation & Debatte)',
      shortLabel: 'Argumentation & Stilmittel',
      defaultSubtitleHint: 'Differenziert abwägen & pointiert debattieren (telc C1 / Goethe C1)',
    },
    title: 'Gehobene Wendungen & Argumentation',
    subtitleBase: 'Überzeugend abwägen, einräumen & zuspitzen in Debatten',
    leftColumn: {
      title: 'These, Abwägung & Einwand',
      items: [
        { term: 'Es liegt auf der Hand, dass …', explanation: 'etwas ist offensichtlich und kaum bestreitbar' },
        { term: 'Dem lässt sich entgegenhalten, dass …', explanation: 'elegantes Einleiten eines Gegenarguments' },
        { term: 'Nicht außer Acht lassen darf man …', explanation: 'einen oft übersehenen Aspekt betonen' },
        { term: 'Einerseits … andererseits fällt ins Gewicht …', explanation: 'zwei Seiten strukturiert gegeneinander abwägen' },
        { term: 'Es steht außer Frage, dass …', explanation: 'einen unstrittigen Grundsatz klar markieren' },
      ],
    },
    rightColumn: {
      title: 'Zuspitzung, Konsequenz & Fazit',
      items: [
        { term: 'Daraus lässt sich der Schluss ziehen …', explanation: 'logische Folgerung präzise formulieren' },
        { term: 'Dies trägt maßgeblich dazu bei, dass …', explanation: 'entscheidenden Einfluss sachlich hervorheben' },
        { term: 'Im Hinblick auf + Akk.', explanation: 'Perspektive oder Bezugsrahmen klar setzen' },
        { term: 'Zusammenfassend lässt sich festhalten …', explanation: 'souveräner Abschluss einer Stellungnahme' },
        { term: 'Zweischneidiges Schwert', explanation: 'eine Entwicklung mit klaren Vor- und Nachteilen' },
      ],
    },
    examples: [
      '**Es liegt auf der Hand, dass** Digitalisierung Chancen bietet; **dem lässt sich jedoch entgegenhalten**, dass Datenschutz gestärkt werden muss.',
      '**Nicht außer Acht lassen darf man** den sozialen Faktor **im Hinblick auf** Chancengleichheit.',
      '**Zusammenfassend lässt sich festhalten**, dass diese Reform ein **zweischneidiges Schwert** bleibt.',
    ],
  },
  {
    option: {
      id: 'c1-partizipialattribute',
      level: 'C1',
      order: 2,
      label: 'Partizipialattribute & komplexe Satzgefüge',
      shortLabel: 'Partizipialattribute (C1)',
      defaultSubtitleHint: 'Relativsätze präzise in kompakte Linksattribute umformen',
    },
    title: 'Partizipialattribute & Satzgefüge',
    subtitleBase: 'Partizip I (aktiv/gleichzeitig) vs. Partizip II (passiv/abgeschlossen)',
    leftColumn: {
      title: 'Partizip I (Aktiv · gleichzeitig)',
      items: [
        { term: 'Infinitiv + -d + Adjektivendung', explanation: 'wachsend → die rasch wachsende Bevölkerung' },
        { term: 'Ersetzt aktiven Relativsatz', explanation: 'die Studenten, die laut diskutieren → die laut diskutierenden Studenten' },
        { term: 'Mit Ergänzungen davor (Klammer!)', explanation: 'die seit Jahren intensiv forschenden Wissenschaftler' },
        { term: 'Gerundiv: zu + Partizip I (passiv!)', explanation: 'ein kaum zu lösendes Problem (= das kaum gelöst werden kann)' },
        { term: 'Lesetipp: Von rechts nach links', explanation: 'Erst Artikel + Nomen lesen, dann die Erweiterung dazwischen!' },
      ],
    },
    rightColumn: {
      title: 'Partizip II (Passiv · abgeschlossen)',
      items: [
        { term: 'Partizip II + Adjektivendung', explanation: 'geprüft → die sorgfältig geprüften Ergebnisse' },
        { term: 'Ersetzt passiven Relativsatz', explanation: 'der Antrag, der gestern gestellt wurde → der gestern gestellte Antrag' },
        { term: 'Komplexe Erweiterung möglich', explanation: 'die von der Kommission beschlossenen Maßnahmen' },
        { term: 'Intransitive Verben mit „sein“', explanation: 'der erst spät angekommene Zug (abgeschlossen, aktiv!)' },
        { term: 'Stilregel für C1-Texte', explanation: 'Kompakt einsetzen – nie zu viele Klammern verschachteln!' },
      ],
    },
    examples: [
      'Die **von der Universität veröffentlichte Studie** zeigt ein **stetig steigendes** Interesse an Fachkräften.',
      'Dies ist eine **nicht zu unterschätzende Herausforderung** für die **weltweit vernetzte Wirtschaft**.',
      'Der **erst gestern eingereichte Antrag** wurde bereits von der zuständigen Behörde bearbeitet.',
    ],
  },
  {
    option: {
      id: 'c1-modalpartikeln',
      level: 'C1',
      order: 3,
      label: 'Modalpartikeln mit Bedeutungsnuancen (ja, doch, eben, halt, mal)',
      shortLabel: 'Modalpartikeln (C1)',
      defaultSubtitleHint: 'Feine Haltung, Emotion & Natürlichkeit wie Muttersprachler',
    },
    title: 'Modalpartikeln & Bedeutungsnuancen',
    subtitleBase: 'ja, doch, eben, halt & mal treffsicher im Gespräch nutzen',
    leftColumn: {
      title: 'ja · doch · mal (Alltag & Nuance)',
      items: [
        { term: 'ja (gemeinsames Wissen / Staunen)', explanation: 'Du weißt ja, dass die Prüfung bald ist. / Das ist ja toll!' },
        { term: 'doch (Widerspruch / Erinnerung)', explanation: 'Das habe ich dir doch gesagt! / Komm doch rein!' },
        { term: 'mal (Abmilderung / Höflichkeit)', explanation: 'Kannst du mir mal helfen? (klingt locker & freundlich)' },
        { term: 'denn (Interesse in Fragen)', explanation: 'Wo wohnst du denn? (wärmer als ohne „denn“)' },
        { term: 'wohl (Vermutung / Unsicherheit)', explanation: 'Er hat den Zug wohl verpasst. (= wahrscheinlich)' },
      ],
    },
    rightColumn: {
      title: 'eben · halt · bloß · eigentlich',
      items: [
        { term: 'eben / halt (Unveränderlichkeit)', explanation: 'Das ist eben/halt so – man kann es nicht ändern.' },
        { term: 'bloß / nur (Dringlichkeit / Warnung)', explanation: 'Vergiss bloß deinen Ausweis nicht!' },
        { term: 'eigentlich (Höflicher Themenwechsel)', explanation: 'Was machst du eigentlich nach dem Studium?' },
        { term: 'schon (Beruhigung / Einschränkung)', explanation: 'Das klappt schon! (= mach dir keine Sorgen)' },
        { term: 'Stellungsregel im Satz', explanation: 'Unbetont im Mittelfeld, NACH dem Verb & Pronomen!' },
      ],
    },
    examples: [
      'Du weißt **ja**, dass Grammatik Zeit braucht – das ist **eben** ein Prozess, aber das klappt **schon**!',
      'Schau dir diesen Satz **doch mal** genau an – fällt dir **denn** kein Unterschied auf?',
      'Vergiss **bloß** nicht deine Anmeldung; das wäre **halt** wirklich schade.',
    ],
  },
  {
    option: {
      id: 'c1-fvg-praepositionale',
      level: 'C1',
      order: 4,
      label: 'Präpositionale Satzglieder & Funktionsverbgefüge (C1)',
      shortLabel: 'Präpositional & FVG (C1)',
      defaultSubtitleHint: 'Hochsprachliche Verbindungen für Wissenschaft, Recht & Beruf',
    },
    title: 'Präpositionale Satzglieder & FVG',
    subtitleBase: 'Präzise Genitiv-Präpositionen & gehobene Funktionsverbgefüge',
    leftColumn: {
      title: 'Präpositionale Satzglieder (C1)',
      items: [
        { term: 'anlässlich + Genitiv', explanation: 'anlässlich des Jubiläums (= aus Anlass von)' },
        { term: 'infolge + Genitiv', explanation: 'infolge des Klimawandels (= als direkte Folge von)' },
        { term: 'mittels / anhand + Genitiv', explanation: 'anhand konkreter Daten (= mit Hilfe von)' },
        { term: 'ungeachtet + Genitiv', explanation: 'ungeachtet aller Kritik (= trotz aller Kritik)' },
        { term: 'im Zuge + Genitiv', explanation: 'im Zuge der Reform (= während / im Verlauf von)' },
      ],
    },
    rightColumn: {
      title: 'Funktionsverbgefüge auf C1-Niveau',
      items: [
        { term: 'in Betracht ziehen', explanation: 'ernsthaft erwägen / als Option bedenken' },
        { term: 'in Frage stellen', explanation: 'etwas kritisch anzweifeln' },
        { term: 'zum Ausdruck bringen', explanation: 'eine Haltung oder ein Gefühl klar äußern' },
        { term: 'auf Widerstand stoßen', explanation: 'Ablehnung oder Gegenwehr erfahren' },
        { term: 'Rechnung tragen + Dat.', explanation: 'einen wichtigen Umstand angemessen berücksichtigen' },
      ],
    },
    examples: [
      '**Infolge** steigender Energiepreise ziehen viele Betriebe neue Modelle **in Betracht**.',
      '**Ungeachtet** erster Bedenken stieß der Vorschlag im Gremium kaum **auf Widerstand**.',
      '**Anhand** aktueller Studien lässt sich diese These klar **zum Ausdruck bringen** und belegen.',
    ],
  },
  {
    option: {
      id: 'c1-fach-akademisch',
      level: 'C1',
      order: 5,
      label: 'Fach- & Akademischer Wortschatz (Analyse & Stellungnahme)',
      shortLabel: 'Akademischer Wortschatz',
      defaultSubtitleHint: 'Wissenschaftssprache für telc C1 Hochschule & Hausarbeiten',
    },
    title: 'Fach- & Akademischer Wortschatz',
    subtitleBase: 'Präzise Begriffe für Textanalyse, Grafikbeschreibung & Essay',
    leftColumn: {
      title: 'Analyse & Quellenbezug',
      items: [
        { term: 'belegen / untermauern', explanation: 'eine Behauptung mit Fakten oder Zahlen stützen' },
        { term: 'widerlegen / relativieren', explanation: 'entkräften · in einen größeren Zusammenhang setzen' },
        { term: 'die Kernaussage / die Hypothese', explanation: 'zentrale Botschaft · wissenschaftliche Annahme' },
        { term: 'hervorheben / verdeutlichen', explanation: 'einen Punkt klar herausstellen und veranschaulichen' },
        { term: 'implizieren / darauf hindeuten', explanation: 'indirekt mit einschließen · ein Hinweis sein auf' },
      ],
    },
    rightColumn: {
      title: 'Struktur, Grafik & Stellungnahme',
      items: [
        { term: 'die Korrelation / die Diskrepanz', explanation: 'Zusammenhang · auffälliger Widerspruch / Abstand' },
        { term: 'stagnieren / rasant ansteigen', explanation: 'gleichbleiben · extrem schnell wachsen' },
        { term: 'differenziert betrachten', explanation: 'ein Thema nicht schwarz-weiß, sondern genau prüfen' },
        { term: 'die Nachhaltigkeit / die Effizienz', explanation: 'Langfristigkeit · bestes Verhältnis Aufwand/Nutzen' },
        { term: 'konstatieren / plädieren für', explanation: 'sachlich feststellen · sich klar aussprechen für' },
      ],
    },
    examples: [
      'Die Autorin **untermauert** ihre **Kernaussage** mit empirischen Daten, die eine klare **Korrelation** belegen.',
      'Während die Zahlen im Vorjahr **stagnierten**, lässt sich nun ein **rasanter Anstieg** **konstatieren**.',
      'Man sollte diese Entwicklung **differenziert betrachten**, bevor man für strenge Verbote **plädiert**.',
    ],
  },
] as const;

export const INFOGRAPHIC_TOPICS: readonly InfographicTopicOption[] =
  INFOGRAPHIC_CARD_LIBRARY.map((entry) => entry.option);

export const INFOGRAPHIC_LIBRARY_BY_LEVEL: Record<
  InfographicLevel,
  readonly InfographicTopicOption[]
> = {
  A1: INFOGRAPHIC_TOPICS.filter((t) => t.level === 'A1'),
  A2: INFOGRAPHIC_TOPICS.filter((t) => t.level === 'A2'),
  B1: INFOGRAPHIC_TOPICS.filter((t) => t.level === 'B1'),
  B2: INFOGRAPHIC_TOPICS.filter((t) => t.level === 'B2'),
  C1: INFOGRAPHIC_TOPICS.filter((t) => t.level === 'C1'),
};

export function getTopicsForInfographicLevel(
  level: InfographicLevel
): readonly InfographicTopicOption[] {
  return INFOGRAPHIC_LIBRARY_BY_LEVEL[level] ?? INFOGRAPHIC_LIBRARY_BY_LEVEL.B2;
}

export function getDefaultTopicIdForLevel(
  level: InfographicLevel
): InfographicPresetTopicId {
  return getTopicsForInfographicLevel(level)[0].id;
}

// Legacy ID map so older saved cards or external callers still resolve gracefully
const LEGACY_TOPIC_MAP: Record<string, InfographicPresetTopicId> = {
  redewendungen: 'b2-redewendungen-alltag',
  'praepositionen-kasus': 'a2-wechselpraepositionen',
  'konnektoren-satzbau': 'b1-konnektoren-satzbau',
  tekamolo: 'b1-tekamolo',
  homonyme: 'b2-redewendungen-alltag',
  'verben-praepositionen': 'b1-verben-praepositionen',
  'uhrzeit-alltag': 'a1-zahlen-uhrzeit-wochentage',
};

export function buildPresetInfographicCard(
  level: InfographicLevel,
  topicId: InfographicTopicId,
  customTopic?: string,
  seed = 101
): InfographicCardData {
  const trimmedCustom = (customTopic || '').trim();

  if (topicId === 'custom' && trimmedCustom) {
    return {
      id: `card-tpl-custom-${level}-${seed}`,
      level,
      topicId: 'custom',
      topicLabel: trimmedCustom,
      title: trimmedCustom,
      subtitle: `Kompakte Übersicht für den Unterricht (${level})`,
      leftColumn: {
        title: 'Grundregeln & Schlüsselbegriffe',
        accent: 'blue',
        items: [
          { term: 'Kernregel 1', explanation: `Wichtigste Grundstruktur zu „${trimmedCustom}“` },
          { term: 'Signalwörter', explanation: 'Typische Wörter, an denen man das Thema erkennt' },
          { term: 'Satzposition', explanation: 'Wo stehen Verb und Ergänzung im Satz?' },
          { term: 'Kasus / Form', explanation: 'Korrekte Endung und Begleiter beachten' },
          { term: 'Kurz-Merksatz', explanation: 'In 5 Sekunden im Gespräch abrufbar' },
        ],
      },
      rightColumn: {
        title: 'Typische Fehler & Tipps',
        accent: 'coral',
        items: [
          { term: 'Häufiger Fehler', explanation: 'Direkte Übersetzung aus der Muttersprache vermeiden' },
          { term: 'Prüfungstipp', explanation: `Besonders wichtig für Schreiben & Sprechen (${level})` },
          { term: 'Bessere Alternative', explanation: 'Natürliche Formulierung wie im Alltag' },
          { term: 'Kontrast-Check', explanation: 'Ähnliche Formen klar voneinander trennen' },
          { term: 'Lernstrategie', explanation: 'Laut mit eigenem Beispielsatz üben' },
        ],
      },
      examples: [
        `Heute trainieren wir das Thema **${trimmedCustom}** Schritt für Schritt auf Niveau ${level}.`,
        'Mit klaren Beispielsätzen merkt man sich **die richtige Struktur** viel schneller.',
        'Im Unterricht und in der Prüfung helfen **kurze Merksätze** gegen typische Fehler.',
      ],
      source: 'template',
      createdAt: new Date().toISOString(),
      seed,
    };
  }

  const mappedId = LEGACY_TOPIC_MAP[topicId] ?? topicId;
  const matched =
    INFOGRAPHIC_CARD_LIBRARY.find((entry) => entry.option.id === mappedId) ??
    INFOGRAPHIC_CARD_LIBRARY.find((entry) => entry.option.level === level) ??
    INFOGRAPHIC_CARD_LIBRARY[0];

  const effectiveLevel =
    matched.option.id === mappedId ? level : matched.option.level;

  const subtitle = matched.subtitleBase.includes(`(${effectiveLevel})`)
    ? matched.subtitleBase
    : `${matched.subtitleBase} (${effectiveLevel})`;

  return {
    id: `card-lib-${matched.option.id}-${effectiveLevel}`,
    level: effectiveLevel,
    topicId: matched.option.id,
    topicLabel: matched.option.label,
    title: matched.title,
    subtitle,
    leftColumn: {
      title: matched.leftColumn.title,
      accent: 'blue',
      items: matched.leftColumn.items.map((item) => ({ ...item })),
    },
    rightColumn: {
      title: matched.rightColumn.title,
      accent: 'coral',
      items: matched.rightColumn.items.map((item) => ({ ...item })),
    },
    examples: [...matched.examples],
    source: 'template',
    createdAt: new Date().toISOString(),
    seed,
  };
}
