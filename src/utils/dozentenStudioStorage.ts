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
  DozentenStudioLesson,
} from '../types/dozentenStudio';
import {
  buildDozentenA4PrintHtml,
  buildReadableFallbackLesson,
  getExerciseTypeLabel,
  normalizeDozentenExerciseCount,
  normalizeDozentenExerciseTypes,
  normalizeDozentenLevel,
  normalizeDozentenSupportLang,
  parseDozentenJsonRobust,
  sanitizeDozentenLesson,
  type DozentenFallbackMeta,
} from './dozentenStudioLogic';
import { generateCustomWorksheet, getTopicsForLevel } from './exerciseGeneratorEngine';
import { resolveSelectionTranslateApiUrl } from './selectionTranslateLogic';

const COLLECTION_NAME = 'dozenten_studio_lessons';
const LOCAL_STORAGE_KEY = 'gogermany_dozenten_studio_lessons_v1';

function toIsoTimestamp(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    const fn = (val as { toDate?: () => Date }).toDate;
    if (typeof fn === 'function') return fn().toISOString();
  }
  return new Date().toISOString();
}

/**
 * Recursively strips `undefined` values because Firestore rejects `undefined` in document maps/arrays.
 */
function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return value;
}

function hydrateLessonFromRaw(raw: Record<string, unknown>): DozentenStudioLesson {
  const topic = typeof raw.topic === 'string' && raw.topic.trim() ? raw.topic : 'Deutsch-Lektion';
  const categoryLabel =
    typeof raw.categoryLabel === 'string' && raw.categoryLabel.trim()
      ? raw.categoryLabel
      : 'Dozenten-Studio';
  const level = normalizeDozentenLevel(raw.level);
  const supportLang = normalizeDozentenSupportLang(raw.supportLang);
  const exerciseTypes = normalizeDozentenExerciseTypes(raw.exerciseTypes);

  return sanitizeDozentenLesson(
    {
      ...raw,
      createdAt: toIsoTimestamp(raw.createdAt),
      updatedAt: toIsoTimestamp(raw.updatedAt),
    },
    {
      id: typeof raw.id === 'string' ? raw.id : undefined,
      topic,
      categoryLabel,
      level,
      supportLang,
      includeLesson: raw.includeLesson !== false,
      includeExercises: raw.includeExercises !== false,
      includeSolutions: raw.includeSolutions !== false,
      exerciseCount: normalizeDozentenExerciseCount(raw.exerciseCount),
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

function upsertLocalDozentenLesson(lesson: DozentenStudioLesson): void {
  const existing = loadLocalDozentenLessons();
  const next = [lesson, ...existing.filter((item) => item.id !== lesson.id)];
  saveLocalDozentenLessons(next);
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

  const baseFields: Record<string, unknown> = stripUndefinedDeep({
    title: enriched.title,
    topic: enriched.topic,
    categoryLabel: enriched.categoryLabel,
    level: enriched.level,
    supportLang: enriched.supportLang,
    includeLesson: enriched.includeLesson,
    includeExercises: enriched.includeExercises,
    includeSolutions: enriched.includeSolutions,
    exerciseCount: Math.min(enriched.exercises.length, 75),
    exerciseTypes: enriched.exerciseTypes.slice(0, 7),
    exercises: enriched.exercises.slice(0, 75),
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
  removeLocalDozentenLesson(lessonId);
  if (!auth.currentUser?.uid) return;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, lessonId));
  } catch {
    // Local deletion already succeeded
  }
}

async function resolveAdminBearerToken(legacyToken?: string | null): Promise<string> {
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
  const supportNote =
    req.supportLang === 'ar'
      ? 'Ergänze arabische Übersetzungen/Erklärungen in introSupport, explanationSupport, tipSupport und translationSupport.'
      : req.supportLang === 'fr'
        ? 'Ergänze französische Übersetzungen/Erklärungen in introSupport, explanationSupport, tipSupport und translationSupport.'
        : 'Sprache: nur Deutsch (Support-Felder leer lassen).';

  const typeList = req.exerciseTypes
    .map((t) => `${t} (${getExerciseTypeLabel(t)})`)
    .join(', ');

  const listHint =
    req.selectedListItems && req.selectedListItems.length > 0
      ? `\nWichtige Einträge aus der Liste einbauen: ${req.selectedListItems.slice(0, 15).join('; ')}.`
      : '';

  const notesHint = req.customNotes ? `\nDozenten-Hinweise: ${req.customNotes}` : '';

  return `Du bist ein DaF-Grammatikautor für das Dozenten-Studio von GoGermany (gogermany.eu) im Stil von mein-deutschbuch.de. Antworte AUSSCHLIESSLICH mit gültigem JSON (keine Einleitung, kein Markdown-Codeblock, kein Text außerhalb des JSON).
Thema: ${req.topic}
Kategorie: ${req.categoryLabel}
Niveau: ${req.level}
${supportNote}${listHint}${notesHint}

Erstelle eine hochstrukturierte Grammatik-Lektion und umfangreiche Übungen als JSON:
{
  "title": "Reiner Titel des Themas ohne Einleitung",
  "lessonPart": {
    "introDe": "Direkte sachliche Einführung ohne Vorrede",
    "introSupport": "string",
    "learningGoals": ["3-4 Lernziele"],
    "tables": [
      {"title": "Satzbau-Tabelle", "headers": ["Position 1", "Finites Verb (Pos. 2)", "Mittelfeld", "Satzende (Infinitiv / Partizip)"], "rows": [["Ich", "muss", "heute lange", "arbeiten."]]},
      {"title": "Formen- & Konjugationstabelle", "headers": ["Person", "..."], "rows": [["ich", "..."]]}
    ],
    "detailedSections": [
      {
        "heading": "1. Einzelthema / Verb",
        "summaryDe": "Kurze Übersicht",
        "summarySupport": "string",
        "usages": [
          {
            "meaningTitle": "Konkrete Bedeutung (z. B. Erlaubnis / Verbot / Fähigkeit)",
            "meaningSupport": "string",
            "examples": [
              {"sentence": "Authentischer Beispielsatz mit [[Hervorhebung]]", "contextNote": "kurze Erklärung für Klammer ( ... )", "translationSupport": "string"}
            ]
          }
        ]
      }
    ],
    "specialCases": [{"title": "Sonderfall / Ausnahme", "explanationDe": "Klare Regel", "explanationSupport": "string", "examples": ["Beispielsatz"]}],
    "rules": [{"stepNumber": 1, "title": "Satzbauregel", "explanationDe": "string", "explanationSupport": "string", "formula": "string", "signalWords": ["string"]}],
    "merksaetze": ["4-5 Merksätze"],
    "typicalMistakes": [{"wrong": "string", "correct": "string", "tipDe": "string", "tipSupport": "string"}],
    "examples": [{"german": "string mit [[Hervorhebung]]", "translationSupport": "string", "grammarNote": "string"}]
  },
  "exerciseBlocks": [
    {
      "blockNumber": 1,
      "partLabel": "A",
      "layout": "wordbank",
      "title": "A) Grundformen im Präsens einsetzen.",
      "type": "lueckentext",
      "typeLabel": "Lückentext (Präsens mit Wortkasten)",
      "instruction": "Setzen Sie die passenden Formen aus dem Wortkasten im Präsens richtig ein.",
      "wordBank": ["10-12 alphabetisch sortierte Grundformen"],
      "items": [{"number": 1, "prompt": "Satz im Präsens mit Schreiblinie ______________ .", "answer": "Lösung", "explanation": "kurz"}]
    },
    {
      "blockNumber": 2,
      "partLabel": "B",
      "layout": "lueckentext-double-gap",
      "title": "B) Modalverb + Vollverb im Satz (2 Lücken).",
      "type": "lueckentext",
      "typeLabel": "Lückentext (2 Lücken)",
      "instruction": "Ergänzen Sie das passende Modalverb (Position 2) und das Vollverb (Satzende) in der richtigen Form.",
      "items": [{"number": 10, "prompt": "Morgen ______________ wir früh ______________ . (müssen / aufstehen)", "answer": "müssen / aufstehen", "explanation": "kurz"}]
    },
    {
      "blockNumber": 3,
      "partLabel": "C",
      "layout": "wordbank",
      "title": "C) Vergangenheitsformen im Präteritum einsetzen.",
      "type": "lueckentext",
      "typeLabel": "Lückentext (Präteritum mit Wortkasten)",
      "instruction": "Setzen Sie die passenden Verben aus dem Wortkasten im Präteritum richtig ein.",
      "wordBank": ["10-12 alphabetisch sortierte Verben"],
      "items": [{"number": 19, "prompt": "Gestern ______________ er lange arbeiten.", "answer": "musste", "explanation": "kurz"}]
    },
    {
      "blockNumber": 4,
      "partLabel": "D",
      "layout": "lueckentext-context",
      "title": "D) Freies Ergänzen nach Kontext und Bedeutung.",
      "type": "lueckentext",
      "typeLabel": "Lückentext (Kontext & Bedeutung)",
      "instruction": "Ergänzen Sie die passende Form frei anhand des Kontexts bzw. der Bedeutung in Klammern.",
      "items": [{"number": 28, "prompt": "Hier ______________ man nicht rauchen. (Verbot)", "answer": "darf", "explanation": "kurz"}]
    }
  ]
}
Anforderungen: ${req.includeLesson ? 'Teil 1 (lessonPart) ausführlich im Stil von mein-deutschbuch.de: Satzbau-Tabelle (4 Spalten) + Konjugationstabelle, detailedSections mit >=3 Beispielsätzen + contextNote je Regel, plus specialCases.' : 'lessonPart weglassen.'} ${req.includeExercises ? `Erstelle AUSSCHLIESSLICH Lückentext-Übungen mit Schreiblinien (______________) — insgesamt ${req.exerciseCount} Aufgaben durchgehend nummeriert (01. bis ${String(req.exerciseCount).padStart(2, '0')}.) in 4 Blöcken: A (Grundformen Präsens mit Wortkasten), B (Modalverb + Vollverb mit 2 Lücken), C (Vergangenheitsformen Präteritum mit Wortkasten), D (Freies Ergänzen nach Kontext/Bedeutung). Typ-Fokus: ${typeList}. Genau EINE Arbeitsanweisung pro Block!` : 'exerciseBlocks: [].'}`;
}

function buildDeterministicLocalFallbackLesson(
  req: DozentenGenerateRequest,
  meta: DozentenFallbackMeta,
  diagnosticReason: string
): DozentenStudioLesson {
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

  const worksheet = generateCustomWorksheet({
    level: req.level,
    selectedTopicIds: selectedIds,
    sublevelFilter: 'ALL',
    format: 'fill',
    count: req.includeExercises ? req.exerciseCount : 5,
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

  const exercises = req.includeExercises
    ? worksheet.items.slice(0, req.exerciseCount).map((item, idx) => {
        if (item.type === 'mc') {
          const correctOption =
            item.options.find((o) => o.key === item.correctKey)?.label || item.options[0]?.label || '—';
          return {
            number: idx + 1,
            type: 'lueckentext' as const,
            typeLabel: getExerciseTypeLabel('lueckentext'),
            instruction: 'Ergänzen Sie die passende Form auf die Schreiblinie.',
            prompt: `${item.sentenceBefore} ______________ ${item.sentenceAfter}`.replace(/\s+/g, ' ').trim(),
            answer: correctOption,
            explanation: item.explanation,
          };
        }
        const prompt = item.segments.join(' ______________ ').replace(/\s+/g, ' ').trim();
        const answer = item.gaps.map((g) => g.canonicalAnswer).join(' / ');
        return {
          number: idx + 1,
          type: 'lueckentext' as const,
          typeLabel: getExerciseTypeLabel('lueckentext'),
          instruction: worksheet.exerciseInstruction || 'Ergänzen Sie die passende Form auf die Schreiblinie.',
          prompt,
          hint: item.hint,
          answer,
          explanation: item.explanation,
        };
      })
    : [];

  const rules = worksheet.tables.slice(0, 3).map((t, idx) => ({
    stepNumber: idx + 1,
    title: t.title,
    explanationDe: t.quickTip || t.subtitle || `Überblick zu ${req.topic} auf Niveau ${req.level}.`,
    signalWords: t.columns.map((c) => c.label).slice(0, 5),
  }));

  const examples = exercises.slice(0, 6).map((ex) => ({
    german: ex.prompt.replace(/_{4,}/g, `[[${ex.answer}]]`),
    grammarNote: ex.explanation,
  }));

  console.warn(
    `[DozentenStudio] KI-Backend temporär nicht erreichbar (${diagnosticReason}). Nutze lokalen GoGermany Grammatik-Generator als Fallback.`
  );

  return sanitizeDozentenLesson(
    {
      title: `${req.topic} (${req.level})`,
      lessonPart: req.includeLesson
        ? {
            introDe:
              bestTopic?.summary ||
              `Strukturiertes Unterrichtsmaterial zum Thema „${req.topic}“ auf GER-Niveau ${req.level}.`,
            learningGoals: [
              `Kernstrukturen zum Thema „${req.topic}“ auf Niveau ${req.level} sicher anwenden.`,
              'Typische Fehler in Prüfungen und im Alltag gezielt vermeiden.',
              'Übungen interaktiv im Unterricht besprechen und als A4-Arbeitsblatt einsetzen.',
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
      exercises,
      fallbackNotice:
        'Hinweis: Der KI-Dienst war kurzfristig stark ausgelastet oder nicht erreichbar – die Lektion wurde direkt über den integrierten GoGermany Grammatik-Generator erstellt. Du kannst sie sofort nutzen oder in wenigen Sekunden erneut per KI generieren.',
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
      !obj.exercises &&
      !obj.exerciseBlocks
    ) {
      return { lesson: null, serverError: obj.error };
    }

    // Case 1: { lesson: { ... } }
    if (obj.lesson && typeof obj.lesson === 'object' && !Array.isArray(obj.lesson)) {
      return { lesson: sanitizeDozentenLesson(obj.lesson as Record<string, unknown>, meta) };
    }

    // Case 2: Direct lesson object { title, lessonPart, exercises / exerciseBlocks }
    if (
      typeof obj.title === 'string' &&
      (obj.lessonPart !== undefined ||
        Array.isArray(obj.exercises) ||
        Array.isArray(obj.exerciseBlocks))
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
  // Includes 1 automatic retry if Gemini reports a transient 503 high-demand spike.
  const primaryEndpoint = resolveSelectionTranslateApiUrl('/api/admin/dozenten-studio/generate');
  for (let attempt = 1; attempt <= 2; attempt += 1) {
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
          attempt === 1 &&
          /503|ausgelastet|high demand|UNAVAILABLE|temporär/i.test(lastDiagnostic)
        ) {
          await new Promise((resolve) => setTimeout(resolve, 2_000));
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
      break;
    } catch (err) {
      if (err instanceof Error && /Admin-Sitzung|Bitte melde dich/i.test(err.message)) {
        throw err;
      }
      const msg = err instanceof Error ? err.message : String(err);
      lastDiagnostic = `Netzwerkfehler bei ${primaryEndpoint}: ${msg}`;
      console.warn(`[DozentenStudio] Tier 1 Fehler: ${lastDiagnostic}`);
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
 * Prints an A4-formatted Schüler-Arbeitsblatt or Lösungsblatt via a hidden sandboxed iframe
 * (never uses window.open, cleanly compatible with iframe & desktop/mobile browsers).
 */
export function printDozentenLessonA4(
  lesson: DozentenStudioLesson,
  mode: 'student' | 'solutions'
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
  iframe.title = mode === 'student' ? 'Schüler-Arbeitsblatt A4' : 'Lösungsblatt A4';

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
