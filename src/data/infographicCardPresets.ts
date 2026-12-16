import type {
  InfographicCardData,
  InfographicLevel,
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

export const INFOGRAPHIC_TOPICS: readonly InfographicTopicOption[] = [
  {
    id: 'redewendungen',
    label: 'Redewendungen & Umgangssprache',
    shortLabel: 'Redewendungen',
    defaultSubtitleHint: 'Typische Ausdrücke für Alltag & Gespräche',
  },
  {
    id: 'praepositionen-kasus',
    label: 'Präpositionen & Kasus (Akkusativ/Dativ/Wechselpräpositionen)',
    shortLabel: 'Präpositionen & Kasus',
    defaultSubtitleHint: 'Wann steht Akkusativ und wann Dativ?',
  },
  {
    id: 'konnektoren-satzbau',
    label: 'Konnektoren & Satzbau',
    shortLabel: 'Konnektoren & Satzbau',
    defaultSubtitleHint: 'Sätze sicher verbinden · Hauptsatz vs. Nebensatz',
  },
  {
    id: 'tekamolo',
    label: 'TeKaMoLo',
    shortLabel: 'TeKaMoLo',
    defaultSubtitleHint: 'Die richtige Reihenfolge der Angaben im Satz',
  },
  {
    id: 'homonyme',
    label: 'Homonyme (Teekesselchen)',
    shortLabel: 'Homonyme',
    defaultSubtitleHint: 'Ein Wort – zwei ganz verschiedene Bedeutungen',
  },
  {
    id: 'verben-praepositionen',
    label: 'Verben mit Präpositionen',
    shortLabel: 'Verben + Präposition',
    defaultSubtitleHint: 'Feste Verbindungen sicher mit dem richtigen Kasus nutzen',
  },
  {
    id: 'uhrzeit-alltag',
    label: 'Uhrzeit & Alltagswortschatz',
    shortLabel: 'Uhrzeit & Alltag',
    defaultSubtitleHint: 'Uhrzeiten, Tageszeiten und wichtige Alltagswörter',
  },
  {
    id: 'custom',
    label: 'Eigenes Lernthema eingeben…',
    shortLabel: 'Eigenes Thema',
    defaultSubtitleHint: 'Individuelle Lernkarte nach Wunschthema',
  },
] as const;

interface PresetTemplate {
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

const PRESET_TEMPLATES: Record<Exclude<InfographicTopicId, 'custom'>, PresetTemplate> = {
  redewendungen: {
    title: 'Redewendungen & Umgangssprache',
    subtitleBase: 'Häufige Ausdrücke sicher verstehen & anwenden',
    leftColumn: {
      title: 'Alltag & Gefühl',
      items: [
        { term: 'die Daumen drücken', explanation: 'jemandem viel Glück wünschen' },
        { term: 'auf dem Schlauch stehen', explanation: 'etwas im Moment nicht verstehen' },
        { term: 'Tomaten auf den Augen haben', explanation: 'etwas Offensichtliches übersehen' },
        { term: 'die Nase voll haben', explanation: 'genervt sein, genug von etwas haben' },
        { term: 'ins Schwarze treffen', explanation: 'genau das Richtige sagen oder tun' },
      ],
    },
    rightColumn: {
      title: 'Arbeit & Entscheidung',
      items: [
        { term: 'alles unter einen Hut bringen', explanation: 'mehrere Aufgaben gut organisieren' },
        { term: 'auf Nummer sicher gehen', explanation: 'kein unnötiges Risiko eingehen' },
        { term: 'den Nagel auf den Kopf treffen', explanation: 'das Problem exakt beschreiben' },
        { term: 'etwas auf die lange Bank schieben', explanation: 'eine Aufgabe immer wieder verschieben' },
        { term: 'am Ball bleiben', explanation: 'dranbleiben und nicht aufgeben' },
      ],
    },
    examples: [
      'Morgen hast du deine telc-Prüfung – ich **drücke dir fest die Daumen**!',
      'Bei dieser Aufgabe **stand ich kurz auf dem Schlauch**, aber jetzt ist alles klar.',
      'Wenn du jeden Tag übst und **am Ball bleibst**, schaffst du dein Ziel sicher.',
    ],
  },
  'praepositionen-kasus': {
    title: 'Präpositionen & Kasus',
    subtitleBase: 'Akkusativ, Dativ & Wechselpräpositionen klar im Überblick',
    leftColumn: {
      title: 'Immer Akkusativ (Wen? / Was?)',
      items: [
        { term: 'für + Akk.', explanation: 'Das Geschenk ist für meinen Bruder.' },
        { term: 'ohne + Akk.', explanation: 'Ich trinke Kaffee ohne Zucker.' },
        { term: 'durch + Akk.', explanation: 'Wir gehen durch den Stadtpark.' },
        { term: 'gegen + Akk.', explanation: 'Er fährt gegen den starken Wind.' },
        { term: 'um + Akk.', explanation: 'Der Kurs beginnt um neun Uhr.' },
      ],
    },
    rightColumn: {
      title: 'Immer Dativ (Wem? / Wo?)',
      items: [
        { term: 'mit + Dat.', explanation: 'Sie fährt mit dem Zug zur Arbeit.' },
        { term: 'bei + Dat.', explanation: 'Ich wohne bei meiner Familie.' },
        { term: 'seit + Dat.', explanation: 'Er lernt seit einem Jahr Deutsch.' },
        { term: 'nach + Dat.', explanation: 'Nach dem Unterricht gehen wir essen.' },
        { term: 'aus + Dat.', explanation: 'Meine Freundin kommt aus Marokko.' },
      ],
    },
    examples: [
      'Ich lege das Buch **auf den Tisch** (Wohin? → Akkusativ), jetzt liegt es **auf dem Tisch** (Wo? → Dativ).',
      'Wir lernen **seit drei Monaten** zusammen **für die wichtige Deutschprüfung**.',
      'Nach **dem Kurs** gehe ich **mit meinem Freund** durch **die Altstadt**.',
    ],
  },
  'konnektoren-satzbau': {
    title: 'Konnektoren & Satzbau',
    subtitleBase: 'Hauptsatz, Inversion & Nebensatz auf einen Blick',
    leftColumn: {
      title: 'Position 0 & Inversion',
      items: [
        { term: 'denn (Pos. 0)', explanation: 'Grund im Hauptsatz: Verb bleibt auf Pos. 2' },
        { term: 'aber / sondern (Pos. 0)', explanation: 'Gegensatz / Korrektur ohne Verbwechsel' },
        { term: 'deshalb (Pos. 1)', explanation: 'Folge: Verb direkt nach „deshalb“ (Inversion)' },
        { term: 'trotzdem (Pos. 1)', explanation: 'Gegengrund: Verb steht sofort auf Position 2' },
        { term: 'außerdem (Pos. 1)', explanation: 'Zusatzinfo: Verb direkt auf Position 2' },
      ],
    },
    rightColumn: {
      title: 'Nebensatz (Verb am Ende)',
      items: [
        { term: 'weil / da', explanation: 'Begründung → konjugiertes Verb ans Satzende' },
        { term: 'obwohl', explanation: 'Widerspruch → Verb steht ganz am Ende' },
        { term: 'wenn / falls', explanation: 'Bedingung → Verb steht am Nebensatzende' },
        { term: 'damit', explanation: 'Ziel/Zweck bei zwei verschiedenen Subjekten' },
        { term: 'während', explanation: 'Gleichzeitigkeit oder Kontrast im Nebensatz' },
      ],
    },
    examples: [
      'Ich lerne intensiv Deutsch, **weil** ich in Deutschland eine Ausbildung **machen möchte**.',
      'Es regnet stark, **trotzdem gehe** ich pünktlich zum Unterricht.',
      '**Obwohl** der Text schwierig **war**, hat sie alle Fragen richtig beantwortet.',
    ],
  },
  tekamolo: {
    title: 'Satzbau-Regel: TeKaMoLo',
    subtitleBase: 'Die natürliche Reihenfolge von Angaben im deutschen Satz',
    leftColumn: {
      title: 'Die 4 Bausteine (Te · Ka · Mo · Lo)',
      items: [
        { term: 'Te – Temporal', explanation: 'Wann? Wie oft? (heute, um 8 Uhr, jeden Tag)' },
        { term: 'Ka – Kausal', explanation: 'Warum? Weshalb? (wegen der Prüfung, aus Freude)' },
        { term: 'Mo – Modal', explanation: 'Wie? Womit? (schnell, mit dem Bus, sehr gern)' },
        { term: 'Lo – Lokal', explanation: 'Wo? Wohin? (nach Berlin, in die Sprachschule)' },
        { term: 'Merksatz', explanation: 'Erst Zeit, dann Grund, dann Art, zuletzt Ort!' },
      ],
    },
    rightColumn: {
      title: 'Wichtige Praxis-Regeln',
      items: [
        { term: 'Verb auf Position 2', explanation: 'Im Aussagesatz bleibt das Verb fest auf Pos. 2' },
        { term: 'Hervorhebung auf Pos. 1', explanation: 'Ein Element darf zur Betonung nach vorn' },
        { term: 'Satzklammer beachten', explanation: 'Infinitiv oder Partizip II stehen ganz am Ende' },
        { term: 'Kurz vor lang', explanation: 'Pronomen stehen vor den TeKaMoLo-Angaben' },
        { term: 'Nicht alle 4 nötig', explanation: 'Auch 2 oder 3 Angaben folgen derselben Ordnung' },
      ],
    },
    examples: [
      'Er fährt **heute** (Te) **wegen eines Termins** (Ka) **mit dem Zug** (Mo) **nach München** (Lo).',
      'Wir lernen **jeden Abend** (Te) **mit viel Motivation** (Mo) **in der Bibliothek** (Lo).',
      '**Morgen** (Te) bleibe ich **wegen meiner Erkältung** (Ka) **leider** (Mo) **zu Hause** (Lo).',
    ],
  },
  homonyme: {
    title: 'Homonyme (Teekesselchen)',
    subtitleBase: 'Gleiche Schreibweise – zwei verschiedene Bedeutungen',
    leftColumn: {
      title: 'Häufige Nomen-Paare',
      items: [
        { term: 'die Bank', explanation: '1. Sitzgelegenheit im Park · 2. Geldinstitut' },
        { term: 'das Schloss', explanation: '1. Türverschluss · 2. historisches Gebäude' },
        { term: 'der Leiter / die Leiter', explanation: '1. Chef einer Gruppe · 2. Gerät zum Klettern' },
        { term: 'das Gericht', explanation: '1. gekochte Speise · 2. Ort der Justiz' },
        { term: 'der Ball', explanation: '1. rundes Spielgerät · 2. festliche Tanzveranstaltung' },
      ],
    },
    rightColumn: {
      title: 'Alltag & Prüfungstrick',
      items: [
        { term: 'der Ton', explanation: '1. Klang/Laut · 2. Material zum Töpfern' },
        { term: 'der Flügel', explanation: '1. Vogelflügel · 2. großes Konzertklavier' },
        { term: 'die Feder', explanation: '1. Vogelfeder · 2. Metallspirale / Schreibfeder' },
        { term: 'der Kiefer / die Kiefer', explanation: '1. Knochen im Gesicht · 2. Nadelbaum' },
        { term: 'Artikel-Tipp', explanation: 'Oft unterscheidet schon der Artikel (der/die/das)!' },
      ],
    },
    examples: [
      'Ich sitze im Park auf **der Bank** und überweise danach Geld bei **der Bank**.',
      'Im Restaurant probiere ich ein neues **Gericht**, mein Bruder arbeitet als Richter am **Gericht**.',
      'Der **Leiter** der Schule holt eine stabile **Leiter** aus dem Keller.',
    ],
  },
  'verben-praepositionen': {
    title: 'Verben mit Präpositionen',
    subtitleBase: 'Feste Verbindungen mit dem richtigen Kasus beherrschen',
    leftColumn: {
      title: 'Mit Akkusativ',
      items: [
        { term: 'warten auf + Akk.', explanation: 'Ich warte auf den Bus.' },
        { term: 'sich freuen auf + Akk.', explanation: 'Vorfreude auf etwas in der Zukunft' },
        { term: 'denken an + Akk.', explanation: 'Ich denke oft an meine Familie.' },
        { term: 'sich interessieren für + Akk.', explanation: 'Sie interessiert sich für Medizin.' },
        { term: 'sich bewerben um + Akk.', explanation: 'Er bewirbt sich um eine Stelle.' },
      ],
    },
    rightColumn: {
      title: 'Mit Dativ',
      items: [
        { term: 'teilnehmen an + Dat.', explanation: 'Ich nehme am Deutschkurs teil.' },
        { term: 'träumen von + Dat.', explanation: 'Sie träumt von einem Studium in Berlin.' },
        { term: 'fragen nach + Dat.', explanation: 'Der Gast fragt nach dem Weg.' },
        { term: 'zufrieden sein mit + Dat.', explanation: 'Wir sind mit dem Ergebnis zufrieden.' },
        { term: 'gehören zu + Dat.', explanation: 'Übung gehört zum Erfolg dazu.' },
      ],
    },
    examples: [
      'Ich **freue mich sehr auf** den neuen Kurs und **nehme regelmäßig am** Unterricht teil.',
      'Sie **bewirbt sich um** einen Ausbildungsplatz und **wartet auf** eine positive Antwort.',
      'Er **interessiert sich für** Technik und **träumt von** einer Karriere in Deutschland.',
    ],
  },
  'uhrzeit-alltag': {
    title: 'Uhrzeit & Alltagswortschatz',
    subtitleBase: 'Offizielle & informelle Uhrzeiten sicher ausdrücken',
    leftColumn: {
      title: 'Uhrzeit im Alltag (Informell)',
      items: [
        { term: 'Es ist Viertel nach acht', explanation: '08:15 Uhr (15 Minuten nach 8)' },
        { term: 'Es ist halb neun', explanation: '08:30 Uhr (halbe Stunde vor 9!)' },
        { term: 'Es ist Viertel vor neun', explanation: '08:45 Uhr (15 Minuten vor 9)' },
        { term: 'Es ist fünf vor zwölf', explanation: '11:55 Uhr (kurz vor 12)' },
        { term: 'Punkt acht Uhr', explanation: 'genau um 08:00 Uhr' },
      ],
    },
    rightColumn: {
      title: 'Offiziell & Tagesablauf',
      items: [
        { term: '14:30 Uhr (vierzehn Uhr dreißig)', explanation: 'Offiziell bei Bahn, Arzt & Terminen' },
        { term: 'am Morgen / morgens', explanation: 'früh am Tag · regelmäßig jeden Morgen' },
        { term: 'am Mittag / mittags', explanation: 'etwa zwischen 12:00 und 14:00 Uhr' },
        { term: 'am Abend / abends', explanation: 'ab ca. 18:00 Uhr bis zur Nacht' },
        { term: 'in der Nacht / nachts', explanation: 'Achtung: immer „in der Nacht“!' },
      ],
    },
    examples: [
      'Der Deutschkurs beginnt **um halb neun** (08:30 Uhr), ich bin immer **Viertel nach acht** da.',
      'Mein Zug nach Köln fährt offiziell **um vierzehn Uhr dreißig** ab.',
      '**Morgens** trinke ich Kaffee, **abends** lerne ich noch 20 Minuten neue Wörter.',
    ],
  },
};

const A1_REDEWENDUNGEN_OVERRIDE: PresetTemplate = {
  title: 'Wichtige Alltagsausdrücke',
  subtitleBase: 'Kurze, höfliche & typische Sätze für den Alltag',
  leftColumn: {
    title: 'Höflich & Freundlich',
    items: [
      { term: 'Alles klar!', explanation: 'Ich habe es verstanden / In Ordnung' },
      { term: 'Kein Problem!', explanation: 'Gern geschehen / Es ist leicht' },
      { term: 'Entschuldigung!', explanation: 'Wenn man jemanden anspricht oder stört' },
      { term: 'Viel Erfolg!', explanation: 'Gute Wünsche für Schule oder Prüfung' },
      { term: 'Schönen Tag noch!', explanation: 'Freundlicher Abschied am Tag' },
    ],
  },
  rightColumn: {
    title: 'Im Gespräch reagieren',
    items: [
      { term: 'Moment bitte!', explanation: 'Bitte kurz warten' },
      { term: 'Keine Ahnung!', explanation: 'Ich weiß es leider nicht' },
      { term: 'Das stimmt!', explanation: 'Ja, das ist genau richtig' },
      { term: 'Wie bitte?', explanation: 'Können Sie das noch einmal sagen?' },
      { term: 'Bis bald!', explanation: 'Wir sehen uns bald wieder' },
    ],
  },
  examples: [
    'Danke für deine Hilfe! – **Kein Problem**, sehr gern!',
    '**Wie bitte?** Ich habe das Wort nicht verstanden.',
    'Du hast morgen deinen Test – **viel Erfolg** und **bis bald**!',
  ],
};

export function buildPresetInfographicCard(
  level: InfographicLevel,
  topicId: InfographicTopicId,
  customTopic?: string,
  seed = 101
): InfographicCardData {
  const trimmedCustom = (customTopic || '').trim();
  const topicOption =
    INFOGRAPHIC_TOPICS.find((t) => t.id === topicId) ?? INFOGRAPHIC_TOPICS[0];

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

  const effectiveTopicId: Exclude<InfographicTopicId, 'custom'> =
    topicId === 'custom' ? 'redewendungen' : topicId;

  const base =
    effectiveTopicId === 'redewendungen' && level === 'A1'
      ? A1_REDEWENDUNGEN_OVERRIDE
      : PRESET_TEMPLATES[effectiveTopicId];

  const subtitle = base.subtitleBase.includes(`(${level})`)
    ? base.subtitleBase
    : `${base.subtitleBase} (${level})`;

  return {
    id: `card-tpl-${effectiveTopicId}-${level}-${seed}`,
    level,
    topicId: effectiveTopicId,
    topicLabel: topicOption.label,
    title: base.title,
    subtitle,
    leftColumn: {
      title: base.leftColumn.title,
      accent: 'blue',
      items: base.leftColumn.items.map((item) => ({ ...item })),
    },
    rightColumn: {
      title: base.rightColumn.title,
      accent: 'coral',
      items: base.rightColumn.items.map((item) => ({ ...item })),
    },
    examples: [...base.examples],
    source: 'template',
    createdAt: new Date().toISOString(),
    seed,
  };
}
