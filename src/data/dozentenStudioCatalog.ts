import type {
  DozentenCategoryKey,
  DozentenExerciseCount,
  DozentenExerciseType,
  DozentenLevel,
  DozentenSheetCount,
  DozentenTopicGroup,
  DozentenTopicItem,
} from '../types/dozentenStudio';

export const DOZENTEN_LEVELS: readonly DozentenLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
] as const;

export const DOZENTEN_SHEET_COUNTS: ReadonlyArray<{
  sheets: DozentenSheetCount;
  tasks: DozentenExerciseCount;
  label: string;
  rangeLabel: string;
}> = [
  { sheets: 1, tasks: 25, label: '1 Blatt', rangeLabel: '01 – 25' },
  { sheets: 2, tasks: 50, label: '2 Blätter', rangeLabel: '01 – 50' },
  { sheets: 3, tasks: 75, label: '3 Blätter', rangeLabel: '01 – 75' },
  { sheets: 4, tasks: 100, label: '4 Blätter', rangeLabel: '01 – 100' },
];

export const DOZENTEN_EXERCISE_COUNTS: readonly DozentenExerciseCount[] = [
  25,
  50,
  75,
  100,
] as const;

export const DOZENTEN_FOCUS_TENSE_PRESETS: readonly string[] = [
  'Alle Formen (Standard)',
  'Nur Präsens',
  'Präsens & Präteritum',
  'Perfekt & Präteritum',
  'Konjunktiv II (Höflichkeit & Irrealis)',
  'Passiv (Vorgangs- & Zustandspassiv)',
  'Nebensätze & Satzbau',
  'Verneinung & Fragesätze',
  'Prüfungstraining & Kontext',
] as const;

export const DOZENTEN_EXERCISE_TYPE_META: ReadonlyArray<{
  id: DozentenExerciseType;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'lueckentext',
    label: 'Lückentexte',
    shortLabel: 'Lückentext',
    description: 'Sätze oder Kurztexte mit gezielten Grammatik-/Wortschatzlücken',
  },
  {
    id: 'satzbau',
    label: 'Satzbau / Sätze verbinden',
    shortLabel: 'Satzbau',
    description: 'Wortstellung ordnen oder Hauptsätze/Nebensätze verknüpfen',
  },
  {
    id: 'multiple-choice',
    label: 'Multiple Choice',
    shortLabel: 'Multiple Choice',
    description: 'Auswahlaufgaben (A, B, C, D) im Prüfungsformat',
  },
  {
    id: 'fehlerkorrektur',
    label: 'Fehler finden & korrigieren',
    shortLabel: 'Fehlerkorrektur',
    description: 'Typische Lernenden-Fehler erkennen und richtig schreiben',
  },
  {
    id: 'umformung',
    label: 'Umformungsübungen',
    shortLabel: 'Umformung',
    description: 'z. B. Aktiv → Passiv, direkte → indirekte Rede, Tempuswechsel',
  },
  {
    id: 'dialog',
    label: 'Dialog-Lücken',
    shortLabel: 'Dialog',
    description: 'Alltagsnahe Mini-Dialoge ergänzen',
  },
  {
    id: 'schreib-sprech',
    label: 'Kurze Schreib-/Sprechimpulse',
    shortLabel: 'Schreib-/Sprechimpuls',
    description: 'Produktive Mini-Aufgaben für Partnerarbeit oder Hausaufgaben',
  },
];

function makeGroup(
  id: string,
  category: DozentenCategoryKey,
  title: string,
  subtitle: string,
  items: Array<{
    label: string;
    levels: DozentenLevel[];
    parentTopic?: string;
    keywords?: string[];
  }>
): DozentenTopicGroup {
  return {
    id,
    category,
    title,
    subtitle,
    topics: items.map((item, idx) => ({
      id: `${id}_${idx + 1}`,
      label: item.label,
      groupId: id,
      groupTitle: title,
      category,
      recommendedLevels: item.levels,
      parentTopic: item.parentTopic,
      keywords: item.keywords,
    })),
  };
}

/**
 * KATEGORIE A: KOMPLETTE DEUTSCHE GRAMMATIK
 * Alle 11 Hauptkapitel exakt nach der vollständigen DaF-Lehrplan-Struktur.
 */
export const CATEGORY_A_GRAMMAR_GROUPS: DozentenTopicGroup[] = [
  makeGroup('gram-verben', 'A', 'Verben', 'Konjugation, Zeiten, Passiv & Konjunktiv I/II', [
    { label: 'Konjugation', levels: ['A1', 'A2'] },
    { label: "Verb 'sein'", levels: ['A1'] },
    { label: "Verb 'haben'", levels: ['A1'] },
    { label: 'Regelmäßige Verben', levels: ['A1'] },
    { label: 'Unregelmäßige Verben', levels: ['A1', 'A2', 'B1'] },
    { label: 'Trennbare Verben', levels: ['A1', 'A2'] },
    { label: 'Modalverben', levels: ['A1', 'A2', 'B1', 'B2'] },
    { label: 'Imperativ', levels: ['A1', 'A2'] },
    { label: 'Reflexive Verben', levels: ['A2', 'B1'] },
    { label: 'Tempus: Gegenwart (Präsens)', levels: ['A1', 'A2'], parentTopic: 'Tempus' },
    { label: 'Tempus: Perfekt', levels: ['A1', 'A2', 'B1'], parentTopic: 'Tempus' },
    { label: 'Tempus: Präteritum', levels: ['A2', 'B1', 'B2'], parentTopic: 'Tempus' },
    { label: 'Tempus: Plusquamperfekt', levels: ['B1', 'B2'], parentTopic: 'Tempus' },
    { label: 'Tempus: Futur I', levels: ['B1', 'B2'], parentTopic: 'Tempus' },
    { label: 'Tempus: Futur II', levels: ['B2', 'C1', 'C2'], parentTopic: 'Tempus' },
    { label: 'Passiv: Vorgangspassiv', levels: ['B1', 'B2'], parentTopic: 'Passiv' },
    { label: 'Passiv: Nicht passivfähige Verben', levels: ['B2', 'C1'], parentTopic: 'Passiv' },
    { label: 'Passiv: Zustandspassiv', levels: ['B2', 'C1'], parentTopic: 'Passiv' },
    { label: 'Passiv: Passiversatz', levels: ['B2', 'C1', 'C2'], parentTopic: 'Passiv' },
    { label: 'Konjunktiv I (Indirekte Rede)', levels: ['C1', 'C2'] },
    {
      label: 'Konjunktiv II der Höflichkeit',
      levels: ['A2', 'B1'],
      parentTopic: 'Konjunktiv II',
    },
    {
      label: 'Konjunktiv II: Ratschläge geben',
      levels: ['B1', 'B2'],
      parentTopic: 'Konjunktiv II',
    },
    {
      label: 'Konjunktiv II: Wunschsätze',
      levels: ['B1', 'B2'],
      parentTopic: 'Konjunktiv II',
    },
    {
      label: 'Konjunktiv II: Irreale Bedingungssätze',
      levels: ['B1', 'B2', 'C1'],
      parentTopic: 'Konjunktiv II',
    },
    {
      label: 'Konjunktiv II: Irreale Vergleichssätze (als ob / als wenn)',
      levels: ['B2', 'C1', 'C2'],
      parentTopic: 'Konjunktiv II',
    },
  ]),
  makeGroup('gram-verbergaenzungen', 'A', 'Verbergänzungen', 'Valenz & Kasus-Ergänzungen im Satz', [
    { label: 'Verbergänzung: Nominativ', levels: ['A1', 'A2'] },
    { label: 'Verbergänzung: Akkusativ', levels: ['A1', 'A2'] },
    { label: 'Verbergänzung: Dativ', levels: ['A2', 'B1'] },
    { label: 'Verbergänzung: Dativ und Akkusativ', levels: ['A2', 'B1'] },
    { label: 'Verbergänzung: Situativ (Wo?)', levels: ['A2', 'B1'] },
    { label: 'Verbergänzung: Akkusativ und Direktiv (Wohin?)', levels: ['A2', 'B1'] },
    { label: 'Verbergänzung: Direktiv', levels: ['A2', 'B1'] },
    { label: 'Verbergänzung: Präpositional', levels: ['B1', 'B2', 'C1'] },
  ]),
  makeGroup('gram-ergaenzungssaetze', 'A', 'Ergänzungssätze', 'dass-Sätze, Infinitivsätze & indirekte Fragen', [
    { label: 'dass-Sätze im Nominativ', levels: ['B1', 'B2'] },
    { label: 'dass-Sätze im Akkusativ', levels: ['A2', 'B1'] },
    { label: 'dass-Sätze als Präpositional-Ergänzung (darauf, dass …)', levels: ['B1', 'B2', 'C1'] },
    { label: 'Infinitivsätze (zu + Infinitiv)', levels: ['B1', 'B2'] },
    { label: 'Indirekte Fragesätze (ob / W-Fragen)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Infinitivkonstruktionen (um … zu, ohne … zu, anstatt … zu)', levels: ['B1', 'B2', 'C1'] },
  ]),
  makeGroup('gram-nomen', 'A', 'Nomen / Substantive', 'Genus, Plural, n-Deklination & Nominalisierung', [
    { label: 'Genusbestimmung (der / die / das)', levels: ['A1', 'A2'] },
    { label: 'Pluralbildung', levels: ['A1', 'A2'] },
    { label: 'Komposita (Zusammengesetzte Nomen)', levels: ['A2', 'B1', 'B2'] },
    { label: 'n-Deklination', levels: ['B1', 'B2'] },
    { label: 'Genitiv', levels: ['B1', 'B2', 'C1'] },
    { label: 'Adjektive und Partizipien als Nomen', levels: ['B2', 'C1'] },
    { label: 'Nominalisierung (Nominalstil vs. Verbalstil)', levels: ['B2', 'C1', 'C2'] },
  ]),
  makeGroup('gram-artikel', 'A', 'Artikel / Nomenbegleiter', 'Bestimmt, unbestimmt, Nullartikel & Begleiter', [
    { label: 'Nullartikel', levels: ['A1', 'A2', 'B1'] },
    { label: 'Bestimmter Artikel', levels: ['A1', 'A2'] },
    { label: 'Unbestimmter Artikel', levels: ['A1', 'A2'] },
    { label: 'Possessivartikel', levels: ['A1', 'A2'] },
    { label: 'Demonstrativartikel (dieser, jener, solcher)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Indefinitartikel (einige, manche, alle, viele)', levels: ['B1', 'B2'] },
    { label: 'Interrogativartikel (welcher, was für ein)', levels: ['A2', 'B1'] },
  ]),
  makeGroup('gram-adjektive', 'A', 'Adjektive / Deklination', 'Deklination Typ 1–3, Steigerung & Partizipien', [
    { label: 'Adjektivdeklination Typ 1 (nach bestimmtem Artikel)', levels: ['A2', 'B1'] },
    { label: 'Adjektivdeklination Typ 2 (nach unbestimmtem Artikel)', levels: ['A2', 'B1'] },
    { label: 'Adjektivdeklination Typ 3 (ohne Artikel / Nullartikel)', levels: ['B1', 'B2'] },
    { label: 'Komparativ und Superlativ', levels: ['A2', 'B1'] },
    { label: 'Partizipien als Adjektive (Partizip I & II)', levels: ['B2', 'C1'] },
    { label: 'Zahlwörter / Numeralia (Kardinal- & Ordinalzahlen)', levels: ['A1', 'A2', 'B1'] },
    { label: 'Adjektivgruppen / Erweiterte Attribute', levels: ['C1', 'C2'] },
  ]),
  makeGroup('gram-adverbien', 'A', 'Adverbien', 'Lokal-, Temporal-, Modaladverbien & Partikeln', [
    { label: 'Lokaladverbien (hier, dort, oben, hin/her)', levels: ['A2', 'B1'] },
    { label: 'Temporaladverbien (immer, oft, neulich, demnächst)', levels: ['A1', 'A2', 'B1'] },
    { label: 'Modaladverbien (gern, leider, hoffentlich, kaum)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Partikeln (Modalpartikeln: doch, mal, ja, eben, halt)', levels: ['B1', 'B2', 'C1'] },
  ]),
  makeGroup('gram-pronomen', 'A', 'Pronomen / Fürwörter', 'Personal-, Relativ-, Reflexivpronomen & Pronomen es', [
    { label: 'Personalpronomen (Nominativ, Akkusativ, Dativ)', levels: ['A1', 'A2'] },
    { label: 'Demonstrativpronomen (der/die/das, dieser)', levels: ['A2', 'B1'] },
    { label: 'Indefinitpronomen (man, jemand, niemand, etwas, nichts)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Reflexivpronomen (mich/mir, dich/dir, sich)', levels: ['A2', 'B1'] },
    { label: 'Relativpronomen und Relativsätze', levels: ['B1', 'B2', 'C1'] },
    { label: 'Possessivpronomen (meiner, deiner, seiner)', levels: ['B1', 'B2'] },
    { label: "Pronomen 'es' (Platzhalter, Korrelat, unpersönliche Verben)", levels: ['B1', 'B2', 'C1'] },
  ]),
  makeGroup('gram-praepositionen', 'A', 'Präpositionen', 'Akkusativ, Dativ, Wechsel- & Genitivpräpositionen', [
    { label: 'Präpositionen mit Akkusativ (für, um, durch, gegen, ohne, bis)', levels: ['A1', 'A2'] },
    { label: 'Präpositionen mit Dativ (aus, bei, mit, nach, seit, von, zu)', levels: ['A1', 'A2'] },
    { label: 'Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen)', levels: ['A2', 'B1'] },
    { label: 'Präpositionen mit Genitiv (wegen, trotz, während, statt, aufgrund)', levels: ['B1', 'B2', 'C1'] },
    { label: 'Lokale Präpositionen (Wo? Wohin? Woher?)', levels: ['A1', 'A2', 'B1'] },
    { label: 'Temporale Präpositionen (am, im, um, seit, ab, bis, vor, nach, während)', levels: ['A1', 'A2', 'B1'] },
  ]),
  makeGroup('gram-weitere', 'A', 'Weitere Grammatik-Kapitel', 'Fragewörter, 4 Fälle, Negation & Attribute', [
    { label: 'Fragewörter (W-Fragen & Ja/Nein-Fragen)', levels: ['A1', 'A2'] },
    { label: 'Kasus / 4 Fälle (Nominativ, Akkusativ, Dativ, Genitiv)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Negation / Verneinung (nicht, kein, nie, niemand, weder … noch)', levels: ['A1', 'A2', 'B1'] },
    { label: 'Attribute (Genitiv-, Präpositional-, Partizipial- & Relativattribute)', levels: ['B2', 'C1', 'C2'] },
  ]),
  makeGroup('gram-satzlehre', 'A', 'Satzlehre', 'Satzarten, Konjunktionen, Angaben & alle Nebensätze', [
    { label: 'Satzarten (Aussagesatz, Fragesatz, Aufforderungssatz, Wunschsatz)', levels: ['A1', 'A2'] },
    { label: 'Konjunktionen (Hauptsatzkonjunktionen & zweigliedrige Konnektoren)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Satzverbindende Adverbien (deshalb, trotzdem, außerdem, sonst, danach)', levels: ['B1', 'B2'] },
    { label: 'Angaben & Satzstellung (TeKaMoLo)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Nebensätze: Kausalsätze (weil, da, zumal)', levels: ['A2', 'B1', 'B2'], parentTopic: 'Nebensätze' },
    { label: 'Nebensätze: Konzessivsätze (obwohl, obgleich, wenngleich)', levels: ['B1', 'B2'], parentTopic: 'Nebensätze' },
    { label: 'Nebensätze: Finalsätze (damit, um … zu)', levels: ['B1', 'B2'], parentTopic: 'Nebensätze' },
    { label: 'Nebensätze: Adversativsätze (während, wohingegen, anstatt dass)', levels: ['B2', 'C1'], parentTopic: 'Nebensätze' },
    { label: 'Nebensätze: Modalsätze (indem, dadurch dass, ohne dass)', levels: ['B2', 'C1'], parentTopic: 'Nebensätze' },
    { label: 'Nebensätze: Konditionalsätze (wenn, falls, sofern)', levels: ['B1', 'B2'], parentTopic: 'Nebensätze' },
    { label: 'Nebensätze: Konsekutivsätze (sodass / so … dass)', levels: ['B1', 'B2', 'C1'], parentTopic: 'Nebensätze' },
    { label: 'Temporalsätze: wenn und als', levels: ['A2', 'B1'], parentTopic: 'Temporalsätze' },
    { label: 'Temporalsätze: während', levels: ['B1', 'B2'], parentTopic: 'Temporalsätze' },
    { label: 'Temporalsätze: bevor (ehe)', levels: ['B1', 'B2'], parentTopic: 'Temporalsätze' },
    { label: 'Temporalsätze: nachdem (mit Zeitverhältnis)', levels: ['B1', 'B2'], parentTopic: 'Temporalsätze' },
    { label: 'Temporalsätze: seitdem / seit', levels: ['B1', 'B2'], parentTopic: 'Temporalsätze' },
    { label: 'Temporalsätze: sobald', levels: ['B1', 'B2'], parentTopic: 'Temporalsätze' },
    { label: 'Temporalsätze: solange', levels: ['B1', 'B2'], parentTopic: 'Temporalsätze' },
    { label: 'Temporalsätze: bis', levels: ['B1', 'B2'], parentTopic: 'Temporalsätze' },
  ]),
];

/**
 * KATEGORIE C: ALLES WEITERE, WAS EIN AUSLÄNDER BEIM DEUTSCHLERNEN BRAUCHT
 */
export const CATEGORY_C_PRACTICAL_GROUPS: DozentenTopicGroup[] = [
  makeGroup('prac-alltag', 'C', 'Alltag & Kommunikation', 'Reale Gespräche und Situationen in Deutschland', [
    { label: 'Begrüßung, Vorstellung & Smalltalk', levels: ['A1', 'A2'] },
    { label: 'Einkaufen, Supermarkt & Preise', levels: ['A1', 'A2'] },
    { label: 'Arztbesuch, Apotheke & Krankmeldung', levels: ['A2', 'B1'] },
    { label: 'Behörden, Ausländerbehörde & Anmeldung', levels: ['A2', 'B1', 'B2'] },
    { label: 'Wohnungssuche, Mietvertrag & Nachbarschaft', levels: ['A2', 'B1', 'B2'] },
    { label: 'Bank, Kontoeröffnung & Versicherungen', levels: ['B1', 'B2'] },
    { label: 'Telefonieren (privat & geschäftlich)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Reklamation, Umtausch & Beschwerde', levels: ['B1', 'B2'] },
    { label: 'Termine vereinbaren, verschieben & absagen', levels: ['A1', 'A2', 'B1'] },
  ]),
  makeGroup('prac-wortschatz', 'C', 'Wortschatz & Redemittel', 'Systematischer Ausbau von Ausdruck & Stil', [
    { label: 'Themenwortschatz A1–C1 (Alltag, Bildung, Arbeit, Umwelt, Medien)', levels: ['A1', 'A2', 'B1', 'B2', 'C1'] },
    { label: 'Nomen-Verb-Verbindungen (Funktionsverbgefüge)', levels: ['B2', 'C1', 'C2'] },
    { label: 'Redewendungen & Idiome im Alltag', levels: ['B1', 'B2', 'C1'] },
    { label: 'Falsche Freunde (Deutsch vs. Französisch / Englisch)', levels: ['A2', 'B1', 'B2'] },
    { label: 'Wortbildung (Präfixe, Suffixe, Komposita)', levels: ['B1', 'B2', 'C1'] },
  ]),
  makeGroup('prac-fertigkeiten', 'C', 'Fertigkeiten-Training', 'Lesen, Schreiben, Sprechen & Diktate für den Unterricht', [
    { label: 'Leseverstehen mit Verständnisfragen & Textarbeit', levels: ['A2', 'B1', 'B2', 'C1'] },
    { label: 'Schreibtraining: E-Mail formell & informell', levels: ['A2', 'B1', 'B2'] },
    { label: 'Schreibtraining: Beschwerdebrief / Reklamation', levels: ['B1', 'B2'] },
    { label: 'Schreibtraining: Forumsbeitrag & Meinungsäußerung', levels: ['B1', 'B2'] },
    { label: 'Schreibtraining: Erörterung & Stellungnahme (Pro/Contra)', levels: ['B2', 'C1', 'C2'] },
    { label: 'Sprechkarten & Rollenspiele für Partnerarbeit', levels: ['A1', 'A2', 'B1', 'B2'] },
    { label: 'Diktat-Texte mit Rechtschreib- & Zeichensetzungsfokus', levels: ['A1', 'A2', 'B1', 'B2'] },
  ]),
  makeGroup('prac-beruf', 'C', 'Beruf, Ausbildung & Studium in Deutschland', 'Karriere-Deutsch & Fachsprache für die Praxis', [
    { label: 'Bewerbungsgespräch (Fragen, Stärken, Antworten)', levels: ['B1', 'B2', 'C1'] },
    { label: 'Pflege- & Gesundheitsfachwortschatz (Krankenhaus & Pflegeheim)', levels: ['B1', 'B2'] },
    { label: 'Handwerk- & Technik-Fachwortschatz (Werkstatt & Baustelle)', levels: ['A2', 'B1', 'B2'] },
    { label: 'IT-, Büro- & Wirtschaftsfachwortschatz', levels: ['B1', 'B2', 'C1'] },
    { label: 'Arbeitsalltag, Team-Kommunikation & Feedback', levels: ['B1', 'B2'] },
    { label: 'E-Mails im Betrieb (Krankmeldung, Urlaub, Kundenkontakt)', levels: ['B1', 'B2'] },
  ]),
  makeGroup('prac-landeskunde', 'C', 'Landeskunde & Orientierung', 'Leben in Deutschland, Gesellschaft & Kultur', [
    { label: 'Leben in Deutschland (Alltag, Mülltrennung, Ruhezeiten, ÖPNV)', levels: ['A1', 'A2', 'B1'] },
    { label: 'Politik, Geschichte & Grundgesetz (Einbürgerungstest-Orientierung)', levels: ['B1', 'B2', 'C1'] },
    { label: 'Kultur, Feste & Umgangsformen (Pünktlichkeit, Duzen vs. Siezen)', levels: ['A2', 'B1', 'B2'] },
  ]),
];

export const ALL_DOZENTEN_TOPIC_GROUPS: DozentenTopicGroup[] = [
  ...CATEGORY_A_GRAMMAR_GROUPS,
  ...CATEGORY_C_PRACTICAL_GROUPS,
];

export const ALL_DOZENTEN_TOPICS: DozentenTopicItem[] = ALL_DOZENTEN_TOPIC_GROUPS.flatMap(
  (group) => group.topics
);
