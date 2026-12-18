import {
  getGrammarCatalogTopicById,
  GRAMMAR_CATALOG_GROUPS,
  WORKSHEET_GRAMMAR_CATALOG,
  type GrammarCatalogTopic,
} from '../data/worksheetGrammarCatalog';
import { NOUNS_ARTICLES_ADJECTIVES_GENERATORS } from '../data/worksheetGenerators/nounsArticlesAdjectivesGenerators';
import {
  PURE_AKKUSATIV_BANK,
  PURE_CASE_GENERATORS,
  PURE_DATIV_BANK,
  VERBEN_ZWEI_ERGAENZUNGEN_BANK,
  type TieredRawTask,
} from '../data/worksheetGenerators/pureCaseGenerators';
import { SYNTAX_CONNECTORS_PART_A } from '../data/worksheetGenerators/syntaxConnectorsPartA';
import { SYNTAX_PREPOSITIONS_PART_B } from '../data/worksheetGenerators/syntaxPrepositionsPartB';
import {
  VERBS_AND_TENSES_GENERATORS,
  type RawGeneratedTask,
  type TopicTaskGenerator,
} from '../data/worksheetGenerators/verbsAndTensesGenerators';
import type {
  StudioWorksheetExercise,
  WorksheetExerciseFormatType,
  WorksheetLevel,
  WorksheetTaskItem,
} from '../types/worksheetPrint';
import {
  buildSingleWorksheetInstruction,
  getBilingualGrammarRule,
} from '../data/worksheetBilingualGrammarRules';
import {
  auditAndSanitizeTasks,
  buildExactWorksheetTitle,
  buildSafeDistractorsForSolution,
  formatTaskAsMultipleChoiceABC,
  parseCustomWorksheetDirectives,
  validateTaskMatchesCaseScope,
  type StrictCaseScope,
  type WorksheetExerciseFormat,
  type WorksheetQualityReport,
} from './worksheetGrammarValidator';
import {
  formatTaskAsErrorCorrection,
  formatTaskAsSentenceOrder,
  runTwoStageZeroErrorPipeline,
  type PipelineCandidateTask,
} from './worksheetZeroErrorGate';
import {
  ensureTaskWriteLine,
  stripArabicAndExplanationsForPrint,
} from './worksheetPrintEngine';

/**
 * Unified map of all 66 German grammar topic generators (A1–C2).
 * 100% local, instant, zero network errors, 50+ distinct tasks per topic.
 */
export const ALL_TOPIC_GENERATORS: Record<string, TopicTaskGenerator> = {
  ...PURE_CASE_GENERATORS,
  ...VERBS_AND_TENSES_GENERATORS,
  ...NOUNS_ARTICLES_ADJECTIVES_GENERATORS,
  ...SYNTAX_CONNECTORS_PART_A,
  ...SYNTAX_PREPOSITIONS_PART_B,
};

export interface GenerateWorksheetOptions {
  level: WorksheetLevel;
  topicId?: string | null;
  customTopicText?: string;
  count: number;
  exerciseFormat?: WorksheetExerciseFormat;
  seed?: number;
  excludePrompts?: ReadonlySet<string>;
}

export interface GenerateWorksheetResult {
  exercise: StudioWorksheetExercise;
  matchedTopics: GrammarCatalogTopic[];
  usedPromptKeys: string[];
  mode: 'catalog' | 'multi-topic' | 'custom-theme';
  qualityReport: WorksheetQualityReport;
}

const STOPWORDS = new Set([
  'und',
  'oder',
  'mit',
  'ohne',
  'fuer',
  'für',
  'von',
  'zu',
  'im',
  'in',
  'am',
  'an',
  'auf',
  'bei',
  'aus',
  'nach',
  'ueber',
  'über',
  'der',
  'die',
  'das',
  'den',
  'dem',
  'des',
  'ein',
  'eine',
  'einen',
  'einem',
  'einer',
  'deutsch',
  'grammatik',
  'uebung',
  'übung',
  'uebungen',
  'übungen',
  'aufgaben',
  'arbeitsblatt',
  'thema',
  'niveau',
  'a1',
  'a2',
  'b1',
  'b2',
  'c1',
  'c2',
  'wortschatz',
  'training',
  'intensiv',
  'alle',
  'neue',
]);

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/\bii\b/g, '2')
    .replace(/\bi\b/g, '1')
    .replace(/[„“"‚‘'()[\]{}?!.:;…–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizePromptKey(prompt: string): string {
  return prompt
    .toLowerCase()
    .replace(/_{3,}/g, '_')
    .replace(/\s+/g, ' ')
    .trim();
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  const rand = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function tokenizeQuery(normQuery: string): string[] {
  return normQuery
    .split(/[\s,/&+]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

function scoreTopicAgainstSegment(
  topic: GrammarCatalogTopic,
  normSegment: string,
  level: WorksheetLevel
): number {
  if (!normSegment) return 0;

  const normId = normalizeText(topic.id.replace(/-/g, ' '));
  const normLabel = normalizeText(topic.label);
  const normShort = normalizeText(topic.shortLabel);
  const normKeywords = topic.keywords.map(normalizeText);

  // Exact matches
  if (
    normSegment === normId ||
    normSegment === normLabel ||
    normSegment === normShort ||
    normKeywords.includes(normSegment)
  ) {
    return 150 + (topic.recommendedLevels.includes(level) ? 8 : 0);
  }

  let score = 0;

  // Whole-phrase substring match
  if (normSegment.length >= 4) {
    if (normShort.includes(normSegment) || normLabel.includes(normSegment)) {
      score += 70;
    }
    for (const kw of normKeywords) {
      if (kw.length >= 4 && (kw.includes(normSegment) || normSegment.includes(kw))) {
        score += kw.length >= 6 ? 65 : 42;
        break;
      }
    }
  }

  // Token overlap scoring
  const segTokens = tokenizeQuery(normSegment);
  if (segTokens.length > 0) {
    const topicBag = `${normId} ${normLabel} ${normShort} ${normKeywords.join(' ')}`;
    const topicTokens = new Set(tokenizeQuery(topicBag));

    let matchedTokenCount = 0;
    for (const tok of segTokens) {
      if (topicTokens.has(tok)) {
        score += tok.length >= 6 ? 34 : 22;
        matchedTokenCount++;
      } else if (tok.length >= 5) {
        // Prefix / stem match (e.g. "deklination", "praeposition", "konjunktiv")
        for (const tTok of topicTokens) {
          if (tTok.startsWith(tok) || tok.startsWith(tTok)) {
            score += 18;
            matchedTokenCount++;
            break;
          }
        }
      }
    }

    if (matchedTokenCount === segTokens.length && segTokens.length >= 2) {
      score += 35;
    }
  }

  if (score > 0 && topic.recommendedLevels.includes(level)) {
    score += 6;
  }

  return score;
}

/**
 * Matches a free-text German grammar query (single topic, typo-tolerant umlauts,
 * Roman/Arabic numerals, or multi-topic combinations like "Perfekt und Präteritum")
 * to 0..3 best catalog topics.
 */
export function matchTopicsFromFreeText(
  query: string,
  level: WorksheetLevel
): GrammarCatalogTopic[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  // 0. Strict case-scope shortcut: pure Akkusativ, pure Dativ, mixed Akkusativ+Dativ, or 2-object verbs
  const directives = parseCustomWorksheetDirectives(trimmed, null);
  if (directives.caseScope === 'akkusativ') {
    const t = getGrammarCatalogTopicById('akkusativ');
    if (t) return [t];
  } else if (directives.caseScope === 'dativ') {
    const t = getGrammarCatalogTopicById('dativ');
    if (t) return [t];
  } else if (directives.caseScope === 'akkusativ-dativ') {
    const t = getGrammarCatalogTopicById('akkusativ-und-dativ');
    if (t) return [t];
  } else if (directives.caseScope === 'zwei-ergaenzungen') {
    const t = getGrammarCatalogTopicById('verben-zwei-ergaenzungen');
    if (t) return [t];
  }

  const effectiveQuery = directives.cleanedTopicQuery || trimmed;
  const normFull = normalizeText(effectiveQuery);

  // 1. Check direct exact match on the entire query first
  const exactFull = WORKSHEET_GRAMMAR_CATALOG.find((topic) => {
    const normId = normalizeText(topic.id.replace(/-/g, ' '));
    const normLabel = normalizeText(topic.label);
    const normShort = normalizeText(topic.shortLabel);
    const normKws = topic.keywords.map(normalizeText);
    return (
      normFull === normId ||
      normFull === normLabel ||
      normFull === normShort ||
      normKws.includes(normFull)
    );
  });
  if (exactFull) return [exactFull];

  // 2. Check if the user intentionally combined multiple topics ("Perfekt und Präteritum", "N-Deklination & Passiv")
  const rawSegments = trimmed
    .split(/\s*(?:\+|&|,|\/|\bund\b|\bsowie\b)\s*/i)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2);

  if (rawSegments.length >= 2) {
    const segmentMatches: GrammarCatalogTopic[] = [];
    const seen = new Set<string>();
    for (const seg of rawSegments) {
      const normSeg = normalizeText(seg);
      let bestTopic: GrammarCatalogTopic | null = null;
      let bestScore = 0;
      for (const topic of WORKSHEET_GRAMMAR_CATALOG) {
        const s = scoreTopicAgainstSegment(topic, normSeg, level);
        if (s > bestScore) {
          bestScore = s;
          bestTopic = topic;
        }
      }
      if (bestTopic && bestScore >= 38 && !seen.has(bestTopic.id)) {
        seen.add(bestTopic.id);
        segmentMatches.push(bestTopic);
      }
    }
    if (segmentMatches.length >= 2) {
      return segmentMatches.slice(0, 3);
    }
  }

  // 3. Score entire query against all 62 topics
  const scored = WORKSHEET_GRAMMAR_CATALOG.map((topic) => ({
    topic,
    score: scoreTopicAgainstSegment(topic, normFull, level),
  }))
    .filter((entry) => entry.score >= 34)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) return [];
  if (scored.length === 1) return [scored[0].topic];

  // Return top match, plus second match only if it's nearly tied and distinct
  const top = scored[0];
  if (scored[1].score >= top.score - 6 && scored[1].score >= 55 && rawSegments.length >= 2) {
    return [top.topic, scored[1].topic];
  }
  return [top.topic];
}

// ================= CUSTOM THEMATIC & VOCABULARY SYNTHESIZER =================

interface ThematicDomainBank {
  id: string;
  triggers: string[];
  tasks: RawGeneratedTask[];
}

const THEMATIC_DOMAIN_BANKS: readonly ThematicDomainBank[] = [
  {
    id: 'arzt-gesundheit-pflege',
    triggers: [
      'arzt',
      'arztbesuch',
      'gesundheit',
      'krankenhaus',
      'klinik',
      'pflege',
      'apotheke',
      'krank',
      'medizin',
      'patient',
      'koerper',
      'körper',
      'schmerz',
    ],
    tasks: [
      { prompt: 'Ich möchte bitte einen _______________ (Termin / Rezept / Fieber) bei Frau Dr. Weber vereinbaren.', solution: 'Termin' },
      { prompt: 'Seit gestern habe ich starke _______________ (Kopfschmerzen / Krankenkasse / Verband) und leichtes Fieber.', solution: 'Kopfschmerzen' },
      { prompt: 'Bitte bringen Sie zum Arztbesuch Ihre _______________ (Versichertenkarte / Apotheke / Spritze) mit.', solution: 'Versichertenkarte' },
      { prompt: 'Der Arzt _______________ (untersuchen) den Patienten gründlich im Behandlungszimmer.', solution: 'untersucht' },
      { prompt: 'Mit dem roten _______________ (Rezept / Termin / Pflaster) hole ich die Tabletten in der Apotheke ab.', solution: 'Rezept' },
      { prompt: 'Sie müssen diese Tabletten dreimal täglich nach dem _______________ (Essen / Husten / Wartezimmer) einnehmen.', solution: 'Essen' },
      { prompt: 'Die Ärztin schreibt mich für drei Tage _______________ (krank / gesund / müde).', solution: 'krank' },
      { prompt: 'Bitte nehmen Sie noch kurz im _______________ (Wartezimmer / Operationssaal / Labor) Platz!', solution: 'Wartezimmer' },
      { prompt: 'Die Pflegekraft misst jeden Morgen den _______________ (Blutdruck / Ausweis / Schlüssel) der Patienten.', solution: 'Blutdruck' },
      { prompt: 'Bei hohem Fieber sollten Sie viel Wasser _______________ (trinken / essen / kaufen) und im Bett bleiben.', solution: 'trinken' },
      { prompt: 'Ich habe mir gestern beim Sport das Knie _______________ (verletzt / geheilt / untersucht).', solution: 'verletzt' },
      { prompt: 'Haben Sie eine _______________ (Allergie / Adresse / Quittung) gegen bestimmte Medikamente?', solution: 'Allergie' },
      { prompt: 'Die Krankenschwester legt dem Patienten einen sauberen _______________ (Verband / Termin / Befund) an.', solution: 'Verband' },
      { prompt: 'Nach der Operation braucht Herr Klein noch zwei Wochen _______________ (Ruhe / Hektik / Schicht).', solution: 'Ruhe' },
      { prompt: 'Bei einem akuten Notfall wählen Sie in Deutschland die _______________ (Notrufnummer / Postleitzahl / Kontonummer) 112.', solution: 'Notrufnummer' },
      { prompt: 'Der Hausarzt überweist die Patientin an einen _______________ (Facharzt / Hausmeister / Nachbarn).', solution: 'Facharzt' },
      { prompt: 'Gegen starken Husten empfiehlt die Apothekerin einen pflanzlichen _______________ (Hustensaft / Impfpass / Gips).', solution: 'Hustensaft' },
      { prompt: 'Bitte schicken Sie die Arbeitsunfähigkeitsbescheinigung rechtzeitig an Ihren _______________ (Arbeitgeber / Verkäufer / Vermieter).', solution: 'Arbeitgeber' },
      { prompt: 'Vor der Blutabnahme sollte der Patient morgens _______________ (nüchtern / satt / laut) bleiben.', solution: 'nüchtern' },
      { prompt: 'Die Ärztin erklärt dem Patienten den _______________ (Befund / Fahrplan / Vertrag) in ruhigen Worten.', solution: 'Befund' },
      { prompt: 'Im Krankenhaus beginnt die _______________ (Frühschicht / Mittagspause / Ferienzeit) der Pflegekräfte um 6:00 Uhr.', solution: 'Frühschicht' },
      { prompt: 'Regelmäßige Bewegung an der frischen Luft stärkt das _______________ (Immunsystem / Wartezimmer / Rezept).', solution: 'Immunsystem' },
      { prompt: 'Ich leide seit einer Woche unter starker _______________ (Erkältung / Ernährung / Einladung) und Halsschmerzen.', solution: 'Erkältung' },
      { prompt: 'Die Physiotherapeutin zeigt mir gezielte _______________ (Übungen / Medikamente / Rechnungen) für den Rücken.', solution: 'Übungen' },
      { prompt: 'Wann wurde Ihr _______________ (Impfpass / Reisepass / Führerschein) zuletzt überprüft?', solution: 'Impfpass' },
      { prompt: 'Die Patientin klagt seit zwei Tagen über starke _______________ (Übelkeit / Pünktlichkeit / Freundlichkeit).', solution: 'Übelkeit' },
      { prompt: 'Im Seniorenheim helfen die Pflegekräfte beim täglichen _______________ (Ankleiden / Einkaufen / Verreisen) und Waschen.', solution: 'Ankleiden' },
      { prompt: 'Bitte achten Sie vor dem Betreten des Zimmers auf gründliche _______________ (Händedesinfektion / Anmeldung / Bezahlung).', solution: 'Händedesinfektion' },
      { prompt: 'Der Zahnarzt kontrolliert zweimal im Jahr die _______________ (Zähne / Ohren / Augen) seiner Patienten.', solution: 'Zähne' },
      { prompt: 'Für diese Salbe brauchen Sie kein Rezept; sie ist in der Apotheke _______________ (rezeptfrei / kostenlos / geschlossen).', solution: 'rezeptfrei' },
    ],
  },
  {
    id: 'bewerbung-beruf-arbeit',
    triggers: [
      'bewerbung',
      'bewerbungsgespraech',
      'bewerbungsgespräch',
      'beruf',
      'arbeit',
      'job',
      'buero',
      'büro',
      'vorstellungsgespraech',
      'vorstellungsgespräch',
      'lebenslauf',
      'arbeitsplatz',
      'karriere',
      'gehalt',
      'ausbildung',
    ],
    tasks: [
      { prompt: 'Ich schicke heute meine vollständigen _______________ (Bewerbungsunterlagen / Einkaufslisten / Fahrkarten) per E-Mail ab.', solution: 'Bewerbungsunterlagen' },
      { prompt: 'Im tabellarischen _______________ (Lebenslauf / Wörterbuch / Kalender) stehen meine bisherigen Stationen.', solution: 'Lebenslauf' },
      { prompt: 'Am Donnerstag habe ich ein _______________ (Vorstellungsgespräch / Kundengespräch / Telefongespräch) bei einer Firma in Köln.', solution: 'Vorstellungsgespräch' },
      { prompt: 'Zu meinen wichtigsten _______________ (Stärken / Pausen / Urlaubstagen) gehören Zuverlässigkeit und Teamfähigkeit.', solution: 'Stärken' },
      { prompt: 'Ich verfüge über mehrjährige _______________ (Berufserfahrung / Freizeitgestaltung / Wohngemeinschaft) im Kundenservice.', solution: 'Berufserfahrung' },
      { prompt: 'Nach dem erfolgreichen Gespräch unterschreibe ich morgen den _______________ (Arbeitsvertrag / Mietvertrag / Kaufvertrag).', solution: 'Arbeitsvertrag' },
      { prompt: 'Die _______________ (Probezeit / Mittagspause / Elternzeit) dauert in diesem Unternehmen sechs Monate.', solution: 'Probezeit' },
      { prompt: 'Wie hoch ist das monatliche _______________ (Bruttogehalt / Trinkgeld / Taschengeld) für diese Stelle?', solution: 'Bruttogehalt' },
      { prompt: 'Unser Team arbeitet eng mit der _______________ (Personalabteilung / Kinderbetreuung / Stadtverwaltung) zusammen.', solution: 'Personalabteilung' },
      { prompt: 'In meiner _______________ (Stellenanzeige / Speisekarte / Hausordnung) stand, dass Deutsch B2 erforderlich ist.', solution: 'Stellenanzeige' },
      { prompt: 'Ich möchte mich beruflich _______________ (weiterbilden / verspäten / verabschieden) und eine Fortbildung besuchen.', solution: 'weiterbilden' },
      { prompt: 'Frau Becker leitet seit drei Jahren eine erfolgreiche _______________ (Abteilung / Haltestelle / Baustelle) mit zwölf Mitarbeitern.', solution: 'Abteilung' },
      { prompt: 'Können Sie mir bitte ein aktuelles _______________ (Arbeitszeugnis / Kochrezept / Ticket) ausstellen?', solution: 'Arbeitszeugnis' },
      { prompt: 'Bei uns gelten flexible _______________ (Arbeitszeiten / Öffnungszeiten / Schulferien) mit Gleitzeit.', solution: 'Arbeitszeiten' },
      { prompt: 'Einmal pro Woche findet eine kurze _______________ (Teambesprechung / Stadtführung / Familienfeier) am Montagmorgen statt.', solution: 'Teambesprechung' },
      { prompt: 'Ich bewerbe mich um die ausgeschriebene Stelle _______________ (als / wie / für) Buchhalterin.', solution: 'als' },
      { prompt: 'Die _______________ (Kündigungsfrist / Wartezeit / Lieferzeit) beträgt laut Vertrag vier Wochen zum Monatsende.', solution: 'Kündigungsfrist' },
      { prompt: 'Im _______________ (Anschreiben / Adressbuch / Fahrplan) begründe ich meine Motivation für diese Position.', solution: 'Anschreiben' },
      { prompt: 'Viele Arbeitnehmer in Deutschland arbeiten heute teilweise im _______________ (Homeoffice / Supermarkt / Bahnhof).', solution: 'Homeoffice' },
      { prompt: 'Für meine Bewerbung lasse ich meine ausländischen Abschlüsse offiziell _______________ (anerkennen / abmelden / ausleihen).', solution: 'anerkennen' },
      { prompt: 'Pünktlichkeit und höfliches Auftreten sind im deutschen _______________ (Berufsleben / Straßenverkehr / Sportverein) sehr wichtig.', solution: 'Berufsleben' },
      { prompt: 'Während meiner _______________ (Ausbildung / Einladung / Wanderung) habe ich alle Abteilungen kennengelernt.', solution: 'Ausbildung' },
      { prompt: 'Herr Alami übernimmt ab nächstem Monat mehr _______________ (Verantwortung / Verspätung / Verpflegung) im Projekt.', solution: 'Verantwortung' },
      { prompt: 'Bitte reichen Sie Ihren _______________ (Urlaubsantrag / Führerschein / Personalausweis) mindestens vier Wochen vorher ein.', solution: 'Urlaubsantrag' },
      { prompt: 'Am Ende des Gesprächs bedanke ich mich freundlich für die _______________ (Einladung / Rechnung / Quittung).', solution: 'Einladung' },
      { prompt: 'Die _______________ (Einarbeitung / Anmeldung / Abreise) neuer Mitarbeiter dauert in der Regel vier Wochen.', solution: 'Einarbeitung' },
      { prompt: 'Ich habe gute _______________ (Kenntnisse / Preise / Wünsche) in MS Office und moderner Buchhaltungssoftware.', solution: 'Kenntnisse' },
      { prompt: 'Wenn ich krank bin, melde ich mich sofort morgens bei meinem _______________ (Vorgesetzten / Nachbarn / Verkäufer).', solution: 'Vorgesetzten' },
      { prompt: 'Für diese Position ist eine _______________ (Vollzeitstelle / Fahrkarte / Mitgliedschaft) mit 40 Wochenstunden vorgesehen.', solution: 'Vollzeitstelle' },
      { prompt: 'Über eine positive _______________ (Rückmeldung / Verspätung / Beschwerde) würde ich mich sehr freuen.', solution: 'Rückmeldung' },
    ],
  },
  {
    id: 'wohnen-wohnung-umzug',
    triggers: [
      'wohnen',
      'wohnung',
      'umzug',
      'haus',
      'miete',
      'vermieter',
      'moebel',
      'möbel',
      'zimmer',
      'nachbar',
      'haushalt',
    ],
    tasks: [
      { prompt: 'Wir suchen eine helle Dreizimmerwohnung mit _______________ (Balkon / Bahnsteig / Beruf) in ruhiger Lage.', solution: 'Balkon' },
      { prompt: 'Die monatliche _______________ (Kaltmiete / Stromrechnung / Parkgebühr) beträgt 850 Euro ohne Nebenkosten.', solution: 'Kaltmiete' },
      { prompt: 'Vor dem Einzug muss der Mieter eine _______________ (Kaution / Quittung / Bewerbung) von drei Monatsmieten zahlen.', solution: 'Kaution' },
      { prompt: 'Am Samstag helfen uns drei Freunde beim _______________ (Umzug / Einkauf / Urlaub) in die neue Wohnung.', solution: 'Umzug' },
      { prompt: 'Die Heizung im Schlafzimmer funktioniert nicht – wir rufen sofort den _______________ (Vermieter / Verkäufer / Fahrer) an.', solution: 'Vermieter' },
      { prompt: 'In der _______________ (Hausordnung / Speisekarte / Tageszeitung) steht, dass ab 22 Uhr Nachtruhe gilt.', solution: 'Hausordnung' },
      { prompt: 'Die Küche ist bereits mit einer modernen _______________ (Einbauküche / Waschstraße / Bibliothek) ausgestattet.', solution: 'Einbauküche' },
      { prompt: 'Nach dem Umzug müssen wir uns innerhalb von zwei Wochen beim _______________ (Bürgeramt / Reisebüro / Fitnessstudio) anmelden.', solution: 'Bürgeramt' },
      { prompt: 'Die _______________ (Nebenkosten / Fahrtkosten / Studiengebühren) enthalten Wasser, Müllabfuhr und Hausreinigung.', solution: 'Nebenkosten' },
      { prompt: 'Bei der Wohnungsübergabe erstellen wir gemeinsam ein _______________ (Übergabeprotokoll / Kochrezept / Zeugnis).', solution: 'Übergabeprotokoll' },
      { prompt: 'Unsere Wohnung liegt im dritten _______________ (Stock / Keller / Garten) und hat zum Glück einen Aufzug.', solution: 'Stock' },
      { prompt: 'Im Wohnzimmer stehen ein großes Sofa, ein Teppich und ein _______________ (Bücherregal / Kühlschrank / Waschbecken).', solution: 'Bücherregal' },
      { prompt: 'Die neuen _______________ (Nachbarn / Kunden / Lehrer) im Erdgeschoss sind sehr freundlich und hilfsbereit.', solution: 'Nachbarn' },
      { prompt: 'Am Wochenende streichen wir die Wände im Flur _______________ (weiß / kalt / laut).', solution: 'weiß' },
      { prompt: 'Der _______________ (Mietvertrag / Arbeitsvertrag / Kaufvertrag) gilt ab dem 1. Oktober auf unbestimmte Zeit.', solution: 'Mietvertrag' },
      { prompt: 'Die _______________ (Wohnungsbesichtigung / Stadtrundfahrt / Zugverbindung) findet heute um 17 Uhr statt.', solution: 'Wohnungsbesichtigung' },
      { prompt: 'Im Winter sollte man regelmäßig stoßlüften, damit kein _______________ (Schimmel / Schnee / Verkehr) entsteht.', solution: 'Schimmel' },
      { prompt: 'In Deutschland wird der Hausmüll sorgfältig nach Papier, Glas, Bio und Restmüll _______________ (getrennt / gemischt / bezahlt).', solution: 'getrennt' },
      { prompt: 'Das Badezimmer verfügt über eine Dusche, ein Waschbecken und eine _______________ (Badewanne / Mikrowelle / Kommode).', solution: 'Badewanne' },
      { prompt: 'Zu unserer Wohnung gehört auch ein trockener _______________ (Kellerraum / Hörsaal / Schalter) für Fahrräder.', solution: 'Kellerraum' },
      { prompt: 'Bitte denken Sie daran, nach dem Umzug einen _______________ (Nachsendeauftrag / Urlaubsantrag / Notruf) bei der Post einzurichten.', solution: 'Nachsendeauftrag' },
      { prompt: 'Die Miete wird jeden Monat am dritten Werktag automatisch vom Konto _______________ (abgebucht / abgeholt / abgesagt).', solution: 'abgebucht' },
      { prompt: 'Unsere alte Wohnung war für vier Personen leider viel zu _______________ (eng / hoch / teuer).', solution: 'eng' },
      { prompt: 'In der Innenstadt sind bezahlbare Wohnungen derzeit sehr _______________ (knapp / breit / leise).', solution: 'knapp' },
      { prompt: 'Der Hausmeister kümmert sich um kleine _______________ (Reparaturen / Einladungen / Prüfungen) im Treppenhaus.', solution: 'Reparaturen' },
      { prompt: 'Für die neue Wohnung müssen wir noch einen Vertrag mit dem _______________ (Stromanbieter / Reisebüro / Zahnarzt) abschließen.', solution: 'Stromanbieter' },
      { prompt: 'Im Dachgeschoss wird es im Hochsommer leider schnell sehr _______________ (warm / dunkel / feucht).', solution: 'warm' },
      { prompt: 'Viele Studierende leben aus Kostengründen gern in einer _______________ (Wohngemeinschaft / Betriebsfeier / Buchhandlung).', solution: 'Wohngemeinschaft' },
      { prompt: 'Die Wohnung hat eine sehr gute _______________ (Verkehrsanbindung / Wettervorhersage / Stellenbeschreibung) zur U-Bahn.', solution: 'Verkehrsanbindung' },
      { prompt: 'Bevor wir die Schlüssel abgeben, müssen wir die Wohnung besenrein _______________ (hinterlassen / bestellen / vermieten).', solution: 'hinterlassen' },
    ],
  },
  {
    id: 'einkaufen-essen-restaurant',
    triggers: [
      'einkaufen',
      'supermarkt',
      'essen',
      'trinken',
      'restaurant',
      'lebensmittel',
      'kochen',
      'markt',
      'speisekarte',
      'kleidung',
    ],
    tasks: [
      { prompt: 'Entschuldigung, können Sie mir bitte die _______________ (Speisekarte / Fahrkarte / Visitenkarte) bringen?', solution: 'Speisekarte' },
      { prompt: 'Ich hätte gern eine Gemüsesuppe als _______________ (Vorspeise / Rechnung / Beilage) und danach gegrillten Fisch.', solution: 'Vorspeise' },
      { prompt: 'Möchten Sie zusammen oder _______________ (getrennt / sofort / doppelt) bezahlen?', solution: 'getrennt' },
      { prompt: 'Auf dem Wochenmarkt kaufe ich frisches Obst und _______________ (Gemüse / Geschirr / Gepäck) aus der Region.', solution: 'Gemüse' },
      { prompt: 'An der Kasse im Supermarkt kann ich bar oder mit _______________ (EC-Karte / Postkarte / Einladung) bezahlen.', solution: 'EC-Karte' },
      { prompt: 'Entschuldigung, wo finde ich hier die _______________ (Milchprodukte / Bushaltestellen / Briefkästen)?', solution: 'Milchprodukte' },
      { prompt: 'Die Tomaten sind heute im _______________ (Sonderangebot / Wohnzimmer / Wartezimmer) für nur 1,99 Euro.', solution: 'Sonderangebot' },
      { prompt: 'Für den Einkauf nehme ich immer eine wiederverwendbare _______________ (Stofftasche / Fahrkarte / Zeitschrift) mit.', solution: 'Stofftasche' },
      { prompt: 'Haben Sie diesen Mantel auch eine _______________ (Größe / Stunde / Seite) kleiner?', solution: 'Größe' },
      { prompt: 'Darf ich die Jacke kurz in der _______________ (Umkleidekabine / Telefonzelle / Waschküche) anprobieren?', solution: 'Umkleidekabine' },
      { prompt: 'Bitte bewahren Sie den _______________ (Kassenbon / Reisepass / Terminplan) auf, falls Sie den Pullover umtauschen möchten.', solution: 'Kassenbon' },
      { prompt: 'Das Essen schmeckt hervorragend – mein Kompliment an die _______________ (Küche / Kasse / Schule)!', solution: 'Küche' },
      { prompt: 'Als _______________ (Nachtisch / Frühstück / Getränk) bestelle ich einen warmen Apfelstrudel mit Vanilleeis.', solution: 'Nachtisch' },
      { prompt: 'Für meine vegetarische Freundin gibt es mehrere frische _______________ (Gerichte / Gewichte / Gedichte) auf der Karte.', solution: 'Gerichte' },
      { prompt: 'Ich möchte für Samstagabend um 19 Uhr einen _______________ (Tisch / Stuhl / Teller) für vier Personen reservieren.', solution: 'Tisch' },
      { prompt: 'In Deutschland bekommt man für leere Plastikflaschen am Automaten _______________ (Pfand / Rabatt / Zoll) zurück.', solution: 'Pfand' },
      { prompt: 'Das Brot vom Bäcker riecht morgens herrlich _______________ (frisch / leer / eng).', solution: 'frisch' },
      { prompt: 'Ich gebe dem freundlichen Kellner gern etwas _______________ (Trinkgeld / Wechselgeld / Taschengeld).', solution: 'Trinkgeld' },
      { prompt: 'Bitte achten Sie beim Einkauf auf das _______________ (Mindesthaltbarkeitsdatum / Geburtsdatum / Reisedatum) auf der Verpackung.', solution: 'Mindesthaltbarkeitsdatum' },
      { prompt: 'Herr Kellner, wir möchten bitte _______________ (zahlen / kochen / kaufen)!', solution: 'zahlen' },
      { prompt: 'Kann ich ein Glas stilles _______________ (Mineralwasser / Olivenöl / Mehl) ohne Kohlensäure bekommen?', solution: 'Mineralwasser' },
      { prompt: 'Diese Schuhe passen perfekt und sind sehr _______________ (bequem / salzig / neblig).', solution: 'bequem' },
      { prompt: 'Für das Abendessen brauche ich noch 500 Gramm Mehl und sechs _______________ (Eier / Teller / Töpfe).', solution: 'Eier' },
      { prompt: 'Am Sonntag bleiben die meisten _______________ (Supermärkte / Restaurants / Bahnhöfe) in Deutschland geschlossen.', solution: 'Supermärkte' },
      { prompt: 'Haben Sie dieses Gericht auch ohne _______________ (Zucker / Besteck / Serviette)?', solution: 'Zucker' },
    ],
  },
  {
    id: 'reisen-verkehr-urlaub',
    triggers: [
      'reisen',
      'reise',
      'urlaub',
      'verkehr',
      'bahnhof',
      'zug',
      'flughafen',
      'hotel',
      'auto',
      'stadt',
      'wegbeschreibung',
    ],
    tasks: [
      { prompt: 'Auf welchem _______________ (Gleis / Zimmer / Stock) fährt der ICE nach Frankfurt ab?', solution: 'Gleis' },
      { prompt: 'Wegen einer Baustelle hat unser Zug leider zwanzig Minuten _______________ (Verspätung / Ermäßigung / Bewegung).', solution: 'Verspätung' },
      { prompt: 'In Mannheim müssen wir einmal _______________ (umsteigen / einkaufen / aufräumen), um nach Basel zu fahren.', solution: 'umsteigen' },
      { prompt: 'Ich habe ein Doppelzimmer mit Frühstück im _______________ (Hotel / Rathaus / Kaufhaus) reserviert.', solution: 'Hotel' },
      { prompt: 'Vor dem Abflug geben wir unsere großen Koffer am _______________ (Schalter / Bahnsteig / Kiosk) auf.', solution: 'Schalter' },
      { prompt: 'Bitte halten Sie beim Einsteigen Ihre _______________ (Fahrkarte / Postkarte / Speisekarte) und Ihren Ausweis bereit.', solution: 'Fahrkarte' },
      { prompt: 'Entschuldigung, wie komme ich von hier am schnellsten zum _______________ (Hauptbahnhof / Kleiderschrank / Stundenplan)?', solution: 'Hauptbahnhof' },
      { prompt: 'Gehen Sie immer geradeaus und biegen Sie an der zweiten _______________ (Ampel / Brücke / Wiese) links ab.', solution: 'Ampel' },
      { prompt: 'Für Reisen ins Ausland brauche ich einen gültigen _______________ (Reisepass / Impfpass / Schülerausweis).', solution: 'Reisepass' },
      { prompt: 'Wir möchten im Sommer eine Woche an der Ostsee _______________ (verbringen / bestellen / verkaufen).', solution: 'verbringen' },
      { prompt: 'In der Innenstadt ist das Parken teuer; ich fahre lieber mit öffentlichen _______________ (Verkehrsmitteln / Lebensmitteln / Heilmitteln).', solution: 'Verkehrsmitteln' },
      { prompt: 'Der Flug nach Wien hat heute planmäßig _______________ (pünktlich / langsam / doppelt) abgehoben.', solution: 'pünktlich' },
      { prompt: 'An der _______________ (Rezeption / Baustelle / Haltestelle) bekommen wir den Zimmerschlüssel und das WLAN-Passwort.', solution: 'Rezeption' },
      { prompt: 'Am Freitagabend gibt es auf der Autobahn rund um München oft langen _______________ (Stau / Wind / Nebel).', solution: 'Stau' },
      { prompt: 'Mit dem Deutschlandticket kann man deutschlandweit im _______________ (Nahverkehr / Fernflug / Kaufhaus) fahren.', solution: 'Nahverkehr' },
      { prompt: 'Im Museum nehmen wir an einer interessanten _______________ (Stadtführung / Führung / Versammlung) teil.', solution: 'Führung' },
      { prompt: 'Bitte vergessen Sie Ihr _______________ (Handgepäck / Handtuch / Handwerk) nicht in der Gepäckablage!', solution: 'Handgepäck' },
      { prompt: 'Der Bus hält direkt vor dem Haupteingang an der _______________ (Haltestelle / Tankstelle / Baustelle) Rathausplatz.', solution: 'Haltestelle' },
      { prompt: 'Wir haben online eine preiswerte _______________ (Hin- und Rückfahrt / Einladung / Rechnung) gebucht.', solution: 'Hin- und Rückfahrt' },
      { prompt: 'Aus Sicherheitsgründen muss man im Auto immer den _______________ (Sicherheitsgurt / Regenschirm / Rucksack) anlegen.', solution: 'Sicherheitsgurt' },
      { prompt: 'Die _______________ (Sehenswürdigkeiten / Öffnungszeiten / Hausaufgaben) der Altstadt kann man gut zu Fuß erkunden.', solution: 'Sehenswürdigkeiten' },
      { prompt: 'Mein Anschlusszug ist leider schon abgefahren – ich frage am _______________ (Infoschalter / Fahrstuhl / Parkplatz) nach.', solution: 'Infoschalter' },
      { prompt: 'Vor der langen Autofahrt prüft mein Vater den Luftdruck der _______________ (Reifen / Fenster / Sitze).', solution: 'Reifen' },
      { prompt: 'In den Bergen genießen wir die klare Luft und die schöne _______________ (Aussicht / Vorsicht / Rücksicht).', solution: 'Aussicht' },
      { prompt: 'Bitte entwerten Sie den Einzelfahrschein vor Fahrtantritt am _______________ (Automaten / Briefkasten / Geldautomaten).', solution: 'Automaten' },
    ],
  },
];

const CORE_TOPICS_BY_LEVEL: Record<WorksheetLevel, string[]> = {
  A1: ['praesens', 'artikel-bestimmt-unbestimmt', 'possessivartikel', 'hauptsatz-w-fragen', 'modalverben', 'lokale-praepositionen'],
  A2: ['perfekt-haben-sein', 'wechselpraepositionen', 'nebensaetze-weil-dass', 'reflexive-verben', 'komparativ-superlativ', 'praeteritum'],
  B1: ['nebensaetze-obwohl-trotzdem', 'relativsaetze-nom-akk-dat', 'passiv-zeiten', 'verben-praepositionen', 'konjunktiv-2-gegenwart', 'adjektivdeklination-alle'],
  B2: ['n-deklination', 'praepositionen-genitiv', 'konjunktiv-2-vergangenheit', 'zweiteilige-konnektoren', 'partizip-1-2-adjektiv', 'pronominaladverbien'],
  C1: ['nominalisierung-verbalisierung', 'nomen-verb-verbindungen', 'konjunktiv-1', 'passiversatzformen', 'partizipialattribute', 'modalverben-subjektiv'],
  C2: ['partizipialattribute', 'nominalisierung-verbalisierung', 'konjunktiv-1', 'modalpartikeln', 'es-als-platzhalter', 'passiversatzformen'],
};

function buildCustomTopicContextualTasks(
  cleanTopic: string,
  level: WorksheetLevel
): RawGeneratedTask[] {
  const t = cleanTopic;
  const baseTasks: RawGeneratedTask[] = [
    { prompt: `Im heutigen Deutschkurs sprechen wir ausführlich _______________ (über / auf / bei) das Thema „${t}“.`, solution: 'über' },
    { prompt: `Viele Kursteilnehmer interessieren _______________ (sich / ihn / uns) besonders für „${t}“.`, solution: 'sich' },
    { prompt: `Ich habe gestern einen interessanten Artikel _______________ (zum / beim / vom) Thema „${t}“ gelesen.`, solution: 'zum' },
    { prompt: `Wir bereiten heute eine kurze Präsentation über „${t}“ _______________ (vor / an / mit).`, solution: 'vor' },
    { prompt: `Welche Erfahrungen _______________ (haben) Sie persönlich bereits mit „${t}“ gemacht?`, solution: 'haben' },
    { prompt: `Kannst du mir erklären, warum „${t}“ im Alltag so wichtig _______________ (sein)?`, solution: 'ist' },
    { prompt: `Im Kurs sammeln wir gemeinsam wichtige Begriffe _______________ (für / gegen / ohne) „${t}“.`, solution: 'für' },
    { prompt: `Unser Dozent gibt uns hilfreiche Tipps, _______________ (damit / weil / obwohl) wir bei „${t}“ sicher sprechen.`, solution: 'damit' },
    { prompt: `_______________ (Obwohl / Weil / Wenn) das Thema „${t}“ neu ist, verstehen alle die Beispiele gut.`, solution: 'Obwohl' },
    { prompt: `Nach der Gruppenarbeit stellen wir unsere Ergebnisse zu „${t}“ _______________ (vor / auf / ein).`, solution: 'vor' },
  ];

  const advancedTasks: RawGeneratedTask[] = [
    { prompt: `Im Hinblick _______________ (auf / an / in) „${t}“ lassen sich verschiedene Standpunkte vertreten.`, solution: 'auf' },
    { prompt: `Das Thema „${t}“ spielt in der aktuellen gesellschaftlichen Diskussion eine zentrale _______________ (Rolle / Frage / Antwort).`, solution: 'Rolle' },
    { prompt: `Bei der Auseinandersetzung _______________ (mit / für / über) „${t}“ sollte man sowohl Vor- als auch Nachteile abwägen.`, solution: 'mit' },
    { prompt: `Experten weisen darauf _______________ (hin / ein / vor), dass „${t}“ künftig noch relevanter wird.`, solution: 'hin' },
    { prompt: `Wegen der großen Bedeutung von „${t}“ _______________ (werden – Passiv Präsens) zahlreiche neue Projekte gefördert.`, solution: 'werden' },
    { prompt: `Wer sich intensiv mit „${t}“ beschäftigt, _______________ (können) im Prüfungsgespräch sicher argumentieren.`, solution: 'kann' },
    { prompt: `Im Vergleich zu früheren Jahren hat das Interesse _______________ (an / auf / bei) „${t}“ deutlich zugenommen.`, solution: 'an' },
    { prompt: `Es ist entscheidend, das Thema „${t}“ sachlich zu _______________ (analysieren / vergessen / verschieben).`, solution: 'analysieren' },
  ];

  const isHigher = level === 'B2' || level === 'C1' || level === 'C2';
  return isHigher ? [...baseTasks, ...advancedTasks] : baseTasks;
}

function generateCustomThemePool(
  rawTopicText: string,
  level: WorksheetLevel
): RawGeneratedTask[] {
  const cleanTopic = stripArabicAndExplanationsForPrint(rawTopicText).trim() || `Deutschtraining ${level}`;
  const normTopic = normalizeText(cleanTopic);

  const pool: RawGeneratedTask[] = [];

  // 1. Check if the custom free-text matches one of our rich DaF thematic domain banks
  for (const bank of THEMATIC_DOMAIN_BANKS) {
    const hits = bank.triggers.some((trig) => normTopic.includes(trig));
    if (hits) {
      pool.push(...bank.tasks);
    }
  }

  // 2. Add custom contextual tasks referencing the entered topic directly
  pool.push(...buildCustomTopicContextualTasks(cleanTopic, level));

  // 3. Top up with level-calibrated core German grammar tasks so 25 & 50 tasks are always richly filled
  const coreIds = CORE_TOPICS_BY_LEVEL[level] ?? CORE_TOPICS_BY_LEVEL.B1;
  for (const id of coreIds) {
    const gen = ALL_TOPIC_GENERATORS[id];
    if (gen) {
      pool.push(...gen().slice(0, 14));
    }
  }

  return pool;
}

function deduplicateRawTasks(rawTasks: RawGeneratedTask[]): RawGeneratedTask[] {
  const seen = new Set<string>();
  const out: RawGeneratedTask[] = [];
  for (const item of rawTasks) {
    const cleanPrompt = ensureTaskWriteLine(item.prompt);
    const cleanSolution = stripArabicAndExplanationsForPrint(item.solution) || '—';
    if (!cleanPrompt || !cleanSolution) continue;
    const key = normalizePromptKey(cleanPrompt);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ prompt: cleanPrompt, solution: cleanSolution });
  }
  return out;
}

function selectUniqueTasks(
  candidates: RawGeneratedTask[],
  count: number,
  seed: number,
  excludePrompts?: ReadonlySet<string>,
  preservePriorityOrder = false
): { tasks: WorksheetTaskItem[]; usedPromptKeys: string[] } {
  const uniquePool = deduplicateRawTasks(candidates);
  const orderedSource = preservePriorityOrder
    ? uniquePool
    : seededShuffle(uniquePool, seed);

  const fresh: RawGeneratedTask[] = [];
  const previouslyUsed: RawGeneratedTask[] = [];

  for (const item of orderedSource) {
    const key = normalizePromptKey(item.prompt);
    if (excludePrompts && excludePrompts.has(key)) {
      previouslyUsed.push(item);
    } else {
      fresh.push(item);
    }
  }

  const ordered = [...fresh, ...previouslyUsed];
  const picked = ordered.slice(0, count);

  const tasks: WorksheetTaskItem[] = picked.map((item, idx) => ({
    number: idx + 1,
    prompt: item.prompt,
    solution: item.solution,
  }));

  const usedPromptKeys = tasks.map((t) => normalizePromptKey(t.prompt));
  return { tasks, usedPromptKeys };
}

function buildTieredCasePool(
  bank: readonly TieredRawTask[],
  preferEasy: boolean,
  seed: number
): RawGeneratedTask[] {
  if (!preferEasy) {
    return seededShuffle(
      bank.map(({ prompt, solution }) => ({ prompt, solution })),
      seed
    );
  }
  const easy = seededShuffle(
    bank.filter((t) => t.difficulty === 'easy').map(({ prompt, solution }) => ({ prompt, solution })),
    seed
  );
  const standard = seededShuffle(
    bank
      .filter((t) => t.difficulty !== 'easy')
      .map(({ prompt, solution }) => ({ prompt, solution })),
    seed + 131
  );
  return [...easy, ...standard];
}

function buildBalancedMixedCasePool(preferEasy: boolean, seed: number): RawGeneratedTask[] {
  const akk = buildTieredCasePool(PURE_AKKUSATIV_BANK, preferEasy, seed + 17);
  const dat = buildTieredCasePool(PURE_DATIV_BANK, preferEasy, seed + 53);
  const mixed: RawGeneratedTask[] = [];
  const maxLen = Math.max(akk.length, dat.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (akk[i]) mixed.push(akk[i]);
    if (dat[i]) mixed.push(dat[i]);
  }
  return mixed;
}

function getGroupLabelForTopic(topic: GrammarCatalogTopic): string {
  const grp = GRAMMAR_CATALOG_GROUPS.find((g) => g.id === topic.groupId);
  return grp ? grp.shortLabel : 'Grammatik';
}

/**
 * Generates a fresh, grammatically verified DIN-A4 worksheet exercise (25, 30, 50, or custom count)
 * for any of the 66 A1–C2 catalog topics OR any custom free-text grammar/vocabulary instruction.
 * Enforces strict case purity (Akkusativ-only, Dativ-only, Mixed, or 2-Ergänzungen) via automated
 * pre-output grammar quality validation.
 */
export function generateWorksheetExercise(
  options: GenerateWorksheetOptions
): GenerateWorksheetResult {
  const { level, topicId, customTopicText, excludePrompts } = options;
  const seed = options.seed ?? ((Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0);

  const trimmedCustom = stripArabicAndExplanationsForPrint(customTopicText ?? '').trim();
  const directives = parseCustomWorksheetDirectives(trimmedCustom, topicId);

  const effectiveCount = Math.max(
    5,
    Math.min(50, Math.floor(directives.requestedCount ?? options.count ?? 25))
  );
  const effectiveFormat: WorksheetExerciseFormat =
    directives.exerciseFormat !== 'auto'
      ? directives.exerciseFormat
      : options.exerciseFormat ?? 'auto';
  const preferEasyVocab = level === 'A1' || directives.easyVocabulary;

  const explicitCatalogTopic = topicId ? getGrammarCatalogTopicById(topicId) : undefined;
  const caseScope: StrictCaseScope = directives.caseScope;

  let matchedTopics: GrammarCatalogTopic[] = [];
  let mode: GenerateWorksheetResult['mode'] = 'catalog';
  let candidatePool: RawGeneratedTask[] = [];
  let displayTopic = '';
  let categoryLabel = 'Grammatik & Training';
  let preserveTierOrder = false;

  // Priority 0: Strict Case Scope (Pure Akkusativ, Pure Dativ, Balanced Mixed, or 2-Ergänzungen)
  if (caseScope !== 'general') {
    const scopeTopicId =
      caseScope === 'akkusativ'
        ? 'akkusativ'
        : caseScope === 'dativ'
          ? 'dativ'
          : caseScope === 'akkusativ-dativ'
            ? 'akkusativ-und-dativ'
            : 'verben-zwei-ergaenzungen';

    const scopeTopic = getGrammarCatalogTopicById(scopeTopicId);
    matchedTopics = scopeTopic ? [scopeTopic] : [];
    mode = 'catalog';
    preserveTierOrder = true;

    if (caseScope === 'akkusativ') {
      candidatePool = buildTieredCasePool(PURE_AKKUSATIV_BANK, preferEasyVocab, seed);
      displayTopic = 'Akkusativ';
      categoryLabel = 'Kasus · Reiner Akkusativ';
    } else if (caseScope === 'dativ') {
      candidatePool = buildTieredCasePool(PURE_DATIV_BANK, preferEasyVocab, seed);
      displayTopic = 'Dativ';
      categoryLabel = 'Kasus · Reiner Dativ';
    } else if (caseScope === 'akkusativ-dativ') {
      candidatePool = buildBalancedMixedCasePool(preferEasyVocab, seed);
      displayTopic = 'Akkusativ und Dativ';
      categoryLabel = 'Kasus · Akkusativ und Dativ (gemischt)';
    } else {
      candidatePool = buildTieredCasePool(VERBEN_ZWEI_ERGAENZUNGEN_BANK, preferEasyVocab, seed);
      displayTopic = 'Verben mit 2 Ergänzungen (Dativ + Akkusativ)';
      categoryLabel = 'Verben · 2 Ergänzungen (Dativ + Akkusativ)';
    }
  } else if (
    // Priority 1: Explicit catalog topic selected (unless user overwrote free-text with something different)
    explicitCatalogTopic &&
    (!trimmedCustom ||
      normalizeText(trimmedCustom) === normalizeText(explicitCatalogTopic.label) ||
      normalizeText(trimmedCustom) === normalizeText(explicitCatalogTopic.shortLabel))
  ) {
    matchedTopics = [explicitCatalogTopic];
    mode = 'catalog';
    const gen = ALL_TOPIC_GENERATORS[explicitCatalogTopic.id];
    candidatePool = gen ? gen() : [];
    displayTopic = explicitCatalogTopic.shortLabel;
    categoryLabel = `${getGroupLabelForTopic(explicitCatalogTopic)} · ${explicitCatalogTopic.shortLabel}`;
  } else if (trimmedCustom.length > 0) {
    // Priority 2: Intelligent free-text match against all 66 topics (including multi-topic queries)
    const queryForMatch = directives.cleanedTopicQuery || trimmedCustom;
    const matched = matchTopicsFromFreeText(queryForMatch, level);
    if (matched.length === 1) {
      matchedTopics = matched;
      mode = 'catalog';
      const gen = ALL_TOPIC_GENERATORS[matched[0].id];
      candidatePool = gen ? gen() : [];
      displayTopic = queryForMatch.length <= 68 ? queryForMatch : matched[0].shortLabel;
      categoryLabel = `${getGroupLabelForTopic(matched[0])} · ${matched[0].shortLabel}`;
    } else if (matched.length > 1) {
      matchedTopics = matched;
      mode = 'multi-topic';
      const perTopicLists = matched.map((t, i) =>
        seededShuffle(ALL_TOPIC_GENERATORS[t.id]?.() ?? [], seed + i * 997)
      );
      const maxLen = Math.max(...perTopicLists.map((l) => l.length));
      const interleaved: RawGeneratedTask[] = [];
      for (let i = 0; i < maxLen; i++) {
        for (const list of perTopicLists) {
          if (list[i]) interleaved.push(list[i]);
        }
      }
      candidatePool = interleaved;
      displayTopic =
        queryForMatch.length <= 68
          ? queryForMatch
          : matched.map((m) => m.shortLabel).join(' & ');
      categoryLabel = `Kombination · ${matched.map((m) => m.shortLabel).join(' + ')}`;
    } else {
      // Priority 3: Custom thematic / vocabulary synthesizer (never fails!)
      matchedTopics = [];
      mode = 'custom-theme';
      candidatePool = generateCustomThemePool(queryForMatch, level);
      displayTopic = queryForMatch;
      categoryLabel = `Eigenes Thema · Niveau ${level}`;
    }
  } else {
    // Fallback if neither topicId nor custom text was provided: pick top level-appropriate topic
    const defaultTopicId = CORE_TOPICS_BY_LEVEL[level]?.[0] ?? 'praesens';
    const fallbackTopic = getGrammarCatalogTopicById(defaultTopicId) ?? WORKSHEET_GRAMMAR_CATALOG[0];
    matchedTopics = [fallbackTopic];
    mode = 'catalog';
    candidatePool = ALL_TOPIC_GENERATORS[fallbackTopic.id]?.() ?? [];
    displayTopic = fallbackTopic.shortLabel;
    categoryLabel = `${getGroupLabelForTopic(fallbackTopic)} · ${fallbackTopic.shortLabel}`;
  }

  // Pre-output automated grammar validation on the candidate pool BEFORE selection
  const preAudited = auditAndSanitizeTasks(
    candidatePool.map((item) => ({
      prompt: ensureTaskWriteLine(item.prompt),
      solution: stripArabicAndExplanationsForPrint(item.solution) || '—',
    })),
    caseScope,
    effectiveFormat
  );

  let validatedPool: RawGeneratedTask[] = preAudited.tasks.map((t) => ({
    prompt: t.prompt,
    solution: t.solution,
  }));

  // Safety net: ONLY pad non-strict ('general') topics if pool genuinely has fewer than effectiveCount unique items.
  // NEVER pad strict case scopes ('akkusativ', 'dativ', 'akkusativ-dativ', 'zwei-ergaenzungen') with unrelated topics!
  if (caseScope === 'general' && validatedPool.length < effectiveCount) {
    const coreIds = CORE_TOPICS_BY_LEVEL[level] ?? CORE_TOPICS_BY_LEVEL.B1;
    for (const id of coreIds) {
      if (ALL_TOPIC_GENERATORS[id]) {
        validatedPool = [...validatedPool, ...ALL_TOPIC_GENERATORS[id]()];
      }
    }
  }

  // Stage 1: Order candidates with fresh (non-excluded) items strictly first, then any excluded backup at the end
  const { tasks: stage1OrderedPool } = selectUniqueTasks(
    validatedPool,
    validatedPool.length,
    seed,
    excludePrompts,
    preserveTierOrder
  );

  const resolvedFormat: WorksheetExerciseFormatType =
    effectiveFormat === 'auto' ? 'cloze' : effectiveFormat;

  const formattedStage1Candidates: PipelineCandidateTask[] = stage1OrderedPool.map((t, idx) => {
    if (resolvedFormat === 'multiple-choice') {
      const mc = formatTaskAsMultipleChoiceABC(t, caseScope, idx);
      return {
        ...mc,
        originalPrompt: t.prompt,
        originalSolution: t.solution,
      };
    }
    if (resolvedFormat === 'sentence-order') {
      return formatTaskAsSentenceOrder(t, idx);
    }
    if (resolvedFormat === 'error-correction') {
      return formatTaskAsErrorCorrection(t, (sol) =>
        buildSafeDistractorsForSolution(sol, caseScope)
      );
    }
    return {
      prompt: t.prompt,
      solution: t.solution,
      originalPrompt: t.prompt,
      originalSolution: t.solution,
    };
  });

  const resolvedTopicId = matchedTopics[0]?.id ?? topicId ?? undefined;

  // Stage 2: Mandatory Zero-Error Gate (automatically rejects & replaces any defective, duplicate,
  // double-time, mis-capitalized, broken-distractor, repeated-instruction, or unidiomatic task before display)
  const twoStage = runTwoStageZeroErrorPipeline(formattedStage1Candidates, {
    targetCount: effectiveCount,
    topicId: resolvedTopicId,
    topicTitle: displayTopic,
    caseScope,
    format: resolvedFormat,
    extraValidator:
      caseScope !== 'general' && (resolvedFormat === 'cloze' || resolvedFormat === 'multiple-choice')
        ? (candidate) => validateTaskMatchesCaseScope(candidate, caseScope)
        : undefined,
  });

  // Keep existing qualityReport shape intact alongside the new Zero-Error summary
  const finalAudit = auditAndSanitizeTasks(
    twoStage.tasks,
    resolvedFormat === 'sentence-order' || resolvedFormat === 'error-correction' ? 'general' : caseScope,
    effectiveFormat
  );

  const finalTasks: WorksheetTaskItem[] = twoStage.tasks.map((task, idx) => ({
    ...task,
    number: idx + 1,
  }));

  const usedPromptKeys = finalTasks.map((t) =>
    t.prompt.toLowerCase().replace(/_{3,}/g, '_').replace(/\s+/g, ' ').trim()
  );

  const exactTitle = buildExactWorksheetTitle({
    caseScope,
    displayTopic,
    level,
    taskCount: finalTasks.length,
    exerciseFormat: effectiveFormat,
  });

  const singleInstruction = buildSingleWorksheetInstruction({
    format: resolvedFormat,
    topicId: resolvedTopicId,
    caseScope,
    topicTitle: displayTopic,
  });

  const bilingualRule = getBilingualGrammarRule(resolvedTopicId, displayTopic);

  const nowIso = new Date().toISOString();
  const slug = normalizeText(displayTopic)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);

  const exercise: StudioWorksheetExercise = {
    id: `gen-${level.toLowerCase()}-${slug || 'deutsch'}-${Date.now()}-${(seed % 10000).toString(36)}`,
    title: exactTitle,
    level,
    category: categoryLabel,
    instruction: singleInstruction,
    tasks: finalTasks,
    topicId: resolvedTopicId,
    exerciseFormat: resolvedFormat,
    bilingualRule,
    qualitySummary: twoStage.summary,
    isBuiltInTemplate: false,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  return {
    exercise,
    matchedTopics,
    usedPromptKeys,
    mode,
    qualityReport: {
      ...finalAudit.report,
      scope: caseScope,
      checkedCount: twoStage.summary.checkedCount,
      rejectedCount: twoStage.summary.rejectedAndReplacedCount,
      passed: twoStage.summary.remainingIssues.length === 0 && finalTasks.length > 0,
      summaryLabel: twoStage.summary.badgeLabel,
    },
  };
}
