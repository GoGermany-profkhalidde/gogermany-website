import type {
  AccountStatus,
  AdminActivityResponse,
  AuthResponse,
  AuthStatusResponse,
  PublicVisitorSummary,
  StudentRecord,
  StudentSummary,
} from '../types/account';
import type { ExamLevel, ExerciseProgress } from '../types/exam';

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

async function parseJson<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new Error(data.error || `Anfrage fehlgeschlagen (${res.status})`);
  }
  return data;
}

function authHeaders(token: string): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchPublicVisitorSummary(): Promise<PublicVisitorSummary> {
  const res = await fetch('/api/visits/summary');
  return parseJson<PublicVisitorSummary>(res);
}

export async function recordWebsiteVisit(
  page: string,
  token?: string | null
): Promise<PublicVisitorSummary & { visitorId: string }> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch('/api/visits', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      visitorId: getOrCreateVisitorId(),
      page,
    }),
  });
  return parseJson<PublicVisitorSummary & { visitorId: string }>(res);
}

export async function fetchAuthStatus(): Promise<AuthStatusResponse> {
  const res = await fetch('/api/auth/status');
  return parseJson<AuthStatusResponse>(res);
}

export async function registerStudent(input: {
  fullName: string;
  email: string;
  password: string;
  targetLevel: ExamLevel;
  initialProgress?: Record<string, ExerciseProgress>;
}): Promise<AuthResponse> {
  const res = await fetch('/api/auth/register', {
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
  const res = await fetch('/api/auth/login', {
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
  const res = await fetch('/api/auth/claim-admin', {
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
  const res = await fetch('/api/auth/admin-login', {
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
  }
): Promise<{
  progressMap: Record<string, ExerciseProgress>;
}> {
  const res = await fetch('/api/me/progress', {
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
  const res = await fetch('/api/admin/students', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function fetchAdminActivity(
  token: string
): Promise<AdminActivityResponse> {
  const res = await fetch('/api/admin/activity', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function clearAdminActivityLog(
  token: string
): Promise<AdminActivityResponse> {
  const res = await fetch('/api/admin/activity', {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function fetchAdminStudentDetail(
  token: string,
  id: string
): Promise<{ student: StudentRecord }> {
  const res = await fetch(`/api/admin/students/${encodeURIComponent(id)}`, {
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
  const res = await fetch(`/api/admin/students/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify(patch),
  });
  return parseJson(res);
}

export async function deleteAdminStudent(
  token: string,
  id: string
): Promise<{ deleted: boolean; id: string }> {
  const res = await fetch(`/api/admin/students/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseJson(res);
}

export async function downloadAdminExport(token: string): Promise<Blob> {
  const res = await fetch('/api/admin/export', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error('Export fehlgeschlagen');
  }
  return res.blob();
}
