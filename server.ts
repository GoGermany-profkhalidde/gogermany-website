import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  hashPassword,
  isValidEmail,
  isValidFullName,
  isValidLevel,
  isValidPassword,
  isValidStatus,
  normalizeEmail,
  parseDeviceLabel,
  sanitizePageLabel,
  sanitizeVisitorId,
  signToken,
  verifyEnvPasscode,
  verifyPassword,
  verifyToken,
  type AuthTokenPayload,
} from './server/auth.ts';
import {
  FolderStorage,
  sanitizeProgressMap,
  sanitizeVocabMasteryMap,
} from './server/storage.ts';
import {
  LiveMonitoringStore,
  type ResolvedTrackingUser,
} from './server/liveMonitoring.ts';
import {
  AssistantApiError,
  createRateLimiter,
  generateAssistantReply,
  hasConfiguredGeminiKey,
  sanitizeChatHistory,
  type AssistantContext,
} from './server/aiAssistant.ts';
import {
  isValidTranslationTargetLang,
  translateSelectedGermanText,
} from './server/selectionTranslateService.ts';
import {
  evaluateB2SchreibenWithAi,
  evaluateSpeakingSessionWithAi,
  evaluateWritingWithAi,
  runSpeakingExaminerTurn,
  synthesizeLessonAudio,
} from './server/aiExamServices.ts';
import {
  answerGermanTutorQuestion,
  correctGermanTextWithAi,
  generateBilingualExplanation,
  generateExtraBilingualExercises,
  simulateTopicDialogueWithAi,
} from './server/learningCenterAi.ts';
import { generateOesdB1WorksheetWithAi } from './server/oesdB1WorksheetAi.ts';
import {
  isValidOesdB1Module,
  isValidOesdB1Part,
} from './src/utils/oesdB1LibraryLogic.ts';
import { generateDailyVocabWithAi } from './server/dailyVocabAi.ts';
import { generateInfographicCardWithAi } from './server/infographicCardAi.ts';
import {
  evaluateExamCenterSpeaking,
  evaluateExamCenterWriting,
  generateExamCenterExtraExercises,
  generateExamCenterStudyPlan,
  runExamCenterSpeakingTurn,
} from './server/examCenterAi.ts';
import { generateVideoLessonWithAi } from './server/videoStudioAi.ts';
import { generateDozentenStudioLessonWithAi } from './server/dozentenStudioAi.ts';
import {
  generateDozentenExamPart,
  generateDozentenExamWithAi,
} from './server/dozentenExamAi.ts';
import {
  askDeutschlandAssistant,
  fetchOfficialGermanNews,
  generateApplicationDocumentWithAi,
  generateDin5008CoverLetterWithAi,
  proofreadDocumentWithAi,
  summarizeNewsWithAi,
} from './server/deutschlandService.ts';
import {
  generateLiveCareerStudioWithAi,
  generateLiveExamWithAi,
  generateLiveGrammarWithAi,
} from './server/liveAiGeneratorService.ts';
import {
  evaluateTelcOralExamSession,
  runTelcOralExaminerTurn,
  ServerOralExamQuotaTracker,
} from './server/oralExaminerAi.ts';
import {
  isLiveCefrLevel,
  isLiveExamProvider,
} from './src/utils/liveAiPromptLogic.ts';
import type {
  LiveExamSkill,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from './src/types/liveAiGenerator.ts';
import type {
  ApplicationDocumentType,
  DeutschlandLang,
} from './src/types/deutschlandCenter.ts';
import type {
  ExamCenterLevel,
  ExamCenterProvider,
  ExamCenterSkill,
} from './src/types/examCenter.ts';
import {
  computePersonalizedProfileSnapshot,
  fetchOwnFirestoreUserProfile,
  fetchPublishedChatbotKnowledge,
  formatKnowledgeBaseForPrompt,
  formatPersonalizedProfileForPrompt,
  logChatbotFaqQuery,
  verifyFirebaseIdToken,
  type ExerciseMetadataLite,
  type ServerStudentProfileDoc,
} from './server/firebaseServerAuth.ts';
import { ALL_EXERCISES } from './src/data/exercises.ts';
import type { StudentRecord, UserProfile } from './src/types/account.ts';
import type { ExamLevel, ExamProvider, PrepLevel } from './src/types/exam.ts';
import { isLevelReleased } from './src/utils/examLogic.ts';

const EXERCISE_META_LITE: ExerciseMetadataLite[] = ALL_EXERCISES.map((ex) => ({
  id: ex.id,
  level: ex.level,
  category: ex.category,
  title: ex.title,
}));

interface AuthenticatedRequest extends Request {
  auth?: AuthTokenPayload;
}

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = fs.existsSync(path.resolve(SERVER_DIR, 'dist'))
  ? path.resolve(SERVER_DIR, 'dist')
  : path.resolve(process.cwd(), 'dist');

const IS_DEV_SCRIPT = process.env.npm_lifecycle_event === 'dev';
if (!IS_DEV_SCRIPT && !process.env.NODE_ENV) {
  process.env.NODE_ENV = 'production';
}

const PORT = Number(process.env.PORT) || (IS_DEV_SCRIPT ? 3000 : 8080);
const IS_PRODUCTION_MODE = process.env.NODE_ENV === 'production' || !IS_DEV_SCRIPT;
const ADMIN_EMAIL = normalizeEmail(
  process.env.ADMIN_EMAIL || 'prof.khalid.de@gmail.com'
);
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.cwd(), process.env.DATA_DIR)
  : path.resolve(SERVER_DIR, 'data');

function loadOrCreateSessionSecret(dataDir: string): string {
  const fromEnv = (process.env.SESSION_SECRET || '').trim();
  if (fromEnv.length >= 16) {
    return fromEnv;
  }
  const secretPath = path.join(dataDir, 'session-secret.key');
  try {
    fs.mkdirSync(dataDir, { recursive: true });
    if (fs.existsSync(secretPath)) {
      const saved = fs.readFileSync(secretPath, 'utf8').trim();
      if (saved.length >= 32) {
        return saved;
      }
    }
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(secretPath, `${generated}\n`, { mode: 0o600 });
    return generated;
  } catch {
    return crypto.randomBytes(32).toString('hex');
  }
}

const SESSION_SECRET = loadOrCreateSessionSecret(DATA_DIR);

const GITHUB_PAGES_ORIGIN_PATTERN =
  /^https:\/\/[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?\.github\.io$/i;

const GOGERMANY_CLUB_ORIGIN_PATTERN =
  /^https:\/\/(?:[a-z0-9-]+\.)?gogermany\.club$/i;

const DEFAULT_ALLOWED_CORS_ORIGINS: readonly string[] = [
  'https://gogermany.club',
  'https://www.gogermany.club',
  'https://gogermany-deutsch-lernen-mit-prof-khalid-559258379333.europe-west2.run.app',
];

function buildAllowedCorsOrigins(): Set<string> {
  const origins = new Set<string>(DEFAULT_ALLOWED_CORS_ORIGINS);
  if (!IS_PRODUCTION_MODE) {
    origins.add('http://localhost:3000');
    origins.add('http://localhost:5173');
    origins.add('http://127.0.0.1:3000');
    origins.add('http://127.0.0.1:5173');
  }
  const rawList = [
    process.env.CORS_ORIGINS || '',
    process.env.GITHUB_PAGES_ORIGIN || '',
    process.env.APP_URL || '',
  ]
    .join(',')
    .split(',');
  for (const item of rawList) {
    const cleaned = item.trim().replace(/\/+$/, '');
    if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
      origins.add(cleaned);
    }
  }
  return origins;
}

const ALLOWED_CORS_ORIGINS = buildAllowedCorsOrigins();

const LOCALHOST_ORIGIN_PATTERN =
  /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d{1,5})?$/i;

const RUN_APP_ORIGIN_PATTERN =
  /^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.run\.app$/i;

function isAllowedCorsOrigin(origin?: string): boolean {
  if (!origin) return true;
  const normalized = origin.trim().replace(/\/+$/, '');
  if (!normalized) return true;
  if (ALLOWED_CORS_ORIGINS.has(normalized)) return true;
  if (GOGERMANY_CLUB_ORIGIN_PATTERN.test(normalized)) return true;
  if (LOCALHOST_ORIGIN_PATTERN.test(normalized)) return true;
  if (GITHUB_PAGES_ORIGIN_PATTERN.test(normalized)) return true;
  if (RUN_APP_ORIGIN_PATTERN.test(normalized)) return true;
  return false;
}

const store = new FolderStorage(DATA_DIR);
const legacySummarySeed = store.getPublicVisitorSummary();
const liveMonitoring = new LiveMonitoringStore(DATA_DIR, {
  seedLegacyTotals: {
    totalVisits: legacySummarySeed.totalVisits,
  },
});
const assistantRateLimiter = createRateLimiter(25, 60_000);
const aiExamRateLimiter = createRateLimiter(20, 60_000);
const ttsRateLimiter = createRateLimiter(30, 60_000);
const monitoringRateLimiter = createRateLimiter(120, 60_000);

const largeBodyJson = express.json({ limit: '12mb' });

function getConfiguredEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function isAdminConfigured(): boolean {
  return getConfiguredEnvPasscode().length > 0 || store.readAdminConfig() !== null;
}

function makeAdminProfile(): UserProfile {
  const claimed = store.readAdminConfig();
  const timestamp = claimed?.claimedAt || new Date().toISOString();
  return {
    id: 'admin-prof-khalid',
    fullName: 'Prof. Khalid (Admin)',
    email: ADMIN_EMAIL,
    targetLevel: 'C1',
    preferredProvider: 'telc',
    uiLanguage: 'de',
    role: 'admin',
    status: 'active',
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') {
    return null;
  }
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return null;
  }
  return token.trim();
}

function resolveOptionalAuthStudent(req: Request): StudentRecord | null {
  const token = extractBearerToken(req);
  if (!token) return null;
  const payload = verifyToken(token, SESSION_SECRET);
  if (!payload || payload.role !== 'student') return null;
  return store.getStudentById(payload.sub);
}

function resolveOptionalAuthUser(req: Request): {
  id: string;
  fullName: string;
  email: string;
  role: 'student' | 'admin';
  targetLevel?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
} | undefined {
  const token = extractBearerToken(req);
  if (!token) return undefined;
  const payload = verifyToken(token, SESSION_SECRET);
  if (!payload) return undefined;
  if (payload.role === 'admin') {
    const admin = makeAdminProfile();
    return {
      id: admin.id,
      fullName: admin.fullName,
      email: admin.email,
      role: 'admin',
      targetLevel: admin.targetLevel,
    };
  }
  const student = store.getStudentById(payload.sub);
  if (!student) return undefined;
  return {
    id: student.id,
    fullName: student.fullName,
    email: student.email,
    role: 'student',
    targetLevel: student.targetLevel,
  };
}

function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Anmeldung erforderlich.' });
    return;
  }
  const payload = verifyToken(token, SESSION_SECRET);
  if (!payload) {
    res.status(401).json({ error: 'Sitzung abgelaufen oder ungültig.' });
    return;
  }
  req.auth = payload;
  next();
}

function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  requireAuth(req, res, () => {
    if (req.auth?.role !== 'admin') {
      res.status(403).json({
        error: 'Zugriff verweigert: Nur für Prof. Khalid (Admin) freigegeben.',
      });
      return;
    }
    next();
  });
}

function extractSafeGeoHeaders(req: Request): {
  countryCode?: string;
  city?: string;
  region?: string;
} {
  const headerStr = (name: string): string | undefined => {
    const val = req.headers[name];
    if (typeof val === 'string' && val.trim()) return val.trim();
    return undefined;
  };
  const countryCode =
    headerStr('x-appengine-country') ||
    headerStr('cf-ipcountry') ||
    headerStr('x-vercel-ip-country') ||
    headerStr('x-country-code');
  const city =
    headerStr('x-appengine-city') ||
    headerStr('x-vercel-ip-city') ||
    headerStr('x-city');
  const region =
    headerStr('x-appengine-region') ||
    headerStr('x-vercel-ip-country-region');
  return { countryCode, city, region };
}

async function resolveOptionalTrackingUser(
  req: Request
): Promise<ResolvedTrackingUser | undefined> {
  const token = extractBearerToken(req);
  if (!token) return undefined;

  // 1. Firebase Auth RS256 ID Token
  try {
    const fb = await verifyFirebaseIdToken(token);
    if (fb) {
      return {
        id: fb.uid,
        displayName: fb.isDozentEmail
          ? fb.name || 'Prof. Khalid'
          : fb.name || 'Registrierter Schüler',
        role: fb.isDozentEmail ? 'admin' : 'student',
      };
    }
  } catch {
    // Fall through to legacy HMAC token check
  }

  // 2. Legacy HMAC session token
  const legacy = resolveOptionalAuthUser(req);
  if (legacy) {
    return {
      id: legacy.id,
      displayName: legacy.fullName,
      role: legacy.role,
    };
  }
  return undefined;
}

async function requireAnyVerifiedAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Admin-Anmeldung erforderlich.' });
    return;
  }

  // 1. Cryptographically verified Firebase RS256 ID token for authorized dozent/admin email
  try {
    const fb = await verifyFirebaseIdToken(token);
    if (fb) {
      if (fb.emailVerified && fb.isDozentEmail) {
        next();
        return;
      }
      res.status(403).json({
        error: 'Zugriff verweigert: Nur für Prof. Khalid (Admin) freigegeben.',
      });
      return;
    }
  } catch (err) {
    console.error('[LiveMonitoring] Firebase admin token verification error:', err);
  }

  // 2. Legacy HMAC admin token
  const legacy = verifyToken(token, SESSION_SECRET);
  if (legacy) {
    if (legacy.role === 'admin') {
      next();
      return;
    }
    res.status(403).json({
      error: 'Zugriff verweigert: Nur für Prof. Khalid (Admin) freigegeben.',
    });
    return;
  }

  res.status(401).json({ error: 'Sitzung abgelaufen oder ungültig.' });
}

function isPrepLevel(val: unknown): val is PrepLevel {
  return val === 'B1' || val === 'B2';
}

function isProvider(val: unknown): val is ExamProvider {
  return val === 'goethe' || val === 'telc' || val === 'oesd';
}

function studentAuthPayload(token: string, student: StudentRecord) {
  return {
    token,
    user: student,
    progressMap: student.progressMap,
    writingDrafts: student.writingDrafts,
    vocabMastery: student.vocabMastery ?? {},
    writingEvaluations: student.writingEvaluations ?? [],
    speakingEvaluations: student.speakingEvaluations ?? [],
    simulationHistory: student.simulationHistory ?? [],
    assignments: student.assignments ?? [],
  };
}

function buildServerStudentContextSummary(student: StudentRecord): string {
  const completedEntries = Object.values(student.progressMap).filter((p) => p.completed);
  const scored = completedEntries.filter((p) => p.maxScore > 0);
  const avg =
    scored.length > 0
      ? Math.round(
          scored.reduce((sum, p) => sum + Math.round((p.score / p.maxScore) * 100), 0) /
            scored.length
        )
      : 0;
  const masteredVocab = Object.values(student.vocabMastery ?? {}).filter(
    (v) => v.status === 'mastered'
  ).length;
  const openAssignments = (student.assignments ?? []).filter((a) => a.status !== 'completed');
  const lastWriting = student.writingEvaluations?.[0];
  const lastSim = student.simulationHistory?.[0];

  return [
    `Teilnehmer: ${student.fullName}`,
    `Zielniveau: ${student.targetLevel}`,
    `Prüfungsformat: ${(student.preferredProvider || 'telc').toUpperCase()}`,
    `Abgeschlossene Übungen: ${completedEntries.length}${avg > 0 ? ` (Schnitt ${avg}%)` : ''}`,
    masteredVocab > 0 ? `Gelernte Vokabeln: ${masteredVocab}` : '',
    lastWriting
      ? `Letzte Schreib-Einschätzung (${lastWriting.level}): ${lastWriting.estimatedPercentage}%`
      : '',
    lastSim
      ? `Letzte Simulation (${lastSim.provider.toUpperCase()} ${lastSim.level}): ${lastSim.totalPercentage}%`
      : '',
    openAssignments.length > 0
      ? `Offene Aufgaben von Prof. Khalid: ${openAssignments.slice(0, 2).map((a) => a.title).join(', ')}`
      : '',
  ]
    .filter(Boolean)
    .join(' · ');
}

async function createApp(): Promise<http.Server> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  const apiCorsMiddleware = cors({
    origin: (origin, callback) => {
      if (isAllowedCorsOrigin(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    optionsSuccessStatus: 204,
  });

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  const applyApiCorsHeaders = (req: Request, res: Response, next: NextFunction) => {
    const origin =
      typeof req.headers.origin === 'string'
        ? req.headers.origin.trim().replace(/\/+$/, '')
        : '';
    if (origin && isAllowedCorsOrigin(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept');
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Max-Age', '86400');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  };

  app.use('/api', applyApiCorsHeaders);
  app.use('/api', apiCorsMiddleware);
  app.options('/api/*', applyApiCorsHeaders);

  // Apply larger JSON body parser specifically to audio upload & speaking voice turn routes
  app.use('/api/admin/audio', largeBodyJson);
  app.use('/api/ai/speaking-turn', largeBodyJson);
  app.use('/api/exam-center/speaking-turn', largeBodyJson);
  app.use('/api/exam-center/upload-media', largeBodyJson);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'gogermany-prep-backend',
      aiConfigured: hasConfiguredGeminiKey(),
    });
  });

  // Public aggregate visitor counter (zero personal data exposed)
  app.get('/api/visits/summary', (_req, res) => {
    const live = liveMonitoring.getPublicSummary();
    const legacy = store.getPublicVisitorSummary();
    res.json({
      totalVisits: Math.max(live.totalVisits, legacy.totalVisits),
      uniqueVisitors: Math.max(live.uniqueVisitors, legacy.uniqueVisitors),
      todayVisits: Math.max(live.todayVisits, legacy.todayVisits),
    });
  });

  app.post('/api/visits', async (req, res) => {
    const visitorId = sanitizeVisitorId(req.body?.visitorId);
    const page = sanitizePageLabel(req.body?.page);
    const deviceLabel = parseDeviceLabel(req.headers['user-agent']);
    const authUser = resolveOptionalAuthUser(req);
    const legacySummary = store.recordVisit({
      visitorId,
      page,
      deviceLabel,
      user: authUser,
    });
    const trackingUser = await resolveOptionalTrackingUser(req);
    const liveResult = liveMonitoring.recordEvent({
      visitorId,
      sessionId: req.body?.sessionId,
      kind: 'pageview',
      page,
      timezone: req.body?.timezone,
      language: req.body?.language,
      userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : undefined,
      geoHeaders: extractSafeGeoHeaders(req),
      user: trackingUser,
    });
    res.json({
      totalVisits: Math.max(liveResult.summary.totalVisits, legacySummary.totalVisits),
      uniqueVisitors: Math.max(liveResult.summary.uniqueVisitors, legacySummary.uniqueVisitors),
      todayVisits: Math.max(liveResult.summary.todayVisits, legacySummary.todayVisits),
      visitorId: liveResult.visitorId,
      sessionId: liveResult.sessionId,
    });
  });

  /* ============================================================================
   * GO GERMANY LIVE VISITOR & ACTIVITY MONITORING ROUTES (DSGVO-KONFORM)
   * ============================================================================ */
  app.post('/api/monitoring/event', async (req, res) => {
    const rateKey = `mon:${req.ip || req.socket.remoteAddress || 'unknown'}`;
    const limit = monitoringRateLimiter.check(rateKey);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({ error: 'Zu viele Tracking-Anfragen.' });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const trackingUser = await resolveOptionalTrackingUser(req);
    const result = liveMonitoring.recordEvent({
      visitorId: body.visitorId,
      sessionId: body.sessionId,
      kind: body.kind,
      page: body.page,
      area: body.area,
      activity: body.activity,
      level: body.level,
      provider: body.provider,
      courseTopic: body.courseTopic,
      deutschlandSection: body.deutschlandSection,
      timezone: body.timezone,
      language: body.language,
      userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : undefined,
      geoHeaders: extractSafeGeoHeaders(req),
      user: trackingUser,
    });

    res.json({
      ...result.summary,
      visitorId: result.visitorId,
      sessionId: result.sessionId,
      deduplicated: result.deduplicated,
    });
  });

  app.post('/api/monitoring/heartbeat', async (req, res) => {
    const rateKey = `mon-hb:${req.ip || req.socket.remoteAddress || 'unknown'}`;
    const limit = monitoringRateLimiter.check(rateKey);
    if (!limit.allowed) {
      res.status(429).json({ error: 'Zu viele Heartbeat-Anfragen.' });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const trackingUser = await resolveOptionalTrackingUser(req);
    const result = liveMonitoring.recordEvent({
      visitorId: body.visitorId,
      sessionId: body.sessionId,
      kind: 'heartbeat',
      page: body.page,
      area: body.area,
      activity: body.activity,
      level: body.level,
      provider: body.provider,
      timezone: body.timezone,
      language: body.language,
      userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : undefined,
      geoHeaders: extractSafeGeoHeaders(req),
      user: trackingUser,
    });

    res.json({ ok: true, sessionId: result.sessionId });
  });

  app.post(
    '/api/monitoring/leave',
    express.text({ type: 'text/plain', limit: '8kb' }),
    (req, res) => {
      let body: Record<string, unknown> = {};
      if (typeof req.body === 'string') {
        try {
          body = JSON.parse(req.body) as Record<string, unknown>;
        } catch {
          body = {};
        }
      } else if (req.body && typeof req.body === 'object') {
        body = req.body as Record<string, unknown>;
      }

      liveMonitoring.recordEvent({
        visitorId: body.visitorId,
        sessionId: body.sessionId,
        kind: 'leave',
        page: body.page,
      });
      res.status(204).end();
    }
  );

  // Admin-only Live Monitoring Snapshot
  app.get('/api/admin/live-monitoring', requireAnyVerifiedAdmin, (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(liveMonitoring.getSnapshot());
  });

  // Admin-only Real-Time SSE Stream (authenticated via Authorization: Bearer header)
  app.get('/api/admin/live-monitoring/stream', requireAnyVerifiedAdmin, (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const sendSnapshot = (snap: ReturnType<LiveMonitoringStore['getSnapshot']>) => {
      if (res.writableEnded) return;
      res.write(`data: ${JSON.stringify(snap)}\n\n`);
    };

    // Send immediate initial real-time snapshot
    sendSnapshot(liveMonitoring.getSnapshot());

    const unsubscribe = liveMonitoring.subscribe((snap) => {
      sendSnapshot(snap);
    });

    const keepaliveTimer = setInterval(() => {
      if (res.writableEnded) return;
      res.write(`: keepalive ${Date.now()}\n\n`);
    }, 15_000);

    req.on('close', () => {
      clearInterval(keepaliveTimer);
      unsubscribe();
    });
  });

  // Admin-only Monitoring Threshold Settings (online window & auto-remove timeout)
  app.patch('/api/admin/live-monitoring/settings', requireAnyVerifiedAdmin, (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const updated = liveMonitoring.updateSettings({
      onlineThresholdSeconds:
        typeof body.onlineThresholdSeconds === 'number'
          ? body.onlineThresholdSeconds
          : undefined,
      inactiveThresholdSeconds:
        typeof body.inactiveThresholdSeconds === 'number'
          ? body.inactiveThresholdSeconds
          : undefined,
      sessionExpireSeconds:
        typeof body.sessionExpireSeconds === 'number'
          ? body.sessionExpireSeconds
          : undefined,
    });
    res.json({ settings: updated });
  });

  // Admin-only Clear Chronological Activity Log
  app.delete('/api/admin/live-monitoring/logs', requireAnyVerifiedAdmin, (_req, res) => {
    res.json(liveMonitoring.clearActivityLog());
  });

  // Published custom lessons (strictly filtered to released levels for non-admin requests)
  app.get('/api/content/lessons', (req, res) => {
    const authUser = resolveOptionalAuthUser(req);
    const allPublished = store.listCustomLessons(true);
    const lessons =
      authUser?.role === 'admin'
        ? allPublished
        : allPublished.filter((l) => isLevelReleased(l.level));
    res.json({ lessons });
  });

  // Safe audio streaming for Prof. Khalid's uploaded listening audio files
  app.get('/api/audio/:id', (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const found = store.getUploadedAudioFile(id);
    if (!found) {
      res.status(404).json({ error: 'Audiodatei nicht gefunden.' });
      return;
    }
    res.setHeader('Content-Type', found.meta.mimeType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.sendFile(found.filePath);
  });

  // Natural German TTS audio generation with server-side disk cache
  app.post('/api/audio/tts', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = ttsRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Audio-Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const { transcript, speakers } = req.body ?? {};
    if (!Array.isArray(transcript) || transcript.length === 0) {
      res.status(400).json({ error: 'Kein Hörtext angegeben.' });
      return;
    }

    try {
      const { wavBuffer, cached } = await synthesizeLessonAudio({
        cacheDir: store.ttsCacheDir,
        transcript,
        speakers: Array.isArray(speakers) ? speakers : undefined,
      });
      res.json({
        audioBase64: wavBuffer.toString('base64'),
        mimeType: 'audio/wav',
        cached,
      });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({
        error: 'Audio konnte nicht erzeugt werden. Bitte nutzen Sie die Browser-Stimme.',
      });
    }
  });

  type VerifiedAiUserResolution =
    | {
        ok: true;
        uid: string;
        firebaseIdToken: string | null;
        profileDoc: ServerStudentProfileDoc;
      }
    | {
        ok: false;
        status: number;
        error: string;
      };

  async function resolveVerifiedAiUser(req: Request): Promise<VerifiedAiUserResolution> {
    const token = extractBearerToken(req);
    if (!token) {
      return {
        ok: false,
        status: 401,
        error:
          'Der personalisierte GoGermany KI-Lernassistent ist erst nach der Anmeldung zugänglich. Bitte melde dich zuerst an.',
      };
    }

    // 1. Primary path: Firebase Auth RS256 ID Token + own /users/{uid} Firestore document
    try {
      const verified = await verifyFirebaseIdToken(token);
      if (verified) {
        const doc = await fetchOwnFirestoreUserProfile(token, verified.uid);
        if (doc) {
          const isAllowed =
            doc.role === 'dozent' || verified.isDozentEmail || doc.status === 'active';
          if (!isAllowed) {
            return {
              ok: false,
              status: 403,
              error:
                'Dein Benutzerkonto wartet noch auf Bestätigung und Freigabe durch den Admin (Prof. Khalid).',
            };
          }
          return {
            ok: true,
            uid: verified.uid,
            firebaseIdToken: token,
            profileDoc: doc,
          };
        }

        if (verified.isDozentEmail) {
          return {
            ok: true,
            uid: verified.uid,
            firebaseIdToken: token,
            profileDoc: {
              uid: verified.uid,
              name: verified.name || 'Prof. Khalid',
              email: verified.email,
              role: 'dozent',
              status: 'active',
              targetLevel: 'C1',
              allowedLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
              preferredProvider: 'telc',
              uiLanguage: 'de',
              progressMap: {},
              vocabMastery: {},
              writingEvaluations: [],
              speakingEvaluations: [],
              simulationHistory: [],
              assignments: [],
            },
          };
        }

        return {
          ok: false,
          status: 403,
          error:
            'Für dieses Konto liegt noch keine bestätigte GoGermany-Registrierung vor. Bitte registriere dich zuerst.',
        };
      }
    } catch (err) {
      console.error('[GoGermany-AI-Auth] Firebase verification error:', err);
    }

    // 2. Fallback: legacy server HMAC session token
    const sessionPayload = verifyToken(token, SESSION_SECRET);
    if (sessionPayload) {
      if (sessionPayload.role === 'admin') {
        return {
          ok: true,
          uid: sessionPayload.sub,
          firebaseIdToken: null,
          profileDoc: {
            uid: sessionPayload.sub,
            name: 'Prof. Khalid',
            email: sessionPayload.email,
            role: 'dozent',
            status: 'active',
            targetLevel: 'C1',
            allowedLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
            preferredProvider: 'telc',
            uiLanguage: 'de',
            progressMap: {},
            vocabMastery: {},
            writingEvaluations: [],
            speakingEvaluations: [],
            simulationHistory: [],
            assignments: [],
          },
        };
      }
      const student = store.getStudentById(sessionPayload.sub);
      if (student && student.status === 'active') {
        return {
          ok: true,
          uid: student.id,
          firebaseIdToken: null,
          profileDoc: {
            uid: student.id,
            name: student.fullName,
            email: student.email,
            role: 'teilnehmer',
            status: 'active',
            targetLevel: student.targetLevel,
            allowedLevels: student.allowedLevels ?? [],
            preferredProvider: student.preferredProvider ?? 'telc',
            uiLanguage: student.uiLanguage ?? 'de',
            progressMap: student.progressMap ?? {},
            vocabMastery: student.vocabMastery ?? {},
            writingEvaluations: student.writingEvaluations ?? [],
            speakingEvaluations: student.speakingEvaluations ?? [],
            simulationHistory: student.simulationHistory ?? [],
            assignments: student.assignments ?? [],
          },
        };
      }
    }

    return {
      ok: false,
      status: 401,
      error:
        'Deine Sitzung ist abgelaufen oder ungültig. Bitte melde dich erneut an, um den KI-Lernassistenten zu nutzen.',
    };
  }

  // Personalized AI profile snapshot for the signed-in student (server-verified own data only)
  app.get('/api/ai-assistant/profile-summary', async (req, res) => {
    const authRes = await resolveVerifiedAiUser(req);
    if (!authRes.ok) {
      res.status(authRes.status).json({ error: authRes.error });
      return;
    }
    const snapshot = computePersonalizedProfileSnapshot(authRes.profileDoc, EXERCISE_META_LITE);
    res.json({ snapshot });
  });

  // Server-side GoGermany Personalized AI Learning Assistant (strictly gated behind sign-in)
  app.post('/api/ai-assistant', async (req, res) => {
    const authRes = await resolveVerifiedAiUser(req);
    if (!authRes.ok) {
      res.status(authRes.status).json({ error: authRes.error });
      return;
    }

    const rateKey = `${authRes.uid}:${req.ip || req.socket.remoteAddress || 'unknown'}`;
    const limit = assistantRateLimiter.check(rateKey);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen in kurzer Zeit. Bitte warte ${limit.retryAfterSeconds} Sekunden und versuche es erneut.`,
      });
      return;
    }

    const sanitizedMessages = sanitizeChatHistory(req.body?.messages);
    if (sanitizedMessages.length === 0) {
      res.status(400).json({
        error: 'Bitte gib eine Nachricht ein.',
      });
      return;
    }

    const incomingCtx =
      req.body?.context && typeof req.body.context === 'object'
        ? (req.body.context as AssistantContext)
        : {};

    const snapshot = computePersonalizedProfileSnapshot(authRes.profileDoc, EXERCISE_META_LITE);
    const personalizedProfileText = formatPersonalizedProfileForPrompt(snapshot);
    const knowledgeItems = authRes.firebaseIdToken
      ? await fetchPublishedChatbotKnowledge(authRes.firebaseIdToken)
      : [];
    const knowledgeBaseText = formatKnowledgeBaseForPrompt(knowledgeItems);

    const mergedContext: AssistantContext = {
      level: incomingCtx.level || snapshot.level,
      provider: incomingCtx.provider || snapshot.preferredProvider,
      category: incomingCtx.category,
      exerciseTitle: incomingCtx.exerciseTitle,
      personalizedProfileText,
      knowledgeBaseText: knowledgeBaseText || undefined,
    };

    try {
      const reply = await generateAssistantReply(sanitizedMessages, mergedContext);

      // Best-effort anonymized FAQ analytics logging for Prof. Khalid's dashboard
      if (authRes.firebaseIdToken) {
        const lastUserMessage = sanitizedMessages[sanitizedMessages.length - 1]?.text || '';
        void logChatbotFaqQuery(authRes.firebaseIdToken, {
          uid: authRes.uid,
          question: lastUserMessage,
          level: mergedContext.level || snapshot.level,
        });
      }

      // Real-time monitoring event for AI Assistant usage (no prompt/message content recorded)
      liveMonitoring.recordEvent({
        visitorId: req.body?.visitorId || `vis_${authRes.uid.slice(0, 16)}`,
        sessionId: req.body?.sessionId || `ses_${authRes.uid.slice(0, 16)}`,
        kind: 'activity',
        page: 'GoGermany KI-Assistent',
        area: 'KI-Assistent',
        activity: 'Verwendet den KI-Assistenten',
        level: mergedContext.level || snapshot.level,
        userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : undefined,
        geoHeaders: extractSafeGeoHeaders(req),
        user: {
          id: authRes.uid,
          displayName: authRes.profileDoc.name || 'Registrierter Schüler',
          role: authRes.profileDoc.role === 'dozent' ? 'admin' : 'student',
        },
      });

      res.json({ reply, snapshot });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(500).json({
        error: 'Der GoGermany-Assistent konnte deine Anfrage gerade nicht verarbeiten.',
      });
    }
  });

  // Bilingual Gemini Learning Center Tutor (A1–C2: Explain, Exercises, Ask, Text Correction — strictly requires sign-in)
  app.post('/api/learning-center/ai-tutor', async (req, res) => {
    const authRes = await resolveVerifiedAiUser(req);
    if (!authRes.ok) {
      res.status(authRes.status).json({ error: authRes.error });
      return;
    }

    const rateKey = `${authRes.uid}:${req.ip || req.socket.remoteAddress || 'unknown'}`;
    const limit = assistantRateLimiter.check(rateKey);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warte ${limit.retryAfterSeconds} Sekunden und versuche es erneut.`,
      });
      return;
    }

    const body = req.body ?? {};
    const action =
      body.action === 'exercises' ||
      body.action === 'ask' ||
      body.action === 'correct' ||
      body.action === 'dialogue'
        ? body.action
        : 'explain';
    const rawLevel = typeof body.level === 'string' ? body.level.toUpperCase() : authRes.profileDoc.targetLevel;
    const validLcLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
    const level = (
      validLcLevels.includes(rawLevel as (typeof validLcLevels)[number]) ? rawLevel : 'B1'
    ) as 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

    try {
      if (action === 'ask') {
        const question = typeof body.question === 'string' ? body.question.trim() : '';
        if (question.length < 3 || question.length > 600) {
          res.status(400).json({
            error: 'Bitte gib eine Frage zwischen 3 und 600 Zeichen ein.',
          });
          return;
        }
        const answer = await answerGermanTutorQuestion({ level, question });
        res.json({ answer });
        return;
      }

      if (action === 'correct') {
        const text = typeof body.text === 'string' ? body.text.trim() : '';
        if (text.length < 4 || text.length > 2500) {
          res.status(400).json({
            error: 'Bitte gib einen deutschen Satz oder Text zwischen 4 und 2.500 Zeichen ein.',
          });
          return;
        }
        const correction = await correctGermanTextWithAi({ level, text });
        res.json({ correction });
        return;
      }

      const topic = typeof body.topic === 'string' ? body.topic.trim() : '';
      if (topic.length < 2 || topic.length > 180) {
        res.status(400).json({
          error: 'Bitte gib ein deutsches Thema zwischen 2 und 180 Zeichen ein.',
        });
        return;
      }

      if (action === 'exercises') {
        const count = typeof body.count === 'number' ? body.count : 4;
        const exercises = await generateExtraBilingualExercises({ level, topic, count });
        res.json({ exercises });
        return;
      }
      if (action === 'dialogue') {
        const studentMessage =
          typeof body.studentMessage === 'string' ? body.studentMessage.trim() : '';
        if (studentMessage.length < 2 || studentMessage.length > 800) {
          res.status(400).json({
            error: 'Bitte gib eine Dialog-Antwort zwischen 2 und 800 Zeichen ein.',
          });
          return;
        }
        const history = Array.isArray(body.history)
          ? body.history
              .filter(
                (h: unknown): h is { speaker: 'assistant' | 'student'; textDe: string } =>
                  typeof h === 'object' &&
                  h !== null &&
                  ((h as { speaker?: string }).speaker === 'assistant' ||
                    (h as { speaker?: string }).speaker === 'student') &&
                  typeof (h as { textDe?: string }).textDe === 'string'
              )
              .slice(-8)
          : [];
        const dialogue = await simulateTopicDialogueWithAi({
          level,
          topic,
          studentMessage,
          history,
        });
        res.json({ dialogue });
        return;
      }

      const explanation = await generateBilingualExplanation({ level, topic });
      res.json({ explanation });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({
        error: 'Der KI-Deutschassistent konnte gerade keine Antwort erzeugen.',
      });
    }
  });

  // AI 8-Criteria Writing Correction (B1 & B2, Goethe/telc/ÖSD)
  app.post('/api/ai/evaluate-writing', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Korrekturanfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    const studentText = typeof body.studentText === 'string' ? body.studentText.trim() : '';
    if (studentText.length < 20) {
      res.status(400).json({
        error: 'Bitte schreiben Sie mindestens ein paar Sätze (mind. 20 Zeichen) für die KI-Korrektur.',
      });
      return;
    }
    if (studentText.length > 8000) {
      res.status(400).json({
        error: 'Der Text ist zu lang (maximal 8.000 Zeichen).',
      });
      return;
    }

    const level: PrepLevel = isPrepLevel(body.level) ? body.level : 'B1';
    const provider: ExamProvider = isProvider(body.provider) ? body.provider : 'telc';
    const authUser = resolveOptionalAuthUser(req);
    if (authUser?.role !== 'admin' && !isLevelReleased(level)) {
      res.status(403).json({
        error: `Niveau ${level} ist noch nicht freigeschaltet.`,
      });
      return;
    }

    try {
      const evaluation = await evaluateWritingWithAi({
        taskId: String(body.taskId || 'custom-writing').slice(0, 100),
        level,
        provider,
        taskTitle: String(body.taskTitle || `Schreiben ${level}`).slice(0, 160),
        situation: String(body.situation || '').slice(0, 800),
        topic: String(body.topic || '').slice(0, 200),
        instructions: String(body.instructions || '').slice(0, 800),
        contentPoints: Array.isArray(body.contentPoints)
          ? body.contentPoints.slice(0, 8).map((p: unknown) => String(p).slice(0, 200))
          : [],
        register: String(body.register || 'formell').slice(0, 40),
        minWords: Math.max(40, Math.min(500, Number(body.minWords) || 100)),
        studentText,
      });

      const authStudent = resolveOptionalAuthStudent(req);
      if (authStudent) {
        store.updateOwnProgress(authStudent.id, {
          writingEvaluation: evaluation,
          writingDraft: { exerciseId: evaluation.taskId, text: studentText },
          progressMap: {
            [evaluation.taskId]: {
              exerciseId: evaluation.taskId,
              completed: true,
              score: evaluation.estimatedPercentage,
              maxScore: 100,
              lastUpdated: evaluation.submittedAt,
            },
          },
        });
      }

      res.json({ evaluation });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({
        error: 'Die KI-Textkorrektur ist kurzzeitig nicht erreichbar.',
      });
    }
  });

  // Official telc B2 Schriftlicher Ausdruck AI Correction (63 Beschwerdethemen)
  app.post('/api/ai/evaluate-b2-schreiben', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Korrekturanfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    const studentText = typeof body.studentText === 'string' ? body.studentText.trim() : '';
    if (studentText.length < 25) {
      res.status(400).json({
        error: 'Bitte schreiben Sie mindestens ein paar Sätze (mind. 25 Zeichen) für die KI-Korrektur.',
      });
      return;
    }
    if (studentText.length > 8000) {
      res.status(400).json({
        error: 'Der Text ist zu lang (maximal 8.000 Zeichen).',
      });
      return;
    }

    try {
      const evaluation = await evaluateB2SchreibenWithAi({
        topicId: String(body.topicId || 'b2-sch-01').slice(0, 60),
        topicTitle: String(body.topicTitle || 'telc B2 Beschwerdebrief').slice(0, 160),
        offerTitle: String(body.offerTitle || '').slice(0, 160),
        situationPromptDe: String(body.situationPromptDe || '').slice(0, 1200),
        guidePoints: Array.isArray(body.guidePoints)
          ? body.guidePoints.slice(0, 6).map((p: unknown) => String(p).slice(0, 260))
          : [],
        studentText,
      });
      res.json({ evaluation });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({
        error: 'Die telc-B2-Schreibkorrektur ist kurzzeitig nicht erreichbar.',
      });
    }
  });

  // AI Oral Examiner Turn (optional voice transcription + natural German examiner response)
  app.post('/api/ai/speaking-turn', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    const level: PrepLevel = isPrepLevel(body.level) ? body.level : 'B1';
    const provider: ExamProvider = isProvider(body.provider) ? body.provider : 'telc';
    const authUser = resolveOptionalAuthUser(req);
    if (authUser?.role !== 'admin' && !isLevelReleased(level)) {
      res.status(403).json({
        error: `Niveau ${level} ist noch nicht freigeschaltet.`,
      });
      return;
    }

    try {
      const result = await runSpeakingExaminerTurn({
        level,
        provider,
        taskTitle: String(body.taskTitle || `Sprechen ${level}`).slice(0, 160),
        topic: String(body.topic || '').slice(0, 200),
        phaseNumber: Math.max(1, Math.min(4, Number(body.phaseNumber) || 1)),
        phaseTitle: String(body.phaseTitle || 'Prüfungsgespräch').slice(0, 140),
        phaseDescription: String(body.phaseDescription || '').slice(0, 400),
        history: Array.isArray(body.history) ? body.history.slice(-14) : [],
        studentText: typeof body.studentText === 'string' ? body.studentText.slice(0, 2500) : undefined,
        audioBase64: typeof body.audioBase64 === 'string' ? body.audioBase64 : undefined,
        audioMimeType: typeof body.audioMimeType === 'string' ? body.audioMimeType : undefined,
        withVoiceReply: Boolean(body.withVoiceReply),
      });

      res.json(result);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({
        error: 'Der KI-Prüfer konnte gerade nicht antworten.',
      });
    }
  });

  // AI Oral Exam Full Session Feedback
  app.post('/api/ai/evaluate-speaking', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Bewertungsanfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    const level: PrepLevel = isPrepLevel(body.level) ? body.level : 'B1';
    const provider: ExamProvider = isProvider(body.provider) ? body.provider : 'telc';
    const authUser = resolveOptionalAuthUser(req);
    if (authUser?.role !== 'admin' && !isLevelReleased(level)) {
      res.status(403).json({
        error: `Niveau ${level} ist noch nicht freigeschaltet.`,
      });
      return;
    }
    const dialogue = Array.isArray(body.dialogue) ? body.dialogue.slice(-30) : [];

    try {
      const feedback = await evaluateSpeakingSessionWithAi({
        taskId: String(body.taskId || 'custom-speaking').slice(0, 100),
        level,
        provider,
        taskTitle: String(body.taskTitle || `Sprechen ${level}`).slice(0, 160),
        topic: String(body.topic || '').slice(0, 200),
        dialogue,
      });

      const authStudent = resolveOptionalAuthStudent(req);
      if (authStudent) {
        store.updateOwnProgress(authStudent.id, {
          speakingEvaluation: feedback,
          progressMap: {
            [feedback.taskId]: {
              exerciseId: feedback.taskId,
              completed: true,
              score: feedback.estimatedPercentage,
              maxScore: 100,
              lastUpdated: feedback.submittedAt,
            },
          },
        });
      }

      res.json({ feedback });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({
        error: 'Das mündliche KI-Feedback konnte gerade nicht erstellt werden.',
      });
    }
  });

  // Instant Text-Selection Translation & Meaning (Markieren & Verstehen: DE -> AR / FR)
  const selectionTranslateRateLimiter = createRateLimiter(45, 60_000);

  app.post('/api/ai/translate-selection', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = selectionTranslateRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    const rawText = typeof body.text === 'string' ? body.text : '';
    const targetLang = isValidTranslationTargetLang(body.targetLang)
      ? body.targetLang
      : 'ar';

    if (!rawText.trim()) {
      res.status(400).json({
        error: 'Bitte markieren Sie mindestens ein deutsches Wort oder einen Satz.',
      });
      return;
    }

    try {
      const result = await translateSelectedGermanText({
        text: rawText,
        targetLang,
      });
      res.json({ result });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({
        error: 'Die Übersetzung & Bedeutung konnte gerade nicht geladen werden.',
      });
    }
  });

  /* ============================================================================
   * GO GERMANY PRÜFUNGSZENTRUM A1–C2 (Goethe · telc · ÖSD) API ROUTES
   * ============================================================================ */
  const EXAM_CENTER_MEDIA_DIR = path.join(DATA_DIR, 'exam-center-media');
  const VALID_EC_LEVELS = new Set<ExamCenterLevel>(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  const VALID_EC_PROVIDERS = new Set<ExamCenterProvider>(['goethe', 'telc', 'oesd']);
  const VALID_EC_SKILLS = new Set<ExamCenterSkill>([
    'lesen',
    'sprachbausteine',
    'hoeren',
    'schreiben',
    'sprechen',
  ]);
  const ALLOWED_EC_MEDIA_MIMES: Record<string, string> = {
    'audio/mpeg': 'mp3',
    'audio/mp3': 'mp3',
    'audio/wav': 'wav',
    'audio/x-wav': 'wav',
    'audio/ogg': 'ogg',
    'audio/webm': 'webm',
    'audio/mp4': 'm4a',
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
  };

  const toEcLevel = (v: unknown): ExamCenterLevel => {
    const s = typeof v === 'string' ? v.toUpperCase() : 'B1';
    return VALID_EC_LEVELS.has(s as ExamCenterLevel) ? (s as ExamCenterLevel) : 'B1';
  };
  const toEcProvider = (v: unknown): ExamCenterProvider => {
    const s = typeof v === 'string' ? v.toLowerCase() : 'goethe';
    return VALID_EC_PROVIDERS.has(s as ExamCenterProvider)
      ? (s as ExamCenterProvider)
      : 'goethe';
  };
  const toEcSkill = (v: unknown): ExamCenterSkill => {
    const s = typeof v === 'string' ? v.toLowerCase() : 'lesen';
    return VALID_EC_SKILLS.has(s as ExamCenterSkill) ? (s as ExamCenterSkill) : 'lesen';
  };

  app.post('/api/exam-center/evaluate-writing', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    const studentText = typeof body.studentText === 'string' ? body.studentText.trim() : '';
    if (studentText.length < 15) {
      res.status(400).json({
        error: 'Bitte schreiben Sie mindestens ein paar Sätze (mind. 15 Zeichen) für die KI-Auswertung.',
      });
      return;
    }
    if (studentText.length > 10000) {
      res.status(400).json({ error: 'Der Text überschreitet die maximale Länge von 10.000 Zeichen.' });
      return;
    }

    try {
      const evaluation = await evaluateExamCenterWriting({
        level: toEcLevel(body.level),
        provider: toEcProvider(body.provider),
        formatName: String(body.formatName || '').slice(0, 140),
        taskTitle: String(body.taskTitle || 'Schreibaufgabe').slice(0, 160),
        situation: String(body.situation || '').slice(0, 800),
        instructions: String(body.instructions || '').slice(0, 800),
        contentPoints: Array.isArray(body.contentPoints)
          ? body.contentPoints.slice(0, 8).map((p: unknown) => String(p).slice(0, 220))
          : [],
        register: String(body.register || 'halbformell').slice(0, 40),
        minWords: Math.max(20, Math.min(600, Number(body.minWords) || 80)),
        studentText,
      });
      res.json({ evaluation });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'Die KI-Schreibbewertung konnte gerade nicht geladen werden.' });
    }
  });

  app.post('/api/exam-center/speaking-turn', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    try {
      const result = await runExamCenterSpeakingTurn({
        level: toEcLevel(body.level),
        provider: toEcProvider(body.provider),
        formatName: String(body.formatName || '').slice(0, 140),
        topic: String(body.topic || 'Prüfungsgespräch').slice(0, 200),
        phaseTitle: String(body.phaseTitle || 'Mündliche Prüfung').slice(0, 140),
        phaseDescription: String(body.phaseDescription || '').slice(0, 400),
        history: Array.isArray(body.history) ? body.history.slice(-14) : [],
        studentText: typeof body.studentText === 'string' ? body.studentText.slice(0, 2500) : undefined,
        audioBase64: typeof body.audioBase64 === 'string' ? body.audioBase64 : undefined,
        audioMimeType: typeof body.audioMimeType === 'string' ? body.audioMimeType : undefined,
        withVoiceReply: Boolean(body.withVoiceReply),
        ttsCacheDir: store.ttsCacheDir,
      });
      res.json(result);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'Der KI-Prüfer konnte gerade nicht antworten.' });
    }
  });

  app.post('/api/exam-center/evaluate-speaking', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    try {
      const feedback = await evaluateExamCenterSpeaking({
        level: toEcLevel(body.level),
        provider: toEcProvider(body.provider),
        formatName: String(body.formatName || '').slice(0, 140),
        topic: String(body.topic || 'Mündliche Prüfung').slice(0, 200),
        dialogue: Array.isArray(body.dialogue) ? body.dialogue.slice(-24) : [],
      });
      res.json({ feedback });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'Die mündliche KI-Auswertung ist gerade nicht erreichbar.' });
    }
  });

  app.post('/api/exam-center/extra-exercises', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    try {
      const data = await generateExamCenterExtraExercises({
        level: toEcLevel(body.level),
        provider: toEcProvider(body.provider),
        skill: toEcSkill(body.skill),
        theme: String(body.theme || 'Alltag & Prüfungsvorbereitung').slice(0, 160),
        weakTopics: Array.isArray(body.weakTopics)
          ? body.weakTopics.slice(0, 6).map((t: unknown) => String(t).slice(0, 120))
          : undefined,
      });
      res.json(data);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'Zusätzliche Übungen konnten gerade nicht generiert werden.' });
    }
  });

  app.post('/api/exam-center/study-plan', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(clientIp);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    try {
      const plan = await generateExamCenterStudyPlan({
        level: toEcLevel(body.level),
        provider: toEcProvider(body.provider),
        totalAttempts: Math.max(0, Number(body.totalAttempts) || 0),
        passRatePercent: Math.max(0, Math.min(100, Number(body.passRatePercent) || 0)),
        weakSkills: Array.isArray(body.weakSkills)
          ? body.weakSkills.slice(0, 5).map((s: unknown) => String(s).slice(0, 60))
          : [],
        strongSkills: Array.isArray(body.strongSkills)
          ? body.strongSkills.slice(0, 5).map((s: unknown) => String(s).slice(0, 60))
          : [],
      });
      res.json({ plan });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'Der KI-Lernplan konnte gerade nicht erstellt werden.' });
    }
  });

  // Admin-only safe upload for Exam Center audio & image files (never stores huge base64 blobs in Firestore)
  app.post('/api/exam-center/upload-media', async (req, res) => {
    const token = extractBearerToken(req);
    if (!token) {
      res.status(401).json({ error: 'Admin-Anmeldung erforderlich.' });
      return;
    }
    let isAuthorizedAdmin = false;
    try {
      const fb = await verifyFirebaseIdToken(token);
      if (fb?.isDozentEmail) isAuthorizedAdmin = true;
    } catch {
      // Fall through to legacy HMAC token check
    }
    if (!isAuthorizedAdmin) {
      const legacy = verifyToken(token, SESSION_SECRET);
      if (legacy?.role === 'admin') isAuthorizedAdmin = true;
    }
    if (!isAuthorizedAdmin) {
      res.status(403).json({ error: 'Nur für Prof. Khalid (Admin) erlaubt.' });
      return;
    }

    const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType.toLowerCase().trim() : '';
    const dataBase64 = typeof req.body?.dataBase64 === 'string' ? req.body.dataBase64.trim() : '';
    const ext = ALLOWED_EC_MEDIA_MIMES[mimeType];
    if (!ext) {
      res.status(400).json({
        error: 'Ungültiges Dateiformat. Erlaubt sind MP3, WAV, OGG, WebM, M4A, PNG, JPG und WebP.',
      });
      return;
    }
    const cleanBase64 = dataBase64.replace(/^data:[^;]+;base64,/, '');
    const buffer = Buffer.from(cleanBase64, 'base64');
    if (buffer.length === 0 || buffer.length > 8 * 1024 * 1024) {
      res.status(400).json({ error: 'Die Datei darf maximal 8 MB groß sein.' });
      return;
    }

    fs.mkdirSync(EXAM_CENTER_MEDIA_DIR, { recursive: true });
    const filename = `ec-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
    fs.writeFileSync(path.join(EXAM_CENTER_MEDIA_DIR, filename), buffer);
    res.status(201).json({
      url: `/api/exam-center/media/${filename}`,
      mimeType,
      sizeBytes: buffer.length,
    });
  });

  // Admin-only AI Video Lesson Generator for GoGermany Video-Lernstudio (A1-C2)
  app.post('/api/admin/video-studio/generate', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`video-studio:${clientIp}`);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warte ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const token = extractBearerToken(req);
    if (!token) {
      res.status(401).json({ error: 'Admin-Anmeldung erforderlich.' });
      return;
    }
    let isAuthorizedAdmin = false;
    try {
      const fb = await verifyFirebaseIdToken(token);
      if (fb?.isDozentEmail) isAuthorizedAdmin = true;
    } catch {
      // Fall through to legacy HMAC token check
    }
    if (!isAuthorizedAdmin) {
      const legacy = verifyToken(token, SESSION_SECRET);
      if (legacy?.role === 'admin') isAuthorizedAdmin = true;
    }
    if (!isAuthorizedAdmin) {
      res.status(403).json({ error: 'Nur für Prof. Khalid (Admin) erlaubt.' });
      return;
    }

    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
    const level = typeof req.body?.level === 'string' ? req.body.level.trim().toUpperCase() : 'B1';
    if (topic.length < 2 || topic.length > 140) {
      res.status(400).json({
        error: 'Bitte gib ein Thema zwischen 2 und 140 Zeichen ein.',
      });
      return;
    }

    try {
      const lesson = await generateVideoLessonWithAi({ topic, level });
      res.json({ lesson });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({
        error: 'Die KI-Video-Lektion konnte gerade nicht generiert werden.',
      });
    }
  });

  // Admin-only Dozenten-Studio Lesson & Exercise Generator (Prof. Khalid Admin ONLY)
  app.post('/api/admin/dozenten-studio/generate', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`dozenten-studio:${clientIp}`);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warte ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const token = extractBearerToken(req);
    if (!token) {
      res.status(401).json({ error: 'Admin-Anmeldung erforderlich.' });
      return;
    }
    let isAuthorizedAdmin = false;
    try {
      const fb = await verifyFirebaseIdToken(token);
      if (fb?.isDozentEmail) isAuthorizedAdmin = true;
    } catch {
      // Fall through to legacy HMAC token check
    }
    if (!isAuthorizedAdmin) {
      const legacy = verifyToken(token, SESSION_SECRET);
      if (legacy?.role === 'admin') isAuthorizedAdmin = true;
    }
    if (!isAuthorizedAdmin) {
      res.status(403).json({ error: 'Nur für Prof. Khalid (Admin) erlaubt.' });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};

    // Disable idle socket timeouts & flush JSON headers early with valid RFC-8259
    // leading whitespace keep-alives so reverse proxies never drop large lesson generations.
    req.setTimeout(0);
    res.setTimeout(0);
    res.status(200);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();
    res.write(' ');

    const keepAliveTimer = setInterval(() => {
      if (!res.writableEnded) {
        res.write(' ');
      }
    }, 8_000);

    try {
      if (body.mode === 'exam-part') {
        const result = await generateDozentenExamPart(body);
        clearInterval(keepAliveTimer);
        if (!res.writableEnded) {
          res.end(JSON.stringify(result));
        }
        return;
      }

      const lesson = await generateDozentenStudioLessonWithAi(body);
      clearInterval(keepAliveTimer);
      if (!res.writableEnded) {
        res.end(JSON.stringify({ lesson }));
      }
    } catch (err) {
      clearInterval(keepAliveTimer);
      const technicalError = err instanceof Error ? err.message : String(err ?? 'Unbekannter Fehler');
      const errMsg =
        err instanceof AssistantApiError
          ? err.message
          : body.mode === 'exam-part'
            ? `Prüfungsteil konnte nicht generiert werden (${technicalError}).`
            : 'Die Unterrichts-Lektion konnte gerade nicht generiert werden.';
      const errorCode =
        err instanceof AssistantApiError ? err.errorCode || 'UPSTREAM_ERROR' : 'UPSTREAM_ERROR';
      if (!res.writableEnded) {
        res.end(JSON.stringify({ error: errMsg, technicalError, errorCode }));
      }
    }
  });

  // Direct Daily Vocabulary (15 words, A1–C2) Gemini Endpoint — modeled identically to working KI-Korrektur (/api/ai/evaluate-b2-schreiben)
  const handlePublicDailyVocabRequest = async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`daily-vocab:${clientIp}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warte ${limit.retryAfterSeconds} Sekunden.`,
        errorCode: 'RATE_LIMITED',
        httpStatus: 429,
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    try {
      const result = await generateDailyVocabWithAi(body);
      res.json(result);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode || 'UPSTREAM_ERROR',
          httpStatus: err.status,
        });
        return;
      }
      const technicalError =
        err instanceof Error ? err.message : String(err ?? 'Unbekannter Fehler');
      res.status(502).json({
        error: 'Die 15 täglichen Wörter konnten gerade nicht generiert werden.',
        technicalError,
        errorCode: 'UPSTREAM_ERROR',
        httpStatus: 502,
      });
    }
  };

  app.post('/api/ai/daily-vocab', handlePublicDailyVocabRequest);
  app.post('/api/daily-vocab', handlePublicDailyVocabRequest);

  // Infographic Learning Card Generator (Dozenten-Studio: A1–C1 vertical poster cards)
  app.post('/api/ai/infographic-card', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`infographic-card:${clientIp}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warte ${limit.retryAfterSeconds} Sekunden.`,
        errorCode: 'RATE_LIMITED',
        httpStatus: 429,
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    try {
      const result = await generateInfographicCardWithAi(body);
      res.json(result);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode || 'UPSTREAM_ERROR',
          httpStatus: err.status,
        });
        return;
      }
      const technicalError =
        err instanceof Error ? err.message : String(err ?? 'Unbekannter Fehler');
      res.status(502).json({
        error: 'Die Infografik-Karte konnte gerade nicht generiert werden.',
        technicalError,
        errorCode: 'UPSTREAM_ERROR',
        httpStatus: 502,
      });
    }
  });

  // Admin-only Dozenten-Studio Daily Vocabulary (15 words, A1–C2) Gemini Endpoint
  app.post('/api/admin/dozenten-studio/daily-vocab', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`dozenten-daily-vocab:${clientIp}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warte ${limit.retryAfterSeconds} Sekunden.`,
        errorCode: 'RATE_LIMITED',
        httpStatus: 429,
      });
      return;
    }

    const token = extractBearerToken(req);
    if (!token) {
      res.status(401).json({
        error: 'Admin-Anmeldung erforderlich.',
        errorCode: 'ADMIN_AUTH_REQUIRED',
        httpStatus: 401,
      });
      return;
    }
    let isAuthorizedAdmin = false;
    try {
      const fb = await verifyFirebaseIdToken(token);
      if (fb?.isDozentEmail) isAuthorizedAdmin = true;
    } catch {
      // Fall through to legacy HMAC token check
    }
    if (!isAuthorizedAdmin) {
      const legacy = verifyToken(token, SESSION_SECRET);
      if (legacy?.role === 'admin') isAuthorizedAdmin = true;
    }
    if (!isAuthorizedAdmin) {
      res.status(403).json({
        error: 'Nur für Prof. Khalid (Admin) erlaubt.',
        errorCode: 'ADMIN_FORBIDDEN',
        httpStatus: 403,
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    try {
      const result = await generateDailyVocabWithAi(body);
      res.json(result);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode || 'UPSTREAM_ERROR',
          httpStatus: err.status,
        });
        return;
      }
      const technicalError =
        err instanceof Error ? err.message : String(err ?? 'Unbekannter Fehler');
      res.status(502).json({
        error: 'Die 15 täglichen Wörter konnten gerade nicht generiert werden.',
        technicalError,
        errorCode: 'UPSTREAM_ERROR',
        httpStatus: 502,
      });
    }
  });

  // Admin-only Dozenten-Studio Chunked Exam Generator (backward-compatible alias using identical keep-alive pipeline)
  app.post('/api/admin/dozenten-studio/generate-exam-part', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`dozenten-exam-part:${clientIp}`);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warte ${limit.retryAfterSeconds} Sekunden.`,
        errorCode: 'RATE_LIMITED',
      });
      return;
    }

    const token = extractBearerToken(req);
    if (!token) {
      res.status(401).json({
        error: 'Admin-Anmeldung erforderlich.',
        errorCode: 'AUTH_REQUIRED',
      });
      return;
    }
    let isAuthorizedAdmin = false;
    try {
      const fb = await verifyFirebaseIdToken(token);
      if (fb?.isDozentEmail) isAuthorizedAdmin = true;
    } catch {
      // Fall through to legacy HMAC token check
    }
    if (!isAuthorizedAdmin) {
      const legacy = verifyToken(token, SESSION_SECRET);
      if (legacy?.role === 'admin') isAuthorizedAdmin = true;
    }
    if (!isAuthorizedAdmin) {
      res.status(403).json({
        error: 'Nur für Prof. Khalid (Admin) erlaubt.',
        errorCode: 'AUTH_REQUIRED',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    req.setTimeout(0);
    res.setTimeout(0);
    res.status(200);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();
    res.write(' ');

    const keepAliveTimer = setInterval(() => {
      if (!res.writableEnded) {
        res.write(' ');
      }
    }, 8_000);

    try {
      const result = await generateDozentenExamPart(body);
      clearInterval(keepAliveTimer);
      if (!res.writableEnded) {
        res.end(JSON.stringify(result));
      }
    } catch (err) {
      clearInterval(keepAliveTimer);
      const technicalError = err instanceof Error ? err.message : String(err ?? 'Unbekannter Fehler');
      const errMsg =
        err instanceof AssistantApiError
          ? err.message
          : `Der Prüfungsteil konnte gerade nicht generiert werden (${technicalError}).`;
      const errorCode =
        err instanceof AssistantApiError ? err.errorCode || 'UPSTREAM_ERROR' : 'UPSTREAM_ERROR';
      if (!res.writableEnded) {
        res.end(JSON.stringify({ error: errMsg, technicalError, errorCode }));
      }
    }
  });

  // Admin-only Dozenten-Studio Full Exam Generator (telc · Goethe · ÖSD — backward-compatible wrapper)
  app.post('/api/admin/dozenten-studio/generate-exam', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`dozenten-exam:${clientIp}`);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warte ${limit.retryAfterSeconds} Sekunden.`,
        errorCode: 'RATE_LIMITED',
      });
      return;
    }

    const token = extractBearerToken(req);
    if (!token) {
      res.status(401).json({
        error: 'Admin-Anmeldung erforderlich.',
        errorCode: 'AUTH_REQUIRED',
      });
      return;
    }
    let isAuthorizedAdmin = false;
    try {
      const fb = await verifyFirebaseIdToken(token);
      if (fb?.isDozentEmail) isAuthorizedAdmin = true;
    } catch {
      // Fall through to legacy HMAC token check
    }
    if (!isAuthorizedAdmin) {
      const legacy = verifyToken(token, SESSION_SECRET);
      if (legacy?.role === 'admin') isAuthorizedAdmin = true;
    }
    if (!isAuthorizedAdmin) {
      res.status(403).json({
        error: 'Nur für Prof. Khalid (Admin) erlaubt.',
        errorCode: 'AUTH_REQUIRED',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};

    req.setTimeout(0);
    res.setTimeout(0);
    res.status(200);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();
    res.write(' ');

    const keepAliveTimer = setInterval(() => {
      if (!res.writableEnded) {
        res.write(' ');
      }
    }, 8_000);

    try {
      const exam = await generateDozentenExamWithAi(body);
      clearInterval(keepAliveTimer);
      if (!res.writableEnded) {
        res.end(JSON.stringify({ exam }));
      }
    } catch (err) {
      clearInterval(keepAliveTimer);
      const errMsg =
        err instanceof AssistantApiError
          ? err.message
          : 'Die Prüfung konnte gerade nicht generiert werden.';
      const errorCode =
        err instanceof AssistantApiError ? err.errorCode || 'UPSTREAM_ERROR' : 'UPSTREAM_ERROR';
      if (!res.writableEnded) {
        res.end(JSON.stringify({ error: errMsg, errorCode }));
      }
    }
  });

  app.get('/api/exam-center/media/:filename', (req, res) => {
    const filename = typeof req.params.filename === 'string' ? req.params.filename : '';
    if (!/^ec-\d+-[a-f0-9]{12}\.(mp3|wav|ogg|webm|m4a|png|jpg|webp)$/.test(filename)) {
      res.status(400).json({ error: 'Ungültiger Dateiname.' });
      return;
    }
    const fullPath = path.join(EXAM_CENTER_MEDIA_DIR, filename);
    if (!fs.existsSync(fullPath)) {
      res.status(404).json({ error: 'Mediendatei nicht gefunden.' });
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(fullPath);
  });

  /* ============================================================================
   * GO GERMANY DEUTSCHLAND-ZENTRUM API ROUTES
   * ============================================================================ */
  const VALID_DE_LANGS = new Set<DeutschlandLang>(['de', 'ar', 'fr', 'en']);
  const toDeLang = (val: unknown): DeutschlandLang => {
    const s = typeof val === 'string' ? val.toLowerCase() : 'de';
    return VALID_DE_LANGS.has(s as DeutschlandLang) ? (s as DeutschlandLang) : 'de';
  };

  app.get('/api/deutschland/news', async (req, res) => {
    try {
      const force = req.query.refresh === '1';
      const data = await fetchOfficialGermanNews(force);
      res.json(data);
    } catch {
      res.status(502).json({
        error: 'Deutschland-Nachrichten konnten gerade nicht aktualisiert werden.',
      });
    }
  });

  app.post('/api/deutschland/news-summary', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = assistantRateLimiter.check(`de-news:${clientIp}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 240) : '';
    const summary = typeof req.body?.summary === 'string' ? req.body.summary.trim().slice(0, 1200) : '';
    const sourceName = typeof req.body?.sourceName === 'string' ? req.body.sourceName.trim().slice(0, 120) : 'Offizielle Quelle';
    if (title.length < 4) {
      res.status(400).json({ error: 'Ungültiger Nachrichtentitel.' });
      return;
    }

    try {
      const result = await summarizeNewsWithAi({
        title,
        summary,
        sourceName,
        lang: toDeLang(req.body?.lang),
      });
      res.json(result);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'KI-Zusammenfassung konnte nicht erzeugt werden.' });
    }
  });

  app.post('/api/deutschland/generate-document', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`de-doc:${clientIp}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Dokumentenanfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    const docType = (typeof body.docType === 'string' ? body.docType : 'lebenslauf-tabellarisch') as ApplicationDocumentType;
    const rawProfile = body.profile && typeof body.profile === 'object' ? body.profile : {};
    const cleanField = (v: unknown, max = 1600): string =>
      typeof v === 'string' ? v.trim().slice(0, max) : '';

    const fullName = cleanField(rawProfile.fullName, 120);
    const targetPosition = cleanField(rawProfile.targetPosition, 160);
    if (fullName.length < 2 || targetPosition.length < 2) {
      res.status(400).json({
        error: 'Bitte gib mindestens deinen Namen und dein Ziel (Ausbildungsberuf, Stelle, Studiengang oder Visumszweck) ein.',
      });
      return;
    }

    try {
      const generated = await generateApplicationDocumentWithAi({
        docType,
        lang: toDeLang(body.lang),
        profile: {
          fullName,
          email: cleanField(rawProfile.email, 160),
          phone: cleanField(rawProfile.phone, 60),
          cityCountry: cleanField(rawProfile.cityCountry, 120),
          birthDate: cleanField(rawProfile.birthDate, 40),
          nationality: cleanField(rawProfile.nationality, 80),
          targetPosition,
          targetOrganization: cleanField(rawProfile.targetOrganization, 160),
          germanLevel: cleanField(rawProfile.germanLevel, 60),
          otherLanguages: cleanField(rawProfile.otherLanguages, 160),
          education: cleanField(rawProfile.education, 1600),
          experience: cleanField(rawProfile.experience, 1600),
          skills: cleanField(rawProfile.skills, 1000),
          motivationPoints: cleanField(rawProfile.motivationPoints, 1600),
          jobAdText: cleanField(rawProfile.jobAdText, 2400),
        },
      });
      res.json(generated);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'Dokument konnte gerade nicht generiert werden.' });
    }
  });

  app.post('/api/career/generate-cover-letter', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`career-cover:${clientIp}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const body = req.body ?? {};
    const cleanField = (v: unknown, max = 1400): string =>
      typeof v === 'string' ? v.trim().slice(0, max) : '';

    const rawType = cleanField(body.applicationType, 30);
    const applicationType: 'ausbildung' | 'studium' | 'arbeitsplatz' =
      rawType === 'studium' || rawType === 'arbeitsplatz' ? rawType : 'ausbildung';

    const applicantName = cleanField(body.applicantName, 120);
    const targetRole = cleanField(body.targetRole, 160);
    const targetOrganization = cleanField(body.targetOrganization, 160);

    if (applicantName.length < 2 || targetRole.length < 2 || targetOrganization.length < 2) {
      res.status(400).json({
        error:
          'Bitte geben Sie Ihren Namen, den gewünschten Beruf/Studiengang sowie das Unternehmen bzw. die Hochschule an.',
      });
      return;
    }

    try {
      const generated = await generateDin5008CoverLetterWithAi({
        applicationType,
        applicantName,
        targetRole,
        targetOrganization,
        contactPerson: cleanField(body.contactPerson, 120),
        previousExperience: cleanField(body.previousExperience, 1500),
        languageLevel: cleanField(body.languageLevel, 100),
        personalMotivation: cleanField(body.personalMotivation, 1500),
      });
      res.json({ ...generated, source: 'gemini' });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res
        .status(502)
        .json({ error: 'Der Motivationsbrief konnte gerade nicht per KI generiert werden.' });
    }
  });

  app.post('/api/deutschland/proofread-document', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = aiExamRateLimiter.check(`de-proof:${clientIp}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Prüfanfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
    const docType = typeof req.body?.docType === 'string' ? req.body.docType.slice(0, 80) : 'Bewerbungsdokument';
    if (content.length < 25) {
      res.status(400).json({ error: 'Bitte gib mindestens 25 Zeichen für die Grammatik- und Stilprüfung ein.' });
      return;
    }

    try {
      const result = await proofreadDocumentWithAi({ content: content.slice(0, 8000), docType });
      res.json(result);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'Die Sprachprüfung konnte gerade nicht durchgeführt werden.' });
    }
  });

  app.post('/api/deutschland/assistant', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = assistantRateLimiter.check(`de-assist:${clientIp}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Zu viele Anfragen. Bitte warten Sie ${limit.retryAfterSeconds} Sekunden.`,
      });
      return;
    }

    const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    if (question.length < 3 || question.length > 2000) {
      res.status(400).json({ error: 'Bitte stelle eine konkrete Frage (3 bis 2.000 Zeichen).' });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const history = rawHistory
      .slice(-8)
      .filter((m: unknown): m is { role: 'user' | 'model'; text: string } => {
        if (!m || typeof m !== 'object') return false;
        const rec = m as Record<string, unknown>;
        return (rec.role === 'user' || rec.role === 'model') && typeof rec.text === 'string';
      })
      .map((m: { role: 'user' | 'model'; text: string }) => ({
        role: m.role,
        text: m.text.slice(0, 1800),
      }));

    const ctxRaw = req.body?.userContext && typeof req.body.userContext === 'object' ? req.body.userContext : {};
    try {
      const result = await askDeutschlandAssistant({
        question,
        history,
        userContext: {
          goal: typeof ctxRaw.goal === 'string' ? ctxRaw.goal.slice(0, 60) : undefined,
          originCountry: typeof ctxRaw.originCountry === 'string' ? ctxRaw.originCountry.slice(0, 60) : undefined,
          germanLevel: typeof ctxRaw.germanLevel === 'string' ? ctxRaw.germanLevel.slice(0, 12) : undefined,
        },
        lang: toDeLang(req.body?.lang),
      });
      const deAssistantUser = await resolveOptionalTrackingUser(req);
      liveMonitoring.recordEvent({
        visitorId: req.body?.visitorId,
        sessionId: req.body?.sessionId,
        kind: 'activity',
        page: 'Deutschland-Zentrum · KI-Assistent',
        area: 'KI-Assistent',
        activity: 'Verwendet den KI-Assistenten',
        deutschlandSection: 'Persönlicher Deutschland-Assistent',
        userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : undefined,
        geoHeaders: extractSafeGeoHeaders(req),
        user: deAssistantUser,
      });
      res.json(result);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(502).json({ error: 'Der Persönliche Deutschland-Assistent konnte gerade nicht antworten.' });
    }
  });

  app.get('/api/auth/status', (_req, res) => {
    const summaries = store.listStudentSummaries();
    res.json({
      adminConfigured: isAdminConfigured(),
      adminEmail: ADMIN_EMAIL,
      studentCount: summaries.length,
    });
  });

  app.post('/api/auth/register', (req, res) => {
    const { fullName, email, password, targetLevel, initialProgress } = req.body ?? {};
    if (!isValidFullName(fullName)) {
      res.status(400).json({
        error: 'Bitte geben Sie Ihren Namen ein (2 bis 80 Zeichen).',
      });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({
        error: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      });
      return;
    }
    if (!isValidPassword(password)) {
      res.status(400).json({
        error: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
      });
      return;
    }
    if (normalizeEmail(email) === ADMIN_EMAIL) {
      res.status(400).json({
        error:
          'Diese E-Mail-Adresse ist für den Dozenten-Zugang reserviert. Bitte nutzen Sie den Tab „Dozent“.',
      });
      return;
    }

    const level = isValidLevel(targetLevel) ? targetLevel : 'B1';
    try {
      const created = store.createStudent({
        fullName,
        email,
        passwordHash: hashPassword(password),
        targetLevel: level,
        initialProgress: sanitizeProgressMap(initialProgress),
      });
      store.recordAuthActivity({
        type: 'register',
        visitorId: sanitizeVisitorId(req.body?.visitorId),
        page: 'Konto registriert',
        deviceLabel: parseDeviceLabel(req.headers['user-agent']),
        userId: created.id,
        userName: created.fullName,
        userEmail: created.email,
        userRole: 'student',
        targetLevel: created.targetLevel,
      });
      const token = signToken(
        { sub: created.id, email: created.email, role: 'student' },
        SESSION_SECRET
      );
      res.status(201).json(studentAuthPayload(token, created));
    } catch (err) {
      if ((err as Error).message === 'EMAIL_EXISTS') {
        res.status(409).json({
          error: 'Für diese E-Mail-Adresse existiert bereits ein Konto.',
        });
        return;
      }
      res.status(500).json({ error: 'Registrierung fehlgeschlagen.' });
    }
  });

  const handleAdminLoginFlow = (req: Request, res: Response, password: string): void => {
    const envPasscode = getConfiguredEnvPasscode();
    let authorized = false;

    if (envPasscode.length > 0) {
      authorized = verifyEnvPasscode(password, envPasscode);
    } else {
      const adminConfig = store.readAdminConfig();
      if (!adminConfig) {
        res.status(409).json({
          error: 'Bitte richten Sie im Tab „Dozent“ zuerst Ihr Dozenten-Passwort ein.',
        });
        return;
      }
      authorized = verifyPassword(password, adminConfig.passwordHash);
    }

    if (!authorized) {
      res.status(401).json({ error: 'Falsches Dozenten-Passwort.' });
      return;
    }

    const adminUser = makeAdminProfile();
    store.recordAuthActivity({
      type: 'login',
      visitorId: sanitizeVisitorId(req.body?.visitorId),
      page: 'Dozenten-Login',
      deviceLabel: parseDeviceLabel(req.headers['user-agent']),
      userId: adminUser.id,
      userName: adminUser.fullName,
      userEmail: adminUser.email,
      userRole: 'admin',
      targetLevel: adminUser.targetLevel,
    });
    const token = signToken(
      { sub: adminUser.id, email: adminUser.email, role: 'admin' },
      SESSION_SECRET
    );
    res.json({ token, user: adminUser });
  };

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body ?? {};
    if (!isValidEmail(email) || typeof password !== 'string' || password.length === 0) {
      res.status(400).json({
        error: 'Bitte E-Mail-Adresse und Passwort angeben.',
      });
      return;
    }

    // Allow Prof. Khalid (Admin) to sign in directly from the main Login tab too
    if (normalizeEmail(email) === ADMIN_EMAIL) {
      handleAdminLoginFlow(req, res, password);
      return;
    }

    const found = store.findStoredByEmail(email);
    if (!found || !verifyPassword(password, found.passwordHash)) {
      res.status(401).json({
        error: 'E-Mail-Adresse oder Passwort ist nicht korrekt.',
      });
      return;
    }
    if (found.status === 'paused') {
      res.status(403).json({
        error:
          'Dieses Konto ist derzeit pausiert. Bitte wenden Sie sich an Prof. Khalid.',
      });
      return;
    }
    const updated = store.touchLogin(found.id) ?? store.getStudentById(found.id);
    if (!updated) {
      res.status(404).json({ error: 'Konto nicht gefunden.' });
      return;
    }
    store.recordAuthActivity({
      type: 'login',
      visitorId: sanitizeVisitorId(req.body?.visitorId),
      page: 'Teilnehmer-Login',
      deviceLabel: parseDeviceLabel(req.headers['user-agent']),
      userId: updated.id,
      userName: updated.fullName,
      userEmail: updated.email,
      userRole: 'student',
      targetLevel: updated.targetLevel,
    });
    const token = signToken(
      { sub: updated.id, email: updated.email, role: 'student' },
      SESSION_SECRET
    );
    res.json(studentAuthPayload(token, updated));
  });

  app.post('/api/auth/claim-admin', (req, res) => {
    if (getConfiguredEnvPasscode().length > 0 || store.readAdminConfig() !== null) {
      res.status(409).json({
        error: 'Der Dozenten-Zugang ist bereits eingerichtet und gesperrt.',
      });
      return;
    }
    const { email, password } = req.body ?? {};
    if (!isValidEmail(email) || normalizeEmail(email) !== ADMIN_EMAIL) {
      res.status(403).json({
        error: `Nur ${ADMIN_EMAIL} ist für die Dozenten-Ersteinrichtung berechtigt.`,
      });
      return;
    }
    if (!isValidPassword(password)) {
      res.status(400).json({
        error: 'Das Dozenten-Passwort muss mindestens 6 Zeichen lang sein.',
      });
      return;
    }
    try {
      store.claimAdminPassword(email, hashPassword(password));
      const adminUser = makeAdminProfile();
      store.recordAuthActivity({
        type: 'register',
        visitorId: sanitizeVisitorId(req.body?.visitorId),
        page: 'Dozenten-Ersteinrichtung',
        deviceLabel: parseDeviceLabel(req.headers['user-agent']),
        userId: adminUser.id,
        userName: adminUser.fullName,
        userEmail: adminUser.email,
        userRole: 'admin',
        targetLevel: adminUser.targetLevel,
      });
      const token = signToken(
        { sub: adminUser.id, email: adminUser.email, role: 'admin' },
        SESSION_SECRET
      );
      res.status(201).json({ token, user: adminUser });
    } catch (err) {
      if ((err as Error).message === 'ADMIN_ALREADY_CLAIMED') {
        res.status(409).json({
          error: 'Der Dozenten-Zugang wurde bereits eingerichtet.',
        });
        return;
      }
      res.status(500).json({ error: 'Einrichtung fehlgeschlagen.' });
    }
  });

  app.post('/api/auth/admin-login', (req, res) => {
    const { email, password } = req.body ?? {};
    if (!isValidEmail(email) || typeof password !== 'string' || password.length === 0) {
      res.status(400).json({
        error: 'Bitte E-Mail-Adresse und Dozenten-Passwort eingeben.',
      });
      return;
    }
    if (normalizeEmail(email) !== ADMIN_EMAIL) {
      res.status(403).json({
        error: 'Kein Dozenten-Konto für diese E-Mail-Adresse.',
      });
      return;
    }
    handleAdminLoginFlow(req, res, password);
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res) => {
    if (req.auth?.role === 'admin') {
      res.json({ user: makeAdminProfile() });
      return;
    }
    const student = req.auth ? store.getStudentById(req.auth.sub) : null;
    if (!student) {
      res.status(404).json({ error: 'Benutzerkonto nicht gefunden.' });
      return;
    }
    res.json({
      user: student,
      progressMap: student.progressMap,
      writingDrafts: student.writingDrafts,
      vocabMastery: student.vocabMastery ?? {},
      writingEvaluations: student.writingEvaluations ?? [],
      speakingEvaluations: student.speakingEvaluations ?? [],
      simulationHistory: student.simulationHistory ?? [],
      assignments: student.assignments ?? [],
    });
  });

  app.put('/api/me/progress', requireAuth, (req: AuthenticatedRequest, res) => {
    if (req.auth?.role !== 'student') {
      res.json({ ok: true });
      return;
    }
    const {
      progressMap,
      writingDraft,
      preferredProvider,
      uiLanguage,
      vocabMastery,
      writingEvaluation,
      speakingEvaluation,
      simulationRecord,
      assignmentStatus,
    } = req.body ?? {};

    const isAllowedRecordLevel = (rec: unknown): boolean => {
      if (!rec || typeof rec !== 'object') return false;
      const lvl = (rec as { level?: unknown }).level;
      return typeof lvl === 'string' && isValidLevel(lvl) && isLevelReleased(lvl as ExamLevel);
    };

    const updated = store.updateOwnProgress(req.auth.sub, {
      progressMap: progressMap ? sanitizeProgressMap(progressMap) : undefined,
      writingDraft:
        writingDraft &&
        typeof writingDraft.exerciseId === 'string' &&
        typeof writingDraft.text === 'string'
          ? {
              exerciseId: writingDraft.exerciseId,
              text: writingDraft.text,
            }
          : undefined,
      preferredProvider: isProvider(preferredProvider) ? preferredProvider : undefined,
      uiLanguage: uiLanguage === 'de' || uiLanguage === 'ar' ? uiLanguage : undefined,
      vocabMastery: vocabMastery ? sanitizeVocabMasteryMap(vocabMastery) : undefined,
      writingEvaluation: isAllowedRecordLevel(writingEvaluation) ? writingEvaluation : undefined,
      speakingEvaluation: isAllowedRecordLevel(speakingEvaluation) ? speakingEvaluation : undefined,
      simulationRecord: isAllowedRecordLevel(simulationRecord) ? simulationRecord : undefined,
      assignmentStatus:
        assignmentStatus &&
        typeof assignmentStatus.id === 'string' &&
        typeof assignmentStatus.status === 'string'
          ? assignmentStatus
          : undefined,
    });
    if (!updated) {
      res.status(404).json({ error: 'Konto nicht gefunden.' });
      return;
    }
    res.json({
      user: updated,
      progressMap: updated.progressMap,
      writingDrafts: updated.writingDrafts,
      vocabMastery: updated.vocabMastery ?? {},
      writingEvaluations: updated.writingEvaluations ?? [],
      speakingEvaluations: updated.speakingEvaluations ?? [],
      simulationHistory: updated.simulationHistory ?? [],
      assignments: updated.assignments ?? [],
    });
  });

  // Admin-only routes (Prof. Khalid)
  app.get('/api/admin/students', requireAdmin, (_req, res) => {
    res.json({
      folderPath: 'data/students/',
      students: store.listStudentSummaries(),
    });
  });

  app.get('/api/admin/students/:id', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const record = store.getStudentById(id);
    if (!record) {
      res.status(404).json({ error: 'Teilnehmerakte nicht gefunden.' });
      return;
    }
    res.json({ student: record });
  });

  app.patch('/api/admin/students/:id', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const { fullName, targetLevel, status, notes, progressMap } = req.body ?? {};

    if (fullName !== undefined && !isValidFullName(fullName)) {
      res.status(400).json({ error: 'Name muss 2 bis 80 Zeichen enthalten.' });
      return;
    }
    if (targetLevel !== undefined && !isValidLevel(targetLevel)) {
      res.status(400).json({ error: 'Ungültiges Sprachniveau.' });
      return;
    }
    if (status !== undefined && !isValidStatus(status)) {
      res.status(400).json({ error: 'Ungültiger Kontostatus.' });
      return;
    }
    if (notes !== undefined && typeof notes !== 'string') {
      res.status(400).json({ error: 'Notizen müssen Text sein.' });
      return;
    }

    const updated = store.adminUpdateStudent(id, {
      fullName,
      targetLevel,
      status,
      notes,
      progressMap: progressMap !== undefined ? sanitizeProgressMap(progressMap) : undefined,
    });

    if (!updated) {
      res.status(404).json({ error: 'Teilnehmerakte nicht gefunden.' });
      return;
    }
    res.json({ student: updated });
  });

  app.post('/api/admin/students/:id/assignments', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const { title, level, provider, module, targetId, instructions, dueDate } = req.body ?? {};
    if (typeof title !== 'string' || title.trim().length < 2) {
      res.status(400).json({ error: 'Bitte geben Sie einen Aufgabentitel ein.' });
      return;
    }
    const updated = store.assignTaskToStudent(id, {
      title,
      level: isPrepLevel(level) ? level : 'B1',
      provider: isProvider(provider) ? provider : 'telc',
      module: module || 'lesen',
      targetId: typeof targetId === 'string' ? targetId : undefined,
      instructions: typeof instructions === 'string' ? instructions : '',
      dueDate: typeof dueDate === 'string' ? dueDate : undefined,
    });
    if (!updated) {
      res.status(404).json({ error: 'Teilnehmerakte nicht gefunden.' });
      return;
    }
    res.status(201).json({ student: updated });
  });

  app.delete('/api/admin/students/:id/assignments/:assignmentId', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const assignmentId = typeof req.params.assignmentId === 'string' ? req.params.assignmentId : '';
    const updated = store.deleteStudentAssignment(id, assignmentId);
    if (!updated) {
      res.status(404).json({ error: 'Teilnehmerakte nicht gefunden.' });
      return;
    }
    res.json({ student: updated });
  });

  app.delete('/api/admin/students/:id', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    try {
      const removed = store.deleteStudent(id);
      if (!removed) {
        res.status(404).json({ error: 'Teilnehmerakte nicht gefunden.' });
        return;
      }
      res.json({ deleted: true, id });
    } catch {
      res.status(400).json({ error: 'Ungültige Akten-ID.' });
    }
  });

  // Admin CMS: Custom B1/B2 Lessons
  app.get('/api/admin/lessons', requireAdmin, (_req, res) => {
    res.json({ lessons: store.listCustomLessons(false) });
  });

  app.post('/api/admin/lessons', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    if (typeof body.title !== 'string' || body.title.trim().length < 2) {
      res.status(400).json({ error: 'Bitte geben Sie einen Lektionstitel ein.' });
      return;
    }
    const lesson = store.upsertCustomLesson({
      level: isPrepLevel(body.level) ? body.level : 'B1',
      providers: Array.isArray(body.providers) ? body.providers : ['goethe', 'telc', 'oesd'],
      module: body.module || 'lesen',
      title: body.title,
      subtitle: typeof body.subtitle === 'string' ? body.subtitle : '',
      bodyText: typeof body.bodyText === 'string' ? body.bodyText : '',
      arabicSupport: typeof body.arabicSupport === 'string' ? body.arabicSupport : undefined,
      audioId: typeof body.audioId === 'string' ? body.audioId : undefined,
      durationMinutes: Number(body.durationMinutes) || 20,
      published: Boolean(body.published),
      questions: Array.isArray(body.questions) ? body.questions : [],
    });
    res.status(201).json({ lesson });
  });

  app.put('/api/admin/lessons/:id', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const body = req.body ?? {};
    if (typeof body.title !== 'string' || body.title.trim().length < 2) {
      res.status(400).json({ error: 'Bitte geben Sie einen Lektionstitel ein.' });
      return;
    }
    const lesson = store.upsertCustomLesson({
      id,
      level: isPrepLevel(body.level) ? body.level : 'B1',
      providers: Array.isArray(body.providers) ? body.providers : ['goethe', 'telc', 'oesd'],
      module: body.module || 'lesen',
      title: body.title,
      subtitle: typeof body.subtitle === 'string' ? body.subtitle : '',
      bodyText: typeof body.bodyText === 'string' ? body.bodyText : '',
      arabicSupport: typeof body.arabicSupport === 'string' ? body.arabicSupport : undefined,
      audioId: typeof body.audioId === 'string' ? body.audioId : undefined,
      durationMinutes: Number(body.durationMinutes) || 20,
      published: Boolean(body.published),
      questions: Array.isArray(body.questions) ? body.questions : [],
    });
    res.json({ lesson });
  });

  app.delete('/api/admin/lessons/:id', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const ok = store.deleteCustomLesson(id);
    if (!ok) {
      res.status(404).json({ error: 'Lektion nicht gefunden.' });
      return;
    }
    res.json({ deleted: true, id });
  });

  // Admin Audio Upload & Management
  app.get('/api/admin/audio', requireAdmin, (_req, res) => {
    res.json({ audioFiles: store.listUploadedAudio() });
  });

  app.post('/api/admin/audio', requireAdmin, (req, res) => {
    const { title, originalName, level, mimeType, dataBase64 } = req.body ?? {};
    if (typeof mimeType !== 'string' || typeof dataBase64 !== 'string' || !dataBase64) {
      res.status(400).json({ error: 'Bitte wählen Sie eine gültige Audiodatei aus.' });
      return;
    }
    try {
      const audio = store.saveUploadedAudio({
        title: typeof title === 'string' ? title : 'Hördatei',
        originalName: typeof originalName === 'string' ? originalName : 'audio.mp3',
        level: isPrepLevel(level) ? level : 'B1',
        mimeType,
        dataBase64,
      });
      res.status(201).json({ audio });
    } catch (err) {
      const code = (err as Error).message;
      if (code === 'UNSUPPORTED_AUDIO_MIME') {
        res.status(400).json({
          error: 'Nur MP3, WAV, OGG, M4A oder WebM Audiodateien sind zulässig.',
        });
        return;
      }
      if (code === 'AUDIO_TOO_LARGE') {
        res.status(413).json({
          error: 'Die Audiodatei ist zu groß (maximal 8 MB).',
        });
        return;
      }
      res.status(400).json({ error: 'Audiodatei konnte nicht gespeichert werden.' });
    }
  });

  app.delete('/api/admin/audio/:id', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const ok = store.deleteUploadedAudio(id);
    if (!ok) {
      res.status(404).json({ error: 'Audiodatei nicht gefunden.' });
      return;
    }
    res.json({ deleted: true, id });
  });

  app.get('/api/admin/activity', requireAdmin, (_req, res) => {
    res.json(store.getAdminActivity());
  });

  app.delete('/api/admin/activity', requireAdmin, (_req, res) => {
    res.json(store.clearAdminActivity());
  });

  app.get('/api/admin/export', requireAdmin, (_req, res) => {
    const payload = {
      exportedAt: new Date().toISOString(),
      adminEmail: ADMIN_EMAIL,
      students: store.exportAllStudents(),
      customLessons: store.listCustomLessons(false),
      audioFiles: store.listUploadedAudio(),
      activity: store.getAdminActivity(),
    };
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="gogermany-teilnehmer-ordner.json"'
    );
    res.json(payload);
  });

  const liveAiRateLimiter = createRateLimiter(30, 60_000);
  const VALID_LIVE_SKILLS = new Set<LiveExamSkill>([
    'lesen',
    'sprachbausteine',
    'hoeren',
    'schreiben',
    'sprechen',
  ]);

  app.post('/api/ai/live-generate/grammar', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = liveAiRateLimiter.check(`live-grammar:${clientIp}`);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Zu viele Anfragen in kurzer Zeit. Bitte warte ${limit.retryAfterSeconds} Sekunden und versuche es erneut.`,
        errorCode: 'QUOTA_EXCEEDED',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawLevel = typeof body.level === 'string' ? body.level.trim().toUpperCase() : 'B1';
    if (!isLiveCefrLevel(rawLevel)) {
      res.status(400).json({ error: 'Ungültiges Sprachniveau. Erlaubt sind A1 bis C2.' });
      return;
    }

    const topicId =
      typeof body.topicId === 'string' ? body.topicId.trim().slice(0, 64) : 'gemischt';
    const excludeTheme =
      typeof body.excludeTheme === 'string'
        ? body.excludeTheme.trim().slice(0, 100)
        : undefined;
    const itemCount =
      typeof body.itemCount === 'number' && Number.isFinite(body.itemCount)
        ? Math.max(12, Math.min(15, Math.round(body.itemCount)))
        : 13;

    try {
      const payload = await generateLiveGrammarWithAi({
        level: rawLevel,
        topicId,
        excludeTheme,
        itemCount,
      });
      res.json(payload);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode ?? 'UPSTREAM_ERROR',
        });
        return;
      }
      res.status(502).json({
        error: 'Neue Grammatik-Aufgabe konnte nicht erstellt werden. Bitte versuche es erneut.',
        errorCode: 'UPSTREAM_ERROR',
      });
    }
  });

  app.post('/api/ai/live-generate/exam', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = liveAiRateLimiter.check(`live-exam:${clientIp}`);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Zu viele Anfragen in kurzer Zeit. Bitte warte ${limit.retryAfterSeconds} Sekunden und versuche es erneut.`,
        errorCode: 'QUOTA_EXCEEDED',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawLevel = typeof body.level === 'string' ? body.level.trim().toUpperCase() : 'B2';
    const rawProvider =
      typeof body.provider === 'string' ? body.provider.trim().toLowerCase() : 'telc';
    const rawSkill =
      typeof body.skill === 'string' ? body.skill.trim().toLowerCase() : 'lesen';
    const rawPart =
      typeof body.part === 'string' ? body.part.trim().toLowerCase() : undefined;
    const excludeTheme =
      typeof body.excludeTheme === 'string'
        ? body.excludeTheme.trim().slice(0, 100)
        : undefined;

    if (!isLiveCefrLevel(rawLevel)) {
      res.status(400).json({ error: 'Ungültiges Sprachniveau (A1–C2).' });
      return;
    }
    if (!isLiveExamProvider(rawProvider)) {
      res.status(400).json({ error: 'Ungültiger Prüfungsanbieter (telc, goethe, oesd).' });
      return;
    }
    if (!VALID_LIVE_SKILLS.has(rawSkill as LiveExamSkill)) {
      res.status(400).json({ error: 'Ungültiger Prüfungsteil.' });
      return;
    }

    const safePart =
      rawPart === 'teil1' || rawPart === 'teil2' || rawPart === 'teil3'
        ? (rawPart as LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart)
        : undefined;

    try {
      const payload = await generateLiveExamWithAi({
        provider: rawProvider,
        level: rawLevel,
        skill: rawSkill as LiveExamSkill,
        part: safePart,
        excludeTheme,
      });
      res.json(payload);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode ?? 'UPSTREAM_ERROR',
        });
        return;
      }
      res.status(502).json({
        error: 'Neue Prüfungsaufgabe konnte nicht erstellt werden. Bitte versuche es erneut.',
        errorCode: 'UPSTREAM_ERROR',
      });
    }
  });

  app.post('/api/ai/oesd-b1-worksheet', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = liveAiRateLimiter.check(`oesd-b1-ws:${clientIp}`);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Zu viele Anfragen in kurzer Zeit. Bitte warte ${limit.retryAfterSeconds} Sekunden und versuche es erneut.`,
        errorCode: 'QUOTA_EXCEEDED',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawModule = typeof body.module === 'string' ? body.module.trim().toLowerCase() : '';
    const rawPart = typeof body.part === 'string' ? body.part.trim().toLowerCase() : '';
    const topicId = typeof body.topicId === 'string' ? body.topicId.trim().slice(0, 64) : '';
    const topicTitleDe =
      typeof body.topicTitleDe === 'string' ? body.topicTitleDe.trim().slice(0, 160) : '';
    const topicTitleAr =
      typeof body.topicTitleAr === 'string' ? body.topicTitleAr.trim().slice(0, 180) : '';
    const categoryDe =
      typeof body.categoryDe === 'string' ? body.categoryDe.trim().slice(0, 80) : 'Alltag';
    const focusDe =
      typeof body.focusDe === 'string' ? body.focusDe.trim().slice(0, 200) : '';
    const taskFormatDe =
      typeof body.taskFormatDe === 'string' ? body.taskFormatDe.trim().slice(0, 120) : '';
    const variantSeed =
      typeof body.variantSeed === 'string' ? body.variantSeed.trim().slice(0, 40) : undefined;

    if (!isValidOesdB1Module(rawModule)) {
      res.status(400).json({
        error: 'Ungültiges ÖSD-B1-Modul. Erlaubt sind nur Lesen, Hören, Schreiben oder Sprechen.',
      });
      return;
    }
    if (!isValidOesdB1Part(rawPart)) {
      res.status(400).json({ error: 'Ungültiger Prüfungsteil (Teil 1 bis Teil 4).' });
      return;
    }
    if (!topicId || !topicTitleDe) {
      res.status(400).json({ error: 'Thema und Themen-ID sind erforderlich.' });
      return;
    }

    try {
      const worksheet = await generateOesdB1WorksheetWithAi({
        module: rawModule,
        part: rawPart,
        topicId,
        topicTitleDe,
        topicTitleAr,
        categoryDe,
        focusDe,
        taskFormatDe,
        variantSeed,
      });
      res.json(worksheet);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode ?? 'UPSTREAM_ERROR',
        });
        return;
      }
      res.status(502).json({
        error: 'Die ÖSD-B1-Übung konnte nicht erzeugt werden. Bitte versuche es erneut.',
        errorCode: 'UPSTREAM_ERROR',
      });
    }
  });

  app.post('/api/ai/live-generate/career', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = liveAiRateLimiter.check(`live-career:${clientIp}`);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Zu viele Anfragen in kurzer Zeit. Bitte warte ${limit.retryAfterSeconds} Sekunden und versuche es erneut.`,
        errorCode: 'QUOTA_EXCEEDED',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const profession =
      typeof body.profession === 'string' && body.profession.trim()
        ? body.profession.trim().slice(0, 120)
        : 'Pflegefachkraft / Krankenpflege';
    const rawLevel =
      typeof body.targetLevel === 'string' ? body.targetLevel.trim().toUpperCase() : 'B2';
    const targetLevel = isLiveCefrLevel(rawLevel) ? rawLevel : 'B2';

    try {
      const payload = await generateLiveCareerStudioWithAi({
        profession,
        targetLevel,
      });
      res.json(payload);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode ?? 'UPSTREAM_ERROR',
        });
        return;
      }
      res.status(502).json({
        error: 'Bewerbungsunterlagen konnten nicht generiert werden. Bitte versuche es erneut.',
        errorCode: 'UPSTREAM_ERROR',
      });
    }
  });

  const oralExamQuotaTracker = new ServerOralExamQuotaTracker();
  const oralExamRateLimiter = createRateLimiter(30, 60_000);

  async function resolveOralExamUserKey(req: Request): Promise<string> {
    const tracking = await resolveOptionalTrackingUser(req);
    if (tracking?.id) return tracking.id;
    const rawKey =
      typeof req.body?.userKey === 'string' ? req.body.userKey.trim().slice(0, 80) : '';
    if (rawKey) return rawKey;
    return `ip_${req.ip || req.socket.remoteAddress || 'unknown'}`;
  }

  // Free-tier KI-Prüfer (Mündlich telc B1 & B2) — Daily 5-round quota check & start
  app.post('/api/oral-examiner/start-round', async (req, res) => {
    const userKey = await resolveOralExamUserKey(req);
    const result = oralExamQuotaTracker.consumeRound(userKey);
    if (!result.allowed) {
      res.status(429).json({
        error: result.status.limitMessageDe,
        limitMessageAr: result.status.limitMessageAr,
        errorCode: 'DAILY_LIMIT_REACHED',
        status: result.status,
      });
      return;
    }
    res.json(result);
  });

  // Free-tier KI-Prüfer (Mündlich telc B1 & B2) — Live examiner turn (Gemini Flash)
  app.post('/api/oral-examiner/turn', async (req, res) => {
    const userKey = await resolveOralExamUserKey(req);
    const limit = oralExamRateLimiter.check(`oral-turn:${userKey}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Bitte warten Sie ${limit.retryAfterSeconds} Sekunden vor der nächsten Antwort.`,
        errorCode: 'RATE_LIMITED',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const level = body.level === 'B2' ? 'B2' : 'B1';
    const part = body.part === 2 || body.part === 3 ? body.part : 1;
    const mode = body.mode === 'single' ? 'single' : 'full';
    const candidateMessage =
      typeof body.candidateMessage === 'string' ? body.candidateMessage.trim().slice(0, 2200) : '';
    if (candidateMessage.length < 2) {
      res.status(400).json({
        error: 'Bitte sprechen oder schreiben Sie eine kurze Antwort auf Deutsch.',
      });
      return;
    }

    const history = Array.isArray(body.history)
      ? body.history
          .filter(
            (item): item is { role: 'examiner' | 'candidate'; text: string } =>
              Boolean(item && typeof item === 'object') &&
              ((item as { role?: unknown }).role === 'examiner' ||
                (item as { role?: unknown }).role === 'candidate') &&
              typeof (item as { text?: unknown }).text === 'string'
          )
          .map((item) => ({
            role: item.role,
            text: item.text.trim().slice(0, 1400),
          }))
          .filter((item) => item.text.length > 0)
          .slice(-14)
      : [];

    const guidingPoints = Array.isArray(body.guidingPoints)
      ? body.guidingPoints
          .filter((p): p is string => typeof p === 'string')
          .map((p) => p.trim().slice(0, 220))
          .filter(Boolean)
          .slice(0, 10)
      : [];

    const examinerCounterArguments = Array.isArray(body.examinerCounterArguments)
      ? body.examinerCounterArguments
          .filter((p): p is string => typeof p === 'string')
          .map((p) => p.trim().slice(0, 280))
          .filter(Boolean)
          .slice(0, 8)
      : [];

    try {
      const turnResult = await runTelcOralExaminerTurn({
        level,
        part,
        mode,
        scenarioId: typeof body.scenarioId === 'string' ? body.scenarioId.slice(0, 120) : 'custom',
        scenarioTitle:
          typeof body.scenarioTitle === 'string'
            ? body.scenarioTitle.slice(0, 200)
            : `telc ${level} Teil ${part}`,
        scenarioImpulse:
          typeof body.scenarioImpulse === 'string' ? body.scenarioImpulse.slice(0, 3600) : '',
        examinerDirective:
          typeof body.examinerDirective === 'string' ? body.examinerDirective.slice(0, 1600) : '',
        guidingPoints,
        examinerCounterArguments,
        history,
        candidateMessage,
        candidateTurnIndex: Math.max(1, Math.min(20, Number(body.candidateTurnIndex) || 1)),
        userKey,
      });
      res.json(turnResult);
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode ?? 'UPSTREAM_ERROR',
        });
        return;
      }
      res.status(502).json({
        error: 'Der KI-Prüfer konnte gerade keine Antwort erzeugen. Bitte versuchen Sie es erneut.',
        errorCode: 'UPSTREAM_ERROR',
      });
    }
  });

  // Free-tier KI-Prüfer (Mündlich telc B1 & B2) — Structured DE + AR telc evaluation
  app.post('/api/oral-examiner/evaluate', async (req, res) => {
    const userKey = await resolveOralExamUserKey(req);
    const limit = oralExamRateLimiter.check(`oral-eval:${userKey}`);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSeconds));
      res.status(429).json({
        error: `Bitte warten Sie ${limit.retryAfterSeconds} Sekunden vor der nächsten Auswertung.`,
        errorCode: 'RATE_LIMITED',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const level = body.level === 'B2' ? 'B2' : 'B1';
    const mode = body.mode === 'single' ? 'single' : 'full';
    const partsCovered = Array.isArray(body.partsCovered)
      ? body.partsCovered.filter((p): p is 1 | 2 | 3 => p === 1 || p === 2 || p === 3)
      : [1 as const];

    const transcript = Array.isArray(body.transcript)
      ? body.transcript
          .filter(
            (item): item is { role: 'examiner' | 'candidate'; part: 1 | 2 | 3; text: string } =>
              Boolean(item && typeof item === 'object') &&
              ((item as { role?: unknown }).role === 'examiner' ||
                (item as { role?: unknown }).role === 'candidate') &&
              typeof (item as { text?: unknown }).text === 'string'
          )
          .map((item) => ({
            role: item.role,
            part: item.part === 2 || item.part === 3 ? item.part : (1 as 1 | 2 | 3),
            text: item.text.trim().slice(0, 1500),
          }))
          .filter((item) => item.text.length > 0)
          .slice(-40)
      : [];

    if (!transcript.some((t) => t.role === 'candidate')) {
      res.status(400).json({
        error: 'Bitte sprechen oder schreiben Sie mindestens eine Antwort, bevor Sie die Auswertung starten.',
      });
      return;
    }

    const scenarioSummaries = Array.isArray(body.scenarioSummaries)
      ? body.scenarioSummaries
          .filter(
            (s): s is { part: 1 | 2 | 3; title: string; guidingPoints?: unknown } =>
              Boolean(s && typeof s === 'object')
          )
          .map((s) => ({
            part: s.part === 2 || s.part === 3 ? s.part : (1 as 1 | 2 | 3),
            title: typeof s.title === 'string' ? s.title.slice(0, 200) : '',
            guidingPoints: Array.isArray(s.guidingPoints)
              ? s.guidingPoints
                  .filter((p): p is string => typeof p === 'string')
                  .map((p) => p.trim().slice(0, 180))
                  .filter(Boolean)
                  .slice(0, 8)
              : undefined,
          }))
      : [];

    const rawStats =
      body.fluencyStats && typeof body.fluencyStats === 'object'
        ? (body.fluencyStats as Record<string, unknown>)
        : {};

    try {
      const evaluation = await evaluateTelcOralExamSession({
        level,
        mode,
        partsCovered: partsCovered.length > 0 ? partsCovered : [1],
        scenarioSummaries,
        transcript,
        fluencyStats: {
          candidateTurns: Math.max(0, Number(rawStats.candidateTurns) || 0),
          totalWords: Math.max(0, Number(rawStats.totalWords) || 0),
          avgWordsPerTurn: Math.max(0, Number(rawStats.avgWordsPerTurn) || 0),
          voiceTurns: Math.max(0, Number(rawStats.voiceTurns) || 0),
          connectorsUsed: Array.isArray(rawStats.connectorsUsed)
            ? rawStats.connectorsUsed.filter((c): c is string => typeof c === 'string').slice(0, 20)
            : [],
          fluencyHintDe:
            typeof rawStats.fluencyHintDe === 'string'
              ? rawStats.fluencyHintDe.slice(0, 320)
              : 'Hinweis basiert auf dem erkannten Gesprächsverlauf.',
        },
        userKey,
      });
      res.json({ evaluation });
    } catch (err) {
      if (err instanceof AssistantApiError) {
        res.status(err.status).json({
          error: err.message,
          errorCode: err.errorCode ?? 'UPSTREAM_ERROR',
        });
        return;
      }
      res.status(502).json({
        error: 'Die telc-Auswertung konnte gerade nicht erstellt werden. Bitte versuchen Sie es erneut.',
        errorCode: 'UPSTREAM_ERROR',
      });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API-Endpunkt nicht gefunden.' });
  });

  if (IS_PRODUCTION_MODE) {
    const indexFile = path.join(DIST_DIR, 'index.html');
    if (fs.existsSync(indexFile)) {
      app.use(
        '/assets',
        express.static(path.join(DIST_DIR, 'assets'), {
          maxAge: '1y',
          immutable: true,
          fallthrough: true,
        })
      );
      app.use(
        express.static(DIST_DIR, {
          index: 'index.html',
          setHeaders: (res, filePath) => {
            if (filePath.endsWith('index.html')) {
              res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            }
          },
        })
      );
      app.get('*', (_req, res) => {
        res.status(200);
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.sendFile(indexFile);
      });
    } else {
      app.get('/', (_req, res) => {
        res.json({
          ok: true,
          service: 'gogermany-prep-backend',
          health: '/api/health',
        });
      });
    }
  } else {
    const httpServer = http.createServer(app);
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    return httpServer;
  }

  return http.createServer(app);
}

createApp()
  .then((httpServer) => {
    httpServer.listen(PORT, '0.0.0.0', () => {
      console.log(`GOGERMANY server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
