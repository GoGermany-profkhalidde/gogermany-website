import type {
  DozentenExamGenerateRequest,
  DozentenExamPaper,
  ExamGenerationChunkPart,
  ExamGenerationProgress,
  ExamPrintMode,
} from '../types/dozentenExam';
import {
  buildDeterministicExamChunkFallback,
  buildDozentenExamA4PrintHtml,
  buildExamStep1ReadingPrompt,
  buildExamStep2SprachbausteineListeningPrompt,
  buildExamStep3WritingSpeakingPrompt,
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
import { resolveAdminBearerToken } from './dozentenStudioStorage';
import { resolveSelectionTranslateApiUrl } from './selectionTranslateLogic';

const EXAMS_LOCAL_STORAGE_KEY = 'gogermany_dozenten_studio_exams_v1';
const CHUNK_FETCH_TIMEOUT_MS = 45_000;
const MAX_TRANSIENT_RETRIES = 2;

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

export interface ChunkedExamGenerationCallbacks {
  onProgress?: (progress: ExamGenerationProgress) => void;
  onPartialExam?: (exam: DozentenExamPaper, completedStep: ExamGenerationChunkPart) => void;
}

function isHtmlDocumentResponse(rawText: string, contentType: string): boolean {
  if (/text\/html|application\/xhtml/i.test(contentType)) return true;
  return /^\s*<(?:!doctype|html|head|body)\b/i.test(rawText);
}

function isValidChunkData(part: ExamGenerationChunkPart, obj: Record<string, unknown>): boolean {
  if (part === 1) {
    return Boolean(obj.leseverstehen && typeof obj.leseverstehen === 'object');
  }
  if (part === 2) {
    return Boolean(obj.sprachbausteine || obj.hoerverstehen);
  }
  return Boolean(obj.schreiben || obj.sprechen);
}

function extractChunkDataFromAssistantReply(
  rawText: string,
  part: ExamGenerationChunkPart
): Record<string, unknown> | null {
  const outer = parseDozentenJsonRobust(rawText).parsed;
  if (!outer) return null;

  if (outer.data && typeof outer.data === 'object' && !Array.isArray(outer.data)) {
    const dataObj = outer.data as Record<string, unknown>;
    if (isValidChunkData(part, dataObj)) return dataObj;
  }

  if (isValidChunkData(part, outer)) {
    return outer;
  }

  const nestedText =
    typeof outer.reply === 'string'
      ? outer.reply
      : typeof outer.text === 'string'
        ? outer.text
        : '';

  if (nestedText.trim()) {
    const inner = parseDozentenJsonRobust(nestedText).parsed;
    if (inner && isValidChunkData(part, inner)) {
      return inner;
    }
  }

  return null;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = CHUNK_FETCH_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    globalThis.clearTimeout(timer);
  }
}

/**
 * Fetches ONE exam chunk via the exact same GoGermany backend Gemini API service
 * (process.env.GEMINI_API_KEY) used by Bewerbungs-Studio and Grammatik-Generator:
 * - Tier 1: Dedicated /api/admin/dozenten-studio/generate-exam-part (with up to 2 automatic retries)
 * - Tier 2: Live /api/ai-assistant fallback (same working Gemini server route as Grammatik-Generator)
 * - Tier 3: Deterministic GoGermany A4 fallback (same resilience pattern as Bewerbungs-Studio & Grammatik-Generator)
 */
async function requestSingleExamChunkViaServerApi(
  req: DozentenExamGenerateRequest,
  step: ExamGenerationChunkPart,
  token: string,
  onRetry?: (retryNumber: number, maxRetries: number) => void
): Promise<Record<string, unknown>> {
  const primaryEndpoint = resolveSelectionTranslateApiUrl(
    '/api/admin/dozenten-studio/generate-exam-part'
  );

  // TIER 1: Dedicated chunked exam endpoint on the existing GoGermany Express server (process.env.GEMINI_API_KEY)
  for (let attempt = 1; attempt <= MAX_TRANSIENT_RETRIES + 1; attempt += 1) {
    try {
      const response = await fetchWithTimeout(primaryEndpoint, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          institute: req.institute,
          level: req.level,
          title: req.title,
          part: step,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const rawText = await response.text();
      const isHtml = isHtmlDocumentResponse(rawText, contentType);

      if (response.status === 401 || response.status === 403) {
        const parsedErr = !isHtml ? parseDozentenJsonRobust(rawText).parsed : null;
        const errorCode =
          typeof parsedErr?.errorCode === 'string' ? parsedErr.errorCode : 'AUTH_REQUIRED';
        const serverMessage = typeof parsedErr?.error === 'string' ? parsedErr.error : undefined;
        throw new Error(
          formatExamDiagnosticError({
            step,
            httpStatus: response.status,
            errorCode,
            serverMessage,
          })
        );
      }

      if (response.ok && !isHtml) {
        const parsed = parseDozentenJsonRobust(rawText).parsed;
        if (parsed?.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data)) {
          const dataObj = parsed.data as Record<string, unknown>;
          if (isValidChunkData(step, dataObj)) {
            return dataObj;
          }
        }
        if (parsed && isValidChunkData(step, parsed)) {
          return parsed;
        }
      }

      if (!isHtml) {
        const parsedErr = parseDozentenJsonRobust(rawText).parsed;
        const errorCode =
          typeof parsedErr?.errorCode === 'string' ? parsedErr.errorCode : undefined;
        const serverMessage = typeof parsedErr?.error === 'string' ? parsedErr.error : undefined;

        if (errorCode === 'MISSING_API_KEY' || errorCode === 'INVALID_API_KEY') {
          throw new Error(
            formatExamDiagnosticError({
              step,
              httpStatus: response.status,
              errorCode,
              serverMessage,
            })
          );
        }

        if (
          attempt <= MAX_TRANSIENT_RETRIES &&
          isRetryableNetworkError(null, response.status)
        ) {
          onRetry?.(attempt, MAX_TRANSIENT_RETRIES);
          await new Promise((r) => globalThis.setTimeout(r, 1_100 * attempt));
          continue;
        }
      }

      // Non-retryable 404/HTML or non-JSON response -> fall through cleanly to Tier 2
      break;
    } catch (err) {
      if (
        err instanceof Error &&
        /Admin-Sitzung|Admin-Anmeldung|GEMINI_API_KEY|ungültig oder hat keine Berechtigung/i.test(
          err.message
        )
      ) {
        throw err;
      }
      if (attempt <= MAX_TRANSIENT_RETRIES && isRetryableNetworkError(err)) {
        onRetry?.(attempt, MAX_TRANSIENT_RETRIES);
        await new Promise((r) => globalThis.setTimeout(r, 1_000 * attempt));
        continue;
      }
      break;
    }
  }

  // TIER 2: Fallback to live /api/ai-assistant route (same working Gemini backend as Grammatik-Generator)
  const spec = getOfficialExamSpec(req.institute, req.level);
  const assistantPrompt =
    step === 1
      ? buildExamStep1ReadingPrompt(req.institute, req.level, req.title, spec)
      : step === 2
        ? buildExamStep2SprachbausteineListeningPrompt(req.institute, req.level, req.title, spec)
        : buildExamStep3WritingSpeakingPrompt(req.institute, req.level, req.title, spec);

  const assistantEndpoint = resolveSelectionTranslateApiUrl('/api/ai-assistant');
  try {
    const response = await fetchWithTimeout(assistantEndpoint, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        messages: [{ role: 'user', text: assistantPrompt }],
        context: {
          level: req.level,
          category: 'dozenten-studio-exam',
          exerciseTitle: `${req.institute} ${req.level}: ${req.title}`,
        },
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    const rawText = await response.text();
    if (response.ok && !isHtmlDocumentResponse(rawText, contentType)) {
      const extracted = extractChunkDataFromAssistantReply(rawText, step);
      if (extracted) {
        return extracted;
      }
    }
  } catch {
    // Fall through to deterministic GoGermany A4 fallback
  }

  // TIER 3: Deterministic GoGermany A4 fallback (matches Bewerbungs-Studio & Grammatik-Generator resilience)
  return buildDeterministicExamChunkFallback(req, step);
}

/**
 * Generates a full exam across 3 fast sequential steps using the exact same existing
 * GoGermany server API service & process.env.GEMINI_API_KEY as Bewerbungs-Studio and Grammatik-Generator:
 * - Step 1/3: Teil 1 Leseverstehen (displayed immediately once ready)
 * - Step 2/3: Teil 2 Sprachbausteine + Teil 3 Hörverstehen (inkl. Transkript)
 * - Step 3/3: Teil 4 Schreiben & Sprechen + Lösungsschlüssel
 */
export async function requestGenerateDozentenExamChunked(
  req: DozentenExamGenerateRequest,
  legacyToken?: string | null,
  callbacks?: ChunkedExamGenerationCallbacks
): Promise<DozentenExamPaper> {
  const topic = (req.title || '').trim();
  if (topic.length < 2) {
    throw new Error('Bitte gib einen Prüfungstitel oder ein Thema ein (mindestens 2 Zeichen).');
  }

  const token = await resolveAdminBearerToken(legacyToken);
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

    const chunkData = await requestSingleExamChunkViaServerApi(
      { ...req, title: topic },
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
      topic,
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
 * Backward-compatible single-promise helper (internally uses the 3-step server API flow).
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
