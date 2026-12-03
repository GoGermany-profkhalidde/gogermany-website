import { auth } from '../firebase';
import type {
  DozentenExamGenerateRequest,
  DozentenExamPaper,
  ExamApiErrorCode,
  ExamGenerationChunkPart,
  ExamGenerationProgress,
  ExamPrintMode,
} from '../types/dozentenExam';
import {
  buildDozentenExamA4PrintHtml,
  formatExamDiagnosticError,
  getExamStepDescriptor,
  getOfficialExamSpec,
  isRetryableNetworkError,
  mergeExamChunkIntoPaper,
  normalizeExamInstitute,
  parseExamBackupJson,
  sanitizeDozentenExamPaper,
  serializeExamBackupJson,
} from './dozentenExamLogic';
import { normalizeDozentenLevel, parseDozentenJsonRobust } from './dozentenStudioLogic';
import { resolveSelectionTranslateApiUrl } from './selectionTranslateLogic';

const EXAMS_LOCAL_STORAGE_KEY = 'gogermany_dozenten_studio_exams_v1';
const CHUNK_FETCH_TIMEOUT_MS = 45_000;
const MAX_CHUNK_RETRIES = 2; // Up to 2 automatic retries (3 attempts total)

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

async function probeBackendHealth(): Promise<{
  reachable: boolean;
  aiConfigured?: boolean;
}> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { reachable: false };
  }
  const healthUrl = resolveSelectionTranslateApiUrl('/api/health');
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 3_500);
  try {
    const res = await fetch(healthUrl, {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!res.ok) {
      return { reachable: false };
    }
    const json = (await res.json().catch(() => null)) as {
      ok?: boolean;
      aiConfigured?: boolean;
    } | null;
    return {
      reachable: Boolean(json?.ok ?? true),
      aiConfigured: typeof json?.aiConfigured === 'boolean' ? json.aiConfigured : undefined,
    };
  } catch {
    return { reachable: false };
  } finally {
    window.clearTimeout(timer);
  }
}

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function requestGenerateDozentenExamPart(
  req: DozentenExamGenerateRequest,
  part: ExamGenerationChunkPart,
  token: string,
  onRetry?: (retryNumber: number, maxRetries: number) => void
): Promise<Record<string, unknown>> {
  const endpoint = resolveSelectionTranslateApiUrl('/api/admin/dozenten-studio/generate-exam-part');
  let lastHttpStatus: number | undefined;
  let lastErrorCode: ExamApiErrorCode | string | undefined;
  let lastServerMessage: string | undefined;
  let lastThrown: unknown;

  for (let attempt = 0; attempt <= MAX_CHUNK_RETRIES; attempt += 1) {
    if (attempt > 0) {
      onRetry?.(attempt, MAX_CHUNK_RETRIES);
      await waitMs(900 * attempt);
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), CHUNK_FETCH_TIMEOUT_MS);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          institute: req.institute,
          level: req.level,
          title: req.title,
          part,
        }),
        signal: controller.signal,
      });

      const rawText = await response.text();
      const parsed = parseDozentenJsonRobust(rawText).parsed;
      lastHttpStatus = response.status;
      lastErrorCode = typeof parsed?.errorCode === 'string' ? parsed.errorCode : undefined;
      lastServerMessage = typeof parsed?.error === 'string' ? parsed.error : undefined;

      // Non-retryable client/auth/key errors -> immediately surface clear diagnostic
      if (
        response.status === 400 ||
        response.status === 401 ||
        response.status === 403 ||
        lastErrorCode === 'MISSING_API_KEY' ||
        lastErrorCode === 'INVALID_API_KEY' ||
        lastErrorCode === 'AUTH_REQUIRED'
      ) {
        throw new Error(
          formatExamDiagnosticError({
            step: part,
            errorCode: lastErrorCode,
            serverMessage: lastServerMessage,
            httpStatus: response.status,
          })
        );
      }

      if (response.ok && parsed?.data && typeof parsed.data === 'object') {
        return parsed.data as Record<string, unknown>;
      }

      // Transient server status (429/502/503/504) -> retry up to MAX_CHUNK_RETRIES
      if (attempt < MAX_CHUNK_RETRIES && isRetryableNetworkError(null, response.status)) {
        continue;
      }

      throw new Error(
        formatExamDiagnosticError({
          step: part,
          errorCode: lastErrorCode,
          serverMessage: lastServerMessage,
          httpStatus: response.status,
          retriesAttempted: attempt,
        })
      );
    } catch (err) {
      lastThrown = err;
      // If we already formatted a non-retryable diagnostic Error above, rethrow immediately
      if (
        err instanceof Error &&
        /^Schritt \d\/3:/.test(err.message)
      ) {
        throw err;
      }

      if (attempt < MAX_CHUNK_RETRIES && isRetryableNetworkError(err)) {
        continue;
      }

      const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
      const health = offline ? { reachable: false } : await probeBackendHealth();
      throw new Error(
        formatExamDiagnosticError({
          step: part,
          errorCode: lastErrorCode,
          serverMessage:
            lastServerMessage || (err instanceof Error ? err.message : undefined),
          httpStatus: lastHttpStatus,
          offline,
          healthReachable: health.reachable,
          aiConfigured: health.aiConfigured,
          retriesAttempted: MAX_CHUNK_RETRIES,
        })
      );
    } finally {
      window.clearTimeout(timer);
    }
  }

  throw new Error(
    formatExamDiagnosticError({
      step: part,
      errorCode: lastErrorCode,
      serverMessage:
        lastServerMessage || (lastThrown instanceof Error ? lastThrown.message : undefined),
      httpStatus: lastHttpStatus,
      retriesAttempted: MAX_CHUNK_RETRIES,
    })
  );
}

export interface ChunkedExamGenerationCallbacks {
  onProgress?: (progress: ExamGenerationProgress) => void;
  onPartialExam?: (exam: DozentenExamPaper, completedStep: ExamGenerationChunkPart) => void;
}

/**
 * Generates a full exam across 3 fast sequential chunks:
 * - Step 1/3: Teil 1 Leseverstehen (displayed immediately once ready)
 * - Step 2/3: Teil 2 Sprachbausteine + Teil 3 Hörverstehen (inkl. Transkript)
 * - Step 3/3: Teil 4 Schreiben & Sprechen + Lösungsschlüssel
 */
export async function requestGenerateDozentenExamChunked(
  req: DozentenExamGenerateRequest,
  legacyToken?: string | null,
  callbacks?: ChunkedExamGenerationCallbacks
): Promise<DozentenExamPaper> {
  const token = await resolveAdminBearerToken(legacyToken);
  if (!token) {
    throw new Error('Bitte melde dich zuerst als Prof. Khalid (Admin) an.');
  }

  const spec = getOfficialExamSpec(req.institute, req.level);
  const completedSteps: ExamGenerationChunkPart[] = [];
  let currentExam: DozentenExamPaper | null = null;
  const steps: ExamGenerationChunkPart[] = [1, 2, 3];

  for (const step of steps) {
    const descriptor = getExamStepDescriptor(step, spec.sprachbausteineTitle);
    callbacks?.onProgress?.({
      currentStep: step,
      totalSteps: 3,
      completedSteps: [...completedSteps],
      percent: descriptor.targetPercent,
      label: descriptor.label,
      sublabel: descriptor.sublabel,
    });

    const chunkData = await requestGenerateDozentenExamPart(
      req,
      step,
      token,
      (retryNumber, maxRetries) => {
        callbacks?.onProgress?.({
          currentStep: step,
          totalSteps: 3,
          completedSteps: [...completedSteps],
          percent: descriptor.targetPercent,
          label: descriptor.label,
          sublabel: descriptor.sublabel,
          retryNote: `Kurzzeitiger Verbindungs-Hänger – automatische Wiederholung ${retryNumber}/${maxRetries}...`,
        });
      }
    );

    currentExam = mergeExamChunkIntoPaper(currentExam, step, chunkData, {
      institute: req.institute,
      level: req.level,
      topic: req.title,
    });
    completedSteps.push(step);
    callbacks?.onPartialExam?.(currentExam, step);
  }

  if (!currentExam) {
    throw new Error('Die Prüfung konnte nicht zusammengestellt werden. Bitte versuche es erneut.');
  }

  return currentExam;
}

/**
 * Backward-compatible single-promise helper (internally uses the 3-step chunked pipeline).
 */
export async function requestGenerateDozentenExam(
  req: DozentenExamGenerateRequest,
  legacyToken?: string | null
): Promise<DozentenExamPaper> {
  return requestGenerateDozentenExamChunked(req, legacyToken);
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
