import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  CustomLessonRecord,
  ExamLevel,
  ExamProvider,
  ExamSimulationRecord,
  ExerciseProgress,
  PrepLevel,
  SkillDomain,
  SpeakingAiFeedback,
  StudentAssignment,
  UiLanguage,
  UploadedAudioMeta,
  VocabMasteryRecord,
  WritingAiEvaluation,
} from '../src/types/exam.ts';
import type {
  AccountRole,
  AccountStatus,
  ActivityEntry,
  AdminActivityResponse,
  LanguageLevelCode,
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

interface StoredAudioEntry extends UploadedAudioMeta {
  fileName: string;
}

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{8,64}$/;
const MAX_ACTIVITY_EVENTS = 500;
const MAX_UNIQUE_VISITOR_IDS = 3000;
const MAX_AUDIO_BYTES = 8 * 1024 * 1024; // 8 MB
const VALID_PROVIDERS = new Set<ExamProvider>(['goethe', 'telc', 'oesd']);
const VALID_PREP_LEVELS = new Set<PrepLevel>(['B1', 'B2']);
const VALID_UI_LANGS = new Set<UiLanguage>(['de', 'ar']);
const VALID_SKILL_MODULES = new Set<SkillDomain | 'simulation'>([
  'lesen',
  'hoeren',
  'schreiben',
  'sprechen',
  'grammatik',
  'wortschatz',
  'sprachbausteine',
  'simulation',
]);

export const AUDIO_MIME_TO_EXT: Record<string, string> = {
  'audio/mpeg': '.mp3',
  'audio/mp3': '.mp3',
  'audio/wav': '.wav',
  'audio/x-wav': '.wav',
  'audio/ogg': '.ogg',
  'audio/mp4': '.m4a',
  'audio/x-m4a': '.m4a',
  'audio/webm': '.webm',
};

function todayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export class FolderStorage {
  readonly baseDir: string;
  readonly studentsDir: string;
  readonly audioDir: string;
  readonly ttsCacheDir: string;
  readonly adminFile: string;
  readonly activityFile: string;
  readonly customLessonsFile: string;
  readonly audioIndexFile: string;

  constructor(baseDir: string) {
    this.baseDir = path.resolve(baseDir);
    this.studentsDir = path.resolve(this.baseDir, 'students');
    this.audioDir = path.resolve(this.baseDir, 'audio');
    this.ttsCacheDir = path.resolve(this.baseDir, 'tts-cache');
    this.adminFile = path.resolve(this.baseDir, 'admin.json');
    this.activityFile = path.resolve(this.baseDir, 'activity.json');
    this.customLessonsFile = path.resolve(this.baseDir, 'custom-lessons.json');
    this.audioIndexFile = path.resolve(this.baseDir, 'audio-index.json');
    this.ensureDirectories();
  }

  private ensureDirectories(): void {
    fs.mkdirSync(this.studentsDir, { recursive: true });
    fs.mkdirSync(this.audioDir, { recursive: true });
    fs.mkdirSync(this.ttsCacheDir, { recursive: true });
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

  private resolveAudioFilePath(fileName: string): string {
    if (!/^aud_[a-zA-Z0-9_-]{8,32}\.(mp3|wav|ogg|m4a|webm)$/.test(fileName)) {
      throw new Error('Ungültiger Audiodateiname');
    }
    const resolved = path.resolve(this.audioDir, fileName);
    if (!resolved.startsWith(this.audioDir + path.sep)) {
      throw new Error('Ungültiger Audiopfad');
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
    return {
      ...safe,
      preferredProvider:
        safe.preferredProvider && VALID_PROVIDERS.has(safe.preferredProvider)
          ? safe.preferredProvider
          : 'telc',
      uiLanguage:
        safe.uiLanguage && VALID_UI_LANGS.has(safe.uiLanguage) ? safe.uiLanguage : 'de',
      vocabMastery: safe.vocabMastery && typeof safe.vocabMastery === 'object' ? safe.vocabMastery : {},
      writingEvaluations: Array.isArray(safe.writingEvaluations) ? safe.writingEvaluations : [],
      speakingEvaluations: Array.isArray(safe.speakingEvaluations) ? safe.speakingEvaluations : [],
      simulationHistory: Array.isArray(safe.simulationHistory) ? safe.simulationHistory : [],
      assignments: Array.isArray(safe.assignments) ? safe.assignments : [],
    };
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
      preferredProvider: record.preferredProvider ?? 'telc',
      uiLanguage: record.uiLanguage ?? 'de',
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
      simulationCount: (record.simulationHistory ?? []).length,
      openAssignmentsCount: (record.assignments ?? []).filter((a) => a.status !== 'completed').length,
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
      targetLevel?: LanguageLevelCode;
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
    targetLevel?: LanguageLevelCode;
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
      preferredProvider: 'telc',
      uiLanguage: 'de',
      role: 'student',
      status: 'active',
      notes: '',
      passwordHash: input.passwordHash,
      progressMap: sanitizeProgressMap(input.initialProgress),
      writingDrafts: {},
      vocabMastery: {},
      writingEvaluations: [],
      speakingEvaluations: [],
      simulationHistory: [],
      assignments: [],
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
      preferredProvider?: ExamProvider;
      uiLanguage?: UiLanguage;
      vocabMastery?: Record<string, VocabMasteryRecord>;
      writingEvaluation?: WritingAiEvaluation;
      speakingEvaluation?: SpeakingAiFeedback;
      simulationRecord?: ExamSimulationRecord;
      assignmentStatus?: { id: string; status: StudentAssignment['status'] };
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

    if (patch.preferredProvider && VALID_PROVIDERS.has(patch.preferredProvider)) {
      parsed.preferredProvider = patch.preferredProvider;
    }

    if (patch.uiLanguage && VALID_UI_LANGS.has(patch.uiLanguage)) {
      parsed.uiLanguage = patch.uiLanguage;
    }

    if (patch.vocabMastery) {
      const cleanVocab = sanitizeVocabMasteryMap(patch.vocabMastery);
      parsed.vocabMastery = {
        ...(parsed.vocabMastery ?? {}),
        ...cleanVocab,
      };
    }

    if (patch.writingEvaluation && typeof patch.writingEvaluation.id === 'string') {
      const existing = Array.isArray(parsed.writingEvaluations)
        ? parsed.writingEvaluations.filter((e) => e.id !== patch.writingEvaluation?.id)
        : [];
      parsed.writingEvaluations = [patch.writingEvaluation, ...existing].slice(0, 30);
    }

    if (patch.speakingEvaluation && typeof patch.speakingEvaluation.id === 'string') {
      const existing = Array.isArray(parsed.speakingEvaluations)
        ? parsed.speakingEvaluations.filter((e) => e.id !== patch.speakingEvaluation?.id)
        : [];
      parsed.speakingEvaluations = [patch.speakingEvaluation, ...existing].slice(0, 30);
    }

    if (patch.simulationRecord && typeof patch.simulationRecord.id === 'string') {
      const existing = Array.isArray(parsed.simulationHistory)
        ? parsed.simulationHistory.filter((s) => s.id !== patch.simulationRecord?.id)
        : [];
      parsed.simulationHistory = [patch.simulationRecord, ...existing].slice(0, 40);
    }

    if (patch.assignmentStatus && Array.isArray(parsed.assignments)) {
      const validStatuses = new Set(['open', 'in_progress', 'completed']);
      if (validStatuses.has(patch.assignmentStatus.status)) {
        parsed.assignments = parsed.assignments.map((a) =>
          a.id === patch.assignmentStatus?.id
            ? {
                ...a,
                status: patch.assignmentStatus.status,
                completedAt:
                  patch.assignmentStatus.status === 'completed' ? now : a.completedAt,
              }
            : a
        );
      }
    }

    parsed.updatedAt = now;
    this.atomicWriteJson(filePath, parsed);
    return this.sanitizeStudent(parsed);
  }

  assignTaskToStudent(
    studentId: string,
    input: {
      title: string;
      level: PrepLevel;
      provider: ExamProvider;
      module: SkillDomain | 'simulation';
      targetId?: string;
      instructions: string;
      dueDate?: string;
    }
  ): StudentRecord | null {
    const filePath = this.resolveStudentPath(studentId);
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as StoredStudentFile;
    const now = new Date().toISOString();

    const assignment: StudentAssignment = {
      id: `asg_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`,
      title: input.title.trim().slice(0, 140),
      level: VALID_PREP_LEVELS.has(input.level) ? input.level : 'B1',
      provider: VALID_PROVIDERS.has(input.provider) ? input.provider : 'telc',
      module: VALID_SKILL_MODULES.has(input.module) ? input.module : 'lesen',
      targetId: input.targetId ? input.targetId.slice(0, 100) : undefined,
      instructions: input.instructions.trim().slice(0, 1200),
      dueDate: input.dueDate ? input.dueDate.slice(0, 32) : undefined,
      status: 'open',
      assignedAt: now,
    };

    const existing = Array.isArray(parsed.assignments) ? parsed.assignments : [];
    parsed.assignments = [assignment, ...existing].slice(0, 50);
    parsed.updatedAt = now;
    this.atomicWriteJson(filePath, parsed);
    return this.sanitizeStudent(parsed);
  }

  deleteStudentAssignment(studentId: string, assignmentId: string): StudentRecord | null {
    const filePath = this.resolveStudentPath(studentId);
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as StoredStudentFile;
    parsed.assignments = (parsed.assignments ?? []).filter((a) => a.id !== assignmentId);
    parsed.updatedAt = new Date().toISOString();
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

  /* ==========================================================================
   * Admin CMS: Custom B1/B2 Lessons & Exercises
   * ========================================================================== */

  listCustomLessons(onlyPublished = false): CustomLessonRecord[] {
    if (!fs.existsSync(this.customLessonsFile)) {
      return [];
    }
    try {
      const parsed = JSON.parse(
        fs.readFileSync(this.customLessonsFile, 'utf8')
      ) as CustomLessonRecord[];
      if (!Array.isArray(parsed)) return [];
      const filtered = onlyPublished ? parsed.filter((l) => l.published) : parsed;
      return filtered.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    } catch {
      return [];
    }
  }

  upsertCustomLesson(input: {
    id?: string;
    level: PrepLevel;
    providers: ExamProvider[];
    module: SkillDomain | 'simulation';
    title: string;
    subtitle: string;
    bodyText: string;
    arabicSupport?: string;
    audioId?: string;
    durationMinutes: number;
    published: boolean;
    questions: {
      number: number;
      prompt: string;
      options: { key: 'a' | 'b' | 'c'; text: string }[];
      correct: 'a' | 'b' | 'c';
      explanation: string;
    }[];
  }): CustomLessonRecord {
    const existing = this.listCustomLessons(false);
    const now = new Date().toISOString();
    const id =
      input.id && SAFE_ID_REGEX.test(input.id)
        ? input.id
        : `les_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`;

    const prev = existing.find((l) => l.id === id);
    const cleanProviders = (Array.isArray(input.providers) ? input.providers : ['telc']).filter(
      (p): p is ExamProvider => VALID_PROVIDERS.has(p as ExamProvider)
    );

    const record: CustomLessonRecord = {
      id,
      level: VALID_PREP_LEVELS.has(input.level) ? input.level : 'B1',
      providers: cleanProviders.length > 0 ? cleanProviders : ['goethe', 'telc', 'oesd'],
      module: VALID_SKILL_MODULES.has(input.module) ? input.module : 'lesen',
      title: input.title.trim().slice(0, 160),
      subtitle: (input.subtitle || '').trim().slice(0, 240),
      bodyText: (input.bodyText || '').trim().slice(0, 15000),
      arabicSupport: input.arabicSupport ? input.arabicSupport.trim().slice(0, 4000) : undefined,
      audioId: input.audioId && SAFE_ID_REGEX.test(input.audioId) ? input.audioId : undefined,
      durationMinutes: Math.max(5, Math.min(180, Number(input.durationMinutes) || 20)),
      published: Boolean(input.published),
      questions: (Array.isArray(input.questions) ? input.questions : [])
        .slice(0, 20)
        .map((q, idx) => ({
          number: idx + 1,
          prompt: String(q.prompt || '').trim().slice(0, 400),
          options: (Array.isArray(q.options) ? q.options : []).slice(0, 3).map((o, oIdx) => ({
            key: (['a', 'b', 'c'][oIdx] ?? 'a') as 'a' | 'b' | 'c',
            text: String(o.text || '').trim().slice(0, 240),
          })),
          correct: (['a', 'b', 'c'].includes(q.correct) ? q.correct : 'a') as 'a' | 'b' | 'c',
          explanation: String(q.explanation || '').trim().slice(0, 400),
        })),
      createdAt: prev?.createdAt ?? now,
      updatedAt: now,
    };

    const next = [record, ...existing.filter((l) => l.id !== id)].slice(0, 200);
    this.atomicWriteJson(this.customLessonsFile, next);
    return record;
  }

  deleteCustomLesson(id: string): boolean {
    if (!SAFE_ID_REGEX.test(id)) return false;
    const existing = this.listCustomLessons(false);
    const next = existing.filter((l) => l.id !== id);
    if (next.length === existing.length) return false;
    this.atomicWriteJson(this.customLessonsFile, next);
    return true;
  }

  /* ==========================================================================
   * Admin Audio Upload Storage (Allowlisted MIME, <= 8 MB, UUID filenames)
   * ========================================================================== */

  private readAudioIndex(): StoredAudioEntry[] {
    if (!fs.existsSync(this.audioIndexFile)) {
      return [];
    }
    try {
      const parsed = JSON.parse(fs.readFileSync(this.audioIndexFile, 'utf8')) as StoredAudioEntry[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  listUploadedAudio(): UploadedAudioMeta[] {
    return this.readAudioIndex()
      .map(({ fileName: _fn, ...meta }) => meta)
      .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  }

  saveUploadedAudio(input: {
    title: string;
    originalName: string;
    level: PrepLevel;
    mimeType: string;
    dataBase64: string;
  }): UploadedAudioMeta {
    const cleanMime = input.mimeType.split(';')[0].trim().toLowerCase();
    const ext = AUDIO_MIME_TO_EXT[cleanMime];
    if (!ext) {
      throw new Error('UNSUPPORTED_AUDIO_MIME');
    }

    const buffer = Buffer.from(input.dataBase64, 'base64');
    if (buffer.length === 0) {
      throw new Error('EMPTY_AUDIO');
    }
    if (buffer.length > MAX_AUDIO_BYTES) {
      throw new Error('AUDIO_TOO_LARGE');
    }

    const id = `aud_${crypto.randomUUID().replaceAll('-', '').slice(0, 14)}`;
    const fileName = `${id}${ext}`;
    const targetPath = this.resolveAudioFilePath(fileName);

    this.ensureDirectories();
    const tmpPath = path.join(this.audioDir, `.tmp-${crypto.randomUUID()}${ext}`);
    fs.writeFileSync(tmpPath, buffer);
    fs.renameSync(tmpPath, targetPath);

    const safeOriginal = path
      .basename(input.originalName || `audio${ext}`)
      .replace(/[^a-zA-Z0-9._\-\s]/g, '_')
      .slice(0, 100);

    const entry: StoredAudioEntry = {
      id,
      fileName,
      originalName: safeOriginal,
      title: (input.title || safeOriginal).trim().slice(0, 140),
      level: VALID_PREP_LEVELS.has(input.level) ? input.level : 'B1',
      mimeType: cleanMime === 'audio/mp3' ? 'audio/mpeg' : cleanMime,
      sizeBytes: buffer.length,
      url: `/api/audio/${id}`,
      uploadedAt: new Date().toISOString(),
    };

    const existing = this.readAudioIndex();
    this.atomicWriteJson(this.audioIndexFile, [entry, ...existing].slice(0, 200));

    const { fileName: _omit, ...meta } = entry;
    return meta;
  }

  getUploadedAudioFile(id: string): { filePath: string; meta: UploadedAudioMeta } | null {
    if (!SAFE_ID_REGEX.test(id)) return null;
    const entry = this.readAudioIndex().find((a) => a.id === id);
    if (!entry) return null;
    try {
      const filePath = this.resolveAudioFilePath(entry.fileName);
      if (!fs.existsSync(filePath)) return null;
      const { fileName: _omit, ...meta } = entry;
      return { filePath, meta };
    } catch {
      return null;
    }
  }

  deleteUploadedAudio(id: string): boolean {
    if (!SAFE_ID_REGEX.test(id)) return false;
    const entries = this.readAudioIndex();
    const hit = entries.find((a) => a.id === id);
    if (!hit) return false;

    try {
      const filePath = this.resolveAudioFilePath(hit.fileName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch {
      // ignore missing file
    }

    this.atomicWriteJson(
      this.audioIndexFile,
      entries.filter((a) => a.id !== id)
    );
    return true;
  }
}

export function sanitizeVocabMasteryMap(
  raw: unknown
): Record<string, VocabMasteryRecord> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const clean: Record<string, VocabMasteryRecord> = Object.create(null);
  const validStatuses = new Set(['new', 'learning', 'mastered']);
  const entries = Object.entries(raw as Record<string, unknown>).slice(0, 1000);

  for (const [key, val] of entries) {
    if (
      key === '__proto__' ||
      key === 'constructor' ||
      key === 'prototype' ||
      key.length === 0 ||
      key.length > 80
    ) {
      continue;
    }
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
    const item = val as Partial<VocabMasteryRecord>;
    if (typeof item.status === 'string' && validStatuses.has(item.status)) {
      clean[key] = {
        wordId: key,
        status: item.status as VocabMasteryRecord['status'],
        reviewCount:
          typeof item.reviewCount === 'number' && Number.isFinite(item.reviewCount) && item.reviewCount >= 0
            ? Math.min(999, Math.round(item.reviewCount))
            : 1,
        lastReviewedAt:
          typeof item.lastReviewedAt === 'string'
            ? item.lastReviewedAt.slice(0, 64)
            : new Date().toISOString(),
      };
    }
  }
  return { ...clean };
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
