import type {
  OesdB1GeneratedWorksheet,
  OesdB1WorksheetRequest,
} from '../types/oesdB1Library';
import { validateOesdB1WorksheetShape } from './oesdB1LibraryLogic';

export class OesdB1WorksheetApiError extends Error {
  readonly status: number;
  readonly errorCode?: string;

  constructor(status: number, message: string, errorCode?: string) {
    super(message);
    this.name = 'OesdB1WorksheetApiError';
    this.status = status;
    this.errorCode = errorCode;
  }
}

const sessionWorksheetCache = new Map<string, OesdB1GeneratedWorksheet>();
const inFlightRequests = new Map<string, Promise<OesdB1GeneratedWorksheet>>();

function buildRequestKey(payload: OesdB1WorksheetRequest): string {
  return `${payload.module}:${payload.part}:${payload.topicId}:${payload.variantSeed ?? 'initial'}`;
}

export async function requestOesdB1Worksheet(
  payload: OesdB1WorksheetRequest
): Promise<OesdB1GeneratedWorksheet> {
  const key = buildRequestKey(payload);
  const cached = sessionWorksheetCache.get(key);
  if (cached) {
    return cached;
  }

  const existingPromise = inFlightRequests.get(key);
  if (existingPromise) {
    return existingPromise;
  }

  const promise = (async () => {
    let response: Response;
    try {
      response = await fetch('/api/ai/oesd-b1-worksheet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } catch {
      throw new OesdB1WorksheetApiError(
        0,
        'Keine Verbindung zum GoGermany-Server. Bitte prüfe deine Internetverbindung und versuche es erneut.',
        'NETWORK_ERROR'
      );
    }

    let data: unknown = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      const errObj = (data ?? {}) as { error?: string; errorCode?: string };
      throw new OesdB1WorksheetApiError(
        response.status,
        errObj.error || 'Die ÖSD-B1-Übung konnte nicht erzeugt werden. Bitte versuche es erneut.',
        errObj.errorCode
      );
    }

    if (!validateOesdB1WorksheetShape(data)) {
      throw new OesdB1WorksheetApiError(
        502,
        'Die erhaltene Übung war unvollständig. Bitte klicke auf „Erneut versuchen“.',
        'INVALID_PAYLOAD'
      );
    }

    sessionWorksheetCache.set(key, data);
    return data;
  })();

  inFlightRequests.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlightRequests.delete(key);
  }
}
