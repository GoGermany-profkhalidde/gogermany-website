import type {
  OralExamEvaluateRequest,
  OralExamEvaluation,
  OralExamQuotaStatus,
  OralExamTurnRequest,
  OralExamTurnResponse,
} from '../types/oralExaminer';
import { resolveApiUrl } from './apiClient';
import { resolveAdminBearerToken } from './dozentenStudioStorage';

export class OralExaminerClientError extends Error {
  status: number;
  errorCode?: string;
  limitMessageAr?: string;

  constructor(
    status: number,
    message: string,
    errorCode?: string,
    limitMessageAr?: string
  ) {
    super(message);
    this.status = status;
    this.errorCode = errorCode;
    this.limitMessageAr = limitMessageAr;
  }
}

async function buildOptionalAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  try {
    const token = await resolveAdminBearerToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Proceed without bearer header if unavailable
  }
  return headers;
}

async function postJson<T>(path: string, body: unknown, timeoutMs = 26_000): Promise<T> {
  const url = resolveApiUrl(path);
  const headers = await buildOptionalAuthHeaders();
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);

  const isCrossOrigin =
    /^https?:\/\//i.test(url) &&
    (typeof window === 'undefined' || !url.startsWith(window.location.origin));

  try {
    const res = await fetch(url, {
      method: 'POST',
      mode: 'cors',
      credentials: isCrossOrigin ? 'include' : 'same-origin',
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const rawText = await res.text();
    let parsed: Record<string, unknown> = {};
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      parsed = {};
    }

    if (!res.ok) {
      const msg =
        typeof parsed.error === 'string' && parsed.error.trim()
          ? parsed.error.trim()
          : `Anfrage fehlgeschlagen (HTTP ${res.status}).`;
      const code = typeof parsed.errorCode === 'string' ? parsed.errorCode : undefined;
      const limitAr =
        typeof parsed.limitMessageAr === 'string' ? parsed.limitMessageAr : undefined;
      throw new OralExaminerClientError(res.status, msg, code, limitAr);
    }

    return parsed as unknown as T;
  } catch (err) {
    if (err instanceof OralExaminerClientError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new OralExaminerClientError(
        504,
        'Der KI-Prüfer hat zu lange gebraucht. Bitte versuchen Sie es noch einmal.',
        'TIMEOUT'
      );
    }
    throw new OralExaminerClientError(
      0,
      'Verbindung zum KI-Prüfer fehlgeschlagen. Bitte prüfen Sie Ihre Internetverbindung.',
      'NETWORK_ERROR'
    );
  } finally {
    globalThis.clearTimeout(timer);
  }
}

export async function requestStartOralExamRound(
  userKey: string
): Promise<{ allowed: boolean; status: OralExamQuotaStatus }> {
  return postJson<{ allowed: boolean; status: OralExamQuotaStatus }>(
    '/api/oral-examiner/start-round',
    { userKey },
    10_000
  );
}

export async function requestOralExamTurn(
  payload: OralExamTurnRequest
): Promise<OralExamTurnResponse> {
  return postJson<OralExamTurnResponse>('/api/oral-examiner/turn', payload, 35_000);
}

export async function requestOralExamEvaluation(
  payload: OralExamEvaluateRequest
): Promise<{ evaluation: OralExamEvaluation }> {
  return postJson<{ evaluation: OralExamEvaluation }>(
    '/api/oral-examiner/evaluate',
    payload,
    40_000
  );
}
