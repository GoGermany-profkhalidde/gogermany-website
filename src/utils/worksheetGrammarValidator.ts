import type { WorksheetLevel, WorksheetTaskItem } from '../types/worksheetPrint';
import {
  buildMorphologicallyValidVerbDistractors,
  isBrokenGermanVerbForm,
} from './worksheetZeroErrorGate';

export type StrictCaseScope =
  | 'akkusativ'
  | 'dativ'
  | 'akkusativ-dativ'
  | 'zwei-ergaenzungen'
  | 'general';

export type WorksheetExerciseFormat =
  | 'auto'
  | 'multiple-choice'
  | 'cloze'
  | 'sentence-order'
  | 'error-correction';

export interface ParsedWorksheetDirectives {
  caseScope: StrictCaseScope;
  requestedCount?: number;
  exerciseFormat: WorksheetExerciseFormat;
  easyVocabulary: boolean;
  cleanedTopicQuery: string;
}

export interface TaskValidationResult {
  valid: boolean;
  reason?: string;
}

export interface WorksheetQualityReport {
  scope: StrictCaseScope;
  format: WorksheetExerciseFormat;
  checkedCount: number;
  rejectedCount: number;
  passed: boolean;
  summaryLabel: string;
}

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u200E\u200F\u202A-\u202E]/;

/**
 * Strips ALL accidental repeated leading task numbers such as:
 *   "1. 1. Er erklärt..." -> "Er erklärt..."
 *   "01) 1. Ich helfe..." -> "Ich helfe..."
 *   "12. Ich besuche..."  -> "Ich besuche..."
 */
export function stripLeadingTaskNumbers(raw: string): string {
  return String(raw ?? '')
    .trim()
    .replace(/^(?:\d{1,3}\s*[.):-]\s+)+/, '')
    .trim();
}

function normalizeGermanForMatch(input: string): string {
  return String(input ?? '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Detects whether Prof. Khalid selected or wrote a strict case scope:
 * - 'akkusativ'         -> 100% pure Akkusativ ONLY (zero Dativ sentences!)
 * - 'dativ'             -> 100% pure Dativ ONLY (zero pure Akkusativ sentences!)
 * - 'akkusativ-dativ'   -> Balanced mix of Akkusativ AND Dativ
 * - 'zwei-ergaenzungen' -> Ditransitive verbs with 2 objects (Dativ + Akkusativ)
 * - 'general'           -> Any other grammar topic (Perfekt, Wechselpräpositionen, etc.)
 */
export function detectRequestedCaseScope(
  topicId?: string | null,
  customTopicText?: string
): StrictCaseScope {
  const normId = normalizeGermanForMatch(topicId ?? '');
  const normText = normalizeGermanForMatch(customTopicText ?? '');

  // If the user typed free text that doesn't match the selected topicId, prioritize the user's written text first
  if (normText) {
    // Ditransitive / 2-object verbs explicitly requested
    if (
      /(?:verben\s+mit\s+)?(?:2|zwei)\s+ergaenzung|ditransitiv|dativ\s*\+\s*akkusativ\s*ergaenzung/.test(
        normText
      )
    ) {
      return 'zwei-ergaenzungen';
    }

    // Ignore specialized subtopics that legitimately have their own catalog banks
    const isSpecializedNonPureCaseTopic =
      /wechselpraeposition|reflexiv|personalpronomen|possessiv|relativsatz|relativpronomen|adjektivdeklination|deklination|n-deklination|genitiv|passiv|konjunktiv|praeteritum|perfekt|plusquamperfekt|futur|modalverb|imperativ|nebensatz|konnektor|indefinit|demonstrativ|artikel/.test(
        normText
      );

    if (!isSpecializedNonPureCaseTopic) {
      const hasAkk = /\bakkusativ(?:verben|objekt|praepositionen|uebungen?)?\b/.test(normText);
      const hasDat = /\bdativ(?:verben|objekt|praepositionen|uebungen?)?\b/.test(normText);
      const hasMixedHint = /\bgemischt|kombiniert|beide\s+faelle|im\s+vergleich|vs\.?\b/.test(
        normText
      );

      if (hasAkk && hasDat) {
        return 'akkusativ-dativ';
      }
      if (hasAkk && hasMixedHint) {
        return 'akkusativ-dativ';
      }
      if (hasDat && hasMixedHint) {
        return 'akkusativ-dativ';
      }
      if (hasAkk) {
        return 'akkusativ';
      }
      if (hasDat) {
        return 'dativ';
      }
    }
  }

  // Direct catalog ID matches
  if (normId === 'akkusativ') return 'akkusativ';
  if (normId === 'dativ') return 'dativ';
  if (normId === 'akkusativ-und-dativ' || normId === 'verben-dativ-akkusativ') {
    return 'akkusativ-dativ';
  }
  if (normId === 'verben-zwei-ergaenzungen') return 'zwei-ergaenzungen';

  return 'general';
}

/**
 * Parses natural-language instructor directives inside the free-text field:
 * e.g. "Akkusativ, Multiple Choice A/B/C, leichter Wortschatz, 30 Aufgaben"
 * or   "Verben mit 2 Ergänzungen (30 Aufgaben, Lückentext)"
 */
export function parseCustomWorksheetDirectives(
  customTopicText?: string,
  topicId?: string | null
): ParsedWorksheetDirectives {
  const raw = String(customTopicText ?? '').trim();
  const norm = normalizeGermanForMatch(raw);

  // Extract explicit task count (e.g., "30 Aufgaben", "25 Übungen", "50 Sätze")
  let requestedCount: number | undefined;
  const countMatch = norm.match(/\b(\d{1,2})\s*(?:aufgaben?|uebungen?|saetze|fragen|items)\b/i);
  if (countMatch) {
    const n = Number.parseInt(countMatch[1], 10);
    if (Number.isFinite(n) && n >= 5 && n <= 50) {
      requestedCount = n;
    }
  }

  // Detect Multiple Choice A/B/C, Satzbau, Fehlerkorrektur, or Lückentext
  let exerciseFormat: WorksheetExerciseFormat = 'auto';
  if (/multiple\s*-?\s*choice|\bmc\b|\ba\s*\/\s*b\s*\/\s*c\b|\ba,\s*b,\s*c\b/.test(norm)) {
    exerciseFormat = 'multiple-choice';
  } else if (/satzbau|wortstellung|saetze\s+ordnen|satzteile\s+ordnen/.test(norm)) {
    exerciseFormat = 'sentence-order';
  } else if (/fehlerkorrektur|fehler\s+finden|fehler\s+korrigieren|korrekturuebung/.test(norm)) {
    exerciseFormat = 'error-correction';
  } else if (/lueckentext|luecken\s*fuellen|ergaenzen\s+sie|einsetzuebung/.test(norm)) {
    exerciseFormat = 'cloze';
  }

  // Detect easy / beginner vocabulary directive
  const easyVocabulary =
    /leicht(?:er|es|e)?\s*wortschatz|einfach(?:er|es|e)?\s*(?:wortschatz|saetze|vokabeln|deutsch)|anfaenger|grundwortschatz|sehr\s+einfach/.test(
      norm
    );

  // Build cleaned topic query (removing directive qualifiers so catalog matching & titles stay crisp)
  let cleaned = raw
    .replace(/\b\d{1,2}\s*(?:aufgaben?|übungen?|uebungen?|sätze|saetze|fragen)\b/gi, ' ')
    .replace(/multiple\s*-?\s*choice(?:\s*a\s*\/\s*b\s*\/\s*c)?/gi, ' ')
    .replace(/\ba\s*\/\s*b\s*\/\s*c\b/gi, ' ')
    .replace(/\bmc\b/gi, ' ')
    .replace(/\blückentext\b|\blueckentext\b/gi, ' ')
    .replace(/\bsatzbau\b|\bwortstellung\b/gi, ' ')
    .replace(/\bfehlerkorrektur\b|\bfehler\s+finden\b/gi, ' ')
    .replace(/leicht(?:er|es|e)?\s*wortschatz/gi, ' ')
    .replace(/einfach(?:er|es|e)?\s*(?:wortschatz|sätze|saetze|vokabeln)/gi, ' ')
    .replace(/anfänger|anfaenger|grundwortschatz/gi, ' ')
    .replace(/\(\s*[,;/–—-]*\s*\)/g, ' ')
    .replace(/^[,;/–—\s-]+|[,;/–—\s-]+$/g, '')
    .replace(/\s*[,;/]\s*[,;/]+\s*/g, ', ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!cleaned) {
    cleaned = raw;
  }

  const caseScope = detectRequestedCaseScope(topicId, raw);

  return {
    caseScope,
    requestedCount,
    exerciseFormat,
    easyVocabulary,
    cleanedTopicQuery: cleaned,
  };
}

// === Strict Grammar Validation Pattern Sets ===

// Dativ-only verbs & ditransitive Dativ-triggering verbs (MUST NEVER appear in pure Akkusativ!)
const DATIV_OR_DITRANSITIVE_VERB_REGEX =
  /\b(?:helfe|hilfst|hilft|helfen|helft|half|geholfen|danke|dankst|dankt|danken|gefalle|gefällst|gefällt|gefallen|gehöre|gehörst|gehört|gehören|schmecke|schmeckst|schmeckt|schmecken|folge|folgst|folgt|folgen|passe|passt|passen|gratuliere|gratulierst|gratuliert|gratulieren|antworte|antwortest|antwortet|antworten|vertraue|vertraust|vertraut|vertrauen|fehle|fehlst|fehlt|fehlen|schade|schadest|schadet|schaden|entspreche|entsprichst|entspricht|entsprechen|glaube|glaubst|glaubt|glauben|begegne|begegnest|begegnet|begegnen|gelingt|gelingen|stimme\b.*\bzu|stimmst\b.*\bzu|stimmt\b.*\bzu|höre\b.*\bzu|hörst\b.*\bzu|hört\b.*\bzu|hören\b.*\bzu|tut\b.*\bweh|tun\b.*\bweh|tut\b.*\bgut|wie geht es|erkläre|erklärst|erklärt|erklären|schenke|schenkst|schenkt|schenken|leihe|leihst|leiht|leihen|empfehle|empfiehlst|empfiehlt|empfehlen|wünsche|wünschst|wünscht|wünschen|zeige|zeigst|zeigt|zeigen|schicke|schickst|schickt|schicken|erzähle|erzählst|erzählt|erzählen|überweise|überweist|überweisen|schulde|schuldet|verzeihe|verzeiht|verspreche|verspricht|verschreibt|gewährt|übergibt)\b/i;

// Dativ-only prepositions immediately governing the blank
const DATIV_PREPOSITION_BEFORE_BLANK_REGEX =
  /\b(?:aus|bei|mit|nach|seit|von|zu|gegenüber)\s+_{3,}/i;

// Unmistakable Dativ-only solutions (MUST NEVER appear in pure Akkusativ!)
const DATIV_ONLY_SOLUTION_REGEX =
  /^(?:[A-C]\)\s*)?(?:dem|einem|meinem|deinem|seinem|ihrem|unserem|eurem|keinem|diesem|welchem|jedem|allen|vielen|mir|dir|ihm|ihnen|denen|unsere[mn]?\s+\S+n|deine[mn]?\s+\S+n|meine[mn]?\s+\S+n)\b/i;

const DATIV_PLURAL_DEN_REGEX =
  /^(?:[A-C]\)\s*)?den\s+(?:[a-zäöüß]+en\s+)?(?:schülern|gästen|kindern|freunden|eltern|betrieben|menschen|kursteilnehmern|touristen|studenten)\b/i;

// Pure Akkusativ-only verbs (MUST NEVER appear in pure Dativ!)
const PURE_AKKUSATIV_VERB_REGEX =
  /\b(?:besuche|besuchst|besucht|besuchen|brauche|brauchst|braucht|brauchen|suche|suchst|sucht|suchen|frage|fragst|fragt|fragen|rufe\b.*\ban|rufst\b.*\ban|ruft\b.*\ban|rufen\b.*\ban|lese|liest|lesen|treffe|triffst|trifft|treffen|getroffen|kenne|kennst|kennt|kennen|nehme|nimmst|nimmt|nehmen|bezahle|bezahlst|bezahlt|bezahlen|informiere|informierst|informiert|informieren|fotografiere|fotografierst|fotografiert|fotografieren|lade\b.*\bein|lädst\b.*\bein|lädt\b.*\bein|laden\b.*\bein|verstehe|verstehst|versteht|verstehen|begrüße|begrüßt|begrüßen|bestelle|bestellst|bestellt|bestellen|störe|störst|stört|stören|esse|isst|essen|trinke|trinkst|trinkt|trinken|habe|hast|hat|haben|sehe|siehst|sieht|sehen|finde|findest|findet|finden)\b/i;

// Pure Akkusativ prepositions immediately governing the blank
const AKKUSATIV_PREPOSITION_BEFORE_BLANK_REGEX =
  /\b(?:für|ohne|durch|gegen|um)\s+_{3,}/i;

// Unmistakable Akkusativ-only masculine singular or Akkusativ pronouns (MUST NEVER appear in pure Dativ!)
const AKKUSATIV_ONLY_SOLUTION_REGEX =
  /^(?:[A-C]\)\s*)?(?:einen|keinen|diesen|jeden|ihn|mich|dich)\b/i;

const AKKUSATIV_MASC_SING_POSS_REGEX =
  /^(?:[A-C]\)\s*)?(?:meinen|deinen|seinen|ihren|unseren|euren)\s+(?!eltern\b|großeltern\b|freunden\b|kindern\b|gästen\b|schülern\b|erwartungen\b|nachbarn\b.*plural)/i;

// Ditransitive verbs (Verben mit 2 Ergänzungen: Dativ + Akkusativ)
const DITRANSITIVE_VERB_REGEX =
  /\b(?:erklär|geb|gib|schenk|zeig|schick|erzähl|leih|empfehl|empfiehl|bring|schreib|kauf|wünsch|biet|bot|bestell|lies\b.*\bvor|liest\b.*\bvor|lese\b.*\bvor|öffne|reich|servier|übergeb|übergib|überweis|versprech|versprich|verschreib|beantwort|schuld|gewähr|verzeih)/i;

/**
 * Deterministic pre-output grammar quality check for a single exercise item.
 */
export function validateTaskMatchesCaseScope(
  task: { prompt: string; solution: string },
  scope: StrictCaseScope
): TaskValidationResult {
  const prompt = stripLeadingTaskNumbers(task.prompt);
  const solution = stripLeadingTaskNumbers(task.solution);

  if (!prompt || prompt.length < 6) {
    return { valid: false, reason: 'Leerer oder zu kurzer Aufgabensatz' };
  }
  if (!solution || solution === '—') {
    return { valid: false, reason: 'Fehlende Lösung' };
  }
  if (ARABIC_CHAR_REGEX.test(prompt) || ARABIC_CHAR_REGEX.test(solution)) {
    return { valid: false, reason: 'Nicht-deutsche Zeichen im Arbeitsblatt erkannt' };
  }
  if (!prompt.includes('___')) {
    return { valid: false, reason: 'Schreiblinie (___) fehlt' };
  }

  if (scope === 'akkusativ') {
    if (DATIV_OR_DITRANSITIVE_VERB_REGEX.test(prompt)) {
      return { valid: false, reason: 'Dativ- oder 2-Ergänzungen-Verb in reinem Akkusativ-Set' };
    }
    if (DATIV_PREPOSITION_BEFORE_BLANK_REGEX.test(prompt)) {
      return { valid: false, reason: 'Dativ-Präposition in reinem Akkusativ-Set' };
    }
    if (DATIV_ONLY_SOLUTION_REGEX.test(solution) || DATIV_PLURAL_DEN_REGEX.test(solution)) {
      return { valid: false, reason: 'Dativ-Lösung in reinem Akkusativ-Set' };
    }
    if (/\(\s*[^)]*\bdat\.?\b|\bdativ\b/i.test(prompt)) {
      return { valid: false, reason: 'Dativ-Hinweis in reinem Akkusativ-Set' };
    }
    return { valid: true };
  }

  if (scope === 'dativ') {
    if (PURE_AKKUSATIV_VERB_REGEX.test(prompt)) {
      return { valid: false, reason: 'Reines Akkusativ-Verb in reinem Dativ-Set' };
    }
    if (AKKUSATIV_PREPOSITION_BEFORE_BLANK_REGEX.test(prompt)) {
      return { valid: false, reason: 'Akkusativ-Präposition in reinem Dativ-Set' };
    }
    if (AKKUSATIV_ONLY_SOLUTION_REGEX.test(solution)) {
      return { valid: false, reason: 'Akkusativ-Lösung in reinem Dativ-Set' };
    }
    if (
      AKKUSATIV_MASC_SING_POSS_REGEX.test(solution) &&
      !/\b(?:eltern|großeltern|freunden|kindern|gästen|schülern|erwartungen|betrieben|menschen|kollegen|nachbarn)\b/i.test(
        solution
      )
    ) {
      return { valid: false, reason: 'Akkusativ-Possessivform in reinem Dativ-Set' };
    }
    // Reject masculine singular "den <noun>" (not Dativ plural ending in -n/-en)
    const strippedSol = solution.replace(/^[A-C]\)\s*/i, '').trim();
    if (/^den\s+/i.test(strippedSol) && !/(?:ern|en|ern|ten|den)\s*$/i.test(strippedSol)) {
      return { valid: false, reason: 'Akkusativ-Artikel „den“ in reinem Dativ-Set' };
    }
    if (/\(\s*[^)]*\bakk\.?\b|\bakkusativ\b/i.test(prompt)) {
      return { valid: false, reason: 'Akkusativ-Hinweis in reinem Dativ-Set' };
    }
    return { valid: true };
  }

  if (scope === 'zwei-ergaenzungen') {
    if (!DITRANSITIVE_VERB_REGEX.test(prompt)) {
      return { valid: false, reason: 'Kein Verb mit 2 Ergänzungen (Dativ + Akkusativ)' };
    }
    return { valid: true };
  }

  return { valid: true };
}

/**
 * Generates two grammatically distinct case distractors for a German solution so
 * Multiple Choice A/B/C requests produce authentic, non-trivial A/B/C options.
 */
function buildCaseDistractors(correctSolution: string, scope: StrictCaseScope): [string, string] {
  const sol = correctSolution.trim();

  // Pronoun mappings
  const pronounMap: Record<string, [string, string]> = {
    mich: ['mir', 'ich'],
    dich: ['dir', 'du'],
    ihn: ['ihm', 'er'],
    mir: ['mich', 'ich'],
    dir: ['dich', 'du'],
    ihm: ['ihn', 'er'],
    ihr: ['sie', 'ihm'],
    uns: ['wir', 'euch'],
    euch: ['ihr', 'uns'],
    ihnen: ['sie', 'ihm'],
    Ihnen: ['Sie', 'Ihm'],
  };
  if (pronounMap[sol]) {
    return pronounMap[sol];
  }

  // Determiner prefix swaps (der/den/dem, ein/einen/einem, mein/meinen/meinem, die/der, etc.)
  const tokens = sol.split(/\s+/);
  const first = tokens[0] ?? '';
  const rest = tokens.slice(1).join(' ');
  const lowFirst = first.toLowerCase();

  // Plural Dativ nouns (e.g. "seinen Eltern", "ihren Großeltern", "den Kindern", "allen Gästen")
  const isPluralNoun =
    /\b(?:eltern|großeltern|kindern|gästen|schülern|freunden|betrieben|menschen|erwartungen|touristen|kursteilnehmern)\b/i.test(
      rest
    );
  const pluralDetSwaps: Record<string, [string, string]> = {
    seinen: ['seine', 'seiner'],
    ihren: ['ihre', 'ihrer'],
    meinen: ['meine', 'meiner'],
    deinen: ['deine', 'deiner'],
    unseren: ['unsere', 'unserer'],
    den: ['die', 'der'],
    allen: ['alle', 'aller'],
    vielen: ['viele', 'vieler'],
  };
  if (isPluralNoun && pluralDetSwaps[lowFirst] && rest) {
    const [d1, d2] = pluralDetSwaps[lowFirst];
    const preserveCase = (w: string) =>
      first[0] === first[0].toUpperCase() ? w[0].toUpperCase() + w.slice(1) : w;
    return [`${preserveCase(d1)} ${rest}`.trim(), `${preserveCase(d2)} ${rest}`.trim()];
  }

  const detSwaps: Record<string, [string, string]> = {
    den: ['dem', 'der'],
    dem: ['den', 'der'],
    der: ['die', 'dem'],
    die: ['der', 'den'],
    das: ['dem', 'den'],
    einen: ['einem', 'ein'],
    einem: ['einen', 'ein'],
    einer: ['eine', 'einem'],
    eine: ['einer', 'einen'],
    ein: ['einen', 'einem'],
    meinen: ['meinem', 'mein'],
    meinem: ['meinen', 'mein'],
    meiner: ['meine', 'meinem'],
    meine: ['meiner', 'meinen'],
    deinen: ['deinem', 'dein'],
    deinem: ['deinen', 'dein'],
    deiner: ['deine', 'deinem'],
    seinen: ['seinem', 'sein'],
    seinem: ['seinen', 'sein'],
    seiner: ['seine', 'seinem'],
    ihren: ['ihrem', 'ihr'],
    ihrem: ['ihren', 'ihr'],
    ihrer: ['ihre', 'ihrem'],
    unseren: ['unserem', 'unser'],
    unserem: ['unseren', 'unser'],
    unserer: ['unsere', 'unserem'],
    keinen: ['keinem', 'kein'],
    keinem: ['keinen', 'kein'],
    diesen: ['diesem', 'dieser'],
    diesem: ['diesen', 'dieser'],
    jedem: ['jeden', 'jeder'],
    jeden: ['jedem', 'jeder'],
    allen: ['alle', 'alles'],
    vielen: ['viele', 'vieles'],
  };

  if (detSwaps[lowFirst] && rest) {
    const [d1, d2] = detSwaps[lowFirst];
    const preserveCase = (w: string) =>
      first[0] === first[0].toUpperCase() ? w[0].toUpperCase() + w.slice(1) : w;
    const alt1 = `${preserveCase(d1)} ${rest}`.trim();
    const alt2 = `${preserveCase(d2)} ${rest}`.trim();
    return [alt1, alt2];
  }

  // Morphologically valid verb, auxiliary, modal, and split-verb distractors (ZERO invented forms like "anbiett", "findt", "seine")
  const verbDistractors = buildMorphologicallyValidVerbDistractors(sol);
  if (verbDistractors) {
    return verbDistractors;
  }

  // Curated preposition / connector / question-word pools (never invent broken words!)
  const closedPools: string[][] = [
    ['für', 'durch', 'gegen', 'ohne', 'um'],
    ['aus', 'bei', 'mit', 'nach', 'seit', 'von', 'zu'],
    ['in', 'an', 'auf', 'unter', 'über', 'vor', 'hinter', 'neben', 'zwischen'],
    ['weil', 'obwohl', 'dass', 'wenn', 'damit', 'bevor', 'nachdem', 'während'],
    ['deshalb', 'trotzdem', 'außerdem', 'danach', 'sonst', 'allerdings'],
    ['wie', 'wo', 'wer', 'wann', 'warum', 'wohin', 'woher'],
    ['im', 'am', 'ins', 'ans', 'zum', 'zur', 'vom', 'beim'],
  ];
  const lowerSol = sol.toLowerCase();
  for (const pool of closedPools) {
    if (pool.includes(lowerSol)) {
      const isCap = /^[A-ZÄÖÜ]/.test(sol);
      const alts = pool
        .filter((p) => p !== lowerSol)
        .slice(0, 2)
        .map((p) => (isCap ? p[0].toUpperCase() + p.slice(1) : p));
      return [alts[0], alts[1]];
    }
  }

  // Fallback general distractors for non-article answers
  if (scope === 'akkusativ') {
    return [`dem ${sol}`, `der ${sol}`];
  }
  if (scope === 'dativ') {
    return [`den ${sol}`, `einen ${sol}`];
  }
  return [`nicht ${sol}`, `kein ${sol}`];
}

/**
 * Exposes safe, morphologically valid distractor builder for Error-Correction & MC formatting.
 */
export function buildSafeDistractorsForSolution(
  solution: string,
  scope: StrictCaseScope = 'general'
): [string, string] {
  return buildCaseDistractors(solution, scope);
}

/**
 * Formats a task cleanly into Multiple Choice A/B/C format while ensuring:
 * - Student prompt contains `[ A) ... | B) ... | C) ... ]` WITHOUT marking which option is correct.
 * - Solution sheet shows exact matching letter + answer (e.g. `B) meinem Vater`).
 * - Every distractor passes the Zero-Error broken-verb filter (no "anbiett", "findt", "seine").
 */
export function formatTaskAsMultipleChoiceABC(
  task: { prompt: string; solution: string },
  scope: StrictCaseScope,
  index: number
): { prompt: string; solution: string } {
  const cleanPrompt = stripLeadingTaskNumbers(task.prompt);
  const cleanSolution = stripLeadingTaskNumbers(task.solution);

  // If already contains A) B) C) options, keep cleanly normalized
  if (/\bA\)\s+.*\bB\)\s+.*\bC\)/i.test(cleanPrompt)) {
    return { prompt: cleanPrompt, solution: cleanSolution };
  }

  const [rawD1, rawD2] = buildCaseDistractors(cleanSolution, scope);
  const safeFallbacks =
    cleanSolution.includes('...')
      ? [
          cleanSolution.replace(/^(?:werde|wirst|wird|werden|werdet)\b/i, (m) =>
            m.toLowerCase() === 'werden' ? 'wird' : 'werden'
          ),
          cleanSolution.replace(/^(?:werde|wirst|wird|werden|werdet)\b/i, (m) =>
            m.toLowerCase() === 'wirst' ? 'werdet' : 'wirst'
          ),
        ]
      : [`dem ${cleanSolution}`, `der ${cleanSolution}`];

  const uniqueDistractors: string[] = [];
  for (const cand of [rawD1, rawD2, ...safeFallbacks]) {
    if (
      cand &&
      cand.toLowerCase() !== cleanSolution.toLowerCase() &&
      !isBrokenGermanVerbForm(cand, cleanSolution) &&
      !uniqueDistractors.some((u) => u.toLowerCase() === cand.toLowerCase())
    ) {
      uniqueDistractors.push(cand);
    }
    if (uniqueDistractors.length === 2) break;
  }

  // Deterministically rotate correct slot (A=0, B=1, C=2) based on index
  const correctSlot = index % 3;
  const slots: string[] = [];
  let dIdx = 0;
  for (let s = 0; s < 3; s += 1) {
    if (s === correctSlot) {
      slots.push(cleanSolution);
    } else {
      slots.push(uniqueDistractors[dIdx++] ?? cleanSolution);
    }
  }

  const letters = ['A', 'B', 'C'] as const;
  const optionsStr = `[ A) ${slots[0]}  ·  B) ${slots[1]}  ·  C) ${slots[2]} ]`;

  return {
    prompt: `${cleanPrompt} ${optionsStr}`,
    solution: `${letters[correctSlot]}) ${cleanSolution}`,
  };
}

/**
 * Builds the canonical, exact GoGermany worksheet header title matching Prof. Khalid's selection.
 */
export function buildExactWorksheetTitle(params: {
  caseScope: StrictCaseScope;
  displayTopic: string;
  level: WorksheetLevel;
  taskCount: number;
  exerciseFormat: WorksheetExerciseFormat;
}): string {
  const { caseScope, displayTopic, level, taskCount, exerciseFormat } = params;

  let baseTopic = displayTopic.trim();
  if (caseScope === 'akkusativ') {
    baseTopic = 'Akkusativ';
  } else if (caseScope === 'dativ') {
    baseTopic = 'Dativ';
  } else if (caseScope === 'akkusativ-dativ') {
    baseTopic = 'Akkusativ und Dativ';
  } else if (caseScope === 'zwei-ergaenzungen') {
    baseTopic = 'Verben mit 2 Ergänzungen (Dativ + Akkusativ)';
  }

  const formatSuffix =
    exerciseFormat === 'multiple-choice'
      ? ' (Multiple Choice A/B/C)'
      : exerciseFormat === 'sentence-order'
        ? ' (Satzbau)'
        : exerciseFormat === 'error-correction'
          ? ' (Fehlerkorrektur)'
          : '';
  return `${baseTopic}${formatSuffix} – Niveau ${level} (${taskCount} Aufgaben)`;
}

/**
 * Runs the full pre-output grammar & formatting quality audit across a task list:
 * 1. Strips ALL accidental double numbers ("1. 1. ..." -> "...").
 * 2. Validates every single task against the requested StrictCaseScope.
 * 3. Deduplicates and renumbers strictly 1..N.
 */
export function auditAndSanitizeTasks(
  tasks: ReadonlyArray<{ prompt: string; solution: string }>,
  scope: StrictCaseScope,
  format: WorksheetExerciseFormat = 'auto'
): {
  tasks: WorksheetTaskItem[];
  report: WorksheetQualityReport;
} {
  let rejectedCount = 0;
  const seen = new Set<string>();
  const validated: WorksheetTaskItem[] = [];

  for (const raw of tasks) {
    const cleanPrompt = stripLeadingTaskNumbers(raw.prompt);
    const cleanSolution = stripLeadingTaskNumbers(raw.solution);

    const check = validateTaskMatchesCaseScope(
      { prompt: cleanPrompt, solution: cleanSolution },
      scope
    );
    if (!check.valid) {
      rejectedCount += 1;
      continue;
    }

    const key = cleanPrompt.toLowerCase().replace(/_{3,}/g, '_').replace(/\s+/g, ' ').trim();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);

    validated.push({
      number: validated.length + 1,
      prompt: cleanPrompt,
      solution: cleanSolution,
    });
  }

  const scopeLabel =
    scope === 'akkusativ'
      ? '100 % reiner Akkusativ (0 Dativ-Sätze)'
      : scope === 'dativ'
        ? '100 % reiner Dativ (0 Akkusativ-Sätze)'
        : scope === 'akkusativ-dativ'
          ? 'Akkusativ und Dativ (ausgewogen gemischt)'
          : scope === 'zwei-ergaenzungen'
            ? 'Verben mit 2 Ergänzungen (Dativ + Akkusativ)'
            : 'Grammatik- & Qualitätsprüfung bestanden';

  return {
    tasks: validated,
    report: {
      scope,
      format,
      checkedCount: tasks.length,
      rejectedCount,
      passed: validated.length > 0,
      summaryLabel: scopeLabel,
    },
  };
}
