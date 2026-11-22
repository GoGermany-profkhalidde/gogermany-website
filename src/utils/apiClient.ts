import type {
  AccountStatus,
  AdminActivityResponse,
  AuthResponse,
  AuthStatusResponse,
  PublicVisitorSummary,
  StudentRecord,
  StudentSummary,
} from '../types/account';
import type {
  CustomLessonRecord,
  ExamLevel,
  ExamProvider,
  ExamSimulationRecord,
  ExerciseProgress,
  PrepLevel,
  SkillDomain,
  SpeakingAiFeedback,
  SpeakingDialogueMessage,
  StudentAssignment,
  UiLanguage,
  UploadedAudioMeta,
  VocabMasteryRecord,
  WritingAiEvaluation,
} from '../types/exam';

const VISITOR_ID_STORAGE_KEY = 'gogermany-visitor-id-v1';

export function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') {
    return 'vis_ssr_default';
  }
  try {
    const existing = localStorage.getItem(VISITOR_ID_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? `vis_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`
        : `vis_${Math.random().toString(36).slice(2, 14)}`;
    localStorage.setItem(VISITOR_ID_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `vis_${Math.random().toString(36).slice(2, 14)}`;
  }
}

export function resolveApiUrl(
  path: string,
  baseOverride?: string
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const rawBase =
    baseOverride !== undefined
      ? baseOverride
      : (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
          ?.VITE_API_BASE_URL || '';
  const base = rawBase.trim().replace(/\/+$/, '');
  // Only accept an explicit http(s) origin so misconfigured non-URL values never corrupt /api/* routes
  if (/^https?:\/\/[^/\s]+/i.test(base)) {
    return `${base}${normalizedPath}`;
  }
  return normalizedPath;
}

export const BACKEND_UNAVAILABLE_MESSAGE =
  'Der GoGermany-Server (/api) läuft auf diesem Hosting noch nicht. Bitte starte das Projekt als Node.js-Web-App (server.ts) oder konfiguriere VITE_API_BASE_URL.';

async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(resolveApiUrl(path), {
      credentials: 'include',
      ...init,
    });
  } catch {
    throw new Error(
      'Keine Verbindung zum GoGermany-Server. Bitte prüfe deine Internetverbindung oder die Server-Konfiguration.'
    );
  }
}

export async function parseJson<T>(res: Response): Promise<T> {
  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = (isJson ? await res.json().catch(() => ({})) : {}) as {
    error?: string;
  } & T;

  if (!isJson && (res.status === 404 || res.status === 405 || res.ok)) {
    throw new Error(BACKEND_UNAVAILABLE_MESSAGE);
  }

  if (!res.ok) {
    throw new Error(data.error || `Anfrage fehlgeschlagen (${res.status})`);
  }
  return data;
}

function authHeaders(token?: string | null): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function fetchPublicVisitorSummary(): Promise<PublicVisitorSummary> {
  const res = await apiFetch('/api/visits/summary');
  return parseJson<PublicVisitorSummary>(res);
}

export async function recordWebsiteVisit(
  page: string,
  token?: string | null
): Promise<PublicVisitorSummary & { visitorId: string }> {
  const res = await apiFetch('/api/visits', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify({
      visitorId: getOrCreateVisitorId(),
      page,
    }),
  });
  return parseJson<PublicVisitorSummary & { visitorId: string }>(res);
}

export async function fetchPublishedLessons(): Promise<{ lessons: CustomLessonRecord[] }> {
  const res = await apiFetch('/api/content/lessons');
  return parseJson(res);
}

export async function synthesizeTtsAudio(input: {
  transcript: { speaker: string; line: string }[];
  speakers?: { name: string; voice: string; style?: string }[];
}): Promise<{ audioBase64: string; mimeType: string; cached: boolean }> {
  const res = await apiFetch('/api/audio/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  return parseJson(res);
}

export async function requestWritingAiEvaluation(
  input: {
    taskId: string;
    level: PrepLevel;
    provider: ExamProvider;
    taskTitle: string;
    situation: string;
    topic: string;
    instructions: string;
    contentPoints: string[];
    register: string;
    minWords: number;
    studentText: string;
  },
  token?: string | null
): Promise<{ evaluation: WritingAiEvaluation }> {
  const res = await apiFetch('/api/ai/evaluate-writing', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(input),
  });
  return parseJson(res);
}

export async function requestSpeakingExaminerTurn(
  input: {
    level: PrepLevel;
    provider: ExamProvider;
    taskTitle: string;
    topic: string;
    phaseNumber: number;
    phaseTitle: string;
    phaseDescription: string;
    history: SpeakingDialogueMessage[];
    studentText?: string;
    audioBase64?: string;
    audioMimeType?: string;
    withVoiceReply?: boolean;
  },
  token?: string | null
): Promise<{
  transcript: string;
  examinerReply: string;
  quickCorrection?: string;
  audioBase64?: string;
  audioMimeType?: string;
}> {
  const res = await apiFetch('/api/ai/speaking-turn', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(input),
  });
  return parseJson(res);
}

export async function requestSpeakingSessionEvaluation(
  input: {
    taskId: string;
    level: PrepLevel;
    provider: ExamProvider;
    taskTitle: string;
    topic: string;
    dialogue: SpeakingDialogueMessage[];
  },
  token?: string | null
): Promise<{ feedback: SpeakingAiFeedback }> {
  const res = await apiFetch('/api/ai/evaluate-speaking', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(input),
  });
  return parseJson(res);
}

export async function fetchAuthStatus(): Promise<AuthStatusResponse> {
  const res = await apiFetch('/api/auth/status');
  return parseJson<AuthStatusResponse>(res);
}

export async function registerStudent(input: {
  fullName: string;
  email: string;
  password: string;
  targetLevel: ExamLevel;
  initialProgress?: Record<string, ExerciseProgress>;
}): Promise<AuthResponse> {
  const res = await apiFetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, visitorId: getOrCreateVisitorId() }),
  });
  return parseJson<AuthResponse>(res);
}

export async function loginStudent(input: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await apiFetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, visitorId: getOrCreateVisitorId() }),
  });
  return parseJson<AuthResponse>(res);
}

export async function claimAdminPassword(input: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await apiFetch('/api/auth/claim-admin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, visitorId: getOrCreateVisitorId() }),
  });
  return parseJson<AuthResponse>(res);
}

export async function loginAdmin(input: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await apiFetch('/api/auth/admin-login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, visitorId: getOrCreateVisitorId() }),
  });
  return parseJson<AuthResponse>(res);
}

export async function syncOwnProgress(
  token: string,
  payload: {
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
): Promise<{
  progressMap: Record<string, ExerciseProgress>;
  vocabMastery?: Record<string, VocabMasteryRecord>;
  writingEvaluations?: WritingAiEvaluation[];
  speakingEvaluations?: SpeakingAiFeedback[];
  simulationHistory?: ExamSimulationRecord[];
  assignments?: StudentAssignment[];
}> {
  const res = await apiFetch('/api/me/progress', {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function fetchAdminStudents(token: string): Promise<{
  folderPath: string;
  students: StudentSummary[];
}> {
  const res = await apiFetch('/api/admin/students', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function fetchAdminActivity(
  token: string
): Promise<AdminActivityResponse> {
  const res = await apiFetch('/api/admin/activity', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function clearAdminActivityLog(
  token: string
): Promise<AdminActivityResponse> {
  const res = await apiFetch('/api/admin/activity', {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function fetchAdminStudentDetail(
  token: string,
  id: string
): Promise<{ student: StudentRecord }> {
  const res = await apiFetch(`/api/admin/students/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function updateAdminStudent(
  token: string,
  id: string,
  patch: {
    fullName?: string;
    targetLevel?: ExamLevel;
    status?: AccountStatus;
    notes?: string;
    progressMap?: Record<string, ExerciseProgress>;
  }
): Promise<{ student: StudentRecord }> {
  const res = await apiFetch(`/api/admin/students/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify(patch),
  });
  return parseJson(res);
}

export async function assignTaskToStudentApi(
  token: string,
  studentId: string,
  payload: {
    title: string;
    level: PrepLevel;
    provider: ExamProvider;
    module: SkillDomain | 'simulation';
    targetId?: string;
    instructions: string;
    dueDate?: string;
  }
): Promise<{ student: StudentRecord }> {
  const res = await apiFetch(
    `/api/admin/students/${encodeURIComponent(studentId)}/assignments`,
    {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    }
  );
  return parseJson(res);
}

export async function deleteStudentAssignmentApi(
  token: string,
  studentId: string,
  assignmentId: string
): Promise<{ student: StudentRecord }> {
  const res = await apiFetch(
    `/api/admin/students/${encodeURIComponent(studentId)}/assignments/${encodeURIComponent(assignmentId)}`,
    {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return parseJson(res);
}

export async function deleteAdminStudent(
  token: string,
  id: string
): Promise<{ deleted: boolean; id: string }> {
  const res = await apiFetch(`/api/admin/students/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function fetchAdminLessons(
  token: string
): Promise<{ lessons: CustomLessonRecord[] }> {
  const res = await apiFetch('/api/admin/lessons', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function saveAdminLesson(
  token: string,
  lesson: Omit<CustomLessonRecord, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<{ lesson: CustomLessonRecord }> {
  const isEdit = Boolean(lesson.id);
  const url = isEdit
    ? `/api/admin/lessons/${encodeURIComponent(lesson.id!)}`
    : '/api/admin/lessons';
  const res = await apiFetch(url, {
    method: isEdit ? 'PUT' : 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(lesson),
  });
  return parseJson(res);
}

export async function deleteAdminLesson(
  token: string,
  id: string
): Promise<{ deleted: boolean; id: string }> {
  const res = await apiFetch(`/api/admin/lessons/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function fetchAdminAudioFiles(
  token: string
): Promise<{ audioFiles: UploadedAudioMeta[] }> {
  const res = await apiFetch('/api/admin/audio', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function uploadAdminAudio(
  token: string,
  payload: {
    title: string;
    originalName: string;
    level: PrepLevel;
    mimeType: string;
    dataBase64: string;
  }
): Promise<{ audio: UploadedAudioMeta }> {
  const res = await apiFetch('/api/admin/audio', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function deleteAdminAudio(
  token: string,
  id: string
): Promise<{ deleted: boolean; id: string }> {
  const res = await apiFetch(`/api/admin/audio/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function downloadAdminExport(token: string): Promise<Blob> {
  const res = await apiFetch('/api/admin/export', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error('Export fehlgeschlagen');
  }
  return res.blob();
}
