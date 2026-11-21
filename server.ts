import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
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
import { FolderStorage, sanitizeProgressMap } from './server/storage.ts';
import type { UserProfile } from './src/types/account.ts';

interface AuthenticatedRequest extends Request {
  auth?: AuthTokenPayload;
}

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const ADMIN_EMAIL = normalizeEmail(
  process.env.ADMIN_EMAIL || 'prof.khalid.de@gmail.com'
);
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const DATA_DIR = path.resolve(process.cwd(), process.env.DATA_DIR || 'data');

const store = new FolderStorage(DATA_DIR);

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

function resolveOptionalAuthUser(req: Request): {
  id: string;
  fullName: string;
  email: string;
  role: 'student' | 'admin';
  targetLevel?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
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

async function createApp(): Promise<express.Express> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '512kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'gogermany-telc-backend' });
  });

  // Public aggregate visitor counter (zero personal data exposed)
  app.get('/api/visits/summary', (_req, res) => {
    res.json(store.getPublicVisitorSummary());
  });

  app.post('/api/visits', (req, res) => {
    const visitorId = sanitizeVisitorId(req.body?.visitorId);
    const page = sanitizePageLabel(req.body?.page);
    const deviceLabel = parseDeviceLabel(req.headers['user-agent']);
    const authUser = resolveOptionalAuthUser(req);
    const summary = store.recordVisit({
      visitorId,
      page,
      deviceLabel,
      user: authUser,
    });
    res.json({ ...summary, visitorId });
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
      res.status(201).json({
        token,
        user: created,
        progressMap: created.progressMap,
        writingDrafts: created.writingDrafts,
      });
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

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body ?? {};
    if (!isValidEmail(email) || typeof password !== 'string' || password.length === 0) {
      res.status(400).json({
        error: 'Bitte E-Mail-Adresse und Passwort angeben.',
      });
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
    res.json({
      token,
      user: updated,
      progressMap: updated.progressMap,
      writingDrafts: updated.writingDrafts,
    });
  });

  // First-run admin setup/claim form when ADMIN_PASSCODE env is unset and no admin hash exists yet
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

    const envPasscode = getConfiguredEnvPasscode();
    let authorized = false;

    if (envPasscode.length > 0) {
      // Configured process.env passcode always overrides any claimed fallback hash
      authorized = verifyEnvPasscode(password, envPasscode);
    } else {
      const adminConfig = store.readAdminConfig();
      if (!adminConfig) {
        res.status(409).json({
          error: 'Bitte richten Sie zuerst das Dozenten-Passwort ein.',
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
    });
  });

  app.put('/api/me/progress', requireAuth, (req: AuthenticatedRequest, res) => {
    if (req.auth?.role !== 'student') {
      res.json({ ok: true });
      return;
    }
    const { progressMap, writingDraft } = req.body ?? {};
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
    });
    if (!updated) {
      res.status(404).json({ error: 'Konto nicht gefunden.' });
      return;
    }
    res.json({
      user: updated,
      progressMap: updated.progressMap,
      writingDrafts: updated.writingDrafts,
    });
  });

  // Admin-only folder routes (Prof. Khalid)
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
      activity: store.getAdminActivity(),
    };
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="gogermany-teilnehmer-ordner.json"'
    );
    res.json(payload);
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API-Endpunkt nicht gefunden.' });
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  return app;
}

createApp()
  .then((app) => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`GOGERMANY server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
