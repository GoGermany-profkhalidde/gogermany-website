import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { ExamLevel, ExerciseProgress } from '../src/types/exam.ts';
import type {
  AccountRole,
  AccountStatus,
  ActivityEntry,
  AdminActivityResponse,
  PublicVisitorSummary,
  StudentRecord,
  StudentSummary,
  WritingDraftEntry,
} from '../src/types/account.ts';
import { normalizeEmail } from './auth.ts';

interface StoredStudentFile extends StudentRecord {
  passwordHash: string;
}

interface StoredAdminConfig {
  email: string;
  passwordHash: string;
  claimedAt: string;
}

interface StoredActivityLedger {
  totalVisits: number;
  totalLogins: number;
  uniqueVisitorIds: string[];
  dailyCounts: Record<string, number>;
  events: ActivityEntry[];
}

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{8,64}$/;
const MAX_ACTIVITY_EVENTS = 500;
const MAX_UNIQUE_VISITOR_IDS = 3000;

function todayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export class FolderStorage {
  readonly baseDir: string;
  readonly studentsDir: string;
  readonly adminFile: string;
  readonly activityFile: string;

  constructor(baseDir: string) {
    this.baseDir = path.resolve(baseDir);
    this.studentsDir = path.resolve(this.baseDir, 'students');
    this.adminFile = path.resolve(this.baseDir, 'admin.json');
    this.activityFile = path.resolve(this.baseDir, 'activity.json');
    this.ensureDirectories();
  }

  private ensureDirectories(): void {
    fs.mkdirSync(this.studentsDir, { recursive: true });
  }

  private resolveStudentPath(id: string): string {
    if (!SAFE_ID_REGEX.test(id)) {
      throw new Error('Ungültige Konto-ID');
    }
    const resolved = path.resolve(this.studentsDir, `${id}.json`);
    if (!resolved.startsWith(this.studentsDir + path.sep)) {
      throw new Error('Ungültiger Dateipfad');
    }
    return resolved;
  }

  private atomicWriteJson(targetPath: string, payload: unknown): void {
    this.ensureDirectories();
    const dir = path.dirname(targetPath);
    const tmpPath = path.join(dir, `.tmp-${crypto.randomUUID()}.json`);
    fs.writeFileSync(tmpPath, JSON.stringify(payload, null, 2), 'utf8');
    fs.renameSync(tmpPath, targetPath);
  }

  private sanitizeStudent(record: StoredStudentFile): StudentRecord {
    const { passwordHash: _omitted, ...safe } = record;
    return safe;
  }

  private toSummary(record: StudentRecord): StudentSummary {
    const entries = Object.values(record.progressMap);
    const completed = entries.filter((p) => p.completed);
    const percentages = completed
      .filter((p) => p.maxScore > 0)
      .map((p) => Math.round((p.score / p.maxScore) * 100));
    const averagePercentage =
      percentages.length > 0
        ? Math.round(percentages.reduce((a, b) => a + b, 0) / percentages.length)
        : 0;

    return {
      id: record.id,
      fullName: record.fullName,
      email: record.email,
      targetLevel: record.targetLevel,
      role: 'student',
      status: record.status,
      notes: record.notes,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      lastLoginAt: record.lastLoginAt,
      loginCount: record.loginCount ?? 1,
      completedCount: completed.length,
      averagePercentage,
      draftCount: Object.keys(record.writingDrafts).length,
    };
  }

  private readActivityLedger(): StoredActivityLedger {
    const empty: StoredActivityLedger = {
      totalVisits: 0,
      totalLogins: 0,
      uniqueVisitorIds: [],
      dailyCounts: {},
      events: [],
    };
    if (!fs.existsSync(this.activityFile)) {
      return empty;
    }
    try {
      const raw = fs.readFileSync(this.activityFile, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoredActivityLedger>;
      return {
        totalVisits:
          typeof parsed.totalVisits === 'number' && parsed.totalVisits >= 0
            ? parsed.totalVisits
            : 0,
        totalLogins:
          typeof parsed.totalLogins === 'number' && parsed.totalLogins >= 0
            ? parsed.totalLogins
            : 0,
        uniqueVisitorIds: Array.isArray(parsed.uniqueVisitorIds)
          ? parsed.uniqueVisitorIds.filter((v): v is string => typeof v === 'string')
          : [],
        dailyCounts:
          parsed.dailyCounts && typeof parsed.dailyCounts === 'object'
            ? (parsed.dailyCounts as Record<string, number>)
            : {},
        events: Array.isArray(parsed.events) ? (parsed.events as ActivityEntry[]) : [],
      };
    } catch {
      return empty;
    }
  }

  private writeActivityLedger(ledger: StoredActivityLedger): void {
    // Prune daily counts older than 90 days to keep file size bounded
    const sortedDays = Object.keys(ledger.dailyCounts).sort().slice(-90);
    const prunedDaily: Record<string, number> = {};
    for (const day of sortedDays) {
      prunedDaily[day] = ledger.dailyCounts[day];
    }
    ledger.dailyCounts = prunedDaily;
    if (ledger.uniqueVisitorIds.length > MAX_UNIQUE_VISITOR_IDS) {
      ledger.uniqueVisitorIds = ledger.uniqueVisitorIds.slice(-MAX_UNIQUE_VISITOR_IDS);
    }
    if (ledger.events.length > MAX_ACTIVITY_EVENTS) {
      ledger.events = ledger.events.slice(0, MAX_ACTIVITY_EVENTS);
    }
    this.atomicWriteJson(this.activityFile, ledger);
  }

  getPublicVisitorSummary(): PublicVisitorSummary {
    const ledger = this.readActivityLedger();
    const today = todayKey();
    return {
      totalVisits: ledger.totalVisits,
      uniqueVisitors: ledger.uniqueVisitorIds.length,
      todayVisits: ledger.dailyCounts[today] ?? 0,
    };
  }

  recordVisit(input: {
    visitorId: string;
    page: string;
    deviceLabel: string;
    user?: {
      id: string;
      fullName: string;
      email: string;
      role: AccountRole;
      targetLevel?: ExamLevel;
    };
  }): PublicVisitorSummary {
    const ledger = this.readActivityLedger();
    const now = new Date();
    const today = todayKey(now);

    ledger.totalVisits += 1;
    ledger.dailyCounts[today] = (ledger.dailyCounts[today] ?? 0) + 1;
    if (!ledger.uniqueVisitorIds.includes(input.visitorId)) {
      ledger.uniqueVisitorIds.push(input.visitorId);
    }

    const entry: ActivityEntry = {
      id: `act_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`,
      type: 'visit',
      visitorId: input.visitorId,
      page: input.page,
      deviceLabel: input.deviceLabel,
      timestamp: now.toISOString(),
      ...(input.user
        ? {
            userId: input.user.id,
            userName: input.user.fullName,
            userEmail: input.user.email,
            userRole: input.user.role,
            targetLevel: input.user.targetLevel,
          }
        : {}),
    };

    ledger.events.unshift(entry);
    this.writeActivityLedger(ledger);

    return {
      totalVisits: ledger.totalVisits,
      uniqueVisitors: ledger.uniqueVisitorIds.length,
      todayVisits: ledger.dailyCounts[today] ?? 0,
    };
  }

  recordAuthActivity(input: {
    type: 'login' | 'register';
    visitorId: string;
    page?: string;
    deviceLabel: string;
    userId: string;
    userName: string;
    userEmail: string;
    userRole: AccountRole;
    targetLevel?: ExamLevel;
  }): void {
    const ledger = this.readActivityLedger();
    ledger.totalLogins += 1;
    if (!ledger.uniqueVisitorIds.includes(input.visitorId)) {
      ledger.uniqueVisitorIds.push(input.visitorId);
    }
    const entry: ActivityEntry = {
      id: `act_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`,
      type: input.type,
      visitorId: input.visitorId,
      page: input.page || (input.type === 'register' ? 'Registrierung' : 'Anmeldung'),
      deviceLabel: input.deviceLabel,
      timestamp: new Date().toISOString(),
      userId: input.userId,
      userName: input.userName,
      userEmail: input.userEmail,
      userRole: input.userRole,
      targetLevel: input.targetLevel,
    };
    ledger.events.unshift(entry);
    this.writeActivityLedger(ledger);
  }

  getAdminActivity(): AdminActivityResponse {
    const ledger = this.readActivityLedger();
    const today = todayKey();
    const registeredCount = this.readAllStoredStudents().length;
    return {
      summary: {
        totalVisits: ledger.totalVisits,
        uniqueVisitors: ledger.uniqueVisitorIds.length,
        todayVisits: ledger.dailyCounts[today] ?? 0,
        totalLogins: ledger.totalLogins,
        registeredCount,
      },
      events: ledger.events,
    };
  }

  clearAdminActivity(): AdminActivityResponse {
    const ledger = this.readActivityLedger();
    ledger.events = [];
    this.writeActivityLedger(ledger);
    return this.getAdminActivity();
  }

  readAdminConfig(): StoredAdminConfig | null {
    if (!fs.existsSync(this.adminFile)) {
      return null;
    }
    try {
      const raw = fs.readFileSync(this.adminFile, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoredAdminConfig>;
      if (
        typeof parsed.email === 'string' &&
        typeof parsed.passwordHash === 'string' &&
        typeof parsed.claimedAt === 'string'
      ) {
        return parsed as StoredAdminConfig;
      }
      return null;
    } catch {
      return null;
    }
  }

  claimAdminPassword(email: string, passwordHash: string): StoredAdminConfig {
    this.ensureDirectories();
    const record: StoredAdminConfig = {
      email: normalizeEmail(email),
      passwordHash,
      claimedAt: new Date().toISOString(),
    };
    try {
      // Atomic exclusive create prevents race conditions on initial admin setup
      fs.writeFileSync(this.adminFile, JSON.stringify(record, null, 2), {
        encoding: 'utf8',
        flag: 'wx',
      });
      return record;
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (code === 'EEXIST') {
        throw new Error('ADMIN_ALREADY_CLAIMED');
      }
      throw err;
    }
  }

  private readAllStoredStudents(): StoredStudentFile[] {
    this.ensureDirectories();
    const files = fs.readdirSync(this.studentsDir);
    const items: StoredStudentFile[] = [];
    for (const file of files) {
      if (!file.endsWith('.json') || file.startsWith('.tmp-')) {
        continue;
      }
      const id = file.slice(0, -'.json'.length);
      if (!SAFE_ID_REGEX.test(id)) {
        continue;
      }
      const fullPath = this.resolveStudentPath(id);
      try {
        const raw = fs.readFileSync(fullPath, 'utf8');
        const parsed = JSON.parse(raw) as StoredStudentFile;
        if (parsed && typeof parsed.id === 'string' && typeof parsed.email === 'string') {
          items.push(parsed);
        }
      } catch {
        // skip corrupted or transient file
      }
    }
    return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  listStudentSummaries(): StudentSummary[] {
    return this.readAllStoredStudents().map((s) =>
      this.toSummary(this.sanitizeStudent(s))
    );
  }

  exportAllStudents(): StudentRecord[] {
    return this.readAllStoredStudents().map((s) => this.sanitizeStudent(s));
  }

  findStoredByEmail(email: string): StoredStudentFile | null {
    const normalized = normalizeEmail(email);
    const all = this.readAllStoredStudents();
    return all.find((s) => normalizeEmail(s.email) === normalized) ?? null;
  }

  getStudentById(id: string): StudentRecord | null {
    try {
      const filePath = this.resolveStudentPath(id);
      if (!fs.existsSync(filePath)) {
        return null;
      }
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as StoredStudentFile;
      return this.sanitizeStudent(parsed);
    } catch {
      return null;
    }
  }

  createStudent(input: {
    fullName: string;
    email: string;
    passwordHash: string;
    targetLevel: ExamLevel;
    initialProgress?: Record<string, ExerciseProgress>;
  }): StudentRecord {
    const normalizedEmail = normalizeEmail(input.email);
    if (this.findStoredByEmail(normalizedEmail)) {
      throw new Error('EMAIL_EXISTS');
    }
    const now = new Date().toISOString();
    const id = `stu_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`;
    const record: StoredStudentFile = {
      id,
      fullName: input.fullName.trim(),
      email: normalizedEmail,
      targetLevel: input.targetLevel,
      role: 'student',
      status: 'active',
      notes: '',
      passwordHash: input.passwordHash,
      progressMap: sanitizeProgressMap(input.initialProgress),
      writingDrafts: {},
      createdAt: now,
      updatedAt: now,
      lastLoginAt: now,
      loginCount: 1,
    };
    this.atomicWriteJson(this.resolveStudentPath(id), record);
    return this.sanitizeStudent(record);
  }

  touchLogin(id: string): StudentRecord | null {
    const filePath = this.resolveStudentPath(id);
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as StoredStudentFile;
    const now = new Date().toISOString();
    parsed.lastLoginAt = now;
    parsed.updatedAt = now;
    parsed.loginCount = (typeof parsed.loginCount === 'number' ? parsed.loginCount : 0) + 1;
    this.atomicWriteJson(filePath, parsed);
    return this.sanitizeStudent(parsed);
  }

  updateOwnProgress(
    id: string,
    patch: {
      progressMap?: Record<string, ExerciseProgress>;
      writingDraft?: { exerciseId: string; text: string };
    }
  ): StudentRecord | null {
    const filePath = this.resolveStudentPath(id);
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as StoredStudentFile;
    const now = new Date().toISOString();

    if (patch.progressMap) {
      const cleanIncoming = sanitizeProgressMap(patch.progressMap);
      parsed.progressMap = { ...parsed.progressMap, ...cleanIncoming };
    }

    if (
      patch.writingDraft &&
      typeof patch.writingDraft.exerciseId === 'string' &&
      patch.writingDraft.exerciseId.length > 0 &&
      patch.writingDraft.exerciseId.length <= 120 &&
      typeof patch.writingDraft.text === 'string' &&
      patch.writingDraft.text.length <= 20000
    ) {
      const entry: WritingDraftEntry = {
        exerciseId: patch.writingDraft.exerciseId,
        text: patch.writingDraft.text,
        updatedAt: now,
      };
      parsed.writingDrafts = {
        ...parsed.writingDrafts,
        [entry.exerciseId]: entry,
      };
    }

    parsed.updatedAt = now;
    this.atomicWriteJson(filePath, parsed);
    return this.sanitizeStudent(parsed);
  }

  adminUpdateStudent(
    id: string,
    patch: {
      fullName?: string;
      targetLevel?: ExamLevel;
      status?: AccountStatus;
      notes?: string;
      progressMap?: Record<string, ExerciseProgress>;
    }
  ): StudentRecord | null {
    const filePath = this.resolveStudentPath(id);
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as StoredStudentFile;

    if (typeof patch.fullName === 'string') {
      parsed.fullName = patch.fullName.trim();
    }
    if (patch.targetLevel) {
      parsed.targetLevel = patch.targetLevel;
    }
    if (patch.status) {
      parsed.status = patch.status;
    }
    if (typeof patch.notes === 'string') {
      parsed.notes = patch.notes.slice(0, 4000);
    }
    if (patch.progressMap) {
      parsed.progressMap = sanitizeProgressMap(patch.progressMap);
    }
    parsed.updatedAt = new Date().toISOString();
    this.atomicWriteJson(filePath, parsed);
    return this.sanitizeStudent(parsed);
  }

  deleteStudent(id: string): boolean {
    const filePath = this.resolveStudentPath(id);
    if (!fs.existsSync(filePath)) {
      return false;
    }
    fs.unlinkSync(filePath);
    return true;
  }
}

export function sanitizeProgressMap(
  raw: unknown
): Record<string, ExerciseProgress> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const clean: Record<string, ExerciseProgress> = Object.create(null);
  const entries = Object.entries(raw as Record<string, unknown>).slice(0, 1000);

  for (const [key, val] of entries) {
    if (
      key === '__proto__' ||
      key === 'constructor' ||
      key === 'prototype' ||
      key.length === 0 ||
      key.length > 120
    ) {
      continue;
    }
    if (!val || typeof val !== 'object' || Array.isArray(val)) {
      continue;
    }
    const item = val as Partial<ExerciseProgress>;
    if (
      typeof item.completed === 'boolean' &&
      typeof item.score === 'number' &&
      Number.isFinite(item.score) &&
      item.score >= 0 &&
      typeof item.maxScore === 'number' &&
      Number.isFinite(item.maxScore) &&
      item.maxScore >= 0
    ) {
      clean[key] = {
        exerciseId: key,
        completed: item.completed,
        score: Math.min(item.score, Math.max(item.maxScore, item.score)),
        maxScore: item.maxScore,
        lastUpdated:
          typeof item.lastUpdated === 'string'
            ? item.lastUpdated.slice(0, 64)
            : new Date().toISOString(),
      };
    }
  }
  return { ...clean };
}
