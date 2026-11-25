import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

const ALLOWLISTED_DOZENT_EMAILS = new Set([
  'prof.khalid.de@gmail.com',
  'khalid@example.com',
]);

export interface FirebaseRuntimeConfig {
  projectId: string;
  firestoreDatabaseId: string;
}

export interface VerifiedFirebaseToken {
  uid: string;
  email: string;
  emailVerified: boolean;
  name?: string;
  isDozentEmail: boolean;
}

export interface ExerciseMetadataLite {
  id: string;
  level: string;
  category: string;
  title: string;
}

export interface ChatbotKnowledgeItem {
  id: string;
  title: string;
  category: string;
  level: string;
  content: string;
  published: boolean;
}

export type FaqTopic =
  | 'grammatik'
  | 'wortschatz'
  | 'pruefung'
  | 'schreiben'
  | 'sprechen'
  | 'ausbildung'
  | 'lernplan'
  | 'kurse'
  | 'sonstiges';

export type FaqLanguage = 'de' | 'ar' | 'darija' | 'fr' | 'en';

export interface ServerStudentProfileDoc {
  uid: string;
  name: string;
  email: string;
  role: 'teilnehmer' | 'dozent';
  status: 'pending' | 'active' | 'paused' | 'rejected' | 'deleted';
  targetLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  allowedLevels: string[];
  preferredProvider: 'telc' | 'goethe' | 'oesd';
  uiLanguage: 'de' | 'ar';
  progressMap: Record<
    string,
    { exerciseId?: string; completed?: boolean; score?: number; maxScore?: number; lastUpdated?: string }
  >;
  vocabMastery: Record<string, { status?: string }>;
  writingEvaluations: Array<{
    taskTitle?: string;
    level?: string;
    provider?: string;
    estimatedPercentage?: number;
    strengths?: string[];
    weaknesses?: string[];
    submittedAt?: string;
  }>;
  speakingEvaluations: Array<{
    taskTitle?: string;
    level?: string;
    provider?: string;
    estimatedPercentage?: number;
    strengths?: string[];
    weaknesses?: string[];
    submittedAt?: string;
  }>;
  simulationHistory: Array<{
    title?: string;
    level?: string;
    provider?: string;
    percentage?: number;
    passed?: boolean;
    completedAt?: string;
  }>;
  assignments: Array<{
    id?: string;
    title?: string;
    level?: string;
    provider?: string;
    module?: string;
    instructions?: string;
    dueDate?: string;
    status?: string;
  }>;
}

export interface PersonalizedProfileSnapshot {
  studentName: string;
  role: 'teilnehmer' | 'dozent';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  allowedLevels: string[];
  preferredProvider: 'telc' | 'goethe' | 'oesd';
  courseLabel: string;
  completedCount: number;
  totalLevelExercises: number;
  progressPercent: number;
  completedLessonTitles: string[];
  openLessonTitles: string[];
  examResults: string[];
  strengths: string[];
  weaknesses: string[];
  openAssignments: Array<{
    title: string;
    level: string;
    module: string;
    dueDate?: string;
    instructions?: string;
  }>;
  completedAssignmentsCount: number;
  knownVocabCount: number;
  reviewVocabCount: number;
}

let cachedConfig: FirebaseRuntimeConfig | null = null;
let cachedCerts: { certs: Record<string, string>; expiresAt: number } | null = null;

export function loadFirebaseRuntimeConfig(): FirebaseRuntimeConfig {
  if (cachedConfig) return cachedConfig;

  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
    path.resolve(currentDir, 'firebase-applet-config.json'),
    path.resolve(currentDir, '..', 'firebase-applet-config.json'),
  ];

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as {
        projectId?: string;
        firestoreDatabaseId?: string;
      };
      if (parsed.projectId) {
        cachedConfig = {
          projectId: parsed.projectId,
          firestoreDatabaseId: parsed.firestoreDatabaseId || '(default)',
        };
        return cachedConfig;
      }
    }
  }

  throw new Error('firebase-applet-config.json konnte auf dem Server nicht gefunden werden.');
}

function base64UrlToBuffer(input: string): Buffer {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64');
}

function parseJsonSegment<T>(segment: string): T | null {
  try {
    return JSON.parse(base64UrlToBuffer(segment).toString('utf8')) as T;
  } catch {
    return null;
  }
}

export function validateFirebaseTokenClaims(
  payload: Record<string, unknown>,
  projectId: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): VerifiedFirebaseToken | null {
  if (!payload || typeof payload !== 'object') return null;

  const aud = payload.aud;
  const iss = payload.iss;
  const sub = payload.sub;
  const exp = payload.exp;
  const iat = payload.iat;
  const email = payload.email;
  const emailVerified = payload.email_verified;

  if (aud !== projectId) return null;
  if (iss !== `https://securetoken.google.com/${projectId}`) return null;
  if (typeof exp !== 'number' || exp <= nowSeconds) return null;
  if (typeof iat !== 'number' || iat > nowSeconds + 300) return null;
  if (typeof sub !== 'string' || !/^[a-zA-Z0-9_-]{1,128}$/.test(sub)) return null;
  if (typeof email !== 'string' || email.trim().length < 3 || email.length > 254) return null;
  if (emailVerified !== true) return null;

  const normalizedEmail = email.trim().toLowerCase();
  return {
    uid: sub,
    email: normalizedEmail,
    emailVerified: true,
    name: typeof payload.name === 'string' ? payload.name.trim().slice(0, 120) : undefined,
    isDozentEmail: ALLOWLISTED_DOZENT_EMAILS.has(normalizedEmail),
  };
}

async function fetchGooglePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && cachedCerts && cachedCerts.expiresAt > now) {
    return cachedCerts.certs;
  }

  const res = await fetch(GOOGLE_CERTS_URL, {
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) {
    throw new Error(`Google x509 Zertifikate konnten nicht geladen werden (${res.status}).`);
  }
  const certs = (await res.json()) as Record<string, string>;
  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeMs = maxAgeMatch ? Math.max(60, Number(maxAgeMatch[1])) * 1000 : 300_000;
  cachedCerts = {
    certs,
    expiresAt: now + maxAgeMs,
  };
  return certs;
}

export async function verifyFirebaseIdToken(
  idToken: string
): Promise<VerifiedFirebaseToken | null> {
  if (typeof idToken !== 'string') return null;
  const parts = idToken.trim().split('.');
  if (parts.length !== 3) return null;

  const [headerSeg, payloadSeg, sigSeg] = parts;
  const header = parseJsonSegment<{ alg?: string; kid?: string }>(headerSeg);
  const payload = parseJsonSegment<Record<string, unknown>>(payloadSeg);
  if (!header || !payload) return null;
  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    return null;
  }

  const { projectId } = loadFirebaseRuntimeConfig();
  const validated = validateFirebaseTokenClaims(payload, projectId);
  if (!validated) return null;

  let certs = await fetchGooglePublicCerts(false);
  let certPem = certs[header.kid];
  if (!certPem) {
    certs = await fetchGooglePublicCerts(true);
    certPem = certs[header.kid];
  }
  if (!certPem) return null;

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerSeg}.${payloadSeg}`);
  verifier.end();
  const signature = base64UrlToBuffer(sigSeg);

  if (!verifier.verify(certPem, signature)) {
    return null;
  }

  return validated;
}

/**
 * Recursive decoder for Firestore REST API value objects.
 */
export function decodeFirestoreValue(value: unknown): unknown {
  if (!value || typeof value !== 'object') return undefined;
  const v = value as Record<string, unknown>;
  if ('nullValue' in v) return null;
  if ('stringValue' in v) return String(v.stringValue ?? '');
  if ('booleanValue' in v) return Boolean(v.booleanValue);
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('timestampValue' in v) return String(v.timestampValue ?? '');
  if ('arrayValue' in v) {
    const arr = v.arrayValue as { values?: unknown[] } | undefined;
    return Array.isArray(arr?.values) ? arr.values.map(decodeFirestoreValue) : [];
  }
  if ('mapValue' in v) {
    const map = v.mapValue as { fields?: Record<string, unknown> } | undefined;
    const out: Record<string, unknown> = {};
    if (map?.fields && typeof map.fields === 'object') {
      for (const [k, fieldVal] of Object.entries(map.fields)) {
        out[k] = decodeFirestoreValue(fieldVal);
      }
    }
    return out;
  }
  return undefined;
}

export function decodeFirestoreDocument(
  doc: { name?: string; fields?: Record<string, unknown> } | null | undefined
): Record<string, unknown> | null {
  if (!doc || !doc.fields || typeof doc.fields !== 'object') return null;
  const out: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(doc.fields)) {
    out[key] = decodeFirestoreValue(val);
  }
  if (typeof doc.name === 'string') {
    const segs = doc.name.split('/');
    out.__id = segs[segs.length - 1];
  }
  return out;
}

function normalizeLevel(raw: unknown): 'A1' | 'A2' | 'B1' | 'B2' | 'C1' {
  const s = typeof raw === 'string' ? raw.toUpperCase() : '';
  if (s === 'A1' || s === 'A2' || s === 'B1' || s === 'B2' || s === 'C1') return s;
  return 'A1';
}

function normalizeProvider(raw: unknown): 'telc' | 'goethe' | 'oesd' {
  if (raw === 'goethe' || raw === 'oesd' || raw === 'telc') return raw;
  return 'telc';
}

function normalizeStatus(
  raw: unknown
): 'pending' | 'active' | 'paused' | 'rejected' | 'deleted' {
  if (
    raw === 'pending' ||
    raw === 'active' ||
    raw === 'paused' ||
    raw === 'rejected' ||
    raw === 'deleted'
  ) {
    return raw;
  }
  return 'pending';
}

/**
 * Fetches ONLY the caller's own /users/{verifiedUid} Firestore document using the caller's verified ID token.
 * Firestore security rules independently enforce `isOwner(uid) || isDozent()`.
 */
export async function fetchOwnFirestoreUserProfile(
  idToken: string,
  verifiedUid: string
): Promise<ServerStudentProfileDoc | null> {
  const { projectId, firestoreDatabaseId } = loadFirebaseRuntimeConfig();
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/${encodeURIComponent(firestoreDatabaseId)}/documents/users/${encodeURIComponent(
    verifiedUid
  )}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${idToken}`,
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(8_000),
  });

  if (res.status === 404 || res.status === 403) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Firestore Benutzerprofil konnte nicht geladen werden (${res.status}).`);
  }

  const rawDoc = (await res.json()) as { name?: string; fields?: Record<string, unknown> };
  const decoded = decodeFirestoreDocument(rawDoc);
  if (!decoded) return null;

  return {
    uid: typeof decoded.uid === 'string' ? decoded.uid : verifiedUid,
    name: typeof decoded.name === 'string' && decoded.name.trim() ? decoded.name.trim() : 'Lernende/r',
    email: typeof decoded.email === 'string' ? decoded.email : '',
    role: decoded.role === 'dozent' ? 'dozent' : 'teilnehmer',
    status: normalizeStatus(decoded.status),
    targetLevel: normalizeLevel(decoded.targetLevel),
    allowedLevels: Array.isArray(decoded.allowedLevels)
      ? decoded.allowedLevels.filter((v): v is string => typeof v === 'string')
      : [],
    preferredProvider: normalizeProvider(decoded.preferredProvider),
    uiLanguage: decoded.uiLanguage === 'ar' ? 'ar' : 'de',
    progressMap:
      decoded.progressMap && typeof decoded.progressMap === 'object'
        ? (decoded.progressMap as ServerStudentProfileDoc['progressMap'])
        : {},
    vocabMastery:
      decoded.vocabMastery && typeof decoded.vocabMastery === 'object'
        ? (decoded.vocabMastery as ServerStudentProfileDoc['vocabMastery'])
        : {},
    writingEvaluations: Array.isArray(decoded.writingEvaluations)
      ? (decoded.writingEvaluations as ServerStudentProfileDoc['writingEvaluations'])
      : [],
    speakingEvaluations: Array.isArray(decoded.speakingEvaluations)
      ? (decoded.speakingEvaluations as ServerStudentProfileDoc['speakingEvaluations'])
      : [],
    simulationHistory: Array.isArray(decoded.simulationHistory)
      ? (decoded.simulationHistory as ServerStudentProfileDoc['simulationHistory'])
      : [],
    assignments: Array.isArray(decoded.assignments)
      ? (decoded.assignments as ServerStudentProfileDoc['assignments'])
      : [],
  };
}

/**
 * Fetches published custom chatbot knowledge base articles authored by Prof. Khalid.
 * Uses Firestore REST runQuery filtered by `published == true` with caller's token.
 */
export async function fetchPublishedChatbotKnowledge(
  idToken: string
): Promise<ChatbotKnowledgeItem[]> {
  try {
    const { projectId, firestoreDatabaseId } = loadFirebaseRuntimeConfig();
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      projectId
    )}/databases/${encodeURIComponent(firestoreDatabaseId)}/documents:runQuery`;

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(5_000),
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'chatbot_knowledge' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'published' },
              op: 'EQUAL',
              value: { booleanValue: true },
            },
          },
          limit: 15,
        },
      }),
    });

    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      document?: { name?: string; fields?: Record<string, unknown> };
    }>;

    const items: ChatbotKnowledgeItem[] = [];
    for (const row of rows) {
      const decoded = decodeFirestoreDocument(row.document);
      if (!decoded || decoded.published !== true) continue;
      if (typeof decoded.title !== 'string' || typeof decoded.content !== 'string') continue;
      items.push({
        id: String(decoded.__id || ''),
        title: decoded.title.trim().slice(0, 140),
        category: typeof decoded.category === 'string' ? decoded.category : 'faq',
        level: typeof decoded.level === 'string' ? decoded.level : 'ALL',
        content: decoded.content.trim().slice(0, 1200),
        published: true,
      });
    }
    return items;
  } catch {
    return [];
  }
}

export function classifyFaqTopic(rawText: string): FaqTopic {
  const t = rawText.toLowerCase();
  if (/lernplan|fortschritt|schwäche|schwaeche|wiederhol|hausaufgab|plan|progress|تقدم|خطة/.test(t)) {
    return 'lernplan';
  }
  if (/grammatik|dativ|akkusativ|genitiv|nominativ|passiv|konjunktiv|artikel|präposition|praeposition|nebensatz|relativsatz|verben|قواعد/.test(t)) {
    return 'grammatik';
  }
  if (/wortschatz|vokabel|wort|bedeutet|übersetz|uebersetz|مفردات|كلمة/.test(t)) {
    return 'wortschatz';
  }
  if (/telc|goethe|ösd|oesd|prüfung|pruefung|modelltest|simulation|sprachbausteine|امتحان/.test(t)) {
    return 'pruefung';
  }
  if (/schreib|brief|e-mail|email|korrigier|korrektur|text|كتابة/.test(t)) {
    return 'schreiben';
  }
  if (/sprech|aussprache|dialog|vorstellungsgespräch|interview|محادثة|نطق/.test(t)) {
    return 'sprechen';
  }
  if (/ausbildung|visum|visa|studium|bewerbung|lebenslauf|deutschland|botschaft|تدريب|تأشيرة/.test(t)) {
    return 'ausbildung';
  }
  if (/kurs|fès|fes|online|preis|kosten|anmeld|prof\.?\s*khalid|دورة|تسجيل/.test(t)) {
    return 'kurse';
  }
  return 'sonstiges';
}

export function detectFaqLanguage(rawText: string): FaqLanguage {
  const hasArabicScript = /[\u0600-\u06FF]{3,}/.test(rawText);
  if (hasArabicScript) {
    if (/(بغيت|عافاك|شنو|كيفاش|ديال|واش|مزيان|شرح ليا|دابا)/.test(rawText)) {
      return 'darija';
    }
    return 'ar';
  }
  const lower = rawText.toLowerCase();
  if (/\b(salam|bghit|kifach|chno|afak|dyal|wach|mezian|shrah)\b/.test(lower)) {
    return 'darija';
  }
  if (/\b(bonjour|merci|comment|je veux|allemand|grammaire|examen)\b/.test(lower)) {
    return 'fr';
  }
  if (/\b(hello|please|how do|explain|german|exam|grammar|study plan)\b/.test(lower)) {
    return 'en';
  }
  return 'de';
}

export function sanitizeFaqPreview(rawText: string): string {
  const scrubbed = rawText
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[E-Mail]')
    .replace(/\+?\d[\d\s\-()]{6,}\d/g, '[Telefon]')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const clipped = scrubbed.slice(0, 195).trim();
  return clipped.length >= 2 ? clipped : 'Anfrage';
}

/**
 * Best-effort server-timestamped FAQ analytics log written under the caller's own UID.
 */
export async function logChatbotFaqQuery(
  idToken: string,
  params: {
    uid: string;
    question: string;
    level?: string;
  }
): Promise<void> {
  try {
    const { projectId, firestoreDatabaseId } = loadFirebaseRuntimeConfig();
    const logId = `faq_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const validLevels = new Set(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
    const normalizedLvl =
      params.level && validLevels.has(params.level.toUpperCase())
        ? params.level.toUpperCase()
        : 'ALL';

    const docPath = `projects/${projectId}/databases/${firestoreDatabaseId}/documents/chatbot_faq_logs/${logId}`;
    const commitUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      projectId
    )}/databases/${encodeURIComponent(firestoreDatabaseId)}/documents:commit`;

    await fetch(commitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(4_000),
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: docPath,
              fields: {
                uid: { stringValue: params.uid },
                topic: { stringValue: classifyFaqTopic(params.question) },
                level: { stringValue: normalizedLvl },
                language: { stringValue: detectFaqLanguage(params.question) },
                questionPreview: { stringValue: sanitizeFaqPreview(params.question) },
              },
            },
            updateTransforms: [
              {
                fieldPath: 'createdAt',
                setToServerValue: 'REQUEST_TIME',
              },
            ],
            currentDocument: { exists: false },
          },
        ],
      }),
    });
  } catch {
    // Analytics logging must never interrupt the student's chat experience
  }
}

const CATEGORY_LABELS: Record<string, string> = {
  'lesen-1': 'Lesen Teil 1',
  'lesen-2': 'Lesen Teil 2',
  'lesen-3': 'Lesen Teil 3',
  'sprachbausteine-1': 'Sprachbausteine Teil 1',
  'sprachbausteine-2': 'Sprachbausteine Teil 2',
  hoeren: 'Hören',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
  grammatik: 'Grammatik',
  tipps: 'Prüfungstipps',
  modelltest: 'Modelltest',
};

const PROVIDER_LABELS: Record<'telc' | 'goethe' | 'oesd', string> = {
  telc: 'telc Deutsch',
  goethe: 'Goethe-Zertifikat',
  oesd: 'ÖSD',
};

const LEVEL_DIDACTIC_GUIDES: Record<'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2', string> = {
  A1: 'A1-Anpassung: Verwende sehr einfache, klare Sätze, kurze Erklärungen (gerne mit Arabisch/Darija-Hilfe auf Wunsch) und leichte, motivierende Mini-Übungen.',
  A2: 'A2-Anpassung: Biete strukturierte Grammatik- und Wortschatzübungen für den Alltag (Perfekt, Modalverben, Wechselpräpositionen, einfache Nebensätze).',
  B1: 'B1-Anpassung: Trainiere aktiv Schreib- und Sprechfähigkeiten (Briefe/E-Mails, Meinungsäußerung, Gemeinsam etwas planen, Konnektoren, Relativsätze).',
  B2: 'B2-Anpassung: Biete anspruchsvolle telc-, Goethe- und ÖSD-Prüfungssimulationen, präzise Fehlerkorrektur, formelle Redemittel, Passiv und Konjunktiv II.',
  C1: 'C1-Anpassung: Arbeite mit akademischen Texten, anspruchsvoller Grammatik (Nominalstil, Partizipialattribute, Konjunktiv I), Nuancen und strukturierten Diskussionsthemen.',
  C2: 'C2-Anpassung: Trainiere nahezu muttersprachliche Präzision, Stilistik, Rhetorik, Wissenschaftssprache, idiomatische Feinheiten sowie Goethe GDS / ÖSD C2.',
};

/**
 * Pure function that computes a grounded, zero-hallucination snapshot of a student's real learning state.
 */
export function computePersonalizedProfileSnapshot(
  profile: ServerStudentProfileDoc,
  allExercises: ExerciseMetadataLite[]
): PersonalizedProfileSnapshot {
  const level = profile.targetLevel;
  const levelExercises = allExercises.filter((ex) => ex.level === level);
  const exerciseById = new Map(allExercises.map((ex) => [ex.id, ex]));

  const completedEntries = Object.entries(profile.progressMap || {}).filter(
    ([, p]) => p && p.completed === true
  );
  const completedIdSet = new Set(completedEntries.map(([id]) => id));

  const completedInLevel = levelExercises.filter((ex) => completedIdSet.has(ex.id));
  const openInLevel = levelExercises.filter((ex) => !completedIdSet.has(ex.id));

  const completedLessonTitles = completedEntries
    .sort((a, b) => (b[1].lastUpdated || '').localeCompare(a[1].lastUpdated || ''))
    .slice(0, 6)
    .map(([id, entry]) => {
      const meta = exerciseById.get(id);
      const label = meta
        ? `${meta.level} ${meta.title.replace(/\n/g, ' ')}`
        : id;
      if (typeof entry.score === 'number' && typeof entry.maxScore === 'number' && entry.maxScore > 0) {
        const pct = Math.round((entry.score / entry.maxScore) * 100);
        return `${label} (${entry.score}/${entry.maxScore} · ${pct}%)`;
      }
      return label;
    });

  const openLessonTitles = openInLevel
    .slice(0, 6)
    .map((ex) => `${ex.level} ${CATEGORY_LABELS[ex.category] || ex.category}: ${ex.title.replace(/\n/g, ' ')}`);

  // Compute real category averages for strengths & weaknesses
  const categoryStats = new Map<string, { scoreSum: number; maxSum: number; count: number }>();
  for (const [id, entry] of completedEntries) {
    if (
      typeof entry.score !== 'number' ||
      typeof entry.maxScore !== 'number' ||
      entry.maxScore <= 0
    ) {
      continue;
    }
    const meta = exerciseById.get(id);
    const catLabel = meta ? CATEGORY_LABELS[meta.category] || meta.category : 'Übungen';
    const cur = categoryStats.get(catLabel) ?? { scoreSum: 0, maxSum: 0, count: 0 };
    cur.scoreSum += entry.score;
    cur.maxSum += entry.maxScore;
    cur.count += 1;
    categoryStats.set(catLabel, cur);
  }

  const strengthsSet = new Set<string>();
  const weaknessesSet = new Set<string>();

  for (const [catLabel, stat] of categoryStats.entries()) {
    const pct = Math.round((stat.scoreSum / stat.maxSum) * 100);
    if (pct >= 75) {
      strengthsSet.add(`${catLabel} (${pct}% Ø)`);
    } else if (pct < 65) {
      weaknessesSet.add(`${catLabel} (${pct}% Ø)`);
    }
  }

  const examResults: string[] = [];
  for (const sim of (profile.simulationHistory || []).slice(0, 4)) {
    const pct = typeof sim.percentage === 'number' ? `${sim.percentage}%` : 'abgeschlossen';
    const verdict = sim.passed === true ? 'bestanden' : sim.passed === false ? 'nicht bestanden' : '';
    examResults.push(
      `Simulation ${sim.provider ? sim.provider.toUpperCase() : ''} ${sim.level || level}: ${
        sim.title || 'Modellprüfung'
      } – ${pct}${verdict ? ` (${verdict})` : ''}`.trim()
    );
  }
  for (const ev of (profile.writingEvaluations || []).slice(0, 3)) {
    if (typeof ev.estimatedPercentage === 'number') {
      examResults.push(
        `Schreiben ${ev.level || level} (${ev.taskTitle || 'Aufgabe'}): ${ev.estimatedPercentage}%`
      );
    }
    for (const s of (ev.strengths || []).slice(0, 2)) {
      if (typeof s === 'string' && s.trim()) strengthsSet.add(s.trim().slice(0, 90));
    }
    for (const w of (ev.weaknesses || []).slice(0, 2)) {
      if (typeof w === 'string' && w.trim()) weaknessesSet.add(w.trim().slice(0, 90));
    }
  }
  for (const fb of (profile.speakingEvaluations || []).slice(0, 3)) {
    if (typeof fb.estimatedPercentage === 'number') {
      examResults.push(
        `Sprechen ${fb.level || level} (${fb.taskTitle || 'Prüfung'}): ${fb.estimatedPercentage}%`
      );
    }
    for (const s of (fb.strengths || []).slice(0, 2)) {
      if (typeof s === 'string' && s.trim()) strengthsSet.add(s.trim().slice(0, 90));
    }
    for (const w of (fb.weaknesses || []).slice(0, 2)) {
      if (typeof w === 'string' && w.trim()) weaknessesSet.add(w.trim().slice(0, 90));
    }
  }

  const openAssignments = (profile.assignments || [])
    .filter((a) => a && a.status !== 'completed' && typeof a.title === 'string' && a.title.trim())
    .slice(0, 8)
    .map((a) => ({
      title: String(a.title).trim().slice(0, 120),
      level: String(a.level || level),
      module: String(a.module || 'Übung'),
      dueDate: typeof a.dueDate === 'string' && a.dueDate.trim() ? a.dueDate.trim() : undefined,
      instructions:
        typeof a.instructions === 'string' && a.instructions.trim()
          ? a.instructions.trim().slice(0, 220)
          : undefined,
    }));

  const completedAssignmentsCount = (profile.assignments || []).filter(
    (a) => a && a.status === 'completed'
  ).length;

  const vocabValues = Object.values(profile.vocabMastery || {});
  const knownVocabCount = vocabValues.filter((v) => v?.status === 'known').length;
  const reviewVocabCount = vocabValues.filter((v) => v?.status === 'review').length;

  const totalLevelExercises = levelExercises.length;
  const progressPercent =
    totalLevelExercises > 0
      ? Math.min(100, Math.round((completedInLevel.length / totalLevelExercises) * 100))
      : 0;

  return {
    studentName: profile.name,
    role: profile.role,
    level,
    allowedLevels: profile.allowedLevels,
    preferredProvider: profile.preferredProvider,
    courseLabel: `${PROVIDER_LABELS[profile.preferredProvider]} ${level}`,
    completedCount: completedEntries.length,
    totalLevelExercises,
    progressPercent,
    completedLessonTitles,
    openLessonTitles,
    examResults,
    strengths: Array.from(strengthsSet).slice(0, 6),
    weaknesses: Array.from(weaknessesSet).slice(0, 6),
    openAssignments,
    completedAssignmentsCount,
    knownVocabCount,
    reviewVocabCount,
  };
}

export function formatPersonalizedProfileForPrompt(
  snapshot: PersonalizedProfileSnapshot
): string {
  const lines: string[] = [
    '[PERSONALISIERTES SCHÜLERPROFIL AUS DER GOGERMANY-DATENBANK — NUR ECHTE DATEN VERWENDEN, NIEMALS ERGEBNISSE ODER FORTSCHRITTE ERFINDEN]',
    `- Name: ${snapshot.studentName}${snapshot.role === 'dozent' ? ' (Dozent / Admin)' : ''}`,
    `- Aktuelles Zielniveau: ${snapshot.level}`,
    `- Aktueller Kurs / Prüfungsfokus: ${snapshot.courseLabel}`,
    `- Freigeschaltete Sprachniveaus: ${
      snapshot.role === 'dozent'
        ? 'Alle (A1–C2, Dozent)'
        : snapshot.allowedLevels.length > 0
          ? snapshot.allowedLevels.join(', ')
          : 'Derzeit keine (Deutsch-Lernzentrum A1–C2 frei offen)'
    }`,
    `- Lernfortschritt (${snapshot.level}): ${snapshot.progressPercent}% (${snapshot.completedCount} Übungen insgesamt abgeschlossen, ${snapshot.totalLevelExercises} Übungen im Niveau ${snapshot.level})`,
    `- Wortschatz-Status: ${snapshot.knownVocabCount} beherrscht, ${snapshot.reviewVocabCount} zur Wiederholung markiert`,
    `- Zuletzt abgeschlossene Lektionen: ${
      snapshot.completedLessonTitles.length > 0
        ? snapshot.completedLessonTitles.join('; ')
        : 'Noch keine Lektionen abgeschlossen'
    }`,
    `- Noch offene Lektionen (${snapshot.level}): ${
      snapshot.openLessonTitles.length > 0
        ? snapshot.openLessonTitles.join('; ')
        : 'Alle Lektionen dieses Niveaus bereits bearbeitet'
    }`,
    `- Echte Prüfungsergebnisse & Bewertungen: ${
      snapshot.examResults.length > 0
        ? snapshot.examResults.join('; ')
        : 'Noch keine Prüfungsergebnisse oder Simulationen gespeichert (KEINE Ergebnisse erfinden!)'
    }`,
    `- Erkannte Stärken: ${
      snapshot.strengths.length > 0
        ? snapshot.strengths.join('; ')
        : 'Noch nicht genügend Bewertungsdaten vorhanden'
    }`,
    `- Erkannte Schwächen / Wiederholungsbedarf: ${
      snapshot.weaknesses.length > 0
        ? snapshot.weaknesses.join('; ')
        : 'Noch keine spezifischen Schwächen erfasst'
    }`,
    `- Zugewiesene offene Hausaufgaben von Prof. Khalid (${snapshot.openAssignments.length}): ${
      snapshot.openAssignments.length > 0
        ? snapshot.openAssignments
            .map(
              (a) =>
                `${a.title} (${a.level}/${a.module}${a.dueDate ? `, fällig: ${a.dueDate}` : ''})`
            )
            .join('; ')
        : 'Aktuell keine offenen Hausaufgaben zugewiesen'
    }`,
    `- Didaktische Anpassung: ${LEVEL_DIDACTIC_GUIDES[snapshot.level]}`,
  ];

  return lines.join('\n');
}

export function formatKnowledgeBaseForPrompt(items: ChatbotKnowledgeItem[]): string {
  if (!items || items.length === 0) return '';
  const blocks = items.slice(0, 12).map((item, idx) => {
    return `${idx + 1}. [${item.level} · ${item.category}] ${item.title}: ${item.content}`;
  });
  return [
    '[OFFIZIELLE GOGERMANY-WISSENSDATENBANK VON PROF. KHALID — PRIORITÄR NUTZEN WENN PASSEND]',
    ...blocks,
  ].join('\n');
}
