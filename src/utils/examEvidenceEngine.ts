/**
 * Pure, deterministic Exam Evidence & Bilingual Explanation Engine
 * ----------------------------------------------------------------
 * Used across ALL split-screen exam runners on gogermany.club:
 *  - B2 telc Spezial (120 sets: Lesen 1–3, Sprachbausteine 1–2, Hören 1–3)
 *  - Unified Split-Screen Prüfungstraining (TELC A1–B2, Goethe, ÖSD)
 *  - TELC B2 Alle Teile (Lesen 1–3, Sprachbausteine 1–2, Hören 1–3)
 *  - TELC A1 / A2 / B1 Official Exam Runner
 *
 * Zero DOM dependencies — 100% unit-testable with `node:test`.
 */

export type ExamEvidenceKind =
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sprachbausteine-1'
  | 'sprachbausteine-2'
  | 'hoeren'
  | 'generic';

export interface ExamEvidenceAnchor {
  /** Task/question number shown in badge, e.g. 6, 21, 41 */
  taskNumber: number | string;
  /** Short badge label, e.g. "Aufgabe 6" */
  badgeLabel: string;
  /** Exact substring inside the target text/transcript to highlight */
  quote: string;
  /** DOM element id used by "Stelle im Text zeigen" smooth scroll + pulse */
  anchorId: string;
  /** Whether the learner answered this task correctly */
  isCorrect?: boolean;
}

export interface TextEvidenceSegment {
  type: 'plain' | 'evidence';
  text: string;
  anchor?: ExamEvidenceAnchor;
}

export interface GermanGrammarRuleMatch {
  ruleDe: string;
  ruleAr: string;
  explanationDe: string;
  explanationAr: string;
}

export interface ResolveTaskFeedbackInput {
  kind: ExamEvidenceKind;
  taskNumber: number | string;
  /** Human-readable correct answer label, e.g. "B) Er arbeitet seit fünf Jahren dort." or "Richtig (+)" */
  correctAnswerLabel: string;
  /** Raw correct option text (word/phrase/heading) for lexical matching & grammar detection */
  correctAnswerText?: string;
  /** Question prompt / statement / situation text */
  promptText?: string;
  /** Candidate source text (article paragraph, full article, notice body, transcript, cloze text) */
  sourceText?: string;
  /** Optional explicit authored evidence quote */
  authoredEvidenceQuote?: string;
  /** Optional explicit authored German explanation */
  authoredExplanationDe?: string;
  /** Optional explicit authored Arabic explanation */
  authoredExplanationAr?: string;
  /** Optional gap number for Sprachbausteine ([21], [31], 21, etc.) */
  gapNumber?: number | string;
  /** For Richtig/Falsch items */
  isTrueFalse?: boolean;
  /** For Richtig/Falsch: true = Richtig (+), false = Falsch (-) */
  expectedBoolean?: boolean;
  /** For Lesen Teil 3 when answer is X (no matching notice) */
  isNoMatchX?: boolean;
  /** Optional distractor option texts for richer Sprachbausteine explanations */
  otherOptions?: string[];
  /** Optional anchor ID prefix to guarantee DOM uniqueness per view */
  anchorIdPrefix?: string;
}

export interface ResolvedExamExplanation {
  taskNumber: number | string;
  badgeLabel: string;
  anchorId: string | null;
  correctAnswerLabel: string;
  evidenceQuote: string | null;
  explanationDe: string;
  explanationAr: string;
  grammarRuleDe?: string;
  grammarRuleAr?: string;
}

const GERMAN_STOPWORDS = new Set([
  'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
  'und', 'oder', 'aber', 'doch', 'denn', 'weil', 'dass', 'wenn', 'als', 'wie', 'was', 'wer',
  'ist', 'sind', 'war', 'waren', 'wird', 'werden', 'hat', 'haben', 'hatte', 'hatten', 'kann',
  'können', 'muss', 'müssen', 'soll', 'sollen', 'will', 'wollen', 'darf', 'dürfen', 'mag',
  'nicht', 'kein', 'keine', 'keinen', 'auch', 'noch', 'schon', 'sehr', 'mehr', 'viel', 'viele',
  'mit', 'von', 'vom', 'für', 'auf', 'aus', 'bei', 'beim', 'nach', 'vor', 'über', 'unter',
  'durch', 'gegen', 'ohne', 'zum', 'zur', 'ins', 'ans', 'ich', 'du', 'er', 'sie', 'es', 'wir',
  'ihr', 'man', 'sich', 'sein', 'seine', 'seiner', 'seinen', 'ihre', 'ihrer', 'ihren', 'unser',
  'diese', 'dieser', 'dieses', 'diesen', 'diesem', 'hier', 'dort', 'dann', 'dazu', 'dabei',
  'nur', 'so', 'im', 'in', 'am', 'an', 'um', 'zu', 'es', 'gibt', 'laut', 'text', 'aussage',
  'frage', 'aufgabe', 'richtig', 'falsch', 'passt', 'person', 'möchte', 'sucht', 'will',
  'überschrift', 'anzeige', 'lösung', 'antwort', 'bitte', 'herr', 'frau', 'sagte', 'sagt',
]);

/**
 * Normalizes a German word for resilient fuzzy comparison (umlauts, ß, basic stem).
 */
export function normalizeGermanToken(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]/g, '');
}

/**
 * Extracts meaningful content tokens (length >= 3, non-stopword) from German text.
 */
export function extractContentTokens(text: string): string[] {
  if (!text) return [];
  const rawTokens = text
    .replace(/\[[0-9]+\]/g, ' ')
    .split(/[^A-Za-zÄÖÜäöüß0-9]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 3);

  const out: string[] = [];
  for (const token of rawTokens) {
    const lower = token.toLowerCase();
    if (GERMAN_STOPWORDS.has(lower)) continue;
    const norm = normalizeGermanToken(lower);
    if (norm.length >= 3) {
      out.push(norm);
    }
  }
  return out;
}

/**
 * Splits a German text or transcript into clean individual sentences while preserving
 * exact substrings from the original string (important for inline highlighting!).
 */
export function splitIntoGermanSentences(sourceText: string): string[] {
  if (!sourceText || !sourceText.trim()) return [];

  // Protect common German abbreviations from premature sentence splits
  const abbrevPattern = /\b(z\.\s*B|d\.\s*h|u\.\s*a|usw|bzw|ca|Nr|Dr|Prof|Mio|Mrd|Std|Tel|Str|evtl|ggf|inkl|zzgl|v\.\s*a|o\.\s*ä|s\.\s*o)\./gi;
  const protectedMarks: number[] = [];
  let match: RegExpExecArray | null;
  while ((match = abbrevPattern.exec(sourceText)) !== null) {
    for (let k = 0; k < match[0].length; k++) {
      if (match[0][k] === '.') {
        protectedMarks.push(match.index + k);
      }
    }
  }
  // Protect ordinal numbers like "1.", "20." or dates "15.03."
  const ordinalPattern = /\b\d{1,2}\./g;
  while ((match = ordinalPattern.exec(sourceText)) !== null) {
    protectedMarks.push(match.index + match[0].length - 1);
  }
  const protectedSet = new Set(protectedMarks);

  const sentences: string[] = [];
  let start = 0;

  for (let i = 0; i < sourceText.length; i++) {
    const ch = sourceText[i];
    const isLineBreak = ch === '\n';
    const isSentenceEnd =
      (ch === '.' || ch === '!' || ch === '?') &&
      !protectedSet.has(i) &&
      (i === sourceText.length - 1 || /[\s"'»«„“)\]]/.test(sourceText[i + 1]));

    if (isLineBreak) {
      const slice = sourceText.slice(start, i).trim();
      if (slice.length > 0) sentences.push(slice);
      start = i + 1;
    } else if (isSentenceEnd) {
      // Include immediate closing quote/paren if present
      let endIdx = i + 1;
      while (endIdx < sourceText.length && /["'»«“”)]/.test(sourceText[endIdx])) {
        endIdx += 1;
      }
      const slice = sourceText.slice(start, endIdx).trim();
      if (slice.length > 0) sentences.push(slice);
      start = endIdx;
    }
  }

  const tail = sourceText.slice(start).trim();
  if (tail.length > 0) sentences.push(tail);

  return sentences;
}

/**
 * Finds the exact sentence in `sourceText` containing a Sprachbausteine gap marker
 * such as `[21]`, `(21)`, `___21___`, or `21.` / `21 `.
 */
export function findGapEvidenceSentence(
  sourceText: string,
  gapNumber: number | string
): string | null {
  if (!sourceText) return null;
  const numStr = String(gapNumber).replace(/[^0-9]/g, '');
  if (!numStr) return null;

  const gapRegex = new RegExp(
    `(\\[\\s*${numStr}\\s*\\]|\\(\\s*${numStr}\\s*\\)|_+\\s*${numStr}\\s*_+|\\{\\s*${numStr}\\s*\\})`
  );

  const sentences = splitIntoGermanSentences(sourceText);
  for (const s of sentences) {
    if (gapRegex.test(s)) {
      return s;
    }
  }

  // Fallback: return surrounding window around the exact gap marker
  const m = gapRegex.exec(sourceText);
  if (m && m.index !== undefined) {
    const windowStart = Math.max(0, m.index - 65);
    const windowEnd = Math.min(sourceText.length, m.index + m[0].length + 65);
    return sourceText.slice(windowStart, windowEnd).trim();
  }

  return null;
}

/**
 * Scores a candidate sentence against hint token sets (supports partial stem overlap
 * for German compound nouns like "Arbeitszeit" <-> "Arbeitszeiten" or "Verkehrsmittel").
 */
function scoreSentenceAgainstTokens(sentence: string, queryTokens: string[]): number {
  if (queryTokens.length === 0) return 0;
  const sentenceTokens = extractContentTokens(sentence);
  if (sentenceTokens.length === 0) return 0;

  let score = 0;
  const matchedQuery = new Set<string>();

  for (const qt of queryTokens) {
    if (matchedQuery.has(qt)) continue;
    let bestForToken = 0;
    for (const st of sentenceTokens) {
      if (st === qt) {
        bestForToken = Math.max(bestForToken, 3.0);
        break;
      }
      if (qt.length >= 5 && st.length >= 5) {
        if (st.includes(qt) || qt.includes(st)) {
          bestForToken = Math.max(bestForToken, 2.2);
        } else if (st.slice(0, 5) === qt.slice(0, 5)) {
          bestForToken = Math.max(bestForToken, 1.4);
        }
      } else if (qt.length >= 4 && st.length >= 4 && st.slice(0, 4) === qt.slice(0, 4)) {
        bestForToken = Math.max(bestForToken, 1.2);
      }
    }
    if (bestForToken > 0) {
      score += bestForToken;
      matchedQuery.add(qt);
    }
  }

  // Slight bonus for numbers matching (dates, prices, times, percentages)
  const queryNums = queryTokens.filter((t) => /\d/.test(t));
  for (const num of queryNums) {
    if (sentence.includes(num)) {
      score += 2.0;
    }
  }

  // Prefer informative sentences (25..260 chars) over tiny fragments or titles
  if (sentence.length < 20) score *= 0.6;
  return score;
}

/**
 * Finds the best matching evidence sentence in `sourceText` using:
 *  1) explicit `authoredEvidenceQuote` (exact or case-insensitive substring match)
 *  2) quoted phrase inside `explanationDe` (e.g. „...“ or "...") if present in `sourceText`
 *  3) best token-overlap sentence against hints (prompt, correct option, explanationDe)
 *  4) first substantial sentence as safe fallback (so every text-backed task has an anchor)
 */
export function findBestEvidenceSentence(
  sourceText: string,
  options: {
    authoredEvidenceQuote?: string;
    promptText?: string;
    correctAnswerText?: string;
    explanationDe?: string;
    gapNumber?: number | string;
    allowFirstSentenceFallback?: boolean;
  }
): string | null {
  if (!sourceText || !sourceText.trim()) return null;

  // 0) Gap marker shortcut for Sprachbausteine
  if (options.gapNumber !== undefined && options.gapNumber !== null) {
    const gapSentence = findGapEvidenceSentence(sourceText, options.gapNumber);
    if (gapSentence) return gapSentence;
  }

  // 1) Explicit authored quote if it appears verbatim (or case-insensitively) in sourceText
  if (options.authoredEvidenceQuote && options.authoredEvidenceQuote.trim().length >= 4) {
    const trimmed = options.authoredEvidenceQuote.trim();
    const exactIdx = sourceText.indexOf(trimmed);
    if (exactIdx !== -1) {
      return sourceText.slice(exactIdx, exactIdx + trimmed.length);
    }
    const lowerIdx = sourceText.toLowerCase().indexOf(trimmed.toLowerCase());
    if (lowerIdx !== -1) {
      return sourceText.slice(lowerIdx, lowerIdx + trimmed.length);
    }
  }

  // 2) Check for German/ASCII quoted snippet inside explanationDe that appears verbatim in sourceText
  if (options.explanationDe) {
    const quotedMatches = options.explanationDe.match(/[„"«]([^“"»]{8,180})[“"»]/g);
    if (quotedMatches) {
      for (const rawQ of quotedMatches) {
        const inner = rawQ.slice(1, -1).trim();
        const idx = sourceText.toLowerCase().indexOf(inner.toLowerCase());
        if (idx !== -1) {
          return sourceText.slice(idx, idx + inner.length);
        }
      }
    }
  }

  const sentences = splitIntoGermanSentences(sourceText);
  if (sentences.length === 0) return null;

  // Build weighted token query from answer + prompt + explanation
  const answerTokens = extractContentTokens(options.correctAnswerText ?? '');
  const promptTokens = extractContentTokens(options.promptText ?? '');
  const explTokens = extractContentTokens(options.explanationDe ?? '');
  // Weight answer & explanation tokens slightly higher by combining cleanly
  const combinedTokens = [...answerTokens, ...answerTokens, ...promptTokens, ...explTokens];

  let bestSentence: string | null = null;
  let bestScore = 0;

  for (const s of sentences) {
    const sc = scoreSentenceAgainstTokens(s, combinedTokens);
    if (sc > bestScore) {
      bestScore = sc;
      bestSentence = s;
    }
  }

  if (bestSentence && bestScore >= 1.2) {
    return bestSentence;
  }

  if (options.allowFirstSentenceFallback !== false) {
    const firstGood = sentences.find((s) => s.length >= 24) ?? sentences[0];
    return firstGood ?? null;
  }

  return null;
}

/**
 * Splits a text string into non-overlapping plain & evidence-highlighted segments
 * while preserving EVERY single character of the original text.
 * Supports multiple tasks pointing to different (or even overlapping) spans safely.
 */
export function splitTextByEvidenceAnchors(
  text: string,
  anchors: ExamEvidenceAnchor[]
): TextEvidenceSegment[] {
  if (!text) return [];
  if (!anchors || anchors.length === 0) {
    return [{ type: 'plain', text }];
  }

  const lowerText = text.toLowerCase();
  const candidates: { start: number; end: number; anchor: ExamEvidenceAnchor }[] = [];

  for (const anchor of anchors) {
    const quote = anchor.quote?.trim();
    if (!quote || quote.length < 3) continue;

    let idx = text.indexOf(quote);
    if (idx === -1) {
      idx = lowerText.indexOf(quote.toLowerCase());
    }
    if (idx !== -1) {
      candidates.push({
        start: idx,
        end: idx + quote.length,
        anchor,
      });
    }
  }

  if (candidates.length === 0) {
    return [{ type: 'plain', text }];
  }

  // Sort by start position ascending, then longer match first
  candidates.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));

  // Filter overlapping spans deterministically (keep first non-overlapping)
  const accepted: typeof candidates = [];
  let cursor = 0;
  for (const cand of candidates) {
    if (cand.start >= cursor) {
      accepted.push(cand);
      cursor = cand.end;
    }
  }

  const segments: TextEvidenceSegment[] = [];
  let pos = 0;
  for (const item of accepted) {
    if (item.start > pos) {
      segments.push({ type: 'plain', text: text.slice(pos, item.start) });
    }
    segments.push({
      type: 'evidence',
      text: text.slice(item.start, item.end),
      anchor: item.anchor,
    });
    pos = item.end;
  }

  if (pos < text.length) {
    segments.push({ type: 'plain', text: text.slice(pos) });
  }

  return segments;
}

/**
 * Detects German grammar / lexis rules for Sprachbausteine Teil 1 & Teil 2
 * and produces clear, learner-friendly bilingual German + Arabic rules.
 */
export function detectGermanGrammarRule(
  correctWord: string,
  surroundingSentence?: string,
  otherOptions?: string[]
): GermanGrammarRuleMatch {
  const word = (correctWord ?? '').trim();
  const lower = word.toLowerCase();
  const sentenceLower = (surroundingSentence ?? '').toLowerCase();
  const optsLower = (otherOptions ?? []).map((o) => o.trim().toLowerCase());

  // 1) Subordinating connectors (Nebensatzkonjunktionen)
  const subConnectors: Record<string, { de: string; ar: string }> = {
    dass: {
      de: 'Subjunktion „dass“ leitet einen Nebensatz ein (Verb am Satzende).',
      ar: 'أداة الربط «dass» (أنّ) تبدأ جملة فرعية وتدفع الفعل المصرف إلى نهاية الجملة.',
    },
    ob: {
      de: 'Subjunktion „ob“ steht bei indirekten Ja/Nein-Fragen oder Unsicherheit (Verb am Ende).',
      ar: 'أداة الربط «ob» (ما إذا / هل) تُستخدم في الأسئلة غير المباشرة وتدفع الفعل إلى نهاية الجملة.',
    },
    weil: {
      de: 'Kausale Subjunktion „weil“ nennt einen Grund (Nebensatz → Verb am Ende).',
      ar: 'أداة الربط السببية «weil» (لأنّ) تذكر السبب وتدفع الفعل إلى نهاية الجملة.',
    },
    da: {
      de: 'Kausale Subjunktion „da“ nennt einen bekannten Grund (Verb am Nebensatzende).',
      ar: 'أداة الربط السببية «da» (بما أنّ) تذكر سبباً وتدفع الفعل إلى نهاية الجملة الفرعية.',
    },
    obwohl: {
      de: 'Konzessive Subjunktion „obwohl“ drückt einen Gegensatz aus (Verb am Satzende).',
      ar: 'أداة الربط التنازلية «obwohl» (على الرغم من أنّ) تعبّر عن التناقض وتدفع الفعل لنهاية الجملة.',
    },
    während: {
      de: 'Subjunktion/Präposition „während“ drückt Gleichzeitigkeit oder einen Gegensatz aus.',
      ar: 'الأداة «während» (بينما / خلال) تعبّر عن التزامن الزمني أو المقارنة وتستخدم في الجملة الفرعية أو مع الجينيتيف.',
    },
    damit: {
      de: 'Finale Subjunktion „damit“ nennt einen Zweck/ein Ziel (Verb am Ende).',
      ar: 'الأداة الغائية «damit» (لكي) تعبّر عن الهدف أو الغاية وتدفع الفعل إلى نهاية الجملة.',
    },
    sodass: {
      de: 'Konsekutive Subjunktion „sodass“ nennt eine Folge/Konsequenz.',
      ar: 'الأداة النتيجية «sodass» (بحيث / مما أدى إلى) تذكر النتيجة المترتبة على الجملة الرئيسية.',
    },
    falls: {
      de: 'Konditionale Subjunktion „falls“ nennt eine Bedingung („wenn“).',
      ar: 'الأداة الشرطية «falls» (في حال / إذا) تعبّر عن شرط محتمل وتدفع الفعل إلى نهاية الجملة.',
    },
    wenn: {
      de: 'Konditionale/temporale Subjunktion „wenn“ (Bedingung oder wiederholte Handlung).',
      ar: 'الأداة «wenn» (إذا / عندما) تُستخدم للشرط أو للأحداث المتكررة وتدفع الفعل لنهاية الجملة.',
    },
    als: {
      de: 'Temporales „als“ steht für einmalige Ereignisse in der Vergangenheit (oder beim Komparativ).',
      ar: 'تُستخدم «als» للأحداث التي وقعت مرة واحدة في الماضي (أو للمقارنة بعد صيغة التفضيل).',
    },
    bevor: {
      de: 'Temporale Subjunktion „bevor“ (Vorzeitigkeit, Verb am Ende).',
      ar: 'الأداة الزمنية «bevor» (قبل أن) تربط بين حدثين وتدفع الفعل إلى نهاية الجملة الفرعية.',
    },
    nachdem: {
      de: 'Temporale Subjunktion „nachdem“ zeigt Vorzeitigkeit im Nebensatz.',
      ar: 'الأداة الزمنية «nachdem» (بعد أن) تدل على أسبقية الحدث وتدفع الفعل إلى نهاية الجملة.',
    },
    seitdem: {
      de: 'Temporale Subjunktion „seitdem“ nennt den Beginn einer andauernden Handlung.',
      ar: 'الأداة الزمنية «seitdem» (منذ أن) تشير إلى بداية حدث ما زال مستمراً حتى الآن.',
    },
    sobald: {
      de: 'Temporale Subjunktion „sobald“ drückt unmittelbare Abfolge aus.',
      ar: 'الأداة الزمنية «sobald» (بمجرد أن) تدل على تتابع مباشر بين حدثين.',
    },
    indem: {
      de: 'Modale Subjunktion „indem“ erklärt das Mittel bzw. die Art und Weise.',
      ar: 'الأداة «indem» (من خلال أن / عن طريق) توضح الوسيلة أو الكيفية التي يتم بها الفعل.',
    },
  };
  if (subConnectors[lower]) {
    return {
      ruleDe: 'Nebensatzkonjunktion / Satzverbindung',
      ruleAr: 'أداة ربط جملة فرعية (الفعل في النهاية)',
      explanationDe: `${subConnectors[lower].de} Daher passt „${word}“ grammatisch und inhaltlich exakt in diese Lücke.`,
      explanationAr: `${subConnectors[lower].ar} لذلك فإن «${word}» هو الخيار الصحيح نحوياً ومعنوياً.`,
    };
  }

  // 2) Coordinating / adverbial connectors (Position 0 / Position 1)
  const advConnectors: Record<string, { ruleDe: string; ruleAr: string; de: string; ar: string }> = {
    trotzdem: {
      ruleDe: 'Konzessiver Konnektor (Position 1 + Inversion)',
      ruleAr: 'رابط تنازلي (يليه الفعل مباشرة)',
      de: '„trotzdem“ drückt einen Gegensatz aus und steht als Konjunktionaladverb vor dem finiten Verb.',
      ar: 'الرابط «trotzdem» (رغم ذلك) يعبّر عن التناقض ويأتي بعده الفعل المصرف مباشرة.',
    },
    deshalb: {
      ruleDe: 'Kausaler Konnektor (Folge)',
      ruleAr: 'رابط سببي للنتيجة',
      de: '„deshalb“ leitet eine logische Folge ein (Konjunktionaladverb auf Position 1).',
      ar: 'الرابط «deshalb» (لذلك) يقدم النتيجة المنطقية للسبب المذكور سابقاً.',
    },
    deswegen: {
      ruleDe: 'Kausaler Konnektor (Folge)',
      ruleAr: 'رابط سببي للنتيجة',
      de: '„deswegen“ nennt die Folge eines zuvor genannten Grundes.',
      ar: 'الرابط «deswegen» (لهذا السبب) يربط السبب بالنتيجة المترتبة عليه.',
    },
    daher: {
      ruleDe: 'Kausaler Konnektor (Folge)',
      ruleAr: 'رابط سببي للنتيجة',
      de: '„daher“ leitet eine sachliche Schlussfolgerung ein.',
      ar: 'الرابط «daher» (ومن ثمّ / لذلك) يُستخدم لتقديم نتيجة منطقية.',
    },
    außerdem: {
      ruleDe: 'Additiver Konnektor (Ergänzung)',
      ruleAr: 'رابط إضافي',
      de: '„außerdem“ fügt ein weiteres Argument oder eine Zusatzinformation hinzu.',
      ar: 'الرابط «außerdem» (بالإضافة إلى ذلك) يُستخدم لإضافة معلومة أو حجة جديدة.',
    },
    jedoch: {
      ruleDe: 'Adversativer Konnektor (Gegensatz)',
      ruleAr: 'رابط استدراكي (تضاد)',
      de: '„jedoch“ drückt eine Einschränkung oder einen Gegensatz aus.',
      ar: 'الرابط «jedoch» (ومع ذلك / إلا أن) يعبّر عن الاستدراك أو التناقض.',
    },
    allerdings: {
      ruleDe: 'Adversativer Konnektor (Einschränkung)',
      ruleAr: 'رابط استدراكي',
      de: '„allerdings“ schränkt die vorherige Aussage höflich ein.',
      ar: 'الرابط «allerdings» (بيد أن / غير أن) يقيّد الجملة السابقة أو يوضح استثناءً.',
    },
    sondern: {
      ruleDe: 'Zweiteilige Konjunktion (nicht … sondern)',
      ruleAr: 'أداة ربط مزدوجة (ليس ... بل)',
      de: 'Nach einer Negation („nicht/kein“) korrigiert „sondern“ die Aussage.',
      ar: 'بعد النفي (nicht/kein) نستخدم «sondern» (بل) لتصحيح المعلومة.',
    },
    denn: {
      ruleDe: 'Kausale Konjunktion (Position 0)',
      ruleAr: 'أداة ربط سببية في الموقع صفر',
      de: '„denn“ nennt einen Grund im Hauptsatz (keine Nebensatzstellung).',
      ar: 'الأداة «denn» (لأنّ) تربط جملتين رئيسيتين دون تغيير موقع الفعل.',
    },
    sowohl: {
      ruleDe: 'Zweiteiliger Konnektor (sowohl … als auch)',
      ruleAr: 'رابط مزدوج (كلا من ... و)',
      de: '„sowohl … als auch“ verbindet zwei gleichwertige Angaben positiv.',
      ar: 'الرابط المزدوج «sowohl ... als auch» يربط بين عنصرين معاً (كل من ... و...).',
    },
    weder: {
      ruleDe: 'Zweiteiliger Konnektor (weder … noch)',
      ruleAr: 'رابط نفي مزدوج (لا ... ولا)',
      de: '„weder … noch“ verneint beide genannten Alternativen.',
      ar: 'الرابط المزدوج «weder ... noch» ينفي كلا الخيارين المذكورين.',
    },
    entweder: {
      ruleDe: 'Zweiteiliger Konnektor (entweder … oder)',
      ruleAr: 'رابط تخيير مزدوج (إما ... أو)',
      de: '„entweder … oder“ stellt zwei sich ausschließende Alternativen gegenüber.',
      ar: 'الرابط المزدوج «entweder ... oder» يخيّر بين خيارين محددين.',
    },
    zwar: {
      ruleDe: 'Zweiteiliger Konnektor (zwar … aber)',
      ruleAr: 'رابط استدراك مزدوج (صحيح أن ... ولكن)',
      de: '„zwar … aber“ räumt einen Punkt ein und nennt anschließend eine Einschränkung.',
      ar: 'الرابط المزدوج «zwar ... aber» يقرّ بحقيقة ثم يستدرك عليها.',
    },
    sonst: {
      ruleDe: 'Konsekutiver Konnektor (negative Folge)',
      ruleAr: 'رابط شرطي سلبي (وإلا)',
      de: '„sonst“ nennt die Folge, falls die Bedingung nicht erfüllt wird.',
      ar: 'الأداة «sonst» (وإلا) تبيّن النتيجة السلبية في حال عدم تحقق الشرط.',
    },
  };
  if (advConnectors[lower]) {
    const c = advConnectors[lower];
    return {
      ruleDe: c.ruleDe,
      ruleAr: c.ruleAr,
      explanationDe: `${c.de} Im Kontext ist „${word}“ eindeutig die passende Verbindung.`,
      explanationAr: `${c.ar} وفي سياق النص يكون الخيار «${word}» هو الأنسب.`,
    };
  }

  // 3) Genitive prepositions
  if (['wegen', 'trotz', 'aufgrund', 'statt', 'anstatt', 'innerhalb', 'außerhalb', 'infolge', 'dank'].includes(lower)) {
    return {
      ruleDe: 'Präposition mit Genitiv',
      ruleAr: 'حرف جر يتبعه حالة المضاف إليه (Genitiv)',
      explanationDe: `Die Präposition „${word}“ verlangt den Genitiv und drückt im Satz das passende logische Verhältnis aus.`,
      explanationAr: `حرف الجر «${word}» يتطلب حالة الجينيتيف (Genitiv) ويعبّر بدقة عن العلاقة المنطقية في الجملة.`,
    };
  }

  // 4) Pronominaladverbien (da-/wo- + Präposition)
  if (/^(da|dar|wo|wor)(für|mit|von|zu|bei|nach|auf|über|unter|gegen|in|an|aus|um|durch|vor)$/.test(lower)) {
    return {
      ruleDe: 'Pronominaladverb (da-/wo- + Präposition)',
      ruleAr: 'ظرف ضميري (da-/wo- مع حرف جر مرتبط بالفعل)',
      explanationDe: `Das Pronominaladverb „${word}“ verweist auf eine Sache oder einen Nebensatz und entspricht der festen Präposition des Verbs.`,
      explanationAr: `الظرف الضميري «${word}» يشير إلى شيء أو جملة فرعية ويتوافق مع حرف الجر الثابت للفعل.`,
    };
  }

  // 5) Konjunktiv II
  if (/^(würde|würden|würdest|würdet|könnte|könnten|könntest|sollte|sollten|hätte|hätten|wäre|wären|möchte|möchten|müsste|müssten|dürfte|dürften)$/.test(lower)) {
    return {
      ruleDe: 'Konjunktiv II (Höflichkeit / Wunsch / Bedingung)',
      ruleAr: 'صيغة التمني والتهذيب (Konjunktiv II)',
      explanationDe: `„${word}“ steht im Konjunktiv II und passt für eine höfliche Bitte, eine Empfehlung oder eine irreale Bedingung.`,
      explanationAr: `الفعل «${word}» يأتي في صيغة التهذيب/التمني (Konjunktiv II) المناسبة للطلب المهذب أو النصيحة أو الشرط.`,
    };
  }

  // 6) Relative pronouns & Articles (Kasus / Genus)
  if (['dessen', 'deren', 'denen'].includes(lower)) {
    return {
      ruleDe: 'Relativpronomen (Genitiv / Dativ Plural)',
      ruleAr: 'ضمير وصل (جينيتيف أو داتيف الجمع)',
      explanationDe: `„${word}“ ist das passende Relativpronomen und richtet sich nach Genus/Numerus des Bezugsworts sowie dem Kasus im Relativsatz.`,
      explanationAr: `«${word}» هو ضمير الوصل الصحيح ويتطابق مع جنس وعدد الاسم المرجعي والحالة الإعرابية داخل جملة الوصل.`,
    };
  }
  if (
    ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines', 'diesen', 'diesem', 'dieser', 'dieses', 'welcher', 'welche', 'welches', 'welchen', 'welchem'].includes(
      lower
    )
  ) {
    const looksRelative = /,\s*(\[|\(|_|\d)/.test(sentenceLower);
    return {
      ruleDe: looksRelative
        ? 'Relativpronomen (Kasus & Genus)'
        : 'Artikel / Determinativ (Kasus, Genus, Numerus)',
      ruleAr: looksRelative
        ? 'ضمير وصل حسب الجنس والحالة الإعرابية'
        : 'أداة تعريف/تنكير حسب الجنس والحالة الإعرابية (Kasus)',
      explanationDe: `„${word}“ entspricht exakt dem grammatischen Geschlecht (Genus), der Zahl (Numerus) und dem geforderten Kasus im Satz.`,
      explanationAr: `تتطابق الأداة «${word}» بدقة مع جنس الاسم وعدده والحالة الإعرابية المطلوبة (Nominativ / Akkusativ / Dativ / Genitiv) في هذه الجملة.`,
    };
  }

  // 7) Prepositions (Wechselpräpositionen / Dativ / Akkusativ / Verben mit Präpositionen)
  if (['für', 'auf', 'über', 'an', 'in', 'mit', 'von', 'zu', 'bei', 'nach', 'aus', 'vor', 'um', 'gegen', 'durch', 'unter', 'seit', 'bis', 'ab', 'als', 'wie'].includes(lower)) {
    return {
      ruleDe: 'Präposition (Verb-Präposition / Kasus-Rektion)',
      ruleAr: 'حرف جر ثابت مع الفعل أو التعبير',
      explanationDe: `Die Präposition „${word}“ gehört fest zur Verb- oder Nomenverbindung in diesem Satz und steuert den richtigen Kasus.`,
      explanationAr: `حرف الجر «${word}» يرتبط ارتباطاً ثابتاً بالفعل أو الاسم في هذه الجملة ويحدد الحالة الإعرابية الصحيحة.`,
    };
  }

  // 8) Passiv / Auxiliaries
  if (['worden', 'werden', 'wurde', 'wurden', 'wird', 'sei', 'seien', 'habe', 'haben', 'hat', 'hatte', 'ist', 'sind', 'war', 'waren'].includes(lower)) {
    return {
      ruleDe: 'Verbform / Zeitform / Passiv',
      ruleAr: 'تصريف الفعل / الزمن / المبني للمجهول (Passiv)',
      explanationDe: `„${word}“ bildet die grammatisch richtige Verb- bzw. Zeitform (Person, Numerus, Aktiv/Passiv) für das Subjekt des Satzes.`,
      explanationAr: `الفعل المساعد «${word}» يكوّن الزمن أو صيغة المبني للمجهول الصحيحة المتوافقة مع الفاعل في الجملة.`,
    };
  }

  // 9) Reflexive / Personal pronouns
  if (['sich', 'mich', 'mir', 'dich', 'dir', 'uns', 'euch', 'ihm', 'ihn', 'ihr', 'ihnen', 'sie', 'es', 'man'].includes(lower)) {
    return {
      ruleDe: 'Personal- oder Reflexivpronomen (Kasus)',
      ruleAr: 'ضمير شخصي أو انعكاسي حسب الحالة الإعرابية',
      explanationDe: `Das Pronomen „${word}“ passt zu Subjekt und Kasus (Akkusativ/Dativ) des Verbs im Satz.`,
      explanationAr: `الضمير «${word}» يتوافق مع الفاعل والحالة الإعرابية المطلوبة (Akkusativ أو Dativ) للفعل في الجملة.`,
    };
  }

  // 10) Adjective declension detection (options share same stem with -e/-en/-er/-es/-em endings)
  if (
    optsLower.length >= 2 &&
    lower.length >= 4 &&
    optsLower.every((o) => o.slice(0, Math.min(4, lower.length - 1)) === lower.slice(0, Math.min(4, lower.length - 1)))
  ) {
    return {
      ruleDe: 'Adjektivdeklination / Flexionsendung',
      ruleAr: 'تصريف الصفات والنهايات الإعرابية (Adjektivdeklination)',
      explanationDe: `Die Endung in „${word}“ richtet sich nach dem Artikelwort, dem Geschlecht (Genus) und dem Kasus des folgenden Nomens.`,
      explanationAr: `تعتمد نهاية الكلمة «${word}» على الأداة السابقة وجنس الاسم وحالته الإعرابية في الجملة.`,
    };
  }

  // 11) General Lexis / Collocation / Nomen-Verb-Verbindung fallback
  return {
    ruleDe: 'Wortschatz, Kollokation & Satzkontext',
    ruleAr: 'المفردات والتركيب اللغوي المناسب للسياق',
    explanationDe: `„${word}“ passt inhaltlich und sprachlich (Kollokation/Bedeutung) exakt in den Satzzusammenhang.`,
    explanationAr: `الكلمة «${word}» هي الأنسب من حيث المعنى والتركيب اللغوي الصحيح في سياق هذه الجملة.`,
  };
}

/**
 * Generates a clean, accurate bilingual (German + Arabic) explanation and resolves
 * the exact text/transcript evidence anchor for ANY exam task across the platform.
 */
export function resolveExamTaskFeedback(
  input: ResolveTaskFeedbackInput
): ResolvedExamExplanation {
  const badgeLabel = `Aufgabe ${input.taskNumber}`;
  const prefix = input.anchorIdPrefix ? `${input.anchorIdPrefix}-` : 'evidence-';

  // For Lesen Teil 3 "X" (no matching ad), there is intentionally no notice highlight
  const shouldSearchEvidence = !input.isNoMatchX && Boolean(input.sourceText?.trim());

  const evidenceQuote = shouldSearchEvidence
    ? findBestEvidenceSentence(input.sourceText!, {
        authoredEvidenceQuote: input.authoredEvidenceQuote,
        promptText: input.promptText,
        correctAnswerText: input.correctAnswerText ?? input.correctAnswerLabel,
        explanationDe: input.authoredExplanationDe,
        gapNumber: input.gapNumber,
        allowFirstSentenceFallback: true,
      })
    : null;

  const anchorId = evidenceQuote ? `${prefix}task-${input.taskNumber}` : null;

  const isSprachbausteine =
    input.kind === 'sprachbausteine-1' || input.kind === 'sprachbausteine-2';

  const grammarMatch = isSprachbausteine
    ? detectGermanGrammarRule(
        input.correctAnswerText ?? input.correctAnswerLabel,
        evidenceQuote ?? input.sourceText,
        input.otherOptions
      )
    : null;

  const shortQuote = evidenceQuote
    ? evidenceQuote.length > 170
      ? `${evidenceQuote.slice(0, 167).trim()}…`
      : evidenceQuote
    : null;

  // Build German explanation (prefer authored if rich, otherwise synthesize)
  let explanationDe = input.authoredExplanationDe?.trim() ?? '';
  if (!explanationDe) {
    if (input.isNoMatchX) {
      explanationDe =
        'Keine der angegebenen Anzeigen erfüllt alle genannten Anforderungen dieser Situation. Deshalb ist die Lösung „X“ (keine passende Anzeige).';
    } else if (isSprachbausteine && grammarMatch) {
      explanationDe = grammarMatch.explanationDe;
    } else if (input.isTrueFalse) {
      const statusText = input.expectedBoolean ? 'Richtig (+)' : 'Falsch (−)';
      const verbPhrase = input.expectedBoolean
        ? 'bestätigt diese Aussage eindeutig'
        : 'widerspricht dieser Aussage bzw. nennt eine andere Information';
      explanationDe = shortQuote
        ? `Die Lösung ist ${statusText}. Die Belegstelle im Text ${verbPhrase}: „${shortQuote}“`
        : `Die Lösung ist ${statusText}, da der Hör-/Lesetext ${verbPhrase}.`;
    } else if (input.kind === 'lesen-1') {
      explanationDe = shortQuote
        ? `Die Überschrift „${input.correctAnswerLabel}“ fasst die Kernaussage des Textes genau zusammen. Beleg: „${shortQuote}“`
        : `Die Überschrift „${input.correctAnswerLabel}“ entspricht dem Hauptthema des Textes.`;
    } else if (input.kind === 'lesen-3') {
      explanationDe = shortQuote
        ? `Die passende Anzeige (${input.correctAnswerLabel}) erfüllt genau die gesuchten Kriterien. Beleg: „${shortQuote}“`
        : `Die Anzeige (${input.correctAnswerLabel}) passt genau zu allen Angaben in der Situation.`;
    } else {
      explanationDe = shortQuote
        ? `Richtig ist ${input.correctAnswerLabel}. Im Text wird dies direkt belegt: „${shortQuote}“`
        : `Richtig ist ${input.correctAnswerLabel}, da diese Antwort genau dem Inhalt des Textes entspricht.`;
    }
  }

  // Build Arabic explanation (prefer authored if present, otherwise synthesize clearly)
  let explanationAr = input.authoredExplanationAr?.trim() ?? '';
  if (!explanationAr) {
    if (input.isNoMatchX) {
      explanationAr =
        'لا يوجد أي إعلان يلبي جميع الشروط المطلوبة في هذا الموقف، لذلك فإن الإجابة الصحيحة هي «X» (لا يوجد إعلان مناسب).';
    } else if (isSprachbausteine && grammarMatch) {
      explanationAr = grammarMatch.explanationAr;
    } else if (input.isTrueFalse) {
      const statusAr = input.expectedBoolean ? 'صحيح (Richtig +)' : 'خطأ (Falsch −)';
      const reasonAr = input.expectedBoolean
        ? 'لأن النص يؤكد هذه المعلومة بوضوح'
        : 'لأن النص ينفي هذه المعلومة أو يذكر تفصيلاً مختلفاً';
      explanationAr = shortQuote
        ? `الإجابة الصحيحة هي ${statusAr}، ${reasonAr}. الدليل من النص: «${shortQuote}»`
        : `الإجابة الصحيحة هي ${statusAr}، ${reasonAr}.`;
    } else if (input.kind === 'lesen-1') {
      explanationAr = shortQuote
        ? `العنوان الصحيح هو (${input.correctAnswerLabel}) لأنه يلخص الفكرة الرئيسية للنص بدقة. الدليل من النص: «${shortQuote}»`
        : `العنوان الصحيح هو (${input.correctAnswerLabel}) لأنه يعبّر عن المضمون العام للنص.`;
    } else if (input.kind === 'lesen-3') {
      explanationAr = shortQuote
        ? `الإعلان المناسب هو (${input.correctAnswerLabel}) لأنه يطابق جميع متطلبات الموقف المذكور. الدليل: «${shortQuote}»`
        : `الإعلان المناسب هو (${input.correctAnswerLabel}) لتطابقه مع شروط هذا الموقف.`;
    } else {
      explanationAr = shortQuote
        ? `الإجابة الصحيحة هي (${input.correctAnswerLabel}) وفقاً لما ورد في النص: «${shortQuote}»`
        : `الإجابة الصحيحة هي (${input.correctAnswerLabel}) لأنها تطابق المعلومات الواردة في النص.`;
    }
  }

  return {
    taskNumber: input.taskNumber,
    badgeLabel,
    anchorId,
    correctAnswerLabel: input.correctAnswerLabel,
    evidenceQuote,
    explanationDe,
    explanationAr,
    grammarRuleDe: grammarMatch?.ruleDe,
    grammarRuleAr: grammarMatch?.ruleAr,
  };
}
