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
  DozentenPrintMode,
  DozentenSheetCount,
  DozentenSpecialCase,
  DozentenStudioLesson,
  DozentenSupportLang,
  DozentenTopicGroup,
  DozentenWorksheetQuestion,
  DozentenWorksheetSheet,
} from '../types/dozentenStudio';
import {
  DOZENTEN_EXERCISE_COUNTS,
  DOZENTEN_EXERCISE_TYPE_META,
  DOZENTEN_LEVELS,
} from '../data/dozentenStudioCatalog';
import { stripLeadingTaskNumbers } from './worksheetGrammarValidator';

const VALID_LEVELS = new Set<string>(DOZENTEN_LEVELS);
const VALID_COUNTS = new Set<number>([10, 15, 20, 25, 30, 36, 45, 50, 60, 65, 75, 100, ...DOZENTEN_EXERCISE_COUNTS]);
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
  return VALID_COUNTS.has(n) ? (n as DozentenExerciseCount) : 25;
}

export function normalizeDozentenSheetCount(
  raw: unknown,
  exerciseCountFallback?: unknown
): DozentenSheetCount {
  const n = Math.floor(Number(raw));
  if (n === 1 || n === 2 || n === 3 || n === 4) {
    return n;
  }
  const ex = Math.floor(Number(exerciseCountFallback));
  if (Number.isFinite(ex) && ex > 0) {
    if (ex <= 25) return 1;
    if (ex <= 50) return 2;
    if (ex <= 75) return 3;
    return 4;
  }
  return 2;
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

/**
 * Normalizes any fill-in underscore run (4+ underscores) to exactly 14 underscores (`______________`).
 */
export function normalizeGapUnderscores(text: string): string {
  return String(text ?? '').replace(/_{4,}/g, '______________');
}

/**
 * Splits a sentence on fill-in underscore gaps (`_{4,}`) so UI and A4 print templates can render
 * crisp writing lines between segments.
 */
export function splitBlankSegments(text: string): string[] {
  return String(text ?? '').split(/_{4,}/g);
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

function renderBlankLineHtml(text: string): string {
  const segments = splitBlankSegments(text);
  if (segments.length <= 1) {
    return renderHighlightedHtml(text);
  }
  return segments
    .map((seg, idx) => {
      const escapedSeg = renderHighlightedHtml(seg);
      return idx < segments.length - 1
        ? `${escapedSeg}<span class="blank-line" aria-hidden="true"></span>`
        : escapedSeg;
    })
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
      .slice(0, 24)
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

  const topSubtopic = safeStr(raw.subtopic, 140) || undefined;
  const collectedSheets: DozentenWorksheetSheet[] = [];
  const collectedExercises: DozentenExerciseItem[] = [];

  if (fallbackMeta.includeExercises) {
    // Priority 1: Official GoGermany A4 Sheets format (`raw.sheets`)
    const rawSheets = Array.isArray(raw.sheets) ? raw.sheets : [];
    if (rawSheets.length > 0) {
      let globalNumber = 1;
      const maxSheets = Math.min(rawSheets.length, 4);
      for (let sIdx = 0; sIdx < maxSheets && collectedExercises.length < 100; sIdx += 1) {
        const sObj = rawSheets[sIdx];
        if (!sObj || typeof sObj !== 'object') continue;
        const sheetRec = sObj as Record<string, unknown>;
        const rawQuestions = Array.isArray(sheetRec.questions)
          ? sheetRec.questions
          : Array.isArray(sheetRec.items)
            ? sheetRec.items
            : [];
        if (rawQuestions.length === 0) continue;

        const sheetNumber = sIdx + 1;
        const sheetSubtopic =
          safeStr(sheetRec.subtopic, 120) ||
          (sIdx === 0 ? topSubtopic : undefined) ||
          `Übungsblatt ${sheetNumber}`;
        const sheetTitle =
          safeStr(sheetRec.title, 180) ||
          `Übung ${sheetNumber}: ${fallbackMeta.topic} (${sheetSubtopic})`;
        const sheetInstruction =
          safeStr(sheetRec.instruction, 280) ||
          'Ergänzen Sie die passenden Formen in den Lücken.';
        const sheetWordBank = normalizeWordBank(sheetRec.wordBank) ?? [];
        const startNum = globalNumber;

        const sanitizedQuestions: DozentenWorksheetQuestion[] = [];
        let itemInSheet = 1;
        for (const rawQ of rawQuestions) {
          if (collectedExercises.length >= 100 || sanitizedQuestions.length >= 25) break;
          if (!rawQ || typeof rawQ !== 'object') continue;
          const qObj = rawQ as Record<string, unknown>;
          const rawText = stripLeadingTaskNumbers(safeStr(qObj.text ?? qObj.prompt, 560));
          if (!rawText) continue;
          const normalizedText = normalizeGapUnderscores(rawText);
          const answerText = stripLeadingTaskNumbers(safeStr(qObj.answer, 460)) || '—';
          const explanationText = safeStr(qObj.explanation, 460) || '';
          const numStr = formatExerciseNumber(globalNumber);

          sanitizedQuestions.push({
            num: numStr,
            text: normalizedText,
            answer: answerText,
            ...(explanationText ? { explanation: explanationText } : {}),
          });

          const partMap: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
          collectedExercises.push({
            number: globalNumber,
            type: 'lueckentext',
            typeLabel: getExerciseTypeLabel('lueckentext'),
            instruction: sheetInstruction,
            prompt: normalizedText,
            answer: answerText,
            explanation: explanationText,
            blockNumber: sheetNumber,
            blockPart: partMap[sIdx % 4],
            blockLayout:
              sheetWordBank.length > 0
                ? 'wordbank'
                : countFillGaps(normalizedText) >= 2
                  ? 'lueckentext-double-gap'
                  : 'lueckentext-context',
            blockTitle: sheetTitle,
            blockInstruction: sheetInstruction,
            ...(itemInSheet === 1 && sheetWordBank.length > 0 ? { blockWordBank: sheetWordBank } : {}),
            itemNumberInBlock: itemInSheet,
          });

          globalNumber += 1;
          itemInSheet += 1;
        }

        if (sanitizedQuestions.length > 0) {
          const endNum = globalNumber - 1;
          const computedRange = `Aufgaben ${formatExerciseNumber(startNum)} – ${formatExerciseNumber(endNum)}`;
          collectedSheets.push({
            sheetNumber,
            totalSheets: 0, // filled right after loop
            subtopic: sheetSubtopic,
            title: sheetTitle,
            rangeLabel: safeStr(sheetRec.rangeLabel, 60) || computedRange,
            instruction: sheetInstruction,
            wordBank: sheetWordBank,
            questions: sanitizedQuestions,
          });
        }
      }

      const finalTotalSheets = collectedSheets.length;
      for (const sh of collectedSheets) {
        sh.totalSheets = finalTotalSheets;
      }
    }

    // Priority 2: Legacy/grouped `exerciseBlocks`
    const rawBlocks = Array.isArray(raw.exerciseBlocks) ? raw.exerciseBlocks : [];
    if (collectedExercises.length === 0 && rawBlocks.length > 0) {
      let globalNumber = 1;
      for (let bIdx = 0; bIdx < rawBlocks.length && collectedExercises.length < 100; bIdx += 1) {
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
          if (collectedExercises.length >= 100) break;
          if (!rawItem || typeof rawItem !== 'object') continue;
          const item = rawItem as Record<string, unknown>;
          const prompt = stripLeadingTaskNumbers(safeStr(item.prompt, 560));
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

    // Priority 3: Legacy flat `exercises`
    if (collectedExercises.length === 0 && Array.isArray(raw.exercises)) {
      const flat = raw.exercises
        .slice(0, 100)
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
            prompt: stripLeadingTaskNumbers(safeStr(item.prompt, 560)),
            options: options && options.length >= 2 ? options : undefined,
            hint: safeStr(item.hint, 180) || undefined,
            answer: stripLeadingTaskNumbers(safeStr(item.answer, 460)) || '—',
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
  const reviewStatus: 'draft' | 'approved' =
    raw.reviewStatus === 'approved' ? 'approved' : 'draft';

  return {
    id,
    title,
    topic: fallbackMeta.topic.trim().slice(0, 220),
    ...(topSubtopic ? { subtopic: topSubtopic } : {}),
    categoryLabel: fallbackMeta.categoryLabel.trim().slice(0, 120),
    level: fallbackMeta.level,
    reviewStatus,
    supportLang: fallbackMeta.supportLang,
    includeLesson: fallbackMeta.includeLesson,
    includeExercises: fallbackMeta.includeExercises,
    includeSolutions: fallbackMeta.includeSolutions,
    exerciseCount: exercises.length || fallbackMeta.exerciseCount,
    exerciseTypes: fallbackMeta.exerciseTypes,
    lessonPart,
    ...(collectedSheets.length > 0 ? { sheets: collectedSheets } : {}),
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
 * Resolves a lesson's exercises into official GoGermany A4 worksheet sheets (1 to 4 sheets, up to 25 tasks each).
 * - If `lesson.sheets` is already populated, normalizes sheet numbers, totals, and rangeLabels.
 * - Otherwise converts legacy `exercises` / `exerciseBlocks` into clean sheets so every lesson renders
 *   in the official GoGermany A4 layout.
 */
export function resolveDozentenWorksheetSheets(
  lesson: DozentenStudioLesson
): DozentenWorksheetSheet[] {
  if (!lesson.includeExercises) return [];

  if (Array.isArray(lesson.sheets) && lesson.sheets.length > 0) {
    const total = lesson.sheets.length;
    return lesson.sheets.map((sheet, idx) => {
      const firstNum = sheet.questions[0]?.num || formatExerciseNumber(idx * 25 + 1);
      const lastNum =
        sheet.questions[sheet.questions.length - 1]?.num ||
        formatExerciseNumber(idx * 25 + sheet.questions.length);
      return {
        ...sheet,
        sheetNumber: idx + 1,
        totalSheets: total,
        subtopic: sheet.subtopic || lesson.subtopic || `Blatt ${idx + 1}`,
        rangeLabel: sheet.rangeLabel || `Aufgaben ${firstNum} – ${lastNum}`,
        wordBank: Array.isArray(sheet.wordBank) ? sheet.wordBank : [],
      };
    });
  }

  if (!lesson.exercises || lesson.exercises.length === 0) return [];

  // Derive sheets from exercise blocks (or chunks of 25 if ungrouped)
  const blocks = groupDozentenExercisesIntoBlocks(lesson.exercises);
  const derived: DozentenWorksheetSheet[] = [];

  for (const block of blocks) {
    for (let offset = 0; offset < block.items.length; offset += 25) {
      const slice = block.items.slice(offset, offset + 25);
      if (slice.length === 0) continue;
      const startNum = slice[0].number;
      const endNum = slice[slice.length - 1].number;
      const sheetNumber = derived.length + 1;
      derived.push({
        sheetNumber,
        totalSheets: 0,
        subtopic:
          block.partLabel === 'A'
            ? 'Grundlagen'
            : block.partLabel === 'B'
              ? 'Satzklammer (2 Lücken)'
              : block.partLabel === 'C'
                ? 'Vertiefung'
                : block.partLabel === 'D'
                  ? 'Kontext & Anwendung'
                  : lesson.subtopic || `Übung ${sheetNumber}`,
        title: block.blockTitle,
        rangeLabel: `Aufgaben ${formatExerciseNumber(startNum)} – ${formatExerciseNumber(endNum)}`,
        instruction: block.instruction,
        wordBank: offset === 0 && block.wordBank ? block.wordBank : [],
        questions: slice.map((ex) => ({
          num: formatExerciseNumber(ex.number),
          text: normalizeGapUnderscores(ex.prompt),
          answer: ex.answer,
          ...(ex.explanation ? { explanation: ex.explanation } : {}),
        })),
      });
    }
  }

  const totalSheets = derived.length;
  return derived.map((s, idx) => ({
    ...s,
    sheetNumber: idx + 1,
    totalSheets,
  }));
}

const GERMAN_FLAG_SVG = `<svg class="gg-flag" viewBox="0 0 36 24" width="28" height="19" aria-hidden="true"><rect width="36" height="8" y="0" fill="#111827"/><rect width="36" height="8" y="8" fill="#DC2626"/><rect width="36" height="8" y="16" fill="#FACC15"/></svg>`;

/**
 * Generates clean, XSS-safe, official GoGermany A4 print HTML for:
 * - 'complete': Komplettes Paket (Teil 1 Lektion + alle Übungsblätter 1–4 + Lösungsblatt)
 * - 'student': Schüler-Material (Teil 1 Lektion + alle Übungsblätter 1–4, STRICTLY WITHOUT Lösungsblatt!)
 * - 'worksheets': Nur Übungsblätter (Blatt 1–4, OHNE Teil 1 Lektion und OHNE Lösungsblatt!)
 * - 'solutions': Nur Lösungsblatt (Kompakter Lösungsschlüssel 01–100 für Dozenten)
 */
export function buildDozentenA4PrintHtml(
  lesson: DozentenStudioLesson,
  mode: DozentenPrintMode
): string {
  const supportDir = lesson.supportLang === 'ar' ? 'rtl' : 'ltr';
  const sheets = resolveDozentenWorksheetSheets(lesson);
  const blocks = groupDozentenExercisesIntoBlocks(lesson.exercises);
  const hasLegacyTables =
    !(lesson.sheets && lesson.sheets.length > 0) &&
    blocks.some((b) => Boolean(b.tableColumns && b.tableColumns.length >= 2));

  const css = `
    @page { size: A4 portrait; margin: 10mm 12mm 10mm 12mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: 'Plus Jakarta Sans', 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
    }

    /* Official GoGermany A4 Worksheet Page */
    .gg-a4-sheet {
      width: 100%;
      min-height: 274mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #ffffff;
      page-break-after: always;
      break-after: page;
    }
    .gg-a4-sheet.last-page {
      page-break-after: auto;
      break-after: auto;
    }
    .gg-lesson-page {
      width: 100%;
      background: #ffffff;
      font-size: 9.8pt;
      line-height: 1.46;
      page-break-after: always;
      break-after: page;
    }
    .gg-lesson-page.last-page {
      page-break-after: auto;
      break-after: auto;
    }
    .gg-solutions-page {
      width: 100%;
      background: #ffffff;
      font-size: 9.4pt;
      line-height: 1.38;
    }
    .gg-solutions-page.with-break-before {
      page-break-before: always;
      break-before: page;
    }

    /* Header (Kopfzeile) */
    .gg-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 6px;
      margin-bottom: 8px;
    }
    .gg-brand-wrap {
      display: flex;
      align-items: center;
      gap: 9px;
    }
    .gg-flag {
      display: block;
      border-radius: 2px;
      border: 0.5px solid #cbd5e1;
      flex-shrink: 0;
    }
    .gg-brand-title {
      font-size: 13.5pt;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.02em;
      line-height: 1.1;
    }
    .gg-brand-sub {
      font-size: 8pt;
      color: #475569;
      margin-top: 2px;
    }
    .gg-meta-right {
      text-align: right;
      font-size: 8.6pt;
      color: #1e293b;
      line-height: 1.35;
    }
    .gg-meta-right strong {
      color: #0f172a;
      font-weight: 800;
    }

    /* Übungs-Banner */
    .gg-banner {
      background: #f1f5f9;
      border-left: 4px solid #dc2626;
      padding: 6px 11px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 9.6pt;
      color: #0f172a;
      margin-bottom: 8px;
    }
    .gg-banner-range {
      white-space: nowrap;
      font-size: 8.8pt;
      color: #334155;
      font-variant-numeric: tabular-nums;
    }

    /* Schüler-Zeile */
    .gg-student-row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 14px;
      margin-bottom: 7px;
      font-size: 8.6pt;
      color: #334155;
    }
    .gg-student-field {
      border-bottom: 1px solid #64748b;
      padding-bottom: 2px;
      font-weight: 600;
    }

    /* Arbeitsanweisung */
    .gg-instruction {
      font-style: italic;
      color: #334155;
      font-size: 8.9pt;
      margin: 0 0 7px 0;
    }

    /* Wortkasten */
    .gg-wordbank {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 5px 10px;
      margin-bottom: 8px;
      font-size: 8.6pt;
      font-weight: 600;
      color: #0f172a;
      line-height: 1.4;
    }

    /* 25 Aufgaben calibrated to fit cleanly onto ONE A4 page */
    .gg-questions {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 3.5px;
    }
    .gg-question-row {
      display: flex;
      align-items: baseline;
      gap: 7px;
      font-size: 9.1pt;
      line-height: 1.35;
      color: #0f172a;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .gg-q-num {
      font-weight: 800;
      color: #0f1b33;
      min-width: 22px;
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }
    .gg-q-text {
      flex: 1;
    }
    .blank-line {
      display: inline-block;
      min-width: 112px;
      border-bottom: 1px solid #1e293b;
      margin: 0 3px;
      height: 0.95em;
      vertical-align: baseline;
    }

    /* Footer (Fußzeile) */
    .gg-footer {
      border-top: 1px solid #cbd5e1;
      padding-top: 5px;
      margin-top: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 7.8pt;
      color: #64748b;
    }

    /* Compact Lösungsblatt */
    .gg-sol-sheet-block {
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .gg-sol-sheet-head {
      background: #f1f5f9;
      border-left: 4px solid #dc2626;
      padding: 5px 10px;
      display: flex;
      justify-content: space-between;
      font-weight: 700;
      font-size: 9.2pt;
      color: #0f172a;
      margin-bottom: 6px;
    }
    .gg-sol-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 4px 10px;
      font-size: 8.6pt;
    }
    .gg-sol-grid.wide-answers {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .gg-sol-cell {
      border-bottom: 1px solid #e2e8f0;
      padding: 2.5px 2px;
      display: flex;
      gap: 4px;
      align-items: baseline;
    }
    .gg-sol-num {
      font-weight: 800;
      color: #0f1b33;
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }
    .gg-sol-ans {
      font-weight: 700;
      color: #047857;
    }
    .gg-sol-exp {
      font-size: 7.8pt;
      color: #475569;
      margin-left: 4px;
    }

    /* Teil 1 Grammatik-Lektion Styles */
    h1.doc-title { font-size: 14pt; font-weight: 800; color: #0f1b33; margin: 0 0 3px 0; }
    .doc-subtitle { font-size: 9pt; color: #475569; margin: 0 0 10px 0; }
    h2.section-title { font-size: 11pt; font-weight: 800; color: #0f1b33; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin: 12px 0 8px 0; page-break-after: avoid; break-after: avoid; }
    .block { margin-bottom: 8px; page-break-inside: avoid; break-inside: avoid; }
    .rule-card { border: 1px solid #e2e8f0; border-radius: 5px; padding: 7px 9px; margin-bottom: 7px; page-break-inside: avoid; break-inside: avoid; }
    .rule-title { font-weight: 700; color: #0f1b33; margin-bottom: 2px; }
    .formula { font-family: 'Courier New', monospace; font-weight: 700; background: #f1f5f9; padding: 3px 7px; border-radius: 4px; margin-top: 4px; display: inline-block; font-size: 9pt; }
    .hl { background: #fef08a; color: #0f172a; padding: 0 2px; border-radius: 2px; font-weight: 700; }
    .support { color: #334155; font-size: 9pt; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; margin: 6px 0 10px 0; font-size: 9pt; page-break-inside: avoid; break-inside: avoid; }
    th, td { border: 1px solid #cbd5e1; padding: 4px 6px; text-align: left; vertical-align: top; }
    th { background: #0f1b33; color: #ffffff; font-weight: 700; }
    tr:nth-child(even) td { background: #f8fafc; }
    .warn-box { border: 1px solid #f59e0b; background: #fffbeb; border-radius: 5px; padding: 7px 9px; margin: 7px 0; page-break-inside: avoid; break-inside: avoid; }
    .warn-title { font-weight: 800; color: #92400e; margin-bottom: 3px; }
    .detail-section { border: 1px solid #cbd5e1; border-radius: 5px; padding: 8px 10px; margin: 8px 0; background: #ffffff; }
    .detail-heading { font-size: 10.2pt; font-weight: 800; color: #0f1b33; border-bottom: 1px solid #e2e8f0; padding-bottom: 2px; margin-bottom: 5px; page-break-after: avoid; break-after: avoid; }
    .usage-block { margin: 5px 0 7px 0; page-break-inside: avoid; break-inside: avoid; }
    .usage-title { font-weight: 700; color: #c81e1e; font-size: 9.4pt; margin-bottom: 2px; }
    .usage-examples { margin: 2px 0 0 0; padding-left: 15px; font-size: 9pt; }
    .usage-examples li { margin-bottom: 2px; }
    .ctx-note { color: #475569; font-style: italic; font-size: 8.6pt; }
    .special-box { border: 1px solid #94a3b8; border-left: 4px solid #0f1b33; background: #f8fafc; border-radius: 5px; padding: 7px 9px; margin: 8px 0; page-break-inside: avoid; break-inside: avoid; }
    .special-title { font-weight: 800; color: #0f1b33; margin-bottom: 2px; font-size: 9.5pt; }
    .mistake-row { margin: 3px 0; font-size: 9pt; }
    .wrong { color: #b91c1c; text-decoration: line-through; }
    .right { color: #047857; font-weight: 700; }
    .examples-list { margin: 5px 0; padding-left: 17px; }
    .examples-list li { margin-bottom: 4px; page-break-inside: avoid; break-inside: avoid; }
    .ws-table { width: 100%; border-collapse: collapse; margin: 6px 0 10px 0; font-size: 8.8pt; page-break-inside: auto; }
    .ws-table tr { page-break-inside: avoid; break-inside: avoid; }
    .ws-table tr.bsp-row td { background: #fef9c3 !important; font-weight: 700; color: #0f1b33; }
    .ws-dots { color: #64748b; letter-spacing: 1px; font-family: 'Courier New', monospace; font-size: 8.6pt; }
  `;

  const renderHeader = (rightLine1: string, rightLine2: string) => `
    <header class="gg-header">
      <div class="gg-brand-wrap">
        ${GERMAN_FLAG_SVG}
        <div>
          <div class="gg-brand-title">GoGermany</div>
          <div class="gg-brand-sub">Dozent-Studio · Deutsch als Fremdsprache (gogermany.club)</div>
        </div>
      </div>
      <div class="gg-meta-right">
        <div>${rightLine1}</div>
        <div>${rightLine2}</div>
      </div>
    </header>
  `;

  let pagesHtml = '';
  const includeLessonPages = mode === 'student' || mode === 'complete';
  const includeWorksheetPages =
    mode === 'student' || mode === 'complete' || mode === 'worksheets';
  const includeSolutionPage = mode === 'solutions' || mode === 'complete';

  // 1. Optional Teil 1 (Grammatik-Lektion)
  if (includeLessonPages && lesson.includeLesson && lesson.lessonPart) {
    const lp = lesson.lessonPart;
    const isLast = !lesson.includeExercises && !includeSolutionPage;
    let lessonBody = '';
    lessonBody += renderHeader(
      `<strong>Niveau:</strong> ${escapeHtmlStrict(lesson.level)}`,
      `<strong>Grammatik-Lektion:</strong> ${escapeHtmlStrict(lesson.topic)}`
    );
    lessonBody += `<h1 class="doc-title">${escapeHtmlStrict(lesson.title)}</h1>`;
    lessonBody += `<p class="doc-subtitle">Thema: ${escapeHtmlStrict(lesson.topic)}</p>`;
    lessonBody += `<h2 class="section-title">Teil 1: Strukturierte Erklärung &amp; Regeln</h2>`;

    if (lp.introDe) {
      lessonBody += `<div class="block"><p>${renderHighlightedHtml(lp.introDe)}</p>${
        lp.introSupport
          ? `<p class="support" dir="${supportDir}">${escapeHtmlStrict(lp.introSupport)}</p>`
          : ''
      }</div>`;
    }

    for (const table of lp.tables) {
      lessonBody += `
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

    if (lp.detailedSections && lp.detailedSections.length > 0) {
      lessonBody += `<h3 style="font-size:10.4pt;font-weight:800;color:#0f1b33;margin:10px 0 5px 0;page-break-after:avoid;break-after:avoid;">Detaillierte Einzelanalyse &amp; Bedeutungen</h3>`;
      for (const sec of lp.detailedSections) {
        lessonBody += `<div class="detail-section">`;
        lessonBody += `<div class="detail-heading">${escapeHtmlStrict(sec.heading)}</div>`;
        if (sec.summaryDe) {
          lessonBody += `<div style="margin-bottom:4px;font-size:9.2pt;">${renderHighlightedHtml(sec.summaryDe)}</div>`;
        }
        if (sec.summarySupport) {
          lessonBody += `<div class="support" dir="${supportDir}" style="margin-bottom:5px;">${escapeHtmlStrict(sec.summarySupport)}</div>`;
        }
        for (const usage of sec.usages) {
          lessonBody += `<div class="usage-block">`;
          lessonBody += `<div class="usage-title">▸ ${escapeHtmlStrict(usage.meaningTitle)}${
            usage.meaningSupport
              ? ` <span style="font-weight:500;color:#475569;" dir="${supportDir}">(${escapeHtmlStrict(usage.meaningSupport)})</span>`
              : ''
          }</div>`;
          if (usage.examples.length > 0) {
            lessonBody += `<ul class="usage-examples">`;
            for (const ex of usage.examples) {
              lessonBody += `<li>${renderHighlightedHtml(ex.sentence)}${
                ex.contextNote
                  ? ` <span class="ctx-note">(${escapeHtmlStrict(ex.contextNote)})</span>`
                  : ''
              }${
                ex.translationSupport
                  ? `<div class="support" dir="${supportDir}">${escapeHtmlStrict(ex.translationSupport)}</div>`
                  : ''
              }</li>`;
            }
            lessonBody += `</ul>`;
          }
          lessonBody += `</div>`;
        }
        lessonBody += `</div>`;
      }
    }

    if (lp.specialCases && lp.specialCases.length > 0) {
      lessonBody += `<h3 style="font-size:10.4pt;font-weight:800;color:#0f1b33;margin:10px 0 5px 0;page-break-after:avoid;break-after:avoid;">Sonderfälle &amp; Ausnahmen</h3>`;
      for (const sc of lp.specialCases) {
        lessonBody += `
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

    if (lp.rules.length > 0) {
      for (const rule of lp.rules) {
        lessonBody += `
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
                ? `<div style="margin-top:4px;font-size:8.8pt;"><strong>Signalwörter / Endungen:</strong> ${rule.signalWords
                    .map((w) => `<mark class="hl">${escapeHtmlStrict(w)}</mark>`)
                    .join(' · ')}</div>`
                : ''
            }
          </div>
        `;
      }
    }

    if (lp.merksaetze.length > 0 || lp.typicalMistakes.length > 0) {
      lessonBody += `<div class="warn-box"><div class="warn-title">Achtung · Merksätze &amp; typische Fehler</div>`;
      for (const m of lp.merksaetze) {
        lessonBody += `<div style="margin:2px 0;">• ${renderHighlightedHtml(m)}</div>`;
      }
      for (const err of lp.typicalMistakes) {
        lessonBody += `
          <div class="mistake-row">
            ✗ <span class="wrong">${escapeHtmlStrict(err.wrong)}</span>
            &nbsp;→&nbsp;
            ✓ <span class="right">${escapeHtmlStrict(err.correct)}</span>
            ${err.tipDe ? ` — ${escapeHtmlStrict(err.tipDe)}` : ''}
          </div>
        `;
      }
      lessonBody += `</div>`;
    }

    if (lp.examples.length > 0) {
      lessonBody += `<div class="block"><div style="font-weight:700;margin-bottom:3px;">Alltagsnahe Beispielsätze</div><ol class="examples-list">`;
      for (const ex of lp.examples) {
        lessonBody += `<li>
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
      lessonBody += `</ol></div>`;
    }

    lessonBody += `
      <footer class="gg-footer">
        <span>GoGermany · Dozent-Studio (gogermany.club) – ${escapeHtmlStrict(lesson.topic)} ${escapeHtmlStrict(lesson.level)}</span>
        <span>Grammatik-Lektion</span>
      </footer>
    `;

    pagesHtml += `<section class="gg-lesson-page${isLast ? ' last-page' : ''}">${lessonBody}</section>`;
  }

  // 2. Official GoGermany A4 Exercise Sheets (each sheet = 1 dedicated A4 page)
  if (includeWorksheetPages && lesson.includeExercises) {
    if (hasLegacyTables) {
      // Legacy saved table-based worksheets preserved cleanly inside official GoGermany A4 frame
      const isLast = !includeSolutionPage;
      let legacyHtml = renderHeader(
        `<strong>Niveau:</strong> ${escapeHtmlStrict(lesson.level)}`,
        `<strong>${escapeHtmlStrict(formatWorksheetHeader(lesson.level, lesson.topic, 1))}</strong>`
      );
      legacyHtml += `
        <div class="gg-student-row">
          <div class="gg-student-field">Name:</div>
          <div class="gg-student-field">Kurs / Gruppe:</div>
          <div class="gg-student-field">Datum:</div>
        </div>
      `;
      for (const block of blocks) {
        legacyHtml += `
          <div class="gg-banner">
            <span>${escapeHtmlStrict(block.blockTitle)}</span>
            <span class="gg-banner-range">Aufgaben ${formatExerciseNumber(block.items[0]?.number ?? 1)} – ${formatExerciseNumber(block.items[block.items.length - 1]?.number ?? 1)}</span>
          </div>
          <p class="gg-instruction">${escapeHtmlStrict(block.instruction)}</p>
        `;
        if (block.wordBank && block.wordBank.length > 0) {
          legacyHtml += `<div class="gg-wordbank">${block.wordBank.map((w) => escapeHtmlStrict(w)).join(' · ')}</div>`;
        }
        if (block.tableColumns && block.tableColumns.length >= 2) {
          const answerColCount = block.tableColumns.length - 1;
          legacyHtml += `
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
                  .map(
                    (ex) => `<tr>
                      <td><strong>${formatExerciseNumber(ex.number)}.</strong></td>
                      <td>${renderHighlightedHtml(ex.prompt)}</td>
                      ${Array.from({ length: answerColCount })
                        .map(() => `<td class="ws-dots">................</td>`)
                        .join('')}
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          `;
        } else {
          legacyHtml += `<ol class="gg-questions">${block.items
            .map(
              (ex) => `<li class="gg-question-row">
                <span class="gg-q-num">${formatExerciseNumber(ex.number)}.</span>
                <span class="gg-q-text">${renderBlankLineHtml(ex.prompt)}</span>
              </li>`
            )
            .join('')}</ol>`;
        }
      }
      legacyHtml += `
        <footer class="gg-footer">
          <span>GoGermany · Dozent-Studio (gogermany.club) – ${escapeHtmlStrict(lesson.topic)} ${escapeHtmlStrict(lesson.level)} Blatt 1</span>
          <span>Seite 1 von 1</span>
        </footer>
      `;
      pagesHtml += `<section class="gg-a4-sheet${isLast ? ' last-page' : ''}">${legacyHtml}</section>`;
    } else if (sheets.length > 0) {
      sheets.forEach((sheet, idx) => {
        const isLast = idx === sheets.length - 1 && !includeSolutionPage;
        const subtopicLabel = sheet.subtopic || lesson.subtopic || lesson.topic;
        const headerHtml = renderHeader(
          `<strong>Niveau:</strong> ${escapeHtmlStrict(lesson.level)}`,
          `<strong>Blatt ${sheet.sheetNumber} von ${sheet.totalSheets}:</strong> ${escapeHtmlStrict(subtopicLabel)}`
        );

        const wordBankHtml =
          sheet.wordBank.length > 0
            ? `<div class="gg-wordbank">${sheet.wordBank.map((w) => escapeHtmlStrict(w)).join(' · ')}</div>`
            : '';

        const questionsHtml = sheet.questions
          .map(
            (q) => `<li class="gg-question-row">
              <span class="gg-q-num">${escapeHtmlStrict(q.num)}.</span>
              <span class="gg-q-text">${renderBlankLineHtml(q.text)}</span>
            </li>`
          )
          .join('');

        const footerHtml = `
          <footer class="gg-footer">
            <span>GoGermany · Dozent-Studio (gogermany.club) – ${escapeHtmlStrict(lesson.topic)} ${escapeHtmlStrict(lesson.level)} Blatt ${sheet.sheetNumber}</span>
            <span>Seite ${sheet.sheetNumber} von ${sheet.totalSheets}</span>
          </footer>
        `;

        pagesHtml += `
          <section class="gg-a4-sheet${isLast ? ' last-page' : ''}">
            <div>
              ${headerHtml}
              <div class="gg-banner">
                <span>${escapeHtmlStrict(sheet.title)}</span>
                <span class="gg-banner-range">${escapeHtmlStrict(sheet.rangeLabel)}</span>
              </div>
              <div class="gg-student-row">
                <div class="gg-student-field">Name:</div>
                <div class="gg-student-field">Kurs / Gruppe:</div>
                <div class="gg-student-field">Datum:</div>
              </div>
              <p class="gg-instruction">${escapeHtmlStrict(sheet.instruction)}</p>
              ${wordBankHtml}
              <ol class="gg-questions">${questionsHtml}</ol>
            </div>
            ${footerHtml}
          </section>
        `;
      });
    }
  }

  // Raw fallback text (when AI returned non-JSON prose)
  if (
    includeLessonPages &&
    lesson.rawFallbackText &&
    (!lesson.lessonPart ||
      (lesson.lessonPart.rules.length === 0 &&
        lesson.lessonPart.tables.length === 0 &&
        !(lesson.lessonPart.detailedSections && lesson.lessonPart.detailedSections.length > 0))) &&
    lesson.exercises.length === 0
  ) {
    pagesHtml += `
      <section class="gg-lesson-page last-page">
        ${renderHeader(
          `<strong>Niveau:</strong> ${escapeHtmlStrict(lesson.level)}`,
          `<strong>Thema:</strong> ${escapeHtmlStrict(lesson.topic)}`
        )}
        <h2 class="section-title">Generierter Unterrichtstext</h2>
        <div style="white-space:pre-wrap;line-height:1.55;font-size:10pt;border:1px solid #cbd5e1;border-radius:6px;padding:10px 12px;">${escapeHtmlStrict(lesson.rawFallbackText)}</div>
      </section>
    `;
  }

  // 3. Separate Compact GoGermany Lösungsblatt
  if (includeSolutionPage) {
    const totalCount = lesson.exercises.length;
    const totalPadded = formatExerciseNumber(totalCount || 1);
    const hasBreakBefore = mode === 'complete' && pagesHtml.length > 0;
    let solHtml = renderHeader(
      `<strong>Niveau:</strong> ${escapeHtmlStrict(lesson.level)}`,
      `<strong>Lösungsblatt:</strong> Aufgaben 01 – ${escapeHtmlStrict(totalPadded)}`
    );
    solHtml += `
      <div class="gg-banner">
        <span>GoGermany Lösungsblatt · ${escapeHtmlStrict(lesson.topic)} (${escapeHtmlStrict(lesson.level)})</span>
        <span class="gg-banner-range">Lösungsschlüssel (01. – ${escapeHtmlStrict(totalPadded)}.)</span>
      </div>
    `;

    if (sheets.length === 0) {
      solHtml += `<p>Für diese Lektion wurden keine Übungsaufgaben erzeugt.</p>`;
    } else {
      for (const sheet of sheets) {
        const avgAnsLen =
          sheet.questions.reduce((acc, q) => acc + q.answer.length, 0) /
          Math.max(1, sheet.questions.length);
        const wideGrid = avgAnsLen > 18;
        solHtml += `
          <div class="gg-sol-sheet-block">
            <div class="gg-sol-sheet-head">
              <span>Blatt ${sheet.sheetNumber}: ${escapeHtmlStrict(sheet.title)}</span>
              <span class="gg-banner-range">${escapeHtmlStrict(sheet.rangeLabel)}</span>
            </div>
            <div class="gg-sol-grid${wideGrid ? ' wide-answers' : ''}">
              ${sheet.questions
                .map(
                  (q) => `<div class="gg-sol-cell">
                    <span class="gg-sol-num">${escapeHtmlStrict(q.num)}.</span>
                    <span class="gg-sol-ans">${escapeHtmlStrict(q.answer)}</span>
                    ${
                      mode === 'solutions' && wideGrid && q.explanation
                        ? `<span class="gg-sol-exp">(${escapeHtmlStrict(q.explanation)})</span>`
                        : ''
                    }
                  </div>`
                )
                .join('')}
            </div>
          </div>
        `;
      }
    }

    solHtml += `
      <footer class="gg-footer">
        <span>GoGermany · Dozent-Studio (gogermany.club) – Lösungsblatt ${escapeHtmlStrict(lesson.topic)} ${escapeHtmlStrict(lesson.level)}</span>
        <span>Lösungsblatt (Nur für Dozenten)</span>
      </footer>
    `;

    pagesHtml += `<section class="gg-solutions-page${hasBreakBefore ? ' with-break-before' : ''}">${solHtml}</section>`;
  }

  const titleSuffix =
    mode === 'solutions'
      ? 'Lösungsblatt'
      : mode === 'worksheets'
        ? 'GoGermany Übungsblätter'
        : mode === 'complete'
          ? 'Komplettes Unterrichtspaket'
          : 'Schüler-Material';

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtmlStrict(lesson.title)} — ${titleSuffix}</title>
  <style>${css}</style>
</head>
<body>
  ${pagesHtml}
</body>
</html>`;
}

/**
 * Parses a teacher-edited wordBank text line (separated by `·`, `,`, `;`, or newline)
 * into a clean deduplicated array preserving intentional order or frequency counts like `dürfen (4×)`.
 */
export function parseWordBankInput(raw: string): string[] {
  const parts = String(raw ?? '')
    .split(/[·,;\n|]+/)
    .map((item) => item.trim().slice(0, 60))
    .filter((item) => item.length > 0);
  return Array.from(new Set(parts)).slice(0, 24);
}

/**
 * Rebuilds flat `lesson.exercises` from canonical `sheets` so interactive mode,
 * Firestore persistence, and legacy blocks stay 100% synchronized after any live edit.
 */
function syncExercisesFromSheets(
  sheets: DozentenWorksheetSheet[]
): DozentenExerciseItem[] {
  const partMap: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  const items: DozentenExerciseItem[] = [];
  let globalNum = 1;

  sheets.forEach((sheet, sIdx) => {
    sheet.questions.forEach((q, qIdx) => {
      const parsedNum = Number.parseInt(q.num, 10);
      const num = Number.isFinite(parsedNum) && parsedNum > 0 ? parsedNum : globalNum;
      items.push({
        number: num,
        type: 'lueckentext',
        typeLabel: getExerciseTypeLabel('lueckentext'),
        instruction: sheet.instruction,
        prompt: q.text,
        answer: q.answer,
        explanation: q.explanation || '',
        blockNumber: sheet.sheetNumber,
        blockPart: partMap[sIdx % 4],
        blockLayout:
          sheet.wordBank.length > 0
            ? 'wordbank'
            : countFillGaps(q.text) >= 2
              ? 'lueckentext-double-gap'
              : 'lueckentext-context',
        blockTitle: sheet.title,
        blockInstruction: sheet.instruction,
        ...(qIdx === 0 && sheet.wordBank.length > 0 ? { blockWordBank: sheet.wordBank } : {}),
        itemNumberInBlock: qIdx + 1,
      });
      globalNum += 1;
    });
  });

  return items;
}

/**
 * Immutable live-editor updater for lesson title, topic, subtopic, or Teil 1 intro/merksätze.
 */
export function updateLessonHeaderAndIntro(
  lesson: DozentenStudioLesson,
  patch: {
    title?: string;
    topic?: string;
    subtopic?: string;
    introDe?: string;
    introSupport?: string;
    merksaetze?: string[];
  }
): DozentenStudioLesson {
  const nowIso = new Date().toISOString();
  const nextLessonPart = lesson.lessonPart
    ? {
        ...lesson.lessonPart,
        ...(patch.introDe !== undefined ? { introDe: patch.introDe.slice(0, 1400) } : {}),
        ...(patch.introSupport !== undefined
          ? { introSupport: patch.introSupport.slice(0, 1000) || undefined }
          : {}),
        ...(patch.merksaetze !== undefined
          ? { merksaetze: patch.merksaetze.map((m) => m.trim().slice(0, 320)).filter(Boolean) }
          : {}),
      }
    : lesson.lessonPart;

  return {
    ...lesson,
    ...(patch.title !== undefined ? { title: patch.title.slice(0, 180) } : {}),
    ...(patch.topic !== undefined ? { topic: patch.topic.slice(0, 220) } : {}),
    ...(patch.subtopic !== undefined ? { subtopic: patch.subtopic.slice(0, 140) || undefined } : {}),
    lessonPart: nextLessonPart,
    updatedAt: nowIso,
  };
}

/**
 * Immutable live-editor updater for a worksheet sheet's header metadata (title, subtopic, instruction, wordBank).
 */
export function updateLessonSheetMeta(
  lesson: DozentenStudioLesson,
  sheetNumber: number,
  patch: {
    title?: string;
    subtopic?: string;
    instruction?: string;
    wordBank?: string[];
  }
): DozentenStudioLesson {
  const baseSheets = resolveDozentenWorksheetSheets(lesson);
  if (baseSheets.length === 0) return lesson;

  const nextSheets = baseSheets.map((sheet) => {
    if (sheet.sheetNumber !== sheetNumber) return sheet;
    return {
      ...sheet,
      ...(patch.title !== undefined ? { title: patch.title.slice(0, 180) } : {}),
      ...(patch.subtopic !== undefined ? { subtopic: patch.subtopic.slice(0, 120) } : {}),
      ...(patch.instruction !== undefined ? { instruction: patch.instruction.slice(0, 280) } : {}),
      ...(patch.wordBank !== undefined ? { wordBank: patch.wordBank.slice(0, 24) } : {}),
    };
  });

  return {
    ...lesson,
    sheets: nextSheets,
    exercises: syncExercisesFromSheets(nextSheets),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Immutable live-editor updater for an individual worksheet question (text, answer, explanation).
 */
export function updateLessonSheetQuestion(
  lesson: DozentenStudioLesson,
  sheetNumber: number,
  questionNum: string,
  patch: {
    text?: string;
    answer?: string;
    explanation?: string;
  }
): DozentenStudioLesson {
  const baseSheets = resolveDozentenWorksheetSheets(lesson);
  if (baseSheets.length === 0) return lesson;

  const nextSheets = baseSheets.map((sheet) => {
    if (sheet.sheetNumber !== sheetNumber) return sheet;
    return {
      ...sheet,
      questions: sheet.questions.map((q) => {
        if (q.num !== questionNum) return q;
        return {
          ...q,
          ...(patch.text !== undefined
            ? { text: normalizeGapUnderscores(patch.text).slice(0, 560) }
            : {}),
          ...(patch.answer !== undefined ? { answer: patch.answer.slice(0, 460) } : {}),
          ...(patch.explanation !== undefined
            ? { explanation: patch.explanation.slice(0, 460) || undefined }
            : {}),
        };
      }),
    };
  });

  const nextExercises = syncExercisesFromSheets(nextSheets);
  return {
    ...lesson,
    sheets: nextSheets,
    exercises: nextExercises,
    exerciseCount: nextExercises.length,
    updatedAt: new Date().toISOString(),
  };
}

export interface DozentenBackupEnvelope {
  app: 'GoGermany Dozent-Studio';
  version: 1;
  exportedAt: string;
  count: number;
  lessons: DozentenStudioLesson[];
}

/**
 * Serializes saved Dozent-Studio courses into a portable JSON backup string.
 */
export function serializeDozentenBackupJson(lessons: DozentenStudioLesson[]): string {
  const envelope: DozentenBackupEnvelope = {
    app: 'GoGermany Dozent-Studio',
    version: 1,
    exportedAt: new Date().toISOString(),
    count: lessons.length,
    lessons,
  };
  return JSON.stringify(envelope, null, 2);
}

/**
 * Parses and sanitizes a JSON backup string (supports backup envelope `{ lessons: [...] }`,
 * an array of lessons `[...]`, or a single lesson object `{ topic/title, ... }`).
 */
export function parseDozentenBackupJson(rawText: string): DozentenStudioLesson[] {
  const trimmed = String(rawText ?? '').trim();
  if (!trimmed) {
    throw new Error('Die ausgewählte JSON-Datei ist leer.');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new Error('Die ausgewählte Datei enthält kein gültiges JSON-Format.');
  }

  let candidates: unknown[] = [];
  if (Array.isArray(parsed)) {
    candidates = parsed;
  } else if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;
    if (Array.isArray(obj.lessons)) {
      candidates = obj.lessons;
    } else if (
      typeof obj.topic === 'string' ||
      typeof obj.title === 'string' ||
      Array.isArray(obj.sheets) ||
      Array.isArray(obj.exercises)
    ) {
      candidates = [obj];
    }
  }

  const sanitized: DozentenStudioLesson[] = [];
  for (const item of candidates.slice(0, 80)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const rec = item as Record<string, unknown>;
    const topic =
      typeof rec.topic === 'string' && rec.topic.trim()
        ? rec.topic.trim()
        : typeof rec.title === 'string' && rec.title.trim()
          ? rec.title.trim()
          : '';
    if (!topic) continue;

    const categoryLabel =
      typeof rec.categoryLabel === 'string' && rec.categoryLabel.trim()
        ? rec.categoryLabel.trim()
        : 'Importierter Kurs';
    const level = normalizeDozentenLevel(rec.level);
    const supportLang = normalizeDozentenSupportLang(rec.supportLang);
    const exerciseTypes = normalizeDozentenExerciseTypes(rec.exerciseTypes);

    sanitized.push(
      sanitizeDozentenLesson(rec, {
        id: typeof rec.id === 'string' ? rec.id : undefined,
        topic,
        categoryLabel,
        level,
        supportLang,
        includeLesson: rec.includeLesson !== false,
        includeExercises: rec.includeExercises !== false,
        includeSolutions: rec.includeSolutions !== false,
        exerciseCount: normalizeDozentenExerciseCount(rec.exerciseCount),
        exerciseTypes,
      })
    );
  }

  if (sanitized.length === 0) {
    throw new Error('In der JSON-Datei wurden keine gültigen GoGermany-Kurse gefunden.');
  }

  return sanitized;
}


