import { auth } from '../firebase';
import type {
  DozentenExamGenerateRequest,
  DozentenExamPaper,
  ExamPrintMode,
} from '../types/dozentenExam';
import {
  buildDozentenExamA4PrintHtml,
  normalizeExamInstitute,
  parseExamBackupJson,
  sanitizeDozentenExamPaper,
  serializeExamBackupJson,
} from './dozentenExamLogic';
import { normalizeDozentenLevel, parseDozentenJsonRobust } from './dozentenStudioLogic';
import { resolveSelectionTranslateApiUrl } from './selectionTranslateLogic';

const EXAMS_LOCAL_STORAGE_KEY = 'gogermany_dozenten_studio_exams_v1';

export function loadLocalDozentenExams(): DozentenExamPaper[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(EXAMS_LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) =>
        sanitizeDozentenExamPaper(item, {
          id: typeof item.id === 'string' ? item.id : undefined,
          institute: normalizeExamInstitute(item.institute),
          level: normalizeDozentenLevel(item.level),
          topic: typeof item.topic === 'string' ? item.topic : 'Prüfung',
        })
      )
      .sort((a, b) => (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt));
  } catch {
    return [];
  }
}

export function saveLocalDozentenExams(exams: DozentenExamPaper[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(EXAMS_LOCAL_STORAGE_KEY, JSON.stringify(exams.slice(0, 60)));
  } catch {
    // Gracefully ignore storage quota errors
  }
}

export function upsertLocalDozentenExam(exam: DozentenExamPaper): DozentenExamPaper[] {
  const existing = loadLocalDozentenExams();
  const next = [exam, ...existing.filter((item) => item.id !== exam.id)];
  saveLocalDozentenExams(next);
  return next;
}

export function deleteLocalDozentenExam(examId: string): DozentenExamPaper[] {
  const existing = loadLocalDozentenExams();
  const next = existing.filter((item) => item.id !== examId);
  saveLocalDozentenExams(next);
  return next;
}

export function exportDozentenExamsBackupToFile(exams: DozentenExamPaper[]): void {
  if (typeof document === 'undefined' || exams.length === 0) return;
  const json = serializeExamBackupJson(exams);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const link = document.createElement('a');
  link.href = url;
  link.download = `gogermany-pruefungen-backup-${dateStamp}.json`;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function importDozentenExamsBackupFromJson(rawText: string): {
  importedCount: number;
  exams: DozentenExamPaper[];
} {
  const imported = parseExamBackupJson(rawText);
  const existing = loadLocalDozentenExams();
  const map = new Map<string, DozentenExamPaper>();
  for (const item of existing) map.set(item.id, item);
  for (const item of imported) map.set(item.id, item);
  const merged = Array.from(map.values()).sort((a, b) =>
    (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt)
  );
  saveLocalDozentenExams(merged);
  return { importedCount: imported.length, exams: merged };
}

async function resolveAdminBearerToken(legacyToken?: string | null): Promise<string> {
  if (auth.currentUser) {
    try {
      const idToken = await auth.currentUser.getIdToken();
      if (idToken) return idToken;
    } catch {
      // Fallback to legacy token
    }
  }
  return legacyToken?.trim() || '';
}

export async function requestGenerateDozentenExam(
  req: DozentenExamGenerateRequest,
  legacyToken?: string | null
): Promise<DozentenExamPaper> {
  const token = await resolveAdminBearerToken(legacyToken);
  if (!token) {
    throw new Error('Bitte melde dich zuerst als Prof. Khalid (Admin) an.');
  }

  const endpoint = resolveSelectionTranslateApiUrl('/api/admin/dozenten-studio/generate-exam');
  const response = await fetch(endpoint, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(req),
  });

  const rawText = await response.text();
  const parsed = parseDozentenJsonRobust(rawText).parsed;

  if (response.status === 401 || response.status === 403) {
    const errMsg =
      typeof parsed?.error === 'string'
        ? parsed.error
        : 'Admin-Sitzung abgelaufen. Bitte melde dich erneut als Prof. Khalid (Admin) an.';
    throw new Error(errMsg);
  }

  if (!response.ok || (parsed && typeof parsed.error === 'string' && !parsed.exam)) {
    const errMsg =
      typeof parsed?.error === 'string'
        ? parsed.error
        : `Prüfung konnte nicht generiert werden (Status ${response.status}).`;
    throw new Error(errMsg);
  }

  const rawExam =
    parsed?.exam && typeof parsed.exam === 'object'
      ? (parsed.exam as Record<string, unknown>)
      : parsed;

  if (!rawExam) {
    throw new Error('Der Server lieferte keine gültige Prüfungsstruktur. Bitte versuche es erneut.');
  }

  return sanitizeDozentenExamPaper(rawExam, {
    institute: req.institute,
    level: req.level,
    topic: req.title,
  });
}

/**
 * Prints either the Student Exam Booklet (with Antwortbogen, without transcripts/solutions)
 * or the Teacher/Examiner Booklet (with transcripts, model answers, and solution key)
 * via a hidden iframe (never uses window.open).
 */
export function printDozentenExamA4(exam: DozentenExamPaper, mode: ExamPrintMode): void {
  if (typeof document === 'undefined') return;
  const html = buildDozentenExamA4PrintHtml(exam, mode);

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  iframe.title =
    mode === 'teacher'
      ? `GoGermany Dozenten- & Prüferheft (${exam.spec.examFullName})`
      : `GoGermany Prüfungsheft für Schüler (${exam.spec.examFullName})`;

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
