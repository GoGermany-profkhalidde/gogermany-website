import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type {
  DozentenGenerateRequest,
  DozentenPrintMode,
  DozentenStudioLesson,
} from '../types/dozentenStudio';
import {
  buildDozentenA4PrintHtml,
  buildReadableFallbackLesson,
  formatExerciseNumber,
  normalizeDozentenExerciseCount,
  normalizeDozentenExerciseTypes,
  normalizeDozentenLevel,
  normalizeDozentenSheetCount,
  normalizeDozentenSupportLang,
  parseDozentenBackupJson,
  parseDozentenJsonRobust,
  sanitizeDozentenLesson,
  serializeDozentenBackupJson,
  type DozentenFallbackMeta,
} from './dozentenStudioLogic';
import { generateCustomWorksheet, getTopicsForLevel } from './exerciseGeneratorEngine';
import { resolveSelectionTranslateApiUrl } from './selectionTranslateLogic';
import {
  decodeFirestoreSafeValue,
  encodeFirestoreSafeValue,
} from './dozentenFirestoreCodec';
import { generateWorksheetExercise } from './worksheetGrammarGenerator';
import { detectRequestedCaseScope } from './worksheetGrammarValidator';
import {
  convertStructuredGrammarDocToLesson,
  isStructuredGrammarDocJson,
  normalizeReviewStatus,
  parseCourseImportText,
  serializeCourseLessonsToCsv,
} from './courseAuthorLogic';

const COLLECTION_NAME = 'dozenten_studio_lessons';
const LOCAL_STORAGE_KEY = 'gogermany_dozenten_studio_lessons_v1';
const DISMISSED_BUNDLED_KEY = 'gogermany_dismissed_bundled_courses_v1';

const BUNDLED_COURSE_IMPORTS: ReadonlyArray<{
  id: string;
  assetUrl: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
}> = [
  {
    id: 'kurs_b1_band3_erweitert_60_dc672ec3',
    assetUrl: '/assets/aistudio/band3-b1-erweitert-60-aufgaben_dc672ec3.json',
    level: 'B1',
  },
  {
    id: 'kurs_c2_band6_kap1_5_c7f011e5',
    assetUrl: '/assets/aistudio/band6-c2-kap1-5_c7f011e5.json',
    level: 'C2',
  },
  {
    id: 'kurs_c1_band5_kap1_6_4e5edcd2',
    assetUrl: '/assets/aistudio/band5-c1-kap1-6_4e5edcd2.json',
    level: 'C1',
  },
  {
    id: 'kurs_b2_band4_kap1_8_8c511b05',
    assetUrl: '/assets/aistudio/band4-b2-kap1-8_8c511b05.json',
    level: 'B2',
  },
  {
    id: 'kurs_b1_band3_kap1_10_55bc3e4b',
    assetUrl: '/assets/aistudio/band3-b1-kap1-10_55bc3e4b.json',
    level: 'B1',
  },
  {
    id: 'kurs_b2_band4_k03_00aa3480',
    assetUrl: '/assets/aistudio/band4-b2-export_00aa3480.json',
    level: 'B2',
  },
  {
    id: 'kurs_b1_band3_k05_df78468e',
    assetUrl: '/assets/aistudio/band3-b1-export_df78468e.json',
    level: 'B1',
  },
  {
    id: 'kurs_a2_band2_kap1_5_0b644ae5',
    assetUrl: '/assets/aistudio/band2-a2-kap1-5_0b644ae5.json',
    level: 'A2',
  },
  {
    id: 'kurs_a1_band1_kap4_6_62dc2a82',
    assetUrl: '/assets/aistudio/band1-a1-kap4-6_62dc2a82.json',
    level: 'A1',
  },
  {
    id: 'kurs_a1_band1_kap1_3_1a2afe7e',
    assetUrl: '/assets/aistudio/band1-a1-kap1-3_1a2afe7e.json',
    level: 'A1',
  },
  {
    id: 'kurs_b1_zeitformen_32532e45',
    assetUrl: '/assets/aistudio/zeitformen_32532e45.json',
    level: 'B1',
  },
  {
    id: 'kurs_a1_verben_2d4b33af',
    assetUrl: '/assets/aistudio/verben_2d4b33af.json',
    level: 'A1',
  },
];

function loadDismissedBundledIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(DISMISSED_BUNDLED_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? new Set(parsed.filter((v): v is string => typeof v === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

function markBundledIdDismissed(lessonId: string): void {
  if (typeof window === 'undefined') return;
  if (!BUNDLED_COURSE_IMPORTS.some((entry) => entry.id === lessonId)) return;
  try {
    const set = loadDismissedBundledIds();
    set.add(lessonId);
    window.localStorage.setItem(DISMISSED_BUNDLED_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // Ignore storage quota errors
  }
}

function toIsoTimestamp(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    const fn = (val as { toDate?: () => Date }).toDate;
    if (typeof fn === 'function') return fn().toISOString();
  }
  return new Date().toISOString();
}

function hydrateLessonFromRaw(raw: Record<string, unknown>): DozentenStudioLesson {
  const decoded = decodeFirestoreSafeValue(raw) as Record<string, unknown>;
  const topic =
    typeof decoded.topic === 'string' && decoded.topic.trim() ? decoded.topic : 'Deutsch-Lektion';
  const categoryLabel =
    typeof decoded.categoryLabel === 'string' && decoded.categoryLabel.trim()
      ? decoded.categoryLabel
      : 'Dozenten-Studio';
  const level = normalizeDozentenLevel(decoded.level);
  const supportLang = normalizeDozentenSupportLang(decoded.supportLang);
  const exerciseTypes = normalizeDozentenExerciseTypes(decoded.exerciseTypes);

  return sanitizeDozentenLesson(
    {
      ...decoded,
      createdAt: toIsoTimestamp(decoded.createdAt),
      updatedAt: toIsoTimestamp(decoded.updatedAt),
    },
    {
      id: typeof decoded.id === 'string' ? decoded.id : undefined,
      topic,
      categoryLabel,
      level,
      supportLang,
      includeLesson: decoded.includeLesson !== false,
      includeExercises: decoded.includeExercises !== false,
      includeSolutions: decoded.includeSolutions !== false,
      exerciseCount: normalizeDozentenExerciseCount(decoded.exerciseCount),
      exerciseTypes,
    }
  );
}

export function loadLocalDozentenLessons(): DozentenStudioLesson[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map(hydrateLessonFromRaw);
  } catch {
    return [];
  }
}

function saveLocalDozentenLessons(lessons: DozentenStudioLesson[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(lessons.slice(0, 80)));
  } catch {
    // Gracefully ignore storage quota errors
  }
}

export function upsertLocalDozentenLesson(lesson: DozentenStudioLesson): void {
  const existing = loadLocalDozentenLessons();
  const next = [lesson, ...existing.filter((item) => item.id !== lesson.id)];
  saveLocalDozentenLessons(next);
}

/**
 * Triggers a safe browser download of a GoGermany Dozent-Studio JSON backup file (never uses window.open).
 */
export function exportDozentenBackupToFile(
  lessons: DozentenStudioLesson[],
  customFilename?: string
): void {
  if (typeof document === 'undefined' || lessons.length === 0) return;
  const json = serializeDozentenBackupJson(lessons);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = customFilename || `gogermany-dozenten-studio-backup-${dateStamp}.json`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportDozentenLessonsCsvToFile(
  lessons: DozentenStudioLesson[],
  customFilename?: string
): void {
  if (typeof document === 'undefined' || lessons.length === 0) return;
  const csv = serializeCourseLessonsToCsv(lessons);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = customFilename || `gogermany-kurse-a1-b2-${dateStamp}.csv`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Imports and merges courses from a JSON backup string into LocalStorage.
 */
export function importDozentenBackupFromJson(rawText: string): {
  importedCount: number;
  lessons: DozentenStudioLesson[];
} {
  const imported = parseDozentenBackupJson(rawText);
  const existing = loadLocalDozentenLessons();
  const merged = mergeLessons(imported, existing);
  saveLocalDozentenLessons(merged);
  return {
    importedCount: imported.length,
    lessons: merged,
  };
}

/**
 * Imports and merges A1–B2 courses from JSON or CSV without touching existing saved lessons.
 */
export async function importDozentenCoursesFromText(
  rawText: string,
  filename?: string
): Promise<{
  importedCount: number;
  importedLessons: DozentenStudioLesson[];
  lessons: DozentenStudioLesson[];
}> {
  const imported = parseCourseImportText(rawText, filename);
  const existing = loadLocalDozentenLessons();
  const merged = mergeLessons(imported, existing);
  saveLocalDozentenLessons(merged);

  if (auth.currentUser?.uid) {
    for (const item of imported) {
      try {
        await saveDozentenLesson(item, false);
      } catch {
        // Local persistence already succeeded
      }
    }
  }

  return {
    importedCount: imported.length,
    importedLessons: imported,
    lessons: merged,
  };
}

function removeLocalDozentenLesson(lessonId: string): void {
  const existing = loadLocalDozentenLessons();
  saveLocalDozentenLessons(existing.filter((item) => item.id !== lessonId));
}

function mergeLessons(
  primary: DozentenStudioLesson[],
  fallback: DozentenStudioLesson[]
): DozentenStudioLesson[] {
  const map = new Map<string, DozentenStudioLesson>();
  for (const item of fallback) {
    map.set(item.id, item);
  }
  for (const item of primary) {
    map.set(item.id, item);
  }
  return Array.from(map.values()).sort((a, b) =>
    (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt)
  );
}

export async function listSavedDozentenLessons(): Promise<DozentenStudioLesson[]> {
  const local = loadLocalDozentenLessons();
  if (!auth.currentUser?.uid) {
    return local;
  }
  try {
    const snap = await getDocs(collection(db, COLLECTION_NAME));
    const remote = snap.docs.map((d) =>
      hydrateLessonFromRaw({ ...(d.data() as Record<string, unknown>), id: d.id })
    );
    const merged = mergeLessons(remote, local);
    saveLocalDozentenLessons(merged);
    return merged;
  } catch {
    return local;
  }
}

/**
 * Ensures bundled imported grammar JSON courses (e.g. `/assets/aistudio/verben_2d4b33af.json`)
 * are imported once into Eigene Kurse without overwriting existing lessons, edits, or intentional deletions.
 */
export async function ensureBundledImportedCourses(
  existingLessons: DozentenStudioLesson[]
): Promise<{
  lessons: DozentenStudioLesson[];
  newlyImported: DozentenStudioLesson[];
}> {
  if (typeof fetch === 'undefined') {
    return { lessons: existingLessons, newlyImported: [] };
  }

  const existingIds = new Set(existingLessons.map((item) => item.id));
  const dismissedIds = loadDismissedBundledIds();
  const newlyImported: DozentenStudioLesson[] = [];

  for (const entry of BUNDLED_COURSE_IMPORTS) {
    if (existingIds.has(entry.id) || dismissedIds.has(entry.id)) {
      continue;
    }
    try {
      const response = await fetch(entry.assetUrl, { cache: 'no-cache' });
      if (!response.ok) continue;
      const rawText = await response.text();
      let parsedLesson: DozentenStudioLesson | null = null;
      try {
        const rawJson: unknown = JSON.parse(rawText);
        if (isStructuredGrammarDocJson(rawJson)) {
          parsedLesson = convertStructuredGrammarDocToLesson(rawJson, {
            id: entry.id,
            level: entry.level,
            reviewStatus: 'draft',
          });
        }
      } catch {
        // Handled by parseCourseImportText below
      }
      if (!parsedLesson) {
        const imported = parseCourseImportText(rawText, entry.assetUrl);
        if (imported[0]) {
          parsedLesson = {
            ...imported[0],
            id: entry.id,
            level: entry.level,
            reviewStatus: normalizeReviewStatus(imported[0].reviewStatus ?? 'draft'),
          };
        }
      }
      if (!parsedLesson) continue;
      upsertLocalDozentenLesson(parsedLesson);
      if (auth.currentUser?.uid) {
        try {
          await saveDozentenLesson(parsedLesson, true);
        } catch {
          // Local import already succeeded
        }
      }
      newlyImported.push(parsedLesson);
    } catch {
      // Non-blocking if asset cannot be fetched offline
    }
  }

  if (newlyImported.length === 0) {
    return { lessons: existingLessons, newlyImported: [] };
  }

  const merged = mergeLessons(newlyImported, existingLessons);
  saveLocalDozentenLessons(merged);
  return { lessons: merged, newlyImported };
}

export async function saveDozentenLesson(
  lesson: DozentenStudioLesson,
  isNew: boolean
): Promise<{ lesson: DozentenStudioLesson; savedToCloud: boolean }> {
  const nowIso = new Date().toISOString();
  const normalized = sanitizeDozentenLesson(lesson as unknown as Record<string, unknown>, {
    id: lesson.id,
    topic: lesson.topic,
    categoryLabel: lesson.categoryLabel,
    level: lesson.level,
    supportLang: lesson.supportLang,
    includeLesson: lesson.includeLesson,
    includeExercises: lesson.includeExercises,
    includeSolutions: lesson.includeSolutions,
    exerciseCount: lesson.exerciseCount,
    exerciseTypes: lesson.exerciseTypes,
  });

  const enriched: DozentenStudioLesson = {
    ...normalized,
    createdAt: lesson.createdAt || nowIso,
    updatedAt: nowIso,
  };

  upsertLocalDozentenLesson(enriched);

  const uid = auth.currentUser?.uid;
  if (!uid) {
    return { lesson: enriched, savedToCloud: false };
  }

  const baseFields: Record<string, unknown> = encodeFirestoreSafeValue({
    title: enriched.title,
    topic: enriched.topic,
    ...(enriched.subtopic ? { subtopic: enriched.subtopic } : {}),
    categoryLabel: enriched.categoryLabel,
    level: enriched.level,
    reviewStatus: normalizeReviewStatus(enriched.reviewStatus),
    supportLang: enriched.supportLang,
    includeLesson: enriched.includeLesson,
    includeExercises: enriched.includeExercises,
    includeSolutions: enriched.includeSolutions,
    exerciseCount: Math.min(enriched.exercises.length, 100),
    exerciseTypes: enriched.exerciseTypes.slice(0, 7),
    exercises: enriched.exercises.slice(0, 100),
    ...(enriched.sheets && enriched.sheets.length > 0
      ? { sheets: enriched.sheets.slice(0, 4) }
      : {}),
    ...(enriched.lessonPart ? { lessonPart: enriched.lessonPart } : {}),
  });

  const docRef = doc(db, COLLECTION_NAME, enriched.id);
  try {
    if (isNew) {
      await setDoc(docRef, {
        id: enriched.id,
        ...baseFields,
        createdByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      try {
        await updateDoc(docRef, {
          ...baseFields,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Fallback to create if lesson previously existed only in localStorage
        await setDoc(docRef, {
          id: enriched.id,
          ...baseFields,
          createdByUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
    return { lesson: enriched, savedToCloud: true };
  } catch (err) {
    try {
      handleFirestoreError(
        err,
        isNew ? OperationType.CREATE : OperationType.UPDATE,
        `${COLLECTION_NAME}/${enriched.id}`
      );
    } catch {
      return { lesson: enriched, savedToCloud: false };
    }
  }
}

export async function deleteDozentenLesson(lessonId: string): Promise<void> {
  markBundledIdDismissed(lessonId);
  removeLocalDozentenLesson(lessonId);
  if (!auth.currentUser?.uid) return;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, lessonId));
  } catch {
    // Local deletion already succeeded
  }
}

export async function resolveAdminBearerToken(legacyToken?: string | null): Promise<string> {
  if (auth.currentUser) {
    try {
      const idToken = await auth.currentUser.getIdToken();
      if (idToken) return idToken;
    } catch {
      // Fall back to legacy token if provided
    }
  }
  return legacyToken?.trim() || '';
}

function isHtmlDocumentResponse(rawText: string, contentType: string): boolean {
  if (/text\/html|application\/xhtml/i.test(contentType)) return true;
  return /^\s*<(?:!doctype|html|head|body)\b/i.test(rawText);
}

function buildCompactAssistantLessonPrompt(req: DozentenGenerateRequest): string {
  const sheetCount = normalizeDozentenSheetCount(req.sheetCount, req.exerciseCount);
  const supportNote =
    req.supportLang === 'ar'
      ? 'Ergänze arabische Übersetzungen/Erklärungen in introSupport, explanationSupport, tipSupport und translationSupport.'
      : req.supportLang === 'fr'
        ? 'Ergänze französische Übersetzungen/Erklärungen in introSupport, explanationSupport, tipSupport und translationSupport.'
        : 'Sprache: nur Deutsch (Support-Felder leer lassen).';

  const listHint =
    req.selectedListItems && req.selectedListItems.length > 0
      ? `\nWichtige Einträge aus der Liste einbauen: ${req.selectedListItems.slice(0, 15).join('; ')}.`
      : '';

  const notesHint = req.customNotes ? `\nDozenten-Hinweise: ${req.customNotes}` : '';
  const focusHint =
    req.focusTense && req.focusTense.trim() && req.focusTense !== 'Alle Formen (Standard)'
      ? `\nSchwerpunkt / Zeitform: ${req.focusTense.trim()}`
      : '';

  return `Du bist ein DaF-Lehrmittelautor für das Dozent-Studio von GoGermany (gogermany.club). Antworte AUSSCHLIESSLICH mit gültigem JSON ohne Einleitung, ohne Wiederholung der Anfrage und ohne Markdown-Codeblöcke.
Thema: ${req.topic} | Kategorie: ${req.categoryLabel} | Niveau: ${req.level} | Anzahl Blätter: ${sheetCount} (je 25 Aufgaben)${focusHint}
${supportNote}${listHint}${notesHint}

EXAKTES JSON-SCHEMA:
{
  "topic": "${req.topic}",
  "level": "${req.level}",
  "subtopic": "${req.focusTense && req.focusTense !== 'Alle Formen (Standard)' ? req.focusTense : 'Grundlagen & Anwendung'}",
  "title": "${req.topic} – Niveau ${req.level}",
  ${
    req.includeLesson
      ? `"lessonPart": {
    "introDe": "Direkte sachliche Einführung ohne Vorrede",
    "introSupport": "",
    "learningGoals": ["3 Lernziele"],
    "tables": [
      {"title": "Satzbau-Tabelle", "headers": ["Position 1", "Verb 1 (Position 2)", "Mittelfeld", "Satzende (Verb 2 / Infinitiv / Partizip)"], "rows": [["Ich", "muss", "heute lange", "arbeiten."]]}
    ],
    "detailedSections": [],
    "specialCases": [],
    "rules": [{"stepNumber": 1, "title": "Kernregel", "explanationDe": "string", "explanationSupport": "", "formula": "string", "signalWords": ["string"]}],
    "merksaetze": ["3 Merksätze"],
    "typicalMistakes": [{"wrong": "string", "correct": "string", "tipDe": "string", "tipSupport": ""}],
    "examples": [{"german": "string mit [[Hervorhebung]]", "translationSupport": "", "grammarNote": "string"}]
  },`
      : ''
  }
  "sheets": [
    {
      "sheetNumber": 1,
      "totalSheets": ${sheetCount},
      "subtopic": "Grundlagen",
      "title": "Übung 1: ${req.topic} im Kontext einsetzen",
      "rangeLabel": "Aufgaben 01 – 25",
      "instruction": "Eine einzige gemeinsame Arbeitsanweisung für alle 25 Sätze dieses Blatts.",
      "wordBank": ["begriff1 (5×)", "begriff2 (5×)"],
      "questions": [
        { "num": "01", "text": "Beispielsatz mit genau einer Schreiblinie ______________ im Text.", "answer": "Lösung" }
      ]
    }
  ]
}
STRENGE REGELN: ${req.includeExercises ? `Erzeuge genau ${sheetCount} Blatt/Blätter mit EXAKT 25 nummerierten Lückentext-Aufgaben pro Blatt (Blatt 1: 01–25, Blatt 2: 26–50, Blatt 3: 51–75, Blatt 4: 76–100). Jede Lücke nutzt einheitlich ______________ (14 Unterstriche). Nur EINE gemeinsame "instruction" pro Blatt! Alphabetisch sortierte "wordBank" mit Häufigkeitsangabe wie "(4×)" oder [] bei freiem Ergänzen.` : 'sheets: [].'}`;
}

function buildDeterministicLocalFallbackLesson(
  req: DozentenGenerateRequest,
  meta: DozentenFallbackMeta,
  diagnosticReason: string
): DozentenStudioLesson {
  const sheetCount = normalizeDozentenSheetCount(req.sheetCount, req.exerciseCount);
  const totalTasks = sheetCount * 25;

  const levelTopics = getTopicsForLevel(req.level);
  const queryTokens = req.topic
    .toLowerCase()
    .split(/[^a-zäöüß0-9]+/i)
    .filter((t) => t.length >= 3);

  const scoredTopics = levelTopics
    .map((bank) => {
      const hay = `${bank.title} ${bank.shortTitle} ${bank.summary}`.toLowerCase();
      let score = 0;
      for (const tok of queryTokens) {
        if (hay.includes(tok)) score += 2;
      }
      return { bank, score };
    })
    .sort((a, b) => b.score - a.score);

  const bestTopic = scoredTopics[0]?.bank;
  const selectedIds = bestTopic ? [bestTopic.id] : [];

  // Collect enough fill-in items across level topics to populate 1–4 sheets × 25 tasks
  const rawCollected: Array<{ text: string; answer: string; explanation: string }> = [];
  const strictScope = detectRequestedCaseScope(null, `${req.topic} ${req.customNotes ?? ''}`);
  if (req.includeExercises && strictScope !== 'general') {
    const pureGen = generateWorksheetExercise({
      level: req.level,
      customTopicText: `${req.topic} ${req.customNotes ?? ''}`.trim(),
      count: Math.min(50, totalTasks),
      seed: Date.now() % 100_000,
    });
    for (const t of pureGen.exercise.tasks) {
      rawCollected.push({
        text: t.prompt.replace(/_{3,}/g, '______________'),
        answer: t.solution,
        explanation: pureGen.qualityReport.summaryLabel,
      });
    }
  }

  let seedOffset = 0;
  while (
    req.includeExercises &&
    strictScope === 'general' &&
    rawCollected.length < totalTasks &&
    seedOffset < 6
  ) {
    const ws = generateCustomWorksheet({
      level: req.level,
      selectedTopicIds: seedOffset === 0 ? selectedIds : [],
      sublevelFilter: 'ALL',
      format: 'fill',
      count: 30,
      seed: (Date.now() + seedOffset * 997) % 100_000,
    });
    for (const item of ws.items) {
      if (rawCollected.length >= totalTasks) break;
      if (item.type === 'mc') {
        const correctOption =
          item.options.find((o) => o.key === item.correctKey)?.label || item.options[0]?.label || '—';
        rawCollected.push({
          text: `${item.sentenceBefore} ______________ ${item.sentenceAfter}`.replace(/\s+/g, ' ').trim(),
          answer: correctOption,
          explanation: item.explanation,
        });
      } else {
        rawCollected.push({
          text: item.segments.join(' ______________ ').replace(/\s+/g, ' ').trim(),
          answer: item.gaps.map((g) => g.canonicalAnswer).join(' / '),
          explanation: item.explanation,
        });
      }
    }
    seedOffset += 1;
  }

  const worksheet = generateCustomWorksheet({
    level: req.level,
    selectedTopicIds: selectedIds,
    sublevelFilter: 'ALL',
    format: 'fill',
    count: 10,
    seed: Date.now() % 100_000,
  });

  const tables = worksheet.tables.slice(0, 2).map((t) => ({
    title: t.title,
    headers: t.columns.map((c) => c.label),
    rows: t.rows.map((r) => r.cells),
  }));

  if (req.selectedListItems && req.selectedListItems.length > 0) {
    tables.unshift({
      title: `Ausgewählte Strukturen: ${req.topic}`,
      headers: ['Nr.', 'Eintrag / Struktur'],
      rows: req.selectedListItems.slice(0, 14).map((item, idx) => [String(idx + 1), item]),
    });
  }

  const subtopics = [
    'Grundlagen & Kernformen',
    'Satzklammer & Anwendung',
    'Verneinung, Fragen & Zeiten',
    'Kontext & Besonderheiten',
  ];

  const sheets = req.includeExercises
    ? Array.from({ length: sheetCount }, (_, sIdx) => {
        const startIdx = sIdx * 25;
        const slice = rawCollected.slice(startIdx, startIdx + 25);
        const startNum = startIdx + 1;
        const endNum = startIdx + slice.length;

        // Build frequency-annotated word bank for sheets 1–3 when answers are concise
        let wordBank: string[] = [];
        if (sIdx < 3) {
          const freq = new Map<string, number>();
          for (const q of slice) {
            const token = q.answer.split('/')[0].trim();
            if (token && token.length <= 28) {
              freq.set(token, (freq.get(token) || 0) + 1);
            }
          }
          if (freq.size >= 2 && freq.size <= 16) {
            wordBank = Array.from(freq.entries())
              .sort((a, b) => a[0].localeCompare(b[0], 'de', { sensitivity: 'base' }))
              .map(([word, count]) => `${word} (${count}×)`);
          }
        }

        return {
          sheetNumber: sIdx + 1,
          totalSheets: sheetCount,
          subtopic: subtopics[sIdx] || `Blatt ${sIdx + 1}`,
          title: `Übung ${sIdx + 1}: ${req.topic} – ${subtopics[sIdx] || 'Training'}`,
          rangeLabel: `Aufgaben ${formatExerciseNumber(startNum)} – ${formatExerciseNumber(endNum || startNum)}`,
          instruction:
            worksheet.exerciseInstruction ||
            'Ergänzen Sie die passenden Formen korrekt auf den Schreiblinien.',
          wordBank,
          questions: slice.map((q, qIdx) => ({
            num: formatExerciseNumber(startNum + qIdx),
            text: q.text,
            answer: q.answer,
            explanation: q.explanation,
          })),
        };
      }).filter((s) => s.questions.length > 0)
    : [];

  const rules = worksheet.tables.slice(0, 3).map((t, idx) => ({
    stepNumber: idx + 1,
    title: t.title,
    explanationDe: t.quickTip || t.subtitle || `Überblick zu ${req.topic} auf Niveau ${req.level}.`,
    signalWords: t.columns.map((c) => c.label).slice(0, 5),
  }));

  const examples = rawCollected.slice(0, 6).map((ex) => ({
    german: ex.text.replace(/_{4,}/g, `[[${ex.answer}]]`),
    grammarNote: ex.explanation,
  }));

  console.warn(
    `[DozentenStudio] KI-Backend temporär nicht erreichbar (${diagnosticReason}). Nutze lokalen GoGermany Grammatik-Generator als Fallback.`
  );

  const customFocus =
    req.focusTense && req.focusTense.trim() && req.focusTense !== 'Alle Formen (Standard)'
      ? req.focusTense.trim()
      : undefined;

  return sanitizeDozentenLesson(
    {
      topic: req.topic,
      level: req.level,
      subtopic: customFocus || subtopics[0],
      title: `${req.topic} (${req.level})`,
      lessonPart: req.includeLesson
        ? {
            introDe:
              bestTopic?.summary ||
              `Strukturiertes Unterrichtsmaterial zum Thema „${req.topic}“ auf GER-Niveau ${req.level}.`,
            learningGoals: [
              `Kernstrukturen zum Thema „${req.topic}“ auf Niveau ${req.level} sicher anwenden.`,
              'Typische Fehler in Prüfungen und im Alltag gezielt vermeiden.',
              'Übungen interaktiv im Unterricht besprechen und als GoGermany A4-Arbeitsblatt einsetzen.',
            ],
            rules:
              rules.length > 0
                ? rules
                : [
                    {
                      stepNumber: 1,
                      title: req.topic,
                      explanationDe: `Systematische Einführung und Anwendung zu [[${req.topic}]] auf Niveau [[${req.level}]].`,
                    },
                  ],
            tables,
            merksaetze: [
              'Immer zuerst Verbposition und Kasus/Präposition im Satz prüfen.',
              'Bei Lückentexten auf Signalwörter und Begleiter (Artikel/Pronomen) achten.',
            ],
            typicalMistakes: [],
            examples,
          }
        : undefined,
      sheets,
      fallbackNotice:
        'Hinweis: Der KI-Dienst war kurzfristig stark ausgelastet oder nicht erreichbar – die GoGermany A4-Arbeitsblätter wurden direkt über den integrierten Grammatik-Generator erstellt. Du kannst sie sofort drucken oder erneut per KI generieren.',
    },
    meta
  );
}

function tryExtractLessonFromPayload(
  rawText: string,
  meta: DozentenFallbackMeta,
  sourceLabel: string
): { lesson: DozentenStudioLesson | null; serverError?: string } {
  const outer = parseDozentenJsonRobust(rawText);
  if (outer.parsed) {
    const obj = outer.parsed;

    // Streamed keep-alive JSON error { error: "..." } -> surface real reason cleanly
    if (
      typeof obj.error === 'string' &&
      !obj.lesson &&
      !obj.lessonPart &&
      !obj.sheets &&
      !obj.exercises &&
      !obj.exerciseBlocks
    ) {
      return { lesson: null, serverError: obj.error };
    }

    // Case 1: { lesson: { ... } }
    if (obj.lesson && typeof obj.lesson === 'object' && !Array.isArray(obj.lesson)) {
      return { lesson: sanitizeDozentenLesson(obj.lesson as Record<string, unknown>, meta) };
    }

    // Case 2: Direct lesson object { topic/title, lessonPart, sheets / exercises / exerciseBlocks }
    if (
      Array.isArray(obj.sheets) ||
      (typeof obj.title === 'string' &&
        (obj.lessonPart !== undefined ||
          Array.isArray(obj.exercises) ||
          Array.isArray(obj.exerciseBlocks)))
    ) {
      return { lesson: sanitizeDozentenLesson(obj, meta) };
    }

    // Case 3: Assistant wrapper { reply: "..." } or { text: "..." }
    const nestedText =
      typeof obj.reply === 'string'
        ? obj.reply
        : typeof obj.text === 'string'
          ? obj.text
          : typeof obj.rawText === 'string'
            ? obj.rawText
            : '';

    if (nestedText.trim()) {
      const inner = parseDozentenJsonRobust(nestedText);
      if (inner.parsed) {
        const sanitized = sanitizeDozentenLesson(inner.parsed, meta);
        if (inner.repaired) {
          sanitized.fallbackNotice =
            'Hinweis: Die umfangreiche KI-Antwort wurde automatisch bereinigt und vollständig aufbereitet.';
        }
        return { lesson: sanitized };
      }
      console.warn(
        `[DozentenStudio] ${sourceLabel} lieferte kein gültiges JSON (${inner.errorReason}). Zeige lesbaren Text-Fallback.`
      );
      return { lesson: buildReadableFallbackLesson(nestedText, meta) };
    }
  }

  // Case 4: Non-HTML raw text from API -> show readable fallback instead of empty error
  if (rawText.trim().length >= 40) {
    console.warn(
      `[DozentenStudio] ${sourceLabel} Antwort war kein gültiges JSON (${outer.errorReason ?? 'unbekannt'}). Zeige lesbaren Text-Fallback.`
    );
    return { lesson: buildReadableFallbackLesson(rawText, meta) };
  }

  return { lesson: null };
}

export async function requestGenerateDozentenLesson(
  req: DozentenGenerateRequest,
  legacyToken?: string | null
): Promise<DozentenStudioLesson> {
  const token = await resolveAdminBearerToken(legacyToken);
  if (!token) {
    throw new Error('Bitte melde dich zuerst als Prof. Khalid (Admin) an.');
  }

  const fallbackMeta: DozentenFallbackMeta = {
    topic: req.topic,
    categoryLabel: req.categoryLabel,
    level: req.level,
    supportLang: req.supportLang,
    includeLesson: req.includeLesson,
    includeExercises: req.includeExercises,
    includeSolutions: req.includeSolutions,
    exerciseCount: req.exerciseCount,
    exerciseTypes: req.exerciseTypes,
  };

  let lastDiagnostic = '';

  // TIER 1: Dedicated Dozenten-Studio Gemini Endpoint (/api/admin/dozenten-studio/generate)
  // Includes up to 2 automatic retries on transient network hiccups or 503 high-demand spikes.
  const primaryEndpoint = resolveSelectionTranslateApiUrl('/api/admin/dozenten-studio/generate');
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(primaryEndpoint, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(req),
      });

      const contentType = response.headers.get('content-type') || '';
      const rawText = await response.text();
      const isHtml = isHtmlDocumentResponse(rawText, contentType);

      if (response.status === 401 || response.status === 403) {
        const parsedErr = parseDozentenJsonRobust(rawText).parsed;
        const errMsg =
          typeof parsedErr?.error === 'string'
            ? parsedErr.error
            : 'Admin-Sitzung abgelaufen. Bitte melde dich erneut als Prof. Khalid (Admin) an.';
        throw new Error(errMsg);
      }

      if (response.ok && !isHtml) {
        const { lesson, serverError } = tryExtractLessonFromPayload(
          rawText,
          fallbackMeta,
          primaryEndpoint
        );
        if (lesson) {
          return lesson;
        }
        lastDiagnostic = serverError
          ? `${primaryEndpoint}: ${serverError}`
          : `${primaryEndpoint} lieferte leere Antwort (Status ${response.status})`;
        console.warn(`[DozentenStudio] Tier 1 Versuch ${attempt} fehlgeschlagen: ${lastDiagnostic}`);
        if (
          attempt < 3 &&
          /503|ausgelastet|high demand|UNAVAILABLE|temporär/i.test(lastDiagnostic)
        ) {
          await new Promise((resolve) => setTimeout(resolve, 1_200 * attempt));
          continue;
        }
        break;
      }

      const parsedErr = !isHtml ? parseDozentenJsonRobust(rawText).parsed : null;
      const apiErr = typeof parsedErr?.error === 'string' ? parsedErr.error : '';
      lastDiagnostic = isHtml
        ? `${primaryEndpoint} lieferte HTML statt JSON (Status ${response.status})`
        : `${primaryEndpoint} Status ${response.status}: ${apiErr || rawText.slice(0, 160)}`;
      console.warn(`[DozentenStudio] Tier 1 Versuch ${attempt} fehlgeschlagen: ${lastDiagnostic}`);
      if (attempt < 3 && (response.status === 502 || response.status === 503 || response.status === 504)) {
        await new Promise((resolve) => setTimeout(resolve, 1_200 * attempt));
        continue;
      }
      break;
    } catch (err) {
      if (err instanceof Error && /Admin-Sitzung|Bitte melde dich/i.test(err.message)) {
        throw err;
      }
      const msg = err instanceof Error ? err.message : String(err);
      lastDiagnostic = `Netzwerkfehler bei ${primaryEndpoint}: ${msg}`;
      console.warn(`[DozentenStudio] Tier 1 Versuch ${attempt} Fehler: ${lastDiagnostic}`);
      if (
        attempt < 3 &&
        /NetworkError|Failed to fetch|Load failed|timeout|aborted/i.test(msg)
      ) {
        await new Promise((resolve) => setTimeout(resolve, 1_000 * attempt));
        continue;
      }
      break;
    }
  }

  // TIER 2: Fallback to live /api/ai-assistant route (same working Gemini backend as Deutschland-Assistent)
  const assistantEndpoint = resolveSelectionTranslateApiUrl('/api/ai-assistant');
  try {
    const response = await fetch(assistantEndpoint, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'user',
            text: buildCompactAssistantLessonPrompt(req),
          },
        ],
        context: {
          level: req.level,
          category: 'dozenten-studio',
          exerciseTitle: req.topic,
        },
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    const rawText = await response.text();
    const isHtml = isHtmlDocumentResponse(rawText, contentType);

    if (response.ok && !isHtml) {
      const { lesson } = tryExtractLessonFromPayload(rawText, fallbackMeta, assistantEndpoint);
      if (lesson) {
        return lesson;
      }
    }

    const reason = isHtml
      ? `${assistantEndpoint} lieferte HTML statt JSON (Status ${response.status})`
      : `${assistantEndpoint} Status ${response.status}: ${rawText.slice(0, 140)}`;
    lastDiagnostic = `${lastDiagnostic} | Tier 2: ${reason}`;
    console.warn(`[DozentenStudio] Tier 2 fehlgeschlagen: ${reason}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    lastDiagnostic = `${lastDiagnostic} | Tier 2 Netzwerkfehler: ${msg}`;
    console.warn(`[DozentenStudio] Tier 2 Fehler: ${msg}`);
  }

  // TIER 3: Deterministic GoGermany Grammatik-Generator fallback (never leaves Prof. Khalid with an empty error)
  return buildDeterministicLocalFallbackLesson(req, fallbackMeta, lastDiagnostic);
}

/**
 * Prints an official GoGermany A4 Schüler-Arbeitsblatt, Lösungsblatt, or Complete pack (sheets + solutions)
 * via a hidden sandboxed iframe (never uses window.open).
 */
export function printDozentenLessonA4(
  lesson: DozentenStudioLesson,
  mode: DozentenPrintMode
): void {
  if (typeof document === 'undefined') return;
  const html = buildDozentenA4PrintHtml(lesson, mode);

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  iframe.title =
    mode === 'solutions'
      ? 'GoGermany Lösungsblatt A4'
      : mode === 'worksheets'
        ? 'GoGermany Übungsblätter A4'
        : mode === 'complete'
          ? 'GoGermany Komplettes Paket A4'
          : 'GoGermany Schüler-Material A4';

  const cleanup = () => {
    window.setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 1200);
  };

  iframe.onload = () => {
    try {
      const win = iframe.contentWindow;
      if (win) {
        win.focus();
        win.print();
      }
    } finally {
      cleanup();
    }
  };

  iframe.srcdoc = html;
  document.body.appendChild(iframe);
}
