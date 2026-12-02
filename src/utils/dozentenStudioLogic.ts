import type { UserProfile } from '../types/account';
import type {
  DozentenBlockLayout,
  DozentenDetailedSection,
  DozentenExerciseBlock,
  DozentenExerciseCount,
  DozentenExerciseItem,
  DozentenExerciseType,
  DozentenLessonPart,
  DozentenLevel,
  DozentenSpecialCase,
  DozentenStudioLesson,
  DozentenSupportLang,
  DozentenTopicGroup,
} from '../types/dozentenStudio';
import {
  DOZENTEN_EXERCISE_COUNTS,
  DOZENTEN_EXERCISE_TYPE_META,
  DOZENTEN_LEVELS,
} from '../data/dozentenStudioCatalog';

const VALID_LEVELS = new Set<string>(DOZENTEN_LEVELS);
const VALID_COUNTS = new Set<number>([10, 20, 36, 50, ...DOZENTEN_EXERCISE_COUNTS]);
const VALID_EXERCISE_TYPES = new Set<string>(
  DOZENTEN_EXERCISE_TYPE_META.map((item) => item.id)
);

const EXERCISE_TYPE_LABELS: Record<DozentenExerciseType, string> = {
  lueckentext: 'Lückentext',
  satzbau: 'Satzbau / Sätze verbinden',
  'multiple-choice': 'Multiple Choice',
  fehlerkorrektur: 'Fehler finden & korrigieren',
  umformung: 'Umformungsübung',
  dialog: 'Dialog-Lücke',
  'schreib-sprech': 'Schreib-/Sprechimpuls',
};

/**
 * Strict Admin-Only Guard: Dozenten-Studio is exclusively visible & accessible for Prof. Khalid Admin.
 */
export function canAccessDozentenStudio(user: UserProfile | null | undefined): boolean {
  if (!user) return false;
  return user.firebaseRole === 'dozent' || user.role === 'admin';
}

export function normalizeDozentenLevel(raw: unknown): DozentenLevel {
  const s = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  return VALID_LEVELS.has(s) ? (s as DozentenLevel) : 'B1';
}

export function normalizeDozentenSupportLang(raw: unknown): DozentenSupportLang {
  if (raw === 'ar' || raw === 'fr' || raw === 'de') return raw;
  return 'de';
}

export function normalizeDozentenExerciseCount(raw: unknown): DozentenExerciseCount {
  const n = Number(raw);
  return VALID_COUNTS.has(n) ? (n as DozentenExerciseCount) : 15;
}

export function normalizeDozentenExerciseTypes(raw: unknown): DozentenExerciseType[] {
  if (!Array.isArray(raw)) {
    return DOZENTEN_EXERCISE_TYPE_META.map((m) => m.id);
  }
  const filtered = raw.filter(
    (item): item is DozentenExerciseType =>
      typeof item === 'string' && VALID_EXERCISE_TYPES.has(item)
  );
  return filtered.length > 0 ? Array.from(new Set(filtered)) : ['lueckentext', 'multiple-choice', 'satzbau'];
}

export function getExerciseTypeLabel(type: DozentenExerciseType): string {
  return EXERCISE_TYPE_LABELS[type] || 'Übung';
}

export function formatExerciseNumber(num: number): string {
  const safe = Math.max(1, Math.floor(Number.isFinite(num) ? num : 1));
  return String(safe).padStart(2, '0');
}

export function formatWorksheetHeader(
  level: DozentenLevel,
  topic: string,
  exerciseNumber = 1
): string {
  return `Niveau ${level} | ${topic} – Übung ${exerciseNumber}`;
}

/**
 * Counts how many fill-in Schreiblinien (4+ consecutive underscores) appear in a prompt.
 */
export function countFillGaps(prompt: string): number {
  const matches = String(prompt ?? '').match(/_{4,}/g);
  return matches ? matches.length : 0;
}

export function filterTopicGroups(
  groups: DozentenTopicGroup[],
  searchQuery: string,
  levelFilter: DozentenLevel | 'ALL'
): DozentenTopicGroup[] {
  const q = searchQuery.trim().toLowerCase();
  return groups
    .map((group) => {
      const groupMatches =
        !q ||
        group.title.toLowerCase().includes(q) ||
        group.subtitle.toLowerCase().includes(q);
      const matchingTopics = group.topics.filter((topic) => {
        const matchesLevel =
          levelFilter === 'ALL' || topic.recommendedLevels.includes(levelFilter);
        if (!matchesLevel) return false;
        if (!q) return true;
        return (
          groupMatches ||
          topic.label.toLowerCase().includes(q) ||
          (topic.parentTopic?.toLowerCase().includes(q) ?? false) ||
          (topic.keywords?.some((kw) => kw.toLowerCase().includes(q)) ?? false)
        );
      });
      return {
        ...group,
        topics: matchingTopics,
      };
    })
    .filter((group) => group.topics.length > 0);
}

export function filterReferenceEntries<T extends { level: DozentenLevel }>(
  entries: T[],
  searchQuery: string,
  levelFilter: DozentenLevel | 'ALL',
  extractSearchText: (entry: T) => string
): T[] {
  const q = searchQuery.trim().toLowerCase();
  return entries.filter((entry) => {
    if (levelFilter !== 'ALL' && entry.level !== levelFilter) return false;
    if (!q) return true;
    return extractSearchText(entry).toLowerCase().includes(q);
  });
}

/**
 * Escapes all HTML special characters to guarantee zero XSS in generated A4 print documents.
 */
export function escapeHtmlStrict(input: string): string {
  return String(input ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Splits text containing `[[highlighted]]` tokens into safe segments for React rendering or print HTML.
 */
export function parseHighlightedTokens(text: string): Array<{ text: string; highlighted: boolean }> {
  const safe = String(text ?? '');
  const parts: Array<{ text: string; highlighted: boolean }> = [];
  const regex = /\[\[([^\]]+)\]\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(safe)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: safe.slice(lastIndex, match.index), highlighted: false });
    }
    parts.push({ text: match[1], highlighted: true });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < safe.length) {
    parts.push({ text: safe.slice(lastIndex), highlighted: false });
  }
  return parts.length > 0 ? parts : [{ text: safe, highlighted: false }];
}

function renderHighlightedHtml(text: string): string {
  return parseHighlightedTokens(text)
    .map((seg) =>
      seg.highlighted
        ? `<mark class="hl">${escapeHtmlStrict(seg.text)}</mark>`
        : escapeHtmlStrict(seg.text)
    )
    .join('');
}

export interface DozentenFallbackMeta {
  id?: string;
  topic: string;
  categoryLabel: string;
  level: DozentenLevel;
  supportLang: DozentenSupportLang;
  includeLesson: boolean;
  includeExercises: boolean;
  includeSolutions: boolean;
  exerciseCount: number;
  exerciseTypes: DozentenExerciseType[];
}

export interface RobustJsonParseResult {
  parsed: Record<string, unknown> | null;
  repaired: boolean;
  errorReason?: string;
}

/**
 * Strips markdown code fences (```json / ```) and surrounding prose,
 * extracting the JSON substring from the first `{` to the last `}` (or end if truncated).
 */
export function extractJsonBlock(rawText: string): string {
  const cleaned = String(rawText ?? '')
    .replace(/^\uFEFF/, '')
    .replace(/```(?:json|JSON)?\s*/g, '')
    .replace(/```/g, '')
    .trim();

  const firstBrace = cleaned.indexOf('{');
  if (firstBrace === -1) return cleaned;

  const lastBrace = cleaned.lastIndexOf('}');
  if (lastBrace > firstBrace) {
    return cleaned.slice(firstBrace, lastBrace + 1).trim();
  }
  // Truncated before final closing brace
  return cleaned.slice(firstBrace).trim();
}

function stripTrailingCommas(jsonStr: string): string {
  return jsonStr.replace(/,(\s*[}\]])/g, '$1');
}

function closeTruncatedJson(fragment: string): string {
  let inString = false;
  let escaped = false;
  const stack: string[] = [];

  for (let i = 0; i < fragment.length; i += 1) {
    const ch = fragment[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      stack.push('}');
    } else if (ch === '[') {
      stack.push(']');
    } else if ((ch === '}' || ch === ']') && stack.length > 0 && stack[stack.length - 1] === ch) {
      stack.pop();
    }
  }

  let fixed = fragment;
  if (inString) {
    if (escaped) {
      fixed = fixed.slice(0, -1);
    }
    fixed += '"';
  }

  // Strip dangling colon, incomplete property name, or trailing comma
  fixed = fixed.replace(/,\s*"[^"]*"\s*:\s*$/, '');
  fixed = fixed.replace(/,\s*"[^"]*"\s*$/, '');
  fixed = fixed.replace(/:\s*$/, ': ""');
  fixed = fixed.replace(/,\s*$/, '');

  while (stack.length > 0) {
    fixed += stack.pop();
  }

  return stripTrailingCommas(fixed);
}

/**
 * Robustly cleans and parses Gemini JSON output:
 * 1) Strips ```json fences & leading/trailing prose and extracts first `{` .. last `}`.
 * 2) Removes trailing commas.
 * 3) Attempts progressive truncation salvage so partial lessons/exercises are never lost.
 */
export function parseDozentenJsonRobust(rawText: string): RobustJsonParseResult {
  const raw = String(rawText ?? '').trim();
  if (!raw) {
    return { parsed: null, repaired: false, errorReason: 'Leere Antwort erhalten.' };
  }

  const candidate = extractJsonBlock(raw);
  if (!candidate.startsWith('{')) {
    return {
      parsed: null,
      repaired: false,
      errorReason: 'Antwort enthält keinen JSON-Block ({...}).',
    };
  }

  // Attempt 1: Direct parse on cleaned JSON block
  try {
    const parsed = JSON.parse(candidate);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { parsed: parsed as Record<string, unknown>, repaired: false };
    }
  } catch {
    // Continue to repair steps
  }

  // Attempt 2: Strip trailing commas
  let primaryError = 'Unbekannter JSON-Syntaxfehler';
  try {
    const parsed = JSON.parse(stripTrailingCommas(candidate));
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { parsed: parsed as Record<string, unknown>, repaired: true };
    }
  } catch (err) {
    primaryError = err instanceof Error ? err.message : String(err);
  }

  // Attempt 3: Close truncated JSON from the current end
  try {
    const repairedStr = closeTruncatedJson(candidate);
    const parsed = JSON.parse(repairedStr);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { parsed: parsed as Record<string, unknown>, repaired: true };
    }
  } catch {
    // Try trimming back to the last clean object/array boundary
  }

  // Attempt 4: Walk back to recent `}` or `]` boundaries and close remaining containers
  let cutPos = candidate.length;
  for (let step = 0; step < 8; step += 1) {
    const prevObj = candidate.lastIndexOf('}', cutPos - 1);
    const prevArr = candidate.lastIndexOf(']', cutPos - 1);
    const nextCut = Math.max(prevObj, prevArr);
    if (nextCut <= 1) break;
    cutPos = nextCut;
    const slice = candidate.slice(0, nextCut + 1);
    try {
      const repairedStr = closeTruncatedJson(slice);
      const parsed = JSON.parse(repairedStr);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return { parsed: parsed as Record<string, unknown>, repaired: true };
      }
    } catch {
      // Keep stepping back
    }
  }

  return {
    parsed: null,
    repaired: false,
    errorReason: primaryError,
  };
}

/**
 * Converts unparseable/truncated raw Gemini text into a clean, readable, printable fallback lesson
 * so Prof. Khalid never sees an empty error screen when text was actually generated.
 */
export function buildReadableFallbackLesson(
  rawText: string,
  meta: DozentenFallbackMeta,
  notice?: string
): DozentenStudioLesson {
  const nowIso = new Date().toISOString();
  const cleanedText = String(rawText ?? '')
    .replace(/```[a-zA-Z0-9_-]*\s*/g, '')
    .replace(/```/g, '')
    .trim()
    .slice(0, 14000);

  const paragraphs = cleanedText
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const introDe = (paragraphs[0] || cleanedText).slice(0, 700);
  const rules = paragraphs.slice(1, 7).map((para, idx) => ({
    stepNumber: idx + 1,
    title: `Abschnitt ${idx + 1}`,
    explanationDe: para.slice(0, 900),
    signalWords: [],
  }));

  return {
    id:
      meta.id && /^[a-zA-Z0-9_-]{4,80}$/.test(meta.id)
        ? meta.id
        : `doz_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title: `${meta.level}: ${meta.topic}`,
    topic: meta.topic.trim().slice(0, 220),
    categoryLabel: meta.categoryLabel.trim().slice(0, 120),
    level: meta.level,
    supportLang: meta.supportLang,
    includeLesson: true,
    includeExercises: false,
    includeSolutions: false,
    exerciseCount: 0,
    exerciseTypes: meta.exerciseTypes,
    lessonPart: {
      introDe,
      learningGoals: [],
      rules,
      tables: [],
      merksaetze: [],
      typicalMistakes: [],
      examples: [],
    },
    exercises: [],
    rawFallbackText: cleanedText,
    fallbackNotice:
      notice ||
      'Hinweis: Die KI-Antwort war strukturell unvollständig und wird daher als lesbarer Volltext angezeigt. Du kannst die Lektion direkt lesen, drucken oder erneut generieren.',
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

/**
 * Normalizes and validates raw AI or stored JSON into a clean, safe DozentenStudioLesson.
 */
export function sanitizeDozentenLesson(
  raw: Record<string, unknown>,
  fallbackMeta: DozentenFallbackMeta
): DozentenStudioLesson {
  const nowIso = new Date().toISOString();
  const safeStr = (val: unknown, maxLen: number): string =>
    typeof val === 'string' ? val.trim().slice(0, maxLen) : '';

  const rawId = safeStr(raw.id, 80).replace(/[^a-zA-Z0-9_-]/g, '');
  const id =
    rawId.length >= 4
      ? rawId
      : fallbackMeta.id && /^[a-zA-Z0-9_-]{4,80}$/.test(fallbackMeta.id)
        ? fallbackMeta.id
        : `doz_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const stripAiIntroChatter = (text: string): string =>
    text
      .replace(
        /^(?:gerne\s+(?:erstelle|präsentiere|liefere)\s+ich[^.!?\n]*[.!?]\s*|hier\s+(?:ist|findest\s+du|finden\s+Sie)\s+(?:deine|Ihre|die)\s+(?:gewünschte\s+)?(?:lektion|übersicht|arbeitsblatt)[^.!?\n]*[.!?:]\s*)+/i,
        ''
      )
      .trim();

  const title =
    stripAiIntroChatter(safeStr(raw.title, 180)) || `${fallbackMeta.level}: ${fallbackMeta.topic}`;

  let lessonPart: DozentenLessonPart | undefined;
  const rawLesson = raw.lessonPart;
  if (fallbackMeta.includeLesson && rawLesson && typeof rawLesson === 'object') {
    const lp = rawLesson as Record<string, unknown>;
    const rules = Array.isArray(lp.rules)
      ? lp.rules
          .slice(0, 12)
          .filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object'))
          .map((r, idx) => ({
            stepNumber: typeof r.stepNumber === 'number' && r.stepNumber > 0 ? r.stepNumber : idx + 1,
            title: safeStr(r.title, 140) || `Schritt ${idx + 1}`,
            explanationDe: safeStr(r.explanationDe, 1600),
            explanationSupport: safeStr(r.explanationSupport, 1000) || undefined,
            formula: safeStr(r.formula, 280) || undefined,
            signalWords: Array.isArray(r.signalWords)
              ? r.signalWords
                  .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
                  .slice(0, 16)
                  .map((w) => w.trim().slice(0, 60))
              : [],
          }))
      : [];

    const tables = Array.isArray(lp.tables)
      ? lp.tables
          .slice(0, 6)
          .filter((t): t is Record<string, unknown> => Boolean(t && typeof t === 'object'))
          .map((t, idx) => {
            const headers = Array.isArray(t.headers)
              ? t.headers
                  .filter((h): h is string => typeof h === 'string')
                  .slice(0, 8)
                  .map((h) => h.trim().slice(0, 70))
              : [];
            const rows = Array.isArray(t.rows)
              ? t.rows
                  .slice(0, 25)
                  .filter((row): row is unknown[] => Array.isArray(row))
                  .map((row) =>
                    row
                      .slice(0, Math.max(headers.length, 8))
                      .map((cell) => (typeof cell === 'string' ? cell.trim().slice(0, 160) : String(cell ?? '').slice(0, 160)))
                  )
              : [];
            return {
              title: safeStr(t.title, 160) || `Übersichtstabelle ${idx + 1}`,
              headers,
              rows,
            };
          })
          .filter((t) => t.headers.length > 0 && t.rows.length > 0)
      : [];

    const merksaetze = Array.isArray(lp.merksaetze)
      ? lp.merksaetze
          .filter((m): m is string => typeof m === 'string' && m.trim().length > 0)
          .slice(0, 10)
          .map((m) => m.trim().slice(0, 320))
      : [];

    const typicalMistakes = Array.isArray(lp.typicalMistakes)
      ? lp.typicalMistakes
          .slice(0, 10)
          .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
          .map((m) => ({
            wrong: safeStr(m.wrong, 240),
            correct: safeStr(m.correct, 240),
            tipDe: safeStr(m.tipDe, 340),
            tipSupport: safeStr(m.tipSupport, 340) || undefined,
          }))
          .filter((m) => m.wrong || m.correct)
      : [];

    const examples = Array.isArray(lp.examples)
      ? lp.examples
          .slice(0, 15)
          .filter((ex): ex is Record<string, unknown> => Boolean(ex && typeof ex === 'object'))
          .map((ex) => ({
            german: safeStr(ex.german, 320),
            highlight: safeStr(ex.highlight, 100) || undefined,
            translationSupport: safeStr(ex.translationSupport, 320) || undefined,
            grammarNote: safeStr(ex.grammarNote, 240) || undefined,
          }))
          .filter((ex) => ex.german.length > 0)
      : [];

    const learningGoals = Array.isArray(lp.learningGoals)
      ? lp.learningGoals
          .filter((g): g is string => typeof g === 'string' && g.trim().length > 0)
          .slice(0, 8)
          .map((g) => g.trim().slice(0, 220))
      : [];

    const detailedSections: DozentenDetailedSection[] = Array.isArray(lp.detailedSections)
      ? lp.detailedSections
          .slice(0, 12)
          .filter((sec): sec is Record<string, unknown> => Boolean(sec && typeof sec === 'object'))
          .map((sec) => {
            const usages = Array.isArray(sec.usages)
              ? sec.usages
                  .slice(0, 10)
                  .filter((u): u is Record<string, unknown> => Boolean(u && typeof u === 'object'))
                  .map((u) => {
                    const exs = Array.isArray(u.examples)
                      ? u.examples
                          .slice(0, 6)
                          .filter(
                            (ex): ex is Record<string, unknown> =>
                              Boolean(ex && typeof ex === 'object')
                          )
                          .map((ex) => ({
                            sentence: safeStr(ex.sentence, 340),
                            contextNote: safeStr(ex.contextNote, 240) || undefined,
                            translationSupport: safeStr(ex.translationSupport, 340) || undefined,
                          }))
                          .filter((ex) => ex.sentence.length > 0)
                      : [];
                    return {
                      meaningTitle: safeStr(u.meaningTitle, 160),
                      meaningSupport: safeStr(u.meaningSupport, 220) || undefined,
                      examples: exs,
                    };
                  })
                  .filter((u) => u.meaningTitle.length > 0 || u.examples.length > 0)
              : [];
            return {
              heading: safeStr(sec.heading, 160),
              summaryDe: safeStr(sec.summaryDe, 600) || undefined,
              summarySupport: safeStr(sec.summarySupport, 600) || undefined,
              usages,
            };
          })
          .filter((sec) => sec.heading.length > 0 && sec.usages.length > 0)
      : [];

    const specialCases: DozentenSpecialCase[] = Array.isArray(lp.specialCases)
      ? lp.specialCases
          .slice(0, 8)
          .filter((sc): sc is Record<string, unknown> => Boolean(sc && typeof sc === 'object'))
          .map((sc) => ({
            title: safeStr(sc.title, 180),
            explanationDe: safeStr(sc.explanationDe, 900),
            explanationSupport: safeStr(sc.explanationSupport, 700) || undefined,
            examples: Array.isArray(sc.examples)
              ? sc.examples
                  .filter((ex): ex is string => typeof ex === 'string' && ex.trim().length > 0)
                  .slice(0, 6)
                  .map((ex) => ex.trim().slice(0, 320))
              : [],
          }))
          .filter((sc) => sc.title.length > 0 && (sc.explanationDe.length > 0 || sc.examples.length > 0))
      : [];

    lessonPart = {
      introDe: stripAiIntroChatter(safeStr(lp.introDe, 1100)),
      introSupport: safeStr(lp.introSupport, 900) || undefined,
      learningGoals,
      rules,
      tables,
      ...(detailedSections.length > 0 ? { detailedSections } : {}),
      ...(specialCases.length > 0 ? { specialCases } : {}),
      merksaetze,
      typicalMistakes,
      examples,
    };
  }

  const VALID_BLOCK_LAYOUTS = new Set<string>([
    'wordbank',
    'lueckentext-double-gap',
    'lueckentext-context',
    'table-transform',
    'table-build',
    'standard',
  ]);
  const normalizePartLabel = (val: unknown): 'A' | 'B' | 'C' | 'D' | undefined => {
    const s = typeof val === 'string' ? val.trim().toUpperCase().replace(/[^A-Z]/g, '') : '';
    if (s === 'A' || s === 'B' || s === 'C' || s === 'D') return s;
    return undefined;
  };
  const normalizeWordBank = (val: unknown): string[] | undefined => {
    const list: string[] = Array.isArray(val)
      ? val.filter((w): w is string => typeof w === 'string')
      : typeof val === 'string'
        ? val.split(/[,;·|]+/)
        : [];
    const cleaned = Array.from(
      new Set(
        list
          .map((w) => w.trim().slice(0, 60))
          .filter((w) => w.length > 0)
      )
    )
      .slice(0, 18)
      .sort((a, b) => a.localeCompare(b, 'de', { sensitivity: 'base' }));
    return cleaned.length > 0 ? cleaned : undefined;
  };
  const normalizeStringRow = (val: unknown, maxItems: number, maxLen: number): string[] | undefined => {
    if (!Array.isArray(val)) return undefined;
    const cleaned = val
      .slice(0, maxItems)
      .map((cell) => (typeof cell === 'string' ? cell.trim().slice(0, maxLen) : String(cell ?? '').trim().slice(0, maxLen)))
      .filter((_, idx) => idx < maxItems);
    return cleaned.some((c) => c.length > 0) ? cleaned : undefined;
  };

  // Support BOTH grouped `exerciseBlocks` (preferred: 1 instruction per block) AND legacy flat `exercises`
  const collectedExercises: DozentenExerciseItem[] = [];
  if (fallbackMeta.includeExercises) {
    const rawBlocks = Array.isArray(raw.exerciseBlocks) ? raw.exerciseBlocks : [];
    if (rawBlocks.length > 0) {
      let globalNumber = 1;
      for (let bIdx = 0; bIdx < rawBlocks.length && collectedExercises.length < 75; bIdx += 1) {
        const block = rawBlocks[bIdx];
        if (!block || typeof block !== 'object') continue;
        const bObj = block as Record<string, unknown>;
        const blockNumber =
          typeof bObj.blockNumber === 'number' && bObj.blockNumber > 0
            ? Math.floor(bObj.blockNumber)
            : bIdx + 1;
        const blockPart = normalizePartLabel(bObj.partLabel ?? bObj.part);
        const rawLayout = typeof bObj.layout === 'string' ? bObj.layout.trim() : '';
        const blockLayout: DozentenBlockLayout | undefined = VALID_BLOCK_LAYOUTS.has(rawLayout)
          ? (rawLayout as DozentenBlockLayout)
          : undefined;
        const blockWordBank = normalizeWordBank(bObj.wordBank);
        const blockTableColumns = normalizeStringRow(bObj.tableColumns, 7, 70);
        const blockExampleRow = normalizeStringRow(bObj.exampleRow, 7, 180);

        const rawBlockType = typeof bObj.type === 'string' ? bObj.type.trim() : '';
        const defaultBlockType: DozentenExerciseType = VALID_EXERCISE_TYPES.has(rawBlockType)
          ? (rawBlockType as DozentenExerciseType)
          : fallbackMeta.exerciseTypes[bIdx % fallbackMeta.exerciseTypes.length] || 'lueckentext';
        const blockTypeLabel = safeStr(bObj.typeLabel, 80) || getExerciseTypeLabel(defaultBlockType);
        const rawBlockTitle = safeStr(bObj.title, 160);
        const blockTitle = rawBlockTitle
          ? rawBlockTitle
          : blockPart
            ? `${blockPart}) ${blockTypeLabel}`
            : `Übung ${blockNumber}: ${blockTypeLabel}`;
        const blockInstruction =
          safeStr(bObj.instruction, 280) || 'Bearbeite die folgenden Aufgaben.';
        const blockItems = Array.isArray(bObj.items) ? bObj.items : [];

        let itemInBlock = 1;
        for (const rawItem of blockItems) {
          if (collectedExercises.length >= 75) break;
          if (!rawItem || typeof rawItem !== 'object') continue;
          const item = rawItem as Record<string, unknown>;
          const prompt = safeStr(item.prompt, 560);
          if (!prompt) continue;
          const itemRawType = typeof item.type === 'string' ? item.type.trim() : '';
          const type: DozentenExerciseType = VALID_EXERCISE_TYPES.has(itemRawType)
            ? (itemRawType as DozentenExerciseType)
            : defaultBlockType;
          const options = Array.isArray(item.options)
            ? item.options
                .filter((o): o is string => typeof o === 'string' && o.trim().length > 0)
                .slice(0, 5)
                .map((o) => o.trim().slice(0, 140))
            : undefined;
          const answerColumns = normalizeStringRow(item.answerColumns, 7, 160);
          const answerText =
            safeStr(item.answer, 460) ||
            (answerColumns ? answerColumns.filter(Boolean).join(' ') : '') ||
            '—';
          collectedExercises.push({
            number: globalNumber,
            type,
            typeLabel: safeStr(item.typeLabel, 60) || blockTypeLabel,
            instruction: blockInstruction,
            prompt,
            options: options && options.length >= 2 ? options : undefined,
            hint: safeStr(item.hint, 180) || undefined,
            answer: answerText,
            explanation: safeStr(item.explanation, 460) || '',
            blockNumber,
            ...(blockPart ? { blockPart } : {}),
            ...(blockLayout ? { blockLayout } : {}),
            blockTitle,
            blockInstruction,
            ...(itemInBlock === 1 && blockWordBank ? { blockWordBank } : {}),
            ...(itemInBlock === 1 && blockTableColumns ? { blockTableColumns } : {}),
            ...(itemInBlock === 1 && blockExampleRow ? { blockExampleRow } : {}),
            ...(answerColumns ? { answerColumns } : {}),
            itemNumberInBlock: itemInBlock,
          });
          globalNumber += 1;
          itemInBlock += 1;
        }
      }
    }

    if (collectedExercises.length === 0 && Array.isArray(raw.exercises)) {
      const flat = raw.exercises
        .slice(0, 75)
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
        .map((item, idx) => {
          const rawType = typeof item.type === 'string' ? item.type.trim() : '';
          const type: DozentenExerciseType = VALID_EXERCISE_TYPES.has(rawType)
            ? (rawType as DozentenExerciseType)
            : fallbackMeta.exerciseTypes[idx % fallbackMeta.exerciseTypes.length] || 'lueckentext';
          const options = Array.isArray(item.options)
            ? item.options
                .filter((o): o is string => typeof o === 'string' && o.trim().length > 0)
                .slice(0, 5)
                .map((o) => o.trim().slice(0, 140))
            : undefined;
          const blockNumber =
            typeof item.blockNumber === 'number' && item.blockNumber > 0
              ? Math.floor(item.blockNumber)
              : undefined;
          const blockPart = normalizePartLabel(item.blockPart);
          const rawLayout = typeof item.blockLayout === 'string' ? item.blockLayout.trim() : '';
          const blockLayout: DozentenBlockLayout | undefined = VALID_BLOCK_LAYOUTS.has(rawLayout)
            ? (rawLayout as DozentenBlockLayout)
            : undefined;
          const blockTitle = safeStr(item.blockTitle, 160) || undefined;
          const blockInstruction = safeStr(item.blockInstruction, 280) || undefined;
          const blockWordBank = normalizeWordBank(item.blockWordBank);
          const blockTableColumns = normalizeStringRow(item.blockTableColumns, 7, 70);
          const blockExampleRow = normalizeStringRow(item.blockExampleRow, 7, 180);
          const answerColumns = normalizeStringRow(item.answerColumns, 7, 160);
          const itemNumberInBlock =
            typeof item.itemNumberInBlock === 'number' && item.itemNumberInBlock > 0
              ? Math.floor(item.itemNumberInBlock)
              : undefined;
          return {
            number: idx + 1,
            type,
            typeLabel: safeStr(item.typeLabel, 60) || getExerciseTypeLabel(type),
            instruction: blockInstruction || safeStr(item.instruction, 280) || 'Bearbeite die Aufgaben:',
            prompt: safeStr(item.prompt, 560),
            options: options && options.length >= 2 ? options : undefined,
            hint: safeStr(item.hint, 180) || undefined,
            answer: safeStr(item.answer, 460) || '—',
            explanation: safeStr(item.explanation, 460) || '',
            ...(blockNumber !== undefined ? { blockNumber } : {}),
            ...(blockPart ? { blockPart } : {}),
            ...(blockLayout ? { blockLayout } : {}),
            ...(blockTitle ? { blockTitle } : {}),
            ...(blockInstruction ? { blockInstruction } : {}),
            ...(blockWordBank ? { blockWordBank } : {}),
            ...(blockTableColumns ? { blockTableColumns } : {}),
            ...(blockExampleRow ? { blockExampleRow } : {}),
            ...(answerColumns ? { answerColumns } : {}),
            ...(itemNumberInBlock !== undefined ? { itemNumberInBlock } : {}),
          };
        })
        .filter((ex) => ex.prompt.length > 0);
      collectedExercises.push(...flat);
    }
  }

  const exercises = collectedExercises;

  const rawFallbackText = safeStr(raw.rawFallbackText, 14_000) || undefined;
  const fallbackNotice = safeStr(raw.fallbackNotice, 360) || undefined;

  return {
    id,
    title,
    topic: fallbackMeta.topic.trim().slice(0, 220),
    categoryLabel: fallbackMeta.categoryLabel.trim().slice(0, 120),
    level: fallbackMeta.level,
    supportLang: fallbackMeta.supportLang,
    includeLesson: fallbackMeta.includeLesson,
    includeExercises: fallbackMeta.includeExercises,
    includeSolutions: fallbackMeta.includeSolutions,
    exerciseCount: exercises.length || fallbackMeta.exerciseCount,
    exerciseTypes: fallbackMeta.exerciseTypes,
    lessonPart,
    exercises,
    ...(rawFallbackText ? { rawFallbackText } : {}),
    ...(fallbackNotice ? { fallbackNotice } : {}),
    createdAt: safeStr(raw.createdAt, 40) || nowIso,
    updatedAt: safeStr(raw.updatedAt, 40) || nowIso,
  };
}

/**
 * Groups lesson exercises into clean Übungsblöcke ("A)", "B)", "C)" / "Übung 1", ...)
 * with ONLY ONE shared instruction per block (never repeating instructions before every sentence).
 */
export function groupDozentenExercisesIntoBlocks(
  exercises: DozentenExerciseItem[]
): DozentenExerciseBlock[] {
  if (!exercises || exercises.length === 0) return [];

  const blocks: DozentenExerciseBlock[] = [];
  const hasExplicitBlocks = exercises.some(
    (ex) => typeof ex.blockNumber === 'number' || Boolean(ex.blockTitle) || Boolean(ex.blockPart)
  );

  if (hasExplicitBlocks) {
    const map = new Map<string, DozentenExerciseBlock>();
    for (const ex of exercises) {
      const bNum = ex.blockNumber ?? 1;
      const key = `${bNum}::${ex.blockTitle || ''}`;
      let block = map.get(key);
      if (!block) {
        const cleanTitle = ex.blockTitle?.trim() || `Übung ${bNum}: ${ex.typeLabel}`;
        block = {
          blockNumber: bNum,
          ...(ex.blockPart ? { partLabel: ex.blockPart } : {}),
          ...(ex.blockLayout ? { layout: ex.blockLayout } : {}),
          blockTitle: cleanTitle,
          instruction: (ex.blockInstruction || ex.instruction || 'Bearbeite die Aufgaben.').trim(),
          typeLabel: ex.typeLabel,
          ...(ex.blockWordBank ? { wordBank: ex.blockWordBank } : {}),
          ...(ex.blockTableColumns ? { tableColumns: ex.blockTableColumns } : {}),
          ...(ex.blockExampleRow ? { exampleRow: ex.blockExampleRow } : {}),
          items: [],
        };
        map.set(key, block);
        blocks.push(block);
      } else {
        if (!block.wordBank && ex.blockWordBank) block.wordBank = ex.blockWordBank;
        if (!block.tableColumns && ex.blockTableColumns) block.tableColumns = ex.blockTableColumns;
        if (!block.exampleRow && ex.blockExampleRow) block.exampleRow = ex.blockExampleRow;
        if (!block.partLabel && ex.blockPart) block.partLabel = ex.blockPart;
        if (!block.layout && ex.blockLayout) block.layout = ex.blockLayout;
      }
      block.items.push({
        ...ex,
        itemNumberInBlock: ex.itemNumberInBlock ?? block.items.length + 1,
      });
    }
    return blocks.map((b, idx) => ({
      ...b,
      blockNumber: idx + 1,
      items: b.items.map((item, iIdx) => ({
        ...item,
        itemNumberInBlock: iIdx + 1,
      })),
    }));
  }

  // Legacy flat exercises: group consecutive items sharing the same normalized instruction & type
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
  for (const ex of exercises) {
    const prev = blocks[blocks.length - 1];
    const exInstr = (ex.blockInstruction || ex.instruction || 'Bearbeite die Aufgaben.').trim();
    if (prev && norm(prev.instruction) === norm(exInstr) && prev.typeLabel === ex.typeLabel) {
      prev.items.push({
        ...ex,
        itemNumberInBlock: prev.items.length + 1,
      });
    } else {
      const nextNum = blocks.length + 1;
      blocks.push({
        blockNumber: nextNum,
        blockTitle: `Übung ${nextNum}: ${ex.typeLabel}`,
        instruction: exInstr,
        typeLabel: ex.typeLabel,
        items: [{ ...ex, itemNumberInBlock: 1 }],
      });
    }
  }

  return blocks;
}

/**
 * Checks a student's live classroom input against the exercise answer (case/whitespace/punctuation tolerant).
 * Supports both single-gap alternative answers ("weil er krank ist / da er krank ist")
 * and multi-gap combined answers ("muss / aufstehen" matching "muss / aufstehen" or "muss aufstehen").
 */
export function evaluateClassroomAnswer(
  studentInput: string,
  expectedAnswer: string,
  gapCount = 1
): boolean {
  const normalize = (v: string) =>
    v
      .trim()
      .toLowerCase()
      .replace(/[.,!?;:„“"']/g, '')
      .replace(/\s+/g, ' ');
  const normalizeCombined = (v: string) =>
    normalize(v.replace(/\s*(?:\/|\||,|;|\.\.\.|…)\s*/g, ' '));

  const userNorm = normalize(studentInput);
  if (!userNorm) return false;

  const expectedNorm = normalize(expectedAnswer);
  if (userNorm === expectedNorm) return true;

  if (normalizeCombined(studentInput) === normalizeCombined(expectedAnswer)) {
    return true;
  }

  // For single-gap exercises, "/" or "oder" denotes alternative acceptable solutions
  if (gapCount <= 1) {
    const variants = expectedAnswer
      .split(/\s*(?:\/|\||oder)\s*/i)
      .map(normalize)
      .filter(Boolean);
    return variants.includes(userNorm);
  }

  return false;
}

/**
 * Generates clean, XSS-safe, A4-optimized print HTML for either:
 * - 'student': Schüler-Arbeitsblatt (with Name/Datum header, Teil 1 + Teil 2, STRICTLY WITHOUT solutions!)
 * - 'solutions': Separates Lösungsblatt für den Lehrer (numbered answers + brief justifications)
 */
export function buildDozentenA4PrintHtml(
  lesson: DozentenStudioLesson,
  mode: 'student' | 'solutions'
): string {
  const supportDir = lesson.supportLang === 'ar' ? 'rtl' : 'ltr';
  const supportLabel =
    lesson.supportLang === 'ar'
      ? 'العربية'
      : lesson.supportLang === 'fr'
        ? 'Français'
        : 'Deutsch';

  const css = `
    @page { size: A4 portrait; margin: 16mm 15mm 16mm 15mm; }
    * { box-sizing: border-box; }
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      font-size: 10.5pt;
      line-height: 1.5;
      margin: 0;
      padding: 0;
    }
    .sheet-header {
      border-bottom: 2px solid #0f1b33;
      padding-bottom: 10px;
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
    }
    .brand {
      font-size: 14pt;
      font-weight: 800;
      color: #0f1b33;
      letter-spacing: -0.02em;
    }
    .brand span { color: #c81e1e; }
    .brand-sub {
      font-size: 8.5pt;
      color: #475569;
      margin-top: 2px;
    }
    .meta-right {
      text-align: right;
      font-size: 9pt;
      color: #334155;
    }
    .level-tag {
      display: inline-block;
      font-weight: 800;
      color: #0f1b33;
      border: 1.5px solid #0f1b33;
      padding: 2px 8px;
      border-radius: 4px;
      margin-bottom: 3px;
    }
    .student-fields {
      display: grid;
      grid-template-columns: 1.6fr 1fr 0.8fr;
      gap: 12px;
      margin-bottom: 14px;
      padding: 8px 10px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      background: #f8fafc;
      font-size: 9.5pt;
    }
    .student-fields .field {
      border-bottom: 1px dotted #64748b;
      padding-bottom: 2px;
    }
    h1.doc-title {
      font-size: 15pt;
      font-weight: 800;
      color: #0f1b33;
      margin: 0 0 4px 0;
    }
    .doc-subtitle {
      font-size: 9.5pt;
      color: #475569;
      margin: 0 0 14px 0;
    }
    h2.section-title {
      font-size: 11.5pt;
      font-weight: 800;
      color: #0f1b33;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 4px;
      margin: 16px 0 10px 0;
      page-break-after: avoid;
      break-after: avoid;
    }
    .block {
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .rule-card {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 8px 10px;
      margin-bottom: 8px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .rule-title { font-weight: 700; color: #0f1b33; margin-bottom: 3px; }
    .formula {
      font-family: 'Courier New', monospace;
      font-weight: 700;
      background: #f1f5f9;
      padding: 4px 8px;
      border-radius: 4px;
      margin-top: 5px;
      display: inline-block;
      font-size: 9.5pt;
    }
    .hl {
      background: #fef08a;
      color: #0f172a;
      padding: 0 3px;
      border-radius: 2px;
      font-weight: 700;
    }
    .support {
      color: #334155;
      font-size: 9.5pt;
      margin-top: 3px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 12px 0;
      font-size: 9.5pt;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 5px 7px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #0f1b33;
      color: #ffffff;
      font-weight: 700;
    }
    tr:nth-child(even) td { background: #f8fafc; }
    .warn-box {
      border: 1px solid #f59e0b;
      background: #fffbeb;
      border-radius: 6px;
      padding: 8px 10px;
      margin: 8px 0;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .warn-title { font-weight: 800; color: #92400e; margin-bottom: 4px; }
    .detail-section {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 9px 11px;
      margin: 10px 0;
      background: #ffffff;
    }
    .detail-heading {
      font-size: 11pt;
      font-weight: 800;
      color: #0f1b33;
      border-bottom: 1.5px solid #e2e8f0;
      padding-bottom: 3px;
      margin-bottom: 6px;
      page-break-after: avoid;
      break-after: avoid;
    }
    .usage-block {
      margin: 6px 0 8px 0;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .usage-title {
      font-weight: 700;
      color: #c81e1e;
      font-size: 9.8pt;
      margin-bottom: 3px;
    }
    .usage-examples {
      margin: 2px 0 0 0;
      padding-left: 16px;
      font-size: 9.5pt;
    }
    .usage-examples li { margin-bottom: 3px; }
    .ctx-note { color: #475569; font-style: italic; font-size: 9pt; }
    .special-box {
      border: 1px solid #94a3b8;
      border-left: 4px solid #0f1b33;
      background: #f8fafc;
      border-radius: 6px;
      padding: 8px 10px;
      margin: 10px 0;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .special-title { font-weight: 800; color: #0f1b33; margin-bottom: 3px; font-size: 10pt; }
    .mistake-row { margin: 4px 0; font-size: 9.5pt; }
    .wrong { color: #b91c1c; text-decoration: line-through; }
    .right { color: #047857; font-weight: 700; }
    .examples-list {
      margin: 6px 0;
      padding-left: 18px;
    }
    .examples-list li {
      margin-bottom: 5px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .exercise-item {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 8px 10px;
      margin-bottom: 8px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .exercise-head {
      display: flex;
      justify-content: space-between;
      font-size: 8.5pt;
      color: #475569;
      margin-bottom: 3px;
    }
    .exercise-num { font-weight: 800; color: #0f1b33; font-size: 10pt; }
    .exercise-prompt { margin: 4px 0; font-size: 10.5pt; }
    .mc-options {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px 12px;
      margin-top: 5px;
      font-size: 9.5pt;
    }
    .write-line {
      border-bottom: 1px solid #94a3b8;
      height: 18px;
      margin-top: 6px;
    }
    .worksheet-banner {
      background: #0f1b33;
      color: #ffffff;
      padding: 6px 10px;
      border-radius: 5px;
      font-size: 10pt;
      font-weight: 800;
      margin: 14px 0 8px 0;
      letter-spacing: 0.01em;
      page-break-after: avoid;
      break-after: avoid;
    }
    .word-bank {
      border: 1.5px solid #0f1b33;
      background: #f8fafc;
      border-radius: 6px;
      padding: 8px 12px;
      margin: 6px 0 10px 0;
      font-size: 10pt;
      font-weight: 700;
      color: #0f1b33;
      line-height: 1.6;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .ws-table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 12px 0;
      font-size: 9pt;
      page-break-inside: auto;
    }
    .ws-table tr {
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .ws-table th {
      background: #0f1b33;
      color: #ffffff;
      font-weight: 700;
      padding: 5px 6px;
    }
    .ws-table td {
      border: 1px solid #cbd5e1;
      padding: 6px 6px;
      vertical-align: middle;
    }
    .ws-table tr.bsp-row td {
      background: #fef9c3 !important;
      font-weight: 700;
      color: #0f1b33;
    }
    .ws-dots {
      color: #64748b;
      letter-spacing: 1px;
      font-family: 'Courier New', monospace;
      font-size: 9pt;
    }
    .solution-item {
      border-bottom: 1px solid #e2e8f0;
      padding: 6px 0;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .solution-answer { font-weight: 800; color: #047857; }
    .solution-reason { font-size: 9pt; color: #475569; margin-top: 2px; }
    .sheet-footer {
      margin-top: 18px;
      padding-top: 6px;
      border-top: 1px solid #cbd5e1;
      font-size: 8.5pt;
      color: #64748b;
      display: flex;
      justify-content: space-between;
    }
  `;

  const headerHtml = `
    <div class="sheet-header">
      <div>
        <div class="brand">GO<span>GERMANY</span> · Deutsch lernen mit Prof. Khalid</div>
        <div class="brand-sub">gogermany.eu · ${
          mode === 'student'
            ? 'Schüler-Arbeitsblatt (Unterrichtsmaterial)'
            : 'Lösungsblatt (Nur für Dozenten)'
        }</div>
      </div>
      <div class="meta-right">
        <div class="level-tag">Niveau ${escapeHtmlStrict(lesson.level)}</div>
        <div>${escapeHtmlStrict(lesson.categoryLabel)}${
          lesson.supportLang !== 'de' ? ` · Hilfe: ${escapeHtmlStrict(supportLabel)}` : ''
        }</div>
      </div>
    </div>
  `;

  const studentFieldsHtml =
    mode === 'student'
      ? `
      <div class="student-fields">
        <div class="field"><strong>Name:</strong></div>
        <div class="field"><strong>Datum:</strong></div>
        <div class="field"><strong>Kurs / Punkte:</strong></div>
      </div>
    `
      : '';

  let bodyHtml = `
    <h1 class="doc-title">${escapeHtmlStrict(lesson.title)}</h1>
    <p class="doc-subtitle">Thema: ${escapeHtmlStrict(lesson.topic)}</p>
  `;

  if (mode === 'student') {
    if (lesson.includeLesson && lesson.lessonPart) {
      const lp = lesson.lessonPart;
      bodyHtml += `<h2 class="section-title">Teil 1: Strukturierte Erklärung &amp; Regeln</h2>`;
      if (lp.introDe) {
        bodyHtml += `<div class="block"><p>${renderHighlightedHtml(lp.introDe)}</p>${
          lp.introSupport
            ? `<p class="support" dir="${supportDir}">${escapeHtmlStrict(lp.introSupport)}</p>`
            : ''
        }</div>`;
      }

      // 1. Satzbau-Tabelle & Formen-/Konjugationstabellen direkt am Anfang (mein-deutschbuch.de Stil)
      for (const table of lp.tables) {
        bodyHtml += `
          <div class="block">
            <div style="font-weight:700;margin-bottom:4px;">${escapeHtmlStrict(table.title)}</div>
            <table>
              <thead><tr>${table.headers.map((h) => `<th>${escapeHtmlStrict(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${table.rows
                  .map(
                    (row) =>
                      `<tr>${row.map((cell) => `<td>${renderHighlightedHtml(cell)}</td>`).join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      // 2. Detaillierte Einzelanalyse (jedes Unterthema / Verb einzeln mit Bedeutungen & >=3 Beispielsätzen)
      if (lp.detailedSections && lp.detailedSections.length > 0) {
        bodyHtml += `<h3 style="font-size:10.8pt;font-weight:800;color:#0f1b33;margin:12px 0 6px 0;page-break-after:avoid;break-after:avoid;">Detaillierte Einzelanalyse &amp; Bedeutungen</h3>`;
        for (const sec of lp.detailedSections) {
          bodyHtml += `<div class="detail-section">`;
          bodyHtml += `<div class="detail-heading">${escapeHtmlStrict(sec.heading)}</div>`;
          if (sec.summaryDe) {
            bodyHtml += `<div style="margin-bottom:5px;font-size:9.5pt;">${renderHighlightedHtml(sec.summaryDe)}</div>`;
          }
          if (sec.summarySupport) {
            bodyHtml += `<div class="support" dir="${supportDir}" style="margin-bottom:6px;">${escapeHtmlStrict(sec.summarySupport)}</div>`;
          }
          for (const usage of sec.usages) {
            bodyHtml += `<div class="usage-block">`;
            bodyHtml += `<div class="usage-title">▸ ${escapeHtmlStrict(usage.meaningTitle)}${
              usage.meaningSupport
                ? ` <span style="font-weight:500;color:#475569;" dir="${supportDir}">(${escapeHtmlStrict(usage.meaningSupport)})</span>`
                : ''
            }</div>`;
            if (usage.examples.length > 0) {
              bodyHtml += `<ul class="usage-examples">`;
              for (const ex of usage.examples) {
                bodyHtml += `<li>${renderHighlightedHtml(ex.sentence)}${
                  ex.contextNote
                    ? ` <span class="ctx-note">(${escapeHtmlStrict(ex.contextNote)})</span>`
                    : ''
                }${
                  ex.translationSupport
                    ? `<div class="support" dir="${supportDir}">${escapeHtmlStrict(ex.translationSupport)}</div>`
                    : ''
                }</li>`;
              }
              bodyHtml += `</ul>`;
            }
            bodyHtml += `</div>`;
          }
          bodyHtml += `</div>`;
        }
      }

      // 3. Sonderfälle & Ausnahmen
      if (lp.specialCases && lp.specialCases.length > 0) {
        bodyHtml += `<h3 style="font-size:10.8pt;font-weight:800;color:#0f1b33;margin:12px 0 6px 0;page-break-after:avoid;break-after:avoid;">Sonderfälle &amp; Ausnahmen</h3>`;
        for (const sc of lp.specialCases) {
          bodyHtml += `
            <div class="special-box">
              <div class="special-title">${escapeHtmlStrict(sc.title)}</div>
              <div>${renderHighlightedHtml(sc.explanationDe)}</div>
              ${
                sc.explanationSupport
                  ? `<div class="support" dir="${supportDir}">${escapeHtmlStrict(sc.explanationSupport)}</div>`
                  : ''
              }
              ${
                sc.examples.length > 0
                  ? `<ul class="usage-examples">${sc.examples
                      .map((ex) => `<li>${renderHighlightedHtml(ex)}</li>`)
                      .join('')}</ul>`
                  : ''
              }
            </div>
          `;
        }
      }

      // 4. Schritt-für-Schritt-Regeln (ergänzend / kompakt)
      if (lp.rules.length > 0) {
        for (const rule of lp.rules) {
          bodyHtml += `
            <div class="rule-card">
              <div class="rule-title">${rule.stepNumber}. ${escapeHtmlStrict(rule.title)}</div>
              <div>${renderHighlightedHtml(rule.explanationDe)}</div>
              ${
                rule.explanationSupport
                  ? `<div class="support" dir="${supportDir}">${escapeHtmlStrict(rule.explanationSupport)}</div>`
                  : ''
              }
              ${rule.formula ? `<div class="formula">${escapeHtmlStrict(rule.formula)}</div>` : ''}
              ${
                rule.signalWords && rule.signalWords.length > 0
                  ? `<div style="margin-top:4px;font-size:9pt;"><strong>Signalwörter / Endungen:</strong> ${rule.signalWords
                      .map((w) => `<mark class="hl">${escapeHtmlStrict(w)}</mark>`)
                      .join(' · ')}</div>`
                  : ''
              }
            </div>
          `;
        }
      }

      if (lp.merksaetze.length > 0 || lp.typicalMistakes.length > 0) {
        bodyHtml += `<div class="warn-box"><div class="warn-title">Achtung · Merksätze &amp; typische Fehler</div>`;
        for (const m of lp.merksaetze) {
          bodyHtml += `<div style="margin:3px 0;">• ${renderHighlightedHtml(m)}</div>`;
        }
        for (const err of lp.typicalMistakes) {
          bodyHtml += `
            <div class="mistake-row">
              ✗ <span class="wrong">${escapeHtmlStrict(err.wrong)}</span>
              &nbsp;→&nbsp;
              ✓ <span class="right">${escapeHtmlStrict(err.correct)}</span>
              ${err.tipDe ? ` — ${escapeHtmlStrict(err.tipDe)}` : ''}
            </div>
          `;
        }
        bodyHtml += `</div>`;
      }

      if (lp.examples.length > 0) {
        bodyHtml += `<div class="block"><div style="font-weight:700;margin-bottom:4px;">Alltagsnahe Beispielsätze</div><ol class="examples-list">`;
        for (const ex of lp.examples) {
          bodyHtml += `<li>
            <div>${renderHighlightedHtml(ex.german)}${
              ex.grammarNote
                ? ` <span style="font-size:8.5pt;color:#475569;">(${escapeHtmlStrict(ex.grammarNote)})</span>`
                : ''
            }</div>
            ${
              ex.translationSupport
                ? `<div class="support" dir="${supportDir}">${escapeHtmlStrict(ex.translationSupport)}</div>`
                : ''
            }
          </li>`;
        }
        bodyHtml += `</ol></div>`;
      }
    }

    const blocks = groupDozentenExercisesIntoBlocks(lesson.exercises);
    if (lesson.includeExercises && blocks.length > 0) {
      const wsHeader = formatWorksheetHeader(lesson.level, lesson.topic, 1);
      bodyHtml += `<div class="worksheet-banner">${escapeHtmlStrict(wsHeader)}</div>`;
      for (const block of blocks) {
        bodyHtml += `
          <div style="margin:12px 0 6px 0;padding:7px 10px;background:#f1f5f9;border-left:4px solid #0f1b33;border-radius:4px;page-break-after:avoid;break-after:avoid;">
            <div style="font-size:10.5pt;font-weight:800;color:#0f1b33;">${escapeHtmlStrict(block.blockTitle)}</div>
            <div style="font-size:9.5pt;font-weight:600;color:#334155;margin-top:2px;">${escapeHtmlStrict(block.instruction)}</div>
          </div>
        `;

        if (block.wordBank && block.wordBank.length > 0) {
          bodyHtml += `<div class="word-bank">${block.wordBank.map((w) => escapeHtmlStrict(w)).join(', ')}</div>`;
        }

        if (block.tableColumns && block.tableColumns.length >= 2) {
          const answerColCount = block.tableColumns.length - 1;
          bodyHtml += `
            <table class="ws-table">
              <thead>
                <tr>
                  <th style="width:36px;">Nr.</th>
                  ${block.tableColumns.map((col) => `<th>${escapeHtmlStrict(col)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${
                  block.exampleRow && block.exampleRow.length > 0
                    ? `<tr class="bsp-row">
                        <td>Bsp.</td>
                        ${block.tableColumns
                          .map((_, cIdx) => `<td>${renderHighlightedHtml(block.exampleRow?.[cIdx] ?? '')}</td>`)
                          .join('')}
                      </tr>`
                    : ''
                }
                ${block.items
                  .map((ex) => {
                    const numStr = `${formatExerciseNumber(ex.number)}.`;
                    return `<tr>
                      <td><strong>${numStr}</strong></td>
                      <td>${renderHighlightedHtml(ex.prompt)}</td>
                      ${Array.from({ length: answerColCount })
                        .map(() => `<td class="ws-dots">................</td>`)
                        .join('')}
                    </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          `;
        } else {
          for (const ex of block.items) {
            const numStr = `${formatExerciseNumber(ex.number)}.`;
            const needsWriteLines =
              !ex.options &&
              (ex.type === 'satzbau' ||
                ex.type === 'fehlerkorrektur' ||
                ex.type === 'umformung' ||
                ex.type === 'schreib-sprech');
            bodyHtml += `
              <div class="exercise-item">
                <div class="exercise-prompt">
                  <strong style="color:#0f1b33;margin-right:6px;">${numStr}</strong>${renderHighlightedHtml(ex.prompt)}
                </div>
                ${
                  ex.hint
                    ? `<div style="font-size:8.5pt;color:#475569;margin-left:24px;">Hinweis: ${escapeHtmlStrict(ex.hint)}</div>`
                    : ''
                }
                ${
                  ex.options && ex.options.length > 0
                    ? `<div class="mc-options" style="margin-left:24px;">${ex.options
                        .map(
                          (opt, idx) =>
                            `<div>☐ ${String.fromCharCode(65 + idx)}) ${escapeHtmlStrict(opt)}</div>`
                        )
                        .join('')}</div>`
                    : ''
                }
                ${
                  needsWriteLines
                    ? `<div class="write-line" style="margin-left:24px;"></div>${ex.type === 'schreib-sprech' ? '<div class="write-line" style="margin-left:24px;"></div>' : ''}`
                    : ''
                }
              </div>
            `;
          }
        }
      }
    }
    if (
      lesson.rawFallbackText &&
      (!lesson.lessonPart ||
        (lesson.lessonPart.rules.length === 0 &&
          lesson.lessonPart.tables.length === 0 &&
          !(lesson.lessonPart.detailedSections && lesson.lessonPart.detailedSections.length > 0))) &&
      lesson.exercises.length === 0
    ) {
      bodyHtml += `
        <h2 class="section-title">Generierter Unterrichtstext</h2>
        <div style="white-space:pre-wrap;line-height:1.6;font-size:10pt;border:1px solid #cbd5e1;border-radius:6px;padding:10px 12px;background:#ffffff;">${escapeHtmlStrict(lesson.rawFallbackText)}</div>
      `;
    }
  } else {
    const blocks = groupDozentenExercisesIntoBlocks(lesson.exercises);
    const totalPadded = formatExerciseNumber(lesson.exercises.length || 1);
    const wsHeader = formatWorksheetHeader(lesson.level, lesson.topic, 1);
    bodyHtml += `<hr style="border:0;border-top:2px solid #0f1b33;margin:6px 0 10px 0;" />`;
    bodyHtml += `<div class="worksheet-banner">${escapeHtmlStrict(wsHeader)} · Lösungsschlüssel</div>`;
    bodyHtml += `<h2 class="section-title">Lösungsschlüssel (01. – ${totalPadded}.)</h2>`;
    if (blocks.length === 0) {
      bodyHtml += `<p>Für diese Lektion wurden keine Übungsaufgaben erzeugt.</p>`;
    } else {
      for (const block of blocks) {
        bodyHtml += `
          <div style="margin:10px 0 4px 0;padding:4px 8px;background:#f8fafc;border-left:3px solid #c81e1e;font-size:10pt;font-weight:800;color:#0f1b33;page-break-after:avoid;break-after:avoid;">
            ${escapeHtmlStrict(block.blockTitle)}
          </div>
        `;
        for (const ex of block.items) {
          const numStr = `${formatExerciseNumber(ex.number)}.`;
          bodyHtml += `
            <div class="solution-item">
              <div>
                <strong>${numStr}</strong>
                <span class="solution-answer"> ${escapeHtmlStrict(ex.answer)}</span>
              </div>
              ${
                ex.explanation
                  ? `<div class="solution-reason">${escapeHtmlStrict(ex.explanation)}</div>`
                  : ''
              }
            </div>
          `;
        }
      }
    }
  }

  const footerHtml = `
    <div class="sheet-footer">
      <span>© GoGermany (gogermany.eu) · Prof. Khalid</span>
      <span>${mode === 'student' ? 'Schüler-Arbeitsblatt · A4' : 'Dozenten-Lösungsblatt · A4'}</span>
    </div>
  `;

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtmlStrict(lesson.title)} — ${
    mode === 'student' ? 'Arbeitsblatt' : 'Lösungsblatt'
  }</title>
  <style>${css}</style>
</head>
<body>
  ${headerHtml}
  ${studentFieldsHtml}
  ${bodyHtml}
  ${footerHtml}
</body>
</html>`;
}
