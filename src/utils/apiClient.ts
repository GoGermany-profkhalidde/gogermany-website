import type {
  AccountStatus,
  AdminActivityResponse,
  LanguageLevelCode,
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
import {
  DEFAULT_CLOUD_RUN_API_BASE,
  isDisallowedRemoteApiBase,
} from './selectionTranslateLogic.ts';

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

export function isCapacitorNativeRuntime(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.protocol === 'capacitor:' || window.location.protocol === 'ionic:') {
    return true;
  }
  const cap = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return Boolean(typeof cap?.isNativePlatform === 'function' && cap.isNativePlatform());
}

export function isIntegratedBackendHost(hostname?: string): boolean {
  if (!hostname || isCapacitorNativeRuntime()) return false;
  const host = hostname.toLowerCase();
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.run.app')
  );
}

export function resolveApiUrl(
  path: string,
  baseOverride?: string,
  hostnameOverride?: string
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (baseOverride === undefined) {
    const host =
      hostnameOverride !== undefined
        ? hostnameOverride
        : typeof window !== 'undefined'
          ? window.location.hostname
          : '';
    if (isIntegratedBackendHost(host)) {
      return normalizedPath;
    }
  }
  const rawBase =
    baseOverride !== undefined
      ? baseOverride
      : (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
          ?.VITE_API_BASE_URL || '';
  const base = isDisallowedRemoteApiBase(rawBase) ? '' : rawBase.trim().replace(/\/+$/, '');
  // Enforce HTTPS for non-local remote API bases (App Store ATS & Android Play Store compliance)
  if (/^https:\/\/[^/\s]+/i.test(base) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(base)) {
    return `${base}${normalizedPath}`;
  }
  // When running on static hosts (e.g. https://gogermany.club) without an explicit override,
  // always route /api calls to the real Cloud Run backend instead of relative static paths.
  if (baseOverride === undefined) {
    return `${DEFAULT_CLOUD_RUN_API_BASE}${normalizedPath}`;
  }
  return normalizedPath;
}

/**
 * Returns true if the current origin hosts the integrated GoGermany Express server
 * (localhost / 127.0.0.1 / *.run.app) OR an explicit valid HTTPS VITE_API_BASE_URL is configured.
 * Static hosts and Capacitor builds without VITE_API_BASE_URL return false so analytics and
 * monitoring use Cloud Firestore directly without emitting HTTP 404 requests.
 */
export function hasConfiguredApiBackend(
  baseOverride?: string,
  hostnameOverride?: string
): boolean {
  const host =
    hostnameOverride !== undefined
      ? hostnameOverride
      : typeof window !== 'undefined'
        ? window.location.hostname
        : '';
  if (isIntegratedBackendHost(host)) {
    return true;
  }
  const rawBase =
    baseOverride !== undefined
      ? baseOverride
      : (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
          ?.VITE_API_BASE_URL || '';
  const base = isDisallowedRemoteApiBase(rawBase) ? '' : rawBase.trim().replace(/\/+$/, '');
  return /^https:\/\/[^/\s]+/i.test(base) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(base);
}

export const BACKEND_UNAVAILABLE_MESSAGE =
  'Diese Funktion nutzt den lokalen Browser-Modus auf gogermany.club.';

async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(resolveApiUrl(path), {
      mode: 'cors',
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
  try {
    const { fetchPublicVisitorSummaryFromFirestore } = await import('./liveMonitoringClient');
    return await fetchPublicVisitorSummaryFromFirestore();
  } catch {
    if (!hasConfiguredApiBackend()) {
      return { totalVisits: 0, uniqueVisitors: 0, todayVisits: 0 };
    }
    const res = await apiFetch('/api/visits/summary');
    return parseJson<PublicVisitorSummary>(res);
  }
}

export async function recordWebsiteVisit(
  page: string,
  token?: string | null
): Promise<PublicVisitorSummary & { visitorId: string }> {
  const visitorId = getOrCreateVisitorId();
  if (!hasConfiguredApiBackend()) {
    const { trackLiveMonitoringEvent } = await import('./liveMonitoringClient');
    const summary = (await trackLiveMonitoringEvent({ kind: 'pageview', page })) ?? {
      totalVisits: 0,
      uniqueVisitors: 0,
      todayVisits: 0,
    };
    return { ...summary, visitorId };
  }
  const res = await apiFetch('/api/visits', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify({
      visitorId,
      page,
    }),
  });
  return parseJson<PublicVisitorSummary & { visitorId: string }>(res);
}

export async function fetchPublishedLessons(): Promise<{ lessons: CustomLessonRecord[] }> {
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  if (!isIntegratedBackendHost(host)) {
    return { lessons: [] };
  }
  try {
    const res = await apiFetch('/api/content/lessons');
    return await parseJson(res);
  } catch {
    return { lessons: [] };
  }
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
    targetLevel?: LanguageLevelCode;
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
