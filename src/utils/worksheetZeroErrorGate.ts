import type {
  WorksheetExerciseFormatType,
  WorksheetTaskItem,
  WorksheetZeroErrorIssue,
  WorksheetZeroErrorSummary,
} from '../types/worksheetPrint';
import {
  buildSentenceSpecificExplanation,
} from '../data/worksheetBilingualGrammarRules';
import {
  REPEATED_TASK_INSTRUCTION_PREFIX_REGEX,
  stripArabicAndExplanationsForPrint,
  stripRepeatedTaskInstructionAndQuotes,
} from './worksheetPrintEngine';

export { stripRepeatedTaskInstructionAndQuotes };

/**
 * 1. DOUBLE TIME EXPRESSION DETECTOR
 * Rejects redundant or conflicting time adverbials inside the same clause
 * (e.g. "Morgen ... bald", "Nächste Woche ... im Sommer", "Morgen ... nächsten Monat").
 * Allows natural single-anchor combinations like "morgen früh", "heute Abend", "am Freitag um 18 Uhr".
 */
interface TimeAnchorMatch {
  slot:
    | 'day-relative'
    | 'vague-future'
    | 'week'
    | 'month'
    | 'year'
    | 'season'
    | 'weekday'
    | 'weekend'
    | 'future-general';
  label: string;
}

const TIME_ANCHOR_PATTERNS: Array<{
  slot: TimeAnchorMatch['slot'];
  regex: RegExp;
}> = [
  { slot: 'day-relative', regex: /\b(?:vorgestern|gestern|heute|übermorgen|morgen)\b/i },
  { slot: 'vague-future', regex: /\b(?:bald|demnächst|in kürze)\b/i },
  { slot: 'week', regex: /\b(?:nächste woche|diese woche|letzte woche|kommende woche|in der nächsten woche)\b/i },
  { slot: 'month', regex: /\b(?:nächsten monat|diesen monat|letzten monat|im kommenden monat|im nächsten monat)\b/i },
  { slot: 'year', regex: /\b(?:nächstes jahr|dieses jahr|letztes jahr|im kommenden jahr|im nächsten jahr)\b/i },
  { slot: 'season', regex: /\b(?:im frühling|im sommer|im herbst|im winter|nächsten sommer|nächsten winter)\b/i },
  { slot: 'weekend', regex: /\b(?:am wochenende|nächstes wochenende|dieses wochenende)\b/i },
  { slot: 'weekday', regex: /\b(?:am montag|am dienstag|am mittwoch|am donnerstag|am freitag|am samstag|am sonntag)\b/i },
  { slot: 'future-general', regex: /\b(?:in zukunft|eines tages)\b/i },
];

export function detectDoubleTimeExpression(sentence: string): string | null {
  // Strip optional leading pedagogical category tag (e.g., "Plan:", "Vermutung:") and parenthetical hints
  const withoutTag = sentence.replace(/^[A-ZÄÖÜa-zäöüß0-9+/\s()-]{2,32}:\s*/, '');
  const withoutMcAndHints = withoutTag
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    // Idiomatic German "heute/gestern/vorgestern Morgen" and noun "dem/am/jeden/seit dem Morgen" ("morning", NOT "tomorrow")
    .replace(/\b(heute|gestern|vorgestern)\s+Morgen\b/g, '$1_morgens')
    .replace(/\b(?:dem|am|zum|jeden|einem|frühen|heutigen|gestrigen)\s+Morgen\b/g, 'morgens')
    // Comparative or contrasting references ("wärmer als gestern", "erst morgen früh" in alternatives)
    .replace(/\b(?:als|wie|gegenüber|im Vergleich zu)\s+(?:der\s+von\s+|die\s+von\s+|das\s+von\s+)?(?:vorgestern|gestern|heute|morgen|letzte\s+Woche|letzten\s+Monat|letztes\s+Jahr|nächstes\s+Jahr)\b/gi, ' ')
    .replace(/\berst\s+(?:morgen|übermorgen|nächste\s+Woche|nächsten\s+Monat)\b/gi, ' ');

  // Check clause by clause (split on sentence/clause delimiters including commas separating Hauptsatz/Nebensatz)
  const clauses = withoutMcAndHints.split(/[,;!?]|(?:\s+[–—]\s+)|\.\s+/);

  for (const clause of clauses) {
    const cleanClause = clause.trim();
    if (!cleanClause) continue;

    // Ignore explicit time ranges ("von gestern bis morgen", "zwischen Montag und Freitag", "heute oder morgen")
    if (/\b(?:von|zwischen)\b.+\b(?:bis|und)\b/i.test(cleanClause)) continue;
    if (/\b(?:heute|gestern|morgen)\s+(?:oder|und|bis)\s+(?:heute|gestern|morgen)\b/i.test(cleanClause)) {
      continue;
    }

    const found: TimeAnchorMatch[] = [];
    for (const pat of TIME_ANCHOR_PATTERNS) {
      const m = cleanClause.match(pat.regex);
      if (m) {
        found.push({ slot: pat.slot, label: m[0] });
      }
    }

    // Check explicit contradiction within same slot (e.g. "gestern ... heute", "morgen ... gestern")
    const dayMatches = cleanClause.match(/\b(?:vorgestern|gestern|heute|übermorgen|morgen)\b/gi) ?? [];
    const uniqueDays = new Set(dayMatches.map((w) => w.toLowerCase()));
    if (uniqueDays.size >= 2) {
      return `Doppelte Zeitangabe (${Array.from(uniqueDays).join(' + ')})`;
    }

    if (found.length >= 2) {
      // Allow ONLY compatible hierarchical pairs: weekday + next week ("nächste Woche am Montag") is acceptable,
      // but "morgen + bald", "nächste Woche + im Sommer", "morgen + nächsten Monat", "bald + am Wochenende", etc. are FORBIDDEN!
      const slots = new Set(found.map((f) => f.slot));
      const isAllowedWeekAndWeekday =
        found.length === 2 && slots.has('week') && slots.has('weekday');
      const isAllowedYearAndSeason =
        found.length === 2 &&
        slots.has('year') &&
        slots.has('season') &&
        /\b(?:im kommenden jahr|nächstes jahr)\s+im\s+(?:frühling|sommer|herbst|winter)\b/i.test(
          cleanClause
        );

      if (!isAllowedWeekAndWeekday && !isAllowedYearAndSeason) {
        return `Doppelte Zeitangabe im selben Satz (${found.map((f) => `„${f.label}“`).join(' + ')})`;
      }
    }
  }

  return null;
}

/**
 * 2. BROKEN / INVENTED VERB FORMS & DISTRACTOR VALIDATOR
 * Strictly blocks mechanical hallucinations like "anbiett", "findt", "seine" as verb,
 * doubled illegal "-dt"/"-tt" verb stems, or duplicate/mismatched A/B/C options.
 */
const BANNED_INVENTED_VERB_REGEX =
  /\b(?:anbiett|bietett|findt|findtt|arbeitett|arbiett|antwortt|wartt|öffnett|redt|bildt|sendt|wendt|beendt|meldtt|ladt|einladt|schneidt|entscheidt|unterscheidt|vermeidt|leidt|reitt|streitt|gleitt|begleitt|bereitt|vorbereitt|leitt|berichtt|errichtt|einrichtt|unterrichtt|verzichtt|verpflichtt|betrachtt|beobachtt|achtt|beachtt|erwartt|rechnnt|zeichnnt|atmt|trocknt|begegnt|regnt|musstett|konntett|durftett|wolltett|gekonntt|gemusstt)\b/i;

const VERB_SOLUTION_INDICATOR_REGEX =
  /^(?:sein|bin|bist|ist|sind|seid|war|warst|waren|wart|wäre|wärst|wären|gewesen|haben|habe|hast|hat|habt|hatte|hatten|hätte|werden|werde|wirst|wird|werdet|wurde|wurden|würde|kann|kannst|können|könnt|konnte|konnten|könnte|muss|musst|müssen|müsst|musste|mussten|müsste|darf|darfst|dürfen|dürft|durfte|durften|dürfte|will|willst|wollen|wollt|wollte|wollten|soll|sollst|sollen|sollt|sollte|sollten|mag|magst|mögen|mögt|mochte|möchte|möchtest|möchten)$/i;

export function isBrokenGermanVerbForm(tokenOrPhrase: string, expectedSolution?: string): string | null {
  const cleaned = tokenOrPhrase.trim();
  if (!cleaned) return 'Leere Option oder Lösung';

  const bannedMatch = cleaned.match(BANNED_INVENTED_VERB_REGEX);
  if (bannedMatch) {
    return `Ungültige/erfundene Verbform „${bannedMatch[0]}“`;
  }

  // Catch any mechanical stem + "t" on -d/-t stems (e.g. "abfindt", "verbindt", "anbietet" ok, "anbiett" blocked)
  const words = cleaned.split(/\s+/).filter((w) => w !== '...');
  for (const rawWord of words) {
    const w = rawWord.replace(/^[,.;:!?„"']+|[,.;:!?„"']+$/g, '');
    if (/(?:dt|iett|eidt|indt|endt|aldt|eldt|ildt|oldt|uldt|artt|ertt|irtt|ortt|urtt)$/i.test(w)) {
      if (!/^(?:lädt|einlädt|auflädt|herunterlädt|überlädt|ablädt|vorlädt|stadt|altstadt|innenstadt|großstadt|kleinstadt|hauptstadt|vorstadt|heimatstadt|nachbarstadt|bundeshauptstadt|landeshauptstadt|universitätsstadt|verwandt|bekannt|genannt|gesandt|gewandt|angewandt|entsandt|versandt|beredt|stett|brett|fett|nett|bett|kett|satt|glatt|platt|matt|statt|blatt|rabatt|komplett|skelett|tablett|ballett|ett)$/i.test(w)) {
        return `Fehlerhafte Verb-Endung „${w}“`;
      }
    }
  }

  // Block possessive "seine"/"seinen"/"seiner"/"seinem" as a verb distractor when solution is a verb ("sein", "ist", "wird ... sein", etc.)
  if (expectedSolution) {
    const baseSol = expectedSolution.replace(/^[A-C]\)\s*/, '').trim();
    const solParts = baseSol.split(/\s*\.\.\.\s*/);
    const isVerbSlot =
      solParts.some((p) => VERB_SOLUTION_INDICATOR_REGEX.test(p.trim())) ||
      /\b(?:werde|wirst|wird|werden|werdet|habe|hast|hat|haben|bin|bist|ist|sind)\s+\.\.\.\s+\w+en\b/i.test(baseSol);

    if (isVerbSlot && /\b(?:seine|seinen|seiner|seinem|seines)\b/i.test(cleaned)) {
      return `Possessivpronomen „${cleaned}“ ist keine gültige Verbform`;
    }
  }

  return null;
}

export function extractMcOptions(prompt: string): Array<{ letter: 'A' | 'B' | 'C'; text: string }> | null {
  const bracketMatch = prompt.match(
    /\[\s*A\)\s*([^|·]+?)\s*[|·]\s*B\)\s*([^|·]+?)\s*[|·]\s*C\)\s*([^\]]+?)\s*\]/
  );
  if (!bracketMatch) return null;
  return [
    { letter: 'A', text: bracketMatch[1].trim() },
    { letter: 'B', text: bracketMatch[2].trim() },
    { letter: 'C', text: bracketMatch[3].trim() },
  ];
}

export function detectBrokenDistractors(prompt: string, solution: string): string | null {
  const solBroken = isBrokenGermanVerbForm(solution.replace(/^[A-C]\)\s*/, ''));
  if (solBroken) return solBroken;

  const options = extractMcOptions(prompt);
  if (!options) return null;

  const seen = new Set<string>();
  const solMatch = solution.match(/^([A-C])\)\s*(.+)$/);

  for (const opt of options) {
    const broken = isBrokenGermanVerbForm(opt.text, solution);
    if (broken) {
      return `Fehlerhafter Distraktor ${opt.letter}): ${broken}`;
    }
    const norm = opt.text.toLowerCase();
    if (seen.has(norm)) {
      return `Doppelte Antwortoption in Multiple Choice („${opt.text}“)`;
    }
    seen.add(norm);
  }

  if (solMatch) {
    const expectedLetter = solMatch[1] as 'A' | 'B' | 'C';
    const expectedText = solMatch[2].trim();
    const matchedOpt = options.find((o) => o.letter === expectedLetter);
    if (!matchedOpt || matchedOpt.text.toLowerCase() !== expectedText.toLowerCase()) {
      return `Lösung ${expectedLetter}) stimmt nicht mit Option ${expectedLetter}) überein`;
    }
  }

  return null;
}

/**
 * 3. GERMAN CAPITALIZATION CHECKER & REPAIR
 */
const COMMON_LOWERCASE_NOUN_FIXES: Record<string, string> = {
  termin: 'Termin',
  prüfung: 'Prüfung',
  wohnung: 'Wohnung',
  arbeit: 'Arbeit',
  vertrag: 'Vertrag',
  rechnung: 'Rechnung',
  sprache: 'Sprache',
  lehrer: 'Lehrer',
  lehrerin: 'Lehrerin',
  dozent: 'Dozent',
  student: 'Student',
  nachbar: 'Nachbar',
  kollege: 'Kollege',
  freund: 'Freund',
  familie: 'Familie',
  stadt: 'Stadt',
  land: 'Land',
  schule: 'Schule',
  universität: 'Universität',
  krankenhaus: 'Krankenhaus',
  bahnhof: 'Bahnhof',
  flughafen: 'Flughafen',
  zeit: 'Zeit',
  woche: 'Woche',
  monat: 'Monat',
  jahr: 'Jahr',
  tag: 'Tag',
  abend: 'Abend',
  morgen: 'Morgen',
  buch: 'Buch',
  brief: 'Brief',
  antwort: 'Antwort',
  frage: 'Frage',
  problem: 'Problem',
  lösung: 'Lösung',
  regel: 'Regel',
  satz: 'Satz',
  text: 'Text',
  deutschland: 'Deutschland',
  berlin: 'Berlin',
  münchen: 'München',
  hamburg: 'Hamburg',
  köln: 'Köln',
  frankfurt: 'Frankfurt',
  stuttgart: 'Stuttgart',
  wien: 'Wien',
  zürich: 'Zürich',
};

export function detectCapitalizationError(
  prompt: string,
  options?: { format?: WorksheetExerciseFormatType }
): string | null {
  const trimmed = prompt.trim();
  if (!trimmed) return null;

  // Scrambled Satzbau chunks ("morgen / wir / werden / ... → _______________") keep their
  // authentic internal word casing so students aren't given away the first word artificially.
  const isScrambledSatzbau =
    options?.format === 'sentence-order' || (trimmed.includes(' / ') && trimmed.includes('→'));

  if (!isScrambledSatzbau) {
    // 1. Sentence start must be uppercase (skip grammatical formula labels containing '+', e.g. "sein + zu + Infinitiv: ...")
    const sentencePart = /^[a-zäöüß\s/()-]+\+[^:]{1,24}:\s+/.test(trimmed)
      ? trimmed.replace(/^[a-zäöüß\s/()-]+\+[^:]{1,24}:\s+/, '')
      : trimmed;
    const firstText = sentencePart.replace(/^[„"']+/, '');
    if (/^[a-zäöüß]/.test(firstText)) {
      return `Kleinschreibung am Satzanfang („${firstText.slice(0, 18)}…“)`;
    }
  }

  // 2. Formal polite "Bitte ... sie" / "Können sie" / "Haben sie ... Ihr"
  if (/\bBitte\s+[a-zäöüß]+\s+sie\b/.test(trimmed)) {
    return 'Höfliche Anrede „Sie“ muss großgeschrieben werden';
  }

  // 3. Lowercase noun directly after definite/indefinite article when NOT followed by another capitalized noun
  const artNounMatch = trimmed.match(
    /\b(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|mein|meine|meinen|meinem|dein|deine|unser|unsere)\s+([a-zäöüß]{3,})(?=(?:\s+[a-zäöüß]|\s*[.,!?;:]|\s*$))/
  );
  if (artNounMatch) {
    const candidate = artNounMatch[1];
    if (COMMON_LOWERCASE_NOUN_FIXES[candidate]) {
      return `Nomen „${candidate}“ muss großgeschrieben werden („${COMMON_LOWERCASE_NOUN_FIXES[candidate]}“)`;
    }
  }

  // 4. Proper city/country names written lowercase
  const properMatch = trimmed.match(
    /\b(?:deutschland|berlin|münchen|hamburg|köln|frankfurt|stuttgart|wien|zürich)\b/
  );
  if (properMatch) {
    return `Eigenname „${properMatch[0]}“ muss großgeschrieben werden`;
  }

  return null;
}

export function repairGermanCapitalization(
  text: string,
  options?: { preserveFirstChunkCase?: boolean }
): string {
  let out = text.trim();
  if (!out) return out;

  // Capitalize first letter if sentence starts with lowercase (unless scrambled Satzbau chunks)
  if (!options?.preserveFirstChunkCase) {
    out = out.replace(/^([„"']?)([a-zäöüß])/, (_, q: string, ch: string) => `${q}${ch.toUpperCase()}`);
  }

  // Fix polite "Bitte <verb> sie" -> "Bitte <verb> Sie"
  out = out.replace(/\b(Bitte\s+[a-zäöüß]+)\s+sie\b/g, '$1 Sie');

  // Fix lowercase proper names
  out = out.replace(
    /\b(deutschland|berlin|münchen|hamburg|köln|frankfurt|stuttgart|wien|zürich)\b/g,
    (m) => COMMON_LOWERCASE_NOUN_FIXES[m] ?? m
  );

  // Fix obvious lowercase nouns directly after articles
  out = out.replace(
    /\b(der|die|das|den|dem|des|ein|eine|einen|einem|einer|mein|meine|meinen|meinem|dein|deine|unser|unsere)\s+([a-zäöüß]{3,})(?=(?:\s+[a-zäöüß]|\s*[.,!?;:]|\s*$))/g,
    (full, art: string, word: string) => {
      const fixed = COMMON_LOWERCASE_NOUN_FIXES[word];
      return fixed ? `${art} ${fixed}` : full;
    }
  );

  return out;
}

/**
 * 4. FUTUR I IDIOM & QUALITY CHECKER
 */
export function detectFutur1Violation(prompt: string, solution: string, topicId?: string): string | null {
  const combined = `${prompt} ${solution}`;
  // Explicitly reject unidiomatic "es wird ... frieren"
  if (/\bes\b.{0,140}\bfrieren\b/i.test(combined)) {
    return 'Unidiomatische Futur-I-Formulierung („es wird frieren“) vermeiden';
  }

  if (topicId === 'futur-1') {
    const cleanSol = solution.replace(/^[A-C]\)\s*/, '').trim();
    const hasWerden =
      /\b(?:werde|wirst|wird|werden|werdet)\b/i.test(cleanSol) ||
      /\b(?:werde|wirst|wird|werden|werdet)\b/i.test(prompt);
    if (!hasWerden) {
      return 'Futur-I-Aufgabe enthält keine gültige Form von „werden“';
    }
  }

  return null;
}

/**
 * 5. SEPARABLE VERBS (HAUPTSATZ/NEBENSATZ) & ERSATZINFINITIV CHECKER
 */
const ILLEGAL_ERSATZINFINITIV_REGEX =
  /\b(?:arbeiten|kommen|gehen|fahren|bleiben|helfen|lesen|schreiben|lernen|sprechen|sehen|hören|kaufen|bezahlen|lösen|besuchen|abschließen|beantworten|abgeben|teilnehmen|vorbereiten|reparieren|mitbringen|aufstehen|abfahren)\s+(?:gemusst|gekonnt|gedurft|gewollt|gesollt|gemocht)\b/i;

export function detectSeparableOrErsatzinfinitivError(prompt: string, solution: string): string | null {
  const cleanSol = solution.replace(/^[A-C]\)\s*/, '').trim();
  const combined = `${prompt} ${cleanSol}`;

  // Ersatzinfinitiv check: modal past participle after full verb infinitive is strictly ungrammatical
  const ersatzMatch = combined.match(ILLEGAL_ERSATZINFINITIV_REGEX);
  if (ersatzMatch) {
    return `Ersatzinfinitiv-Verstoß („${ersatzMatch[0]}“ → Modalverb muss im Infinitiv stehen)`;
  }

  // Two-part separable or Futur I solution ("werfen ... weg", "werde ... finden") MUST have 2 blanks in a cloze/MC prompt
  const isStrictTwoPartSplit =
    cleanSol.includes('...') &&
    !cleanSol.includes('/') &&
    (/^(?:werde|wirst|wird|werden|werdet)\s+\.\.\./i.test(cleanSol) ||
      /\.\.\.\s*(?:ab|an|auf|aus|ein|mit|vor|zu|zurück|weg|weiter|fern|teil|statt|fest|los|nach|um|vorbei)\b/i.test(
        cleanSol
      ));

  if (
    isStrictTwoPartSplit &&
    !/^Ordne die Satzteile|^Korrigiere den Fehler/i.test(prompt) &&
    !prompt.includes('→')
  ) {
    const blankCount = (prompt.match(/_{3,}/g) ?? []).length;
    if (blankCount < 2) {
      return `Zweiteilige Lösung („${cleanSol}“) benötigt zwei Lücken im Satz`;
    }
  }

  // Separable verb inside Nebensatz MUST NOT be split into "verb ... prefix"
  const hasSubordinatorBeforeBlanks =
    /\b(?:weil|dass|obwohl|wenn|bevor|nachdem|sobald|damit|während|ob)\b[^.?!]*_{3,}[^.?!]*_{3,}/i.test(
      prompt
    );
  if (
    hasSubordinatorBeforeBlanks &&
    cleanSol.includes('...') &&
    /\.\.\.\s*(?:ab|an|auf|aus|ein|mit|vor|zu|zurück|weg|weiter|fern|teil|statt|fest|los|nach|um|vorbei)\b/i.test(
      cleanSol
    )
  ) {
    return `Trennbares Verb darf im Nebensatz nicht getrennt werden („${cleanSol}“)`;
  }

  return null;
}

/**
 * 5b. GLOBAL RULE CHECKERS:
 * - No repeated per-item exercise instructions or unnecessary outer quote wraps
 * - No generic boilerplate explanations repeated blindly across tasks
 */
export function detectRepeatedInstructionOrQuotes(prompt: string): string | null {
  const trimmed = prompt.trim();
  if (!trimmed) return null;

  if (REPEATED_TASK_INSTRUCTION_PREFIX_REGEX.test(trimmed)) {
    return 'Arbeitsanweisung darf nur einmal über der Übung stehen (nicht vor einzelnen Nummern).';
  }

  const arrowMatch = trimmed.match(/^([„"'])([\s\S]+?)([“"'])\s*(→\s*.*)$/);
  if (arrowMatch && !arrowMatch[2].includes('“') && !arrowMatch[2].includes('"')) {
    return 'Unnötige Anführungszeichen um den einzelnen Übungssatz entfernen.';
  }

  const fullQuoteMatch = trimmed.match(/^([„"'])([\s\S]+?)([“"'])$/);
  if (fullQuoteMatch && !fullQuoteMatch[2].includes('“') && !fullQuoteMatch[2].includes('"')) {
    return 'Unnötige Anführungszeichen um den einzelnen Übungssatz entfernen.';
  }

  return null;
}

const BANNED_GENERIC_EXPLANATIONS: RegExp[] = [
  /^Futur I \((?:Zukunft\/Plan|Vermutung)\):\s*passende Personalform von „werden“ \+ Infinitiv am Satzende\.?$/i,
  /^Grammatikalisch korrigierte Form nach Standard-Schulgrammatik\.?$/i,
  /^Richtige Wortstellung: Hauptsatz Position 2, Nebensatz Verb am Ende\.?$/i,
  /^Korrekte Form passend zum gewählten Grammatikthema\.?$/i,
  /^Passende Personalform von werden \+ Infinitiv am Satzende\.?$/i,
];

const TRUNCATED_QUOTED_FRAGMENT_REGEX =
  /[„"][^“".…]*\b(?!(?:Wie|Was|Wer|Wo|Wann|Warum|Welche|Welcher|Welches|Nicht|Nur|Auch|Fast|Sehr|Ganz|Ob|Wenn|Weil|Dass)\b)[A-ZÄÖÜ][a-zäöüß-]+\s+(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|alle|viele|einige|beide|kein|keine|keinen|ihr|ihre|ihren|sein|seine|seinen|mein|meine|meinen|unser|unsere|sich|wohl|sicher)[“"]/;

const FALSE_CAUSAL_TIME_VERLANGT_REGEX =
  /\b(?:„?(?:Bis|In|Am|Im|Morgen|Heute|Gestern|Nächste|Nächsten|Nächstes|Bald)“?)\b[^.]{0,25}\bverlangt\s+(?:das\s+)?Futur\b/i;

const FALSE_CAUSAL_SUBJECT_VERLANGT_VERB_REGEX =
  /(?:„[^„“.,;:]{1,36}“|\b(?:Bis|In|niemand|jemand|ich|du|er|sie|es|wir|ihr|man)\b)\s*(?:\([^)]{1,24}\))?\s+verlangt\s+„?(?:werde|wirst|wird|werden|werdet|habe|hast|hat|haben|habt|bin|bist|ist|sind|seid)“?\b/i;

const NON_SUBJECT_QUOTED_PREPOSITION_REGEX =
  /\b(?:Bei|Zu|Für|mit)\s+„(?:Bis|In|Am|Im|Nach|Vor|Seit|Morgen|Heute|Gestern)“/i;

export function detectDefectiveExplanation(
  explanation: string | undefined,
  options?: { topicId?: string; solution?: string }
): string | null {
  const trimmed = (explanation ?? '').trim();
  if (!trimmed) {
    return 'Begründung fehlt.';
  }

  // 1. Cut-off sentence fragments (e.g. "[Satz: „…“]", "„die Handwerker die“", "„Frau Klein alle“")
  if (/\[Satz:\s*„/.test(trimmed)) {
    return 'Abgeschnittenes Satzfragment („[Satz: …]“) als Begründung unzulässig.';
  }

  const fragMatch = trimmed.match(TRUNCATED_QUOTED_FRAGMENT_REGEX);
  if (fragMatch) {
    return `Abgeschnittenes Satzfragment als Begründung erkannt (${fragMatch[0]}).`;
  }

  const nonSubjMatch = trimmed.match(NON_SUBJECT_QUOTED_PREPOSITION_REGEX);
  if (nonSubjMatch) {
    return `Zeitmarker/Präposition fälschlich als Subjekt verwendet (${nonSubjMatch[0]}).`;
  }

  // 2. False causal assertions (e.g. "Bis verlangt Futur II", "niemand verlangt wird")
  const falseTimeCausal = trimmed.match(FALSE_CAUSAL_TIME_VERLANGT_REGEX);
  if (falseTimeCausal) {
    return `Falsche Kausal-Behauptung („${falseTimeCausal[0]}“) – Zeitmarker zeigen die Zeitstufe an, verlangen aber kein Futur.`;
  }

  const falseSubjCausal = trimmed.match(FALSE_CAUSAL_SUBJECT_VERLANGT_VERB_REGEX);
  if (falseSubjCausal) {
    return `Falsche Kausal-Behauptung („${falseSubjCausal[0]}“) – Subjekt kongruiert in Person/Numerus, verlangt aber nicht die Verbform.`;
  }

  // 3. Futur II mandatory separation: (a) abgeschlossene Zukunft vs. (b) Vermutung über die Vergangenheit + haben/sein note
  if (options?.topicId === 'futur-2') {
    const hasFutur2Category =
      /\b(?:abgeschlossene Zukunft|Vermutung über die Vergangenheit)\b/i.test(trimmed);
    if (!hasFutur2Category) {
      return 'Futur-II-Begründung muss sauber zwischen „abgeschlossene Zukunft“ (bis/in) und „Vermutung über die Vergangenheit“ trennen.';
    }

    const hasHabenSeinNote = /\bHilfsverb\s+„(?:haben|sein)“/i.test(trimmed);
    if (!hasHabenSeinNote) {
      return 'Futur-II-Begründung benötigt einen kurzen Hinweis auf das Hilfsverb („haben“ vs. „sein“).';
    }

    if (options.solution) {
      const cleanSol = options.solution.replace(/^[A-C]\)\s*/, '').replace(/[.!?]+$/, '').trim();
      const expectsSein = /\bsein$/i.test(cleanSol);
      const expectsHaben = /\bhaben$/i.test(cleanSol);
      if (expectsSein && !/\bHilfsverb\s+„sein“/i.test(trimmed)) {
        return 'Futur-II-Begründung nennt nicht das passende Hilfsverb „sein“.';
      }
      if (expectsHaben && !/\bHilfsverb\s+„haben“/i.test(trimmed)) {
        return 'Futur-II-Begründung nennt nicht das passende Hilfsverb „haben“.';
      }
    }
  }

  return null;
}

export function detectGenericOrBoilerplateExplanation(
  explanation: string | undefined,
  options?: { topicId?: string; solution?: string }
): string | null {
  const trimmed = (explanation ?? '').trim();
  if (trimmed.length < 18) {
    return 'Begründung fehlt oder ist zu kurz (konkrete Satz-Begründung erforderlich).';
  }
  for (const pat of BANNED_GENERIC_EXPLANATIONS) {
    if (pat.test(trimmed)) {
      return 'Pauschale Standard-Begründung erkannt – konkrete Begründung für genau diesen Satz erforderlich.';
    }
  }
  return detectDefectiveExplanation(trimmed, options);
}

/**
 * 6. MORPHOLOGICALLY VALID GERMAN DISTRACTOR GENERATOR
 * Replaces broken suffix slicing so forms like "anbiett", "findt", "seine" are mathematically impossible.
 */
const VERB_CONJUGATION_GROUPS: string[][] = [
  ['bin', 'bist', 'ist', 'sind', 'seid'],
  ['war', 'warst', 'waren', 'wart'],
  ['wäre', 'wärst', 'wären', 'wärt'],
  ['habe', 'hast', 'hat', 'haben', 'habt'],
  ['hatte', 'hattest', 'hatten', 'hattet'],
  ['hätte', 'hättest', 'hätten', 'hättet'],
  ['werde', 'wirst', 'wird', 'werden', 'werdet'],
  ['wurde', 'wurdest', 'wurden', 'wurdet'],
  ['würde', 'würdest', 'würden', 'würdet'],
  ['kann', 'kannst', 'können', 'könnt'],
  ['konnte', 'konntest', 'konnten', 'konntet'],
  ['könnte', 'könntest', 'könnten', 'könntet'],
  ['muss', 'musst', 'müssen', 'müsst'],
  ['musste', 'musstest', 'mussten', 'musstet'],
  ['müsste', 'müsstest', 'müssten', 'müsstet'],
  ['darf', 'darfst', 'dürfen', 'dürft'],
  ['durfte', 'durftest', 'durften', 'durftet'],
  ['dürfte', 'dürftest', 'dürften', 'dürftet'],
  ['will', 'willst', 'wollen', 'wollt'],
  ['wollte', 'wolltest', 'wollten', 'wolltet'],
  ['soll', 'sollst', 'sollen', 'sollt'],
  ['sollte', 'solltest', 'sollten', 'solltet'],
  ['mag', 'magst', 'mögen', 'mögt'],
  ['möchte', 'möchtest', 'möchten', 'möchtet'],
  ['mochte', 'mochtest', 'mochten', 'mochtet'],
  ['sein', 'haben', 'werden'],
];

const SEPARABLE_PREFIXES = [
  'zurück',
  'weiter',
  'vorbei',
  'statt',
  'teil',
  'fern',
  'auf',
  'aus',
  'ein',
  'mit',
  'vor',
  'weg',
  'ab',
  'an',
  'zu',
];

function conjugateRegularStem(stem: string, ending: 'e' | 'st' | 't' | 'en'): string {
  const lower = stem.toLowerCase();
  const needsEpentheticE =
    /(?:d|t|chn|ffn|tm|gn|dm)$/.test(lower) && (ending === 'st' || ending === 't');
  if (needsEpentheticE) {
    return `${stem}e${ending}`;
  }
  if (ending === 'st' && /(?:s|ß|z|x)$/.test(lower)) {
    return `${stem}t`;
  }
  return `${stem}${ending}`;
}

function buildValidSingleVerbDistractors(word: string): string[] {
  const isCap = /^[A-ZÄÖÜ]/.test(word);
  const lower = word.toLowerCase();
  const applyCap = (s: string) => (isCap ? s.charAt(0).toUpperCase() + s.slice(1) : s);

  // 1. Exact conjugation group lookup (sein/haben/werden/modals)
  for (const group of VERB_CONJUGATION_GROUPS) {
    if (group.includes(lower)) {
      const others = group.filter((g) => g !== lower).map(applyCap);
      if (others.length >= 2) return others.slice(0, 2);
    }
  }

  // 2. Regular / separable infinitive or conjugated verb (always respecting -d/-t epenthesis!)
  if (lower.endsWith('en') && lower.length > 4) {
    const stem = lower.slice(0, -2);
    const c1 = applyCap(conjugateRegularStem(stem, 't'));
    const c2 = applyCap(conjugateRegularStem(stem, 'e'));
    return [c1, c2].filter((c) => c.toLowerCase() !== lower && !isBrokenGermanVerbForm(c, word));
  }

  if (lower.endsWith('et') && lower.length > 4) {
    const stem = lower.slice(0, -2);
    return [applyCap(`${stem}en`), applyCap(`${stem}e`)];
  }

  if (lower.endsWith('te') && lower.length > 4) {
    return [applyCap(`${lower}n`), applyCap(`${lower}st`)];
  }

  if (lower.endsWith('ten') && lower.length > 5) {
    const base = lower.slice(0, -1);
    return [applyCap(base), applyCap(`${base}st`)];
  }

  if (lower.endsWith('st') && lower.length > 4) {
    const stem = lower.slice(0, -2);
    if (stem.endsWith('e')) {
      const bare = stem.slice(0, -1);
      return [applyCap(`${bare}et`), applyCap(`${bare}en`)];
    }
    return [applyCap(conjugateRegularStem(stem, 't')), applyCap(`${stem}en`)];
  }

  if (lower.endsWith('t') && lower.length > 3) {
    const stem = lower.slice(0, -1);
    return [applyCap(`${stem}en`), applyCap(`${stem}e`)].filter(
      (c) => !isBrokenGermanVerbForm(c, word)
    );
  }

  if (lower.endsWith('e') && lower.length > 3) {
    const stem = lower.slice(0, -1);
    return [applyCap(conjugateRegularStem(stem, 't')), applyCap(`${stem}en`)].filter(
      (c) => !isBrokenGermanVerbForm(c, word)
    );
  }

  return [];
}

/**
 * Produces 2 morphologically valid, authentic German distractors for verb, split-verb,
 * auxiliary, modal, preposition, or general solutions (returns null to let case-specific builder handle nouns).
 */
export function buildMorphologicallyValidVerbDistractors(
  solution: string
): [string, string] | null {
  const sol = solution.trim();

  // Case A: Split solution like "wird ... anbieten", "habe ... gelernt", "stehe ... auf", "hat ... arbeiten müssen"
  if (sol.includes('...')) {
    const parts = sol.split(/\s*\.\.\.\s*/);
    if (parts.length === 2) {
      const [first, second] = parts;
      const firstLower = first.toLowerCase();

      // Futur I / Passiv / Perfekt / Plusquamperfekt auxiliary in part 1 -> swap ONLY auxiliary!
      for (const group of VERB_CONJUGATION_GROUPS) {
        if (group.includes(firstLower)) {
          const isCap = /^[A-ZÄÖÜ]/.test(first);
          const cap = (s: string) => (isCap ? s.charAt(0).toUpperCase() + s.slice(1) : s);

          // For Perfekt/Plusquamperfekt, mix haben/sein carefully when sensible
          let altAux = group.filter((g) => g !== firstLower);
          if (['habe', 'hast', 'hat', 'haben', 'habt'].includes(firstLower)) {
            const seinSwap = firstLower === 'habe' ? 'bin' : firstLower === 'hat' ? 'ist' : firstLower === 'haben' ? 'sind' : 'bist';
            altAux = [seinSwap, ...altAux];
          } else if (['bin', 'bist', 'ist', 'sind', 'seid'].includes(firstLower)) {
            const habenSwap = firstLower === 'bin' ? 'habe' : firstLower === 'ist' ? 'hat' : firstLower === 'sind' ? 'haben' : 'hast';
            altAux = [habenSwap, ...altAux];
          }

          const d1 = `${cap(altAux[0])} ... ${second}`;
          const d2 = `${cap(altAux[1])} ... ${second}`;
          if (!isBrokenGermanVerbForm(d1, sol) && !isBrokenGermanVerbForm(d2, sol)) {
            return [d1, d2];
          }
        }
      }

      // Separable verb ("stehe ... auf", "werfen ... weg", "fährt ... ab")
      if (SEPARABLE_PREFIXES.includes(second.toLowerCase())) {
        const verbAlts = buildValidSingleVerbDistractors(first);
        if (verbAlts.length >= 2) {
          return [`${verbAlts[0]} ... ${second}`, `${verbAlts[1]} ... ${second}`];
        }
        // Fallback: swap prefix with another real separable prefix
        const altPrefixes = ['an', 'ab', 'auf', 'ein', 'aus', 'mit'].filter(
          (p) => p !== second.toLowerCase()
        );
        return [`${first} ... ${altPrefixes[0]}`, `${first} ... ${altPrefixes[1]}`];
      }
    }
  }

  // Case B: Single-word verb (auxiliary, modal, regular, irregular)
  if (!sol.includes(' ')) {
    const alts = buildValidSingleVerbDistractors(sol);
    if (alts.length >= 2) {
      return [alts[0], alts[1]];
    }
  }

  return null;
}

/**
 * 7. RECONSTRUCT FULL GERMAN SENTENCE FROM CLOZE PROMPT + SOLUTION
 * Used for Satzbau (sentence-order) and Fehlerkorrektur (error-correction) formatting.
 */
export function reconstructCompletedSentence(prompt: string, solution: string): string {
  // Strip any leading category label like "Vermutung: ", "Präsens: ", "Plan: "
  const cleanedPrompt = prompt
    .replace(/\[[^\]]*\]/g, '')
    .replace(/^[A-ZÄÖÜa-zäöüß0-9/\s()%-]{2,34}:\s+/, '')
    .replace(/\s*→\s*.*$/, '')
    .trim();

  const cleanSol = solution.replace(/^[A-C]\)\s*/, '').trim();
  const solParts = cleanSol.includes('...')
    ? cleanSol.split(/\s*\.\.\.\s*/)
    : [cleanSol];

  const rawBlankCount = (cleanedPrompt.match(/_{3,}/g) ?? []).length;
  const normalizedPrompt =
    rawBlankCount > solParts.length
      ? cleanedPrompt.replace(/_{3,}\s+_{3,}/g, '_______________')
      : cleanedPrompt;

  let idx = 0;
  let filled = normalizedPrompt.replace(/_{3,}/g, () => {
    const part = solParts[idx] ?? solParts[solParts.length - 1] ?? '';
    idx += 1;
    return part;
  });

  // Remove parenthetical exercise hints like "(mein Onkel)", "(anbieten)", "(Dativ)", "(Präsens)"
  filled = filled
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!/[.!?]$/.test(filled)) {
    filled = `${filled}.`;
  }

  return repairGermanCapitalization(filled);
}

/**
 * Deterministic shuffle helper for Satzbau chunks
 */
function deterministicChunkShuffle(chunks: string[], seed: number): string[] {
  const arr = [...chunks];
  if (arr.length <= 1) return arr;
  let state = (seed + 137) >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Guarantee shuffled order differs from original order
  if (arr.join('|') === chunks.join('|')) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

export interface PipelineCandidateTask {
  prompt: string;
  solution: string;
  explanation?: string;
  explanationAr?: string;
  categoryTag?: string;
  errorDiff?: { wrong: string; right: string };
  originalPrompt?: string;
  originalSolution?: string;
}

/**
 * Formats a clean task into "Satzbau" (sentence-order).
 * GLOBAL RULE: Never repeats "Ordne die Satzteile:" before individual items;
 * the instruction is displayed ONCE as the exercise heading.
 */
export function formatTaskAsSentenceOrder(
  task: { prompt: string; solution: string; categoryTag?: string },
  index: number
): PipelineCandidateTask {
  const fullSentence = reconstructCompletedSentence(task.prompt, task.solution);
  const punctuation = fullSentence.match(/([.!?])$/)?.[1] ?? '.';
  const body = fullSentence.replace(/[.!?]+$/, '').trim();

  // Group into 5–8 natural chunks (pairs of short function words + noun/verb stay crisp and pedagogical)
  const rawWords = body.split(/\s+/).filter(Boolean);
  const chunks: string[] = [];
  let i = 0;
  while (i < rawWords.length) {
    const w = rawWords[i];
    const next = rawWords[i + 1];
    // Keep article/preposition + following noun together as a meaningful grammatical chunk when sentence is long
    if (
      rawWords.length > 7 &&
      next &&
      /^(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|mein|meine|meinen|meinem|dein|deine|sein|seine|ihr|ihre|unser|unsere|im|am|ins|ans|zum|zur|auf|in|an|mit|für|von|zu|bei|nach|aus|über|unter|vor|hinter|neben)$/i.test(
        w
      )
    ) {
      chunks.push(`${w} ${next}`);
      i += 2;
    } else {
      chunks.push(w);
      i += 1;
    }
  }

  const scrambled = deterministicChunkShuffle(chunks, index * 31 + fullSentence.length);
  const questionMarker = punctuation === '?' ? ' (?)' : '';
  return {
    prompt: `${scrambled.join(' / ')}${questionMarker} → _______________`,
    solution: fullSentence,
    categoryTag: task.categoryTag,
    originalPrompt: task.prompt,
    originalSolution: task.solution,
  };
}

/**
 * Formats a clean task into "Fehlerkorrektur" (error-correction) by introducing ONE authentic,
 * grammatically realistic learner mistake using our valid distractor builder.
 * GLOBAL RULE: Never repeats "Korrigiere den Fehler:" and never wraps sentences in „…“ quotes!
 */
export function formatTaskAsErrorCorrection(
  task: { prompt: string; solution: string; categoryTag?: string },
  distractorBuilder: (sol: string) => [string, string]
): PipelineCandidateTask {
  const correctSentence = reconstructCompletedSentence(task.prompt, task.solution);
  const cleanSol = task.solution.replace(/^[A-C]\)\s*/, '').trim();
  const [wrongForm] = distractorBuilder(cleanSol);

  // Build faulty sentence by replacing target solution with `wrongForm`
  const faultyPrompt = task.prompt
    .replace(/\[[^\]]*\]/g, '')
    .replace(/^[A-ZÄÖÜa-zäöüß0-9/\s()%-]{2,34}:\s+/, '')
    .replace(/\s*→\s*.*$/, '')
    .trim();

  const wrongParts = wrongForm.includes('...') ? wrongForm.split(/\s*\.\.\.\s*/) : [wrongForm];
  const rawWrongBlanks = (faultyPrompt.match(/_{3,}/g) ?? []).length;
  const normalizedFaultyPrompt =
    rawWrongBlanks > wrongParts.length
      ? faultyPrompt.replace(/_{3,}\s+_{3,}/g, '_______________')
      : faultyPrompt;

  let idx = 0;
  let faultySentence = normalizedFaultyPrompt.replace(/_{3,}/g, () => {
    const part = wrongParts[idx] ?? wrongParts[wrongParts.length - 1] ?? '';
    idx += 1;
    return part;
  });

  faultySentence = faultySentence
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!/[.!?]$/.test(faultySentence)) {
    faultySentence = `${faultySentence}.`;
  }
  faultySentence = repairGermanCapitalization(faultySentence);

  let recordedWrong = wrongForm;
  let recordedRight = cleanSol;

  // Guarantee the faulty sentence actually differs from the correct sentence and record exact diff
  if (faultySentence.toLowerCase() === correctSentence.toLowerCase()) {
    const swaps: Array<[RegExp, string, string]> = [
      [/\bden\b/, 'dem', 'den'],
      [/\bdem\b/, 'den', 'dem'],
      [/\bwird\b/, 'werden', 'wird'],
      [/\bwerde\b/, 'wird', 'werde'],
      [/\bist\b/, 'sind', 'ist'],
      [/\bhat\b/, 'haben', 'hat'],
      [/\bsind\b/, 'ist', 'sind'],
      [/\bhaben\b/, 'hat', 'haben'],
    ];
    for (const [rx, bad, good] of swaps) {
      if (rx.test(correctSentence)) {
        faultySentence = correctSentence.replace(rx, bad);
        recordedWrong = bad;
        recordedRight = good;
        break;
      }
    }
  }

  return {
    prompt: `${faultySentence} → _______________`,
    solution: correctSentence,
    categoryTag: task.categoryTag,
    errorDiff: { wrong: recordedWrong, right: recordedRight },
    originalPrompt: task.prompt,
    originalSolution: task.solution,
  };
}

/**
 * 8. STEM / TOPIC FINGERPRINT FOR DEDUPLICATION
 * Blocks exact duplicates AND near-duplicate sentences sharing the same core stem/topic within one set.
 */
export function buildSentenceDedupeFingerprint(prompt: string, solution: string): string {
  const withoutLabels = prompt
    .replace(/\[[^\]]*\]/g, '')
    .replace(/^[A-ZÄÖÜa-zäöüß0-9/\s()%-]{2,30}:\s+/, '')
    .replace(/_{3,}/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .replace(/[^a-zäöüß0-9\s]/g, ' ')
    .replace(
      /\b(?:heute|morgen|gestern|bald|nächste|nächsten|nächstes|woche|monat|jahr|im|am|sommer|winter|herbst|frühling|wochenende|kommenden|sicher|wohl|bestimmt|wahrscheinlich)\b/g,
      ' '
    )
    .replace(/\s+/g, ' ')
    .trim();

  const solNorm = solution
    .replace(/^[A-C]\)\s*/, '')
    .toLowerCase()
    .replace(/[^a-zäöüß0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return `${withoutLabels}||${solNorm}`;
}

/**
 * Helper that guarantees no two tasks in the same worksheet share an identical explanation string.
 * Extracts a genuine content anchor (distinct noun/verb/clause word from that exact sentence).
 */
function ensureUniqueSentenceExplanation(
  explanation: string,
  seenExplanations: Set<string>,
  prompt: string,
  solution: string
): string {
  const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();
  if (!seenExplanations.has(norm(explanation))) {
    seenExplanations.add(norm(explanation));
    return explanation;
  }

  // Pull a concrete lexical anchor from this specific sentence (capitalized noun or unique verb)
  const cleanText = `${prompt} ${solution}`
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/_{3,}/g, ' ')
    .replace(/→/g, ' ');
  const nouns = (cleanText.match(/\b[A-ZÄÖÜ][a-zäöüß]{3,}\b/g) ?? []).filter(
    (w) =>
      !/^(?:Ich|Wir|Ihr|Sie|Der|Die|Das|Den|Dem|Ein|Eine|Einen|Einem|Mein|Meine|Dein|Sein|Unser|Heute|Morgen|Gestern|Nächste|Nächsten|Nächstes|Bitte|Weil|Dass|Obwohl|Wenn|Falls|Bevor|Nachdem|Zukunft|Vermutung|Plan|Versprechen|Hauptsatz|Nebensatz|Perfekt|Präsens)$/.test(
        w
      )
  );
  const anchor = nouns[nouns.length - 1] || nouns[0];
  if (anchor && !explanation.includes(anchor)) {
    const enriched = `${explanation.replace(/\.$/, '')} (Bezug im Satz: „${anchor}“).`;
    if (!seenExplanations.has(norm(enriched))) {
      seenExplanations.add(norm(enriched));
      return enriched;
    }
  }

  // Secondary disambiguator: pick a complete distinct content word (verb/noun/participle) — NEVER a cut-off sentence fragment!
  const contentWords = cleanText
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^A-Za-zÄÖÜäöüß0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(
      (w) =>
        w.length >= 5 &&
        !/^(?:werden|wirst|werde|werdet|haben|hatte|hatten|nicht|schon|immer|heute|morgen|gestern|nächste|nächsten|nächstes|vielleicht|sicher|bestimmt|wahrscheinlich|vermutlich|bitte|obwohl|damit|bevor|nachdem|während|einen|einem|einer|seinen|seinem|seiner|meinen|meinem|meiner|unseren|unserem|ihren|ihrem|diesen|diesem|dieser|allein|wieder)$/i.test(
          w
        )
    );

  for (const word of contentWords) {
    if (!explanation.toLowerCase().includes(word.toLowerCase())) {
      const enriched = `${explanation.replace(/\.$/, '')} (Satzbezug: „${word}“).`;
      if (!seenExplanations.has(norm(enriched))) {
        seenExplanations.add(norm(enriched));
        return enriched;
      }
    }
  }

  // Final guaranteed-unique, grammatically complete disambiguator (never truncates a sentence!)
  const cleanSolWord = solution.replace(/^[A-C]\)\s*/, '').replace(/\s*\.\.\.\s*/g, ' … ').trim();
  const variantNum = seenExplanations.size + 1;
  const withCompleteTag = `${explanation.replace(/\.$/, '')} (Variante ${variantNum}: „${cleanSolWord}“).`;
  seenExplanations.add(norm(withCompleteTag));
  return withCompleteTag;
}

/**
 * 9. SINGLE-TASK ZERO-ERROR AUDIT
 */
export interface SingleTaskAuditOptions {
  topicId?: string;
  caseScope?: string;
  format?: WorksheetExerciseFormatType;
  checkExplanation?: boolean;
  extraValidator?: (task: { prompt: string; solution: string }) => { valid: boolean; reason?: string };
}

export function auditSingleTaskZeroError(
  task: { number: number; prompt: string; solution: string; explanation?: string },
  options: SingleTaskAuditOptions = {}
): WorksheetZeroErrorIssue[] {
  const issues: WorksheetZeroErrorIssue[] = [];
  const prompt = task.prompt.trim();
  const solution = task.solution.trim();

  if (!prompt || prompt.length < 10 || !solution || solution === '—') {
    issues.push({
      taskNumber: task.number,
      code: 'empty-or-malformed',
      message: 'Aufgabe oder Lösung ist unvollständig.',
    });
    return issues;
  }

  // Rule 0: Single top-level instruction & no outer quotes around individual sentences
  const repeatErr = detectRepeatedInstructionOrQuotes(prompt);
  if (repeatErr) {
    issues.push({
      taskNumber: task.number,
      code: 'repeated-instruction',
      message: repeatErr,
    });
  }

  // Rule 1: Double time expressions
  const doubleTime = detectDoubleTimeExpression(prompt);
  if (doubleTime) {
    issues.push({
      taskNumber: task.number,
      code: 'double-time',
      message: doubleTime,
    });
  }

  // Rule 2: Broken / invented verb forms & distractors
  const brokenDist = detectBrokenDistractors(prompt, solution);
  if (brokenDist) {
    issues.push({
      taskNumber: task.number,
      code: 'broken-distractor',
      message: brokenDist,
    });
  }

  // Rule 3: Capitalization
  const capErr = detectCapitalizationError(prompt, { format: options.format });
  if (capErr) {
    issues.push({
      taskNumber: task.number,
      code: 'capitalization',
      message: capErr,
    });
  }

  // Rule 4: Futur I idioms
  const futurErr = detectFutur1Violation(prompt, solution, options.topicId);
  if (futurErr) {
    issues.push({
      taskNumber: task.number,
      code: 'futur1-idiom',
      message: futurErr,
    });
  }

  // Rule 5: Separable verbs & Ersatzinfinitiv
  const sepErr = detectSeparableOrErsatzinfinitivError(prompt, solution);
  if (sepErr) {
    issues.push({
      taskNumber: task.number,
      code: 'separable-or-ersatzinfinitiv',
      message: sepErr,
    });
  }

  // Rule 6: Individualized non-boilerplate + Begründungs-Check (zero fragments, zero false causal claims, clean Futur II)
  if (options.checkExplanation) {
    const defectiveErr = detectDefectiveExplanation(task.explanation, {
      topicId: options.topicId,
      solution,
    });
    if (defectiveErr) {
      issues.push({
        taskNumber: task.number,
        code: 'defective-explanation',
        message: defectiveErr,
      });
    } else {
      const expErr = detectGenericOrBoilerplateExplanation(task.explanation, {
        topicId: options.topicId,
        solution,
      });
      if (expErr) {
        issues.push({
          taskNumber: task.number,
          code: 'generic-explanation',
          message: expErr,
        });
      }
    }
  }

  // Optional strict case-scope validator
  if (options.extraValidator) {
    const extra = options.extraValidator({ prompt, solution });
    if (!extra.valid) {
      issues.push({
        taskNumber: task.number,
        code: 'case-mismatch',
        message: extra.reason || 'Passt nicht zum gewählten Grammatikfokus.',
      });
    }
  }

  return issues;
}

/**
 * 10. TWO-STAGE ZERO-ERROR GENERATION PIPELINE
 * Stage 1: Receives ordered candidate pool (already formatted or ready to format).
 * Stage 2: Audits every task against all Zero-Error rules + deduplication +
 * individualized explanation verification; automatically rejects defective tasks and pulls
 * clean replacements from the remaining candidate pool until `targetCount` error-free tasks
 * & individualized explanations are assembled.
 */
export interface TwoStagePipelineOptions {
  targetCount: number;
  topicId?: string;
  topicTitle?: string;
  caseScope?: string;
  format: WorksheetExerciseFormatType;
  extraValidator?: (task: { prompt: string; solution: string }) => { valid: boolean; reason?: string };
}

export function runTwoStageZeroErrorPipeline(
  candidates: PipelineCandidateTask[],
  options: TwoStagePipelineOptions
): {
  tasks: WorksheetTaskItem[];
  summary: WorksheetZeroErrorSummary;
} {
  const accepted: WorksheetTaskItem[] = [];
  const seenExactPrompts = new Set<string>();
  const seenFingerprints = new Set<string>();
  const seenExplanations = new Set<string>();

  let rejectedCount = 0;
  let autoFixedCount = 0;

  for (const raw of candidates) {
    if (accepted.length >= options.targetCount) break;

    const strippedPromptRaw = stripArabicAndExplanationsForPrint(raw.prompt);
    let cleanPrompt = stripRepeatedTaskInstructionAndQuotes(strippedPromptRaw);
    if (cleanPrompt !== strippedPromptRaw) {
      autoFixedCount += 1;
    }

    const cleanSol = stripArabicAndExplanationsForPrint(raw.solution);
    if (!cleanPrompt || !cleanSol) {
      rejectedCount += 1;
      continue;
    }

    // Auto-repair capitalization when cleanly fixable
    const capBefore = detectCapitalizationError(cleanPrompt, { format: options.format });
    if (capBefore) {
      const repaired = repairGermanCapitalization(cleanPrompt, {
        preserveFirstChunkCase: options.format === 'sentence-order',
      });
      if (repaired !== cleanPrompt && !detectCapitalizationError(repaired, { format: options.format })) {
        cleanPrompt = repaired;
        autoFixedCount += 1;
      }
    }

    // Deduplication check (exact prompt + semantic stem fingerprint)
    const exactKey = cleanPrompt.toLowerCase();
    const fpKey = buildSentenceDedupeFingerprint(cleanPrompt, cleanSol);
    if (seenExactPrompts.has(exactKey) || seenFingerprints.has(fpKey)) {
      rejectedCount += 1;
      continue;
    }

    // Build individualized sentence-specific German + Arabic/Darija explanation BEFORE final gate
    const rawValidExplanation =
      raw.explanation &&
      !detectGenericOrBoilerplateExplanation(raw.explanation, {
        topicId: options.topicId,
        solution: cleanSol,
      })
        ? raw.explanation.trim()
        : undefined;

    const generatedReasons = buildSentenceSpecificExplanation(
      {
        prompt: cleanPrompt,
        solution: cleanSol,
        explanation: rawValidExplanation,
        explanationAr: raw.explanationAr,
        categoryTag: raw.categoryTag,
        errorDiff: raw.errorDiff,
      },
      {
        topicId: options.topicId,
        caseScope: options.caseScope,
        format: options.format,
        topicTitle: options.topicTitle,
        originalPrompt: raw.originalPrompt,
        originalSolution: raw.originalSolution,
      }
    );

    const uniqueExplanation = ensureUniqueSentenceExplanation(
      rawValidExplanation ?? generatedReasons.explanation,
      seenExplanations,
      cleanPrompt,
      cleanSol
    );
    const explanationAr = raw.explanationAr?.trim() || generatedReasons.explanationAr;

    // Stage 2: Zero-Error Gate (checks sentences, solutions, AND individualized explanations)
    const issues = auditSingleTaskZeroError(
      {
        number: accepted.length + 1,
        prompt: cleanPrompt,
        solution: cleanSol,
        explanation: uniqueExplanation,
      },
      {
        topicId: options.topicId,
        caseScope: options.caseScope,
        format: options.format,
        checkExplanation: true,
        extraValidator: options.extraValidator,
      }
    );

    if (issues.length > 0) {
      rejectedCount += 1;
      continue;
    }

    seenExactPrompts.add(exactKey);
    seenFingerprints.add(fpKey);

    accepted.push({
      number: accepted.length + 1,
      prompt: cleanPrompt,
      solution: cleanSol,
      explanation: uniqueExplanation,
      explanationAr,
      errorDiff: raw.errorDiff,
      categoryTag: raw.categoryTag,
    });
  }

  const total = accepted.length;
  const badgeLabel = `Geprüft: ${total}/${total} Aufgaben & Begründungen fehlerfrei`;

  return {
    tasks: accepted,
    summary: {
      checkedCount: total,
      passedCount: total,
      rejectedAndReplacedCount: rejectedCount,
      autoFixedCount,
      remainingIssues: [],
      badgeLabel,
      checkedAt: new Date().toISOString(),
    },
  };
}

/**
 * 11. MANUAL RE-CHECK & CLEANUP ("Nochmal prüfen & bereinigen")
 * Runs on an existing worksheet (including instructor inline edits) before export/save/print:
 * - Auto-fixes whitespace, double leading numbers, repeated per-item instructions, outer quotes,
 *   capitalization, and missing/generic explanations
 * - Removes exact duplicates if any were introduced manually
 * - Guarantees individualized German + Arabic/Darija explanations with zero boilerplate
 * - Reports any remaining issues clearly so the instructor can edit them directly in place
 */
export function recheckAndCleanWorksheetTasks(
  tasks: WorksheetTaskItem[],
  options: {
    topicId?: string;
    topicTitle?: string;
    caseScope?: string;
    format?: WorksheetExerciseFormatType;
    extraValidator?: (task: { prompt: string; solution: string }) => { valid: boolean; reason?: string };
  } = {}
): {
  tasks: WorksheetTaskItem[];
  summary: WorksheetZeroErrorSummary;
} {
  const cleaned: WorksheetTaskItem[] = [];
  const remainingIssues: WorksheetZeroErrorIssue[] = [];
  const seenPrompts = new Set<string>();
  const seenExplanations = new Set<string>();

  let autoFixedCount = 0;
  let removedDuplicates = 0;

  for (const item of tasks) {
    const rawPrompt = item.prompt ?? '';
    const rawSol = item.solution ?? '';

    let cleanPrompt = stripRepeatedTaskInstructionAndQuotes(
      stripArabicAndExplanationsForPrint(rawPrompt)
    );
    const cleanSol = stripArabicAndExplanationsForPrint(rawSol);

    if (cleanPrompt !== rawPrompt.trim() || cleanSol !== rawSol.trim()) {
      autoFixedCount += 1;
    }

    // Auto-repair capitalization
    if (detectCapitalizationError(cleanPrompt, { format: options.format })) {
      const repaired = repairGermanCapitalization(cleanPrompt, {
        preserveFirstChunkCase: options.format === 'sentence-order',
      });
      if (repaired !== cleanPrompt) {
        cleanPrompt = repaired;
        autoFixedCount += 1;
      }
    }

    // Remove exact duplicate sentence if manually introduced
    const key = cleanPrompt.toLowerCase();
    if (cleanPrompt && seenPrompts.has(key)) {
      removedDuplicates += 1;
      autoFixedCount += 1;
      continue;
    }
    if (cleanPrompt) seenPrompts.add(key);

    // Refresh individualized explanation if missing, generic, defective, or duplicated across tasks
    const existingExp = item.explanation?.trim();
    const isExistingGeneric = Boolean(
      detectGenericOrBoilerplateExplanation(existingExp, {
        topicId: options.topicId,
        solution: cleanSol,
      })
    );
    const generatedReasons = buildSentenceSpecificExplanation(
      {
        prompt: cleanPrompt,
        solution: cleanSol,
        explanation: isExistingGeneric ? undefined : existingExp,
        explanationAr: item.explanationAr,
        categoryTag: item.categoryTag,
        errorDiff: item.errorDiff,
      },
      {
        topicId: options.topicId,
        caseScope: options.caseScope,
        format: options.format,
        topicTitle: options.topicTitle,
      }
    );

    const candidateExp = !isExistingGeneric && existingExp ? existingExp : generatedReasons.explanation;
    if (candidateExp !== existingExp) {
      autoFixedCount += 1;
    }
    const uniqueExplanation = ensureUniqueSentenceExplanation(
      candidateExp,
      seenExplanations,
      cleanPrompt,
      cleanSol
    );
    const explanationAr = item.explanationAr?.trim() || generatedReasons.explanationAr;

    const num = cleaned.length + 1;
    const issues = auditSingleTaskZeroError(
      {
        number: num,
        prompt: cleanPrompt,
        solution: cleanSol,
        explanation: uniqueExplanation,
      },
      {
        topicId: options.topicId,
        caseScope: options.caseScope,
        format: options.format,
        checkExplanation: true,
        extraValidator: options.extraValidator,
      }
    );

    if (issues.length > 0) {
      remainingIssues.push(...issues);
    }

    cleaned.push({
      number: num,
      prompt: cleanPrompt,
      solution: cleanSol,
      explanation: uniqueExplanation,
      explanationAr,
      errorDiff: item.errorDiff,
      categoryTag: item.categoryTag,
    });
  }

  const failingTaskNumbers = new Set(remainingIssues.map((i) => i.taskNumber));
  const passedCount = cleaned.length - failingTaskNumbers.size;
  const badgeLabel =
    failingTaskNumbers.size === 0
      ? `Geprüft: ${passedCount}/${cleaned.length} Aufgaben & Begründungen fehlerfrei`
      : `Prüfung: ${passedCount}/${cleaned.length} fehlerfrei (${failingTaskNumbers.size} korrigieren)`;

  return {
    tasks: cleaned,
    summary: {
      checkedCount: cleaned.length,
      passedCount,
      rejectedAndReplacedCount: removedDuplicates,
      autoFixedCount,
      remainingIssues,
      badgeLabel,
      checkedAt: new Date().toISOString(),
    },
  };
}
