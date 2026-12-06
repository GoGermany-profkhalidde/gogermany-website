/**
 * Pure error diagnosis, model safety guards, and direct Gemini REST endpoint helpers
 * shared across both the Express backend and the frontend Live AI Generator.
 */

export const LIVE_AI_ACTIVE_MODELS = [
  'gemini-2.5-flash',
  'gemini-3.1-flash-lite',
  'gemini-4-hydrogen',
] as const;

export type LiveAiActiveModel = (typeof LIVE_AI_ACTIVE_MODELS)[number];

/**
 * Deprecated/retired Gemini models that trigger HTTP 404 or are prohibited.
 * Explicitly guarded against so they can never be invoked anywhere in the app.
 */
export const DEPRECATED_GEMINI_MODEL_PATTERN =
  /gemini-1\.5|gemini-pro\b|gemini-2\.0/i;

export type LiveAiErrorCode =
  | 'MISSING_API_KEY'
  | 'INVALID_API_KEY'
  | 'MODEL_NOT_FOUND'
  | 'STATIC_HOST_NO_BACKEND'
  | 'QUOTA_EXCEEDED'
  | 'TIMEOUT'
  | 'NETWORK_ERROR'
  | 'JSON_PARSE_ERROR'
  | 'UPSTREAM_ERROR';

export class LiveAiDiagnosticError extends Error {
  code: LiveAiErrorCode;
  httpStatus?: number;
  model?: string;
  detail?: string;

  constructor(params: {
    code: LiveAiErrorCode;
    message: string;
    httpStatus?: number;
    model?: string;
    detail?: string;
  }) {
    super(params.message);
    this.name = 'LiveAiDiagnosticError';
    this.code = params.code;
    this.httpStatus = params.httpStatus;
    this.model = params.model;
    this.detail = params.detail;
  }
}

export function isValidLiveAiErrorCode(value: unknown): value is LiveAiErrorCode {
  return (
    value === 'MISSING_API_KEY' ||
    value === 'INVALID_API_KEY' ||
    value === 'MODEL_NOT_FOUND' ||
    value === 'STATIC_HOST_NO_BACKEND' ||
    value === 'QUOTA_EXCEEDED' ||
    value === 'TIMEOUT' ||
    value === 'NETWORK_ERROR' ||
    value === 'JSON_PARSE_ERROR' ||
    value === 'UPSTREAM_ERROR'
  );
}

export function getDiagnosticLabelDe(code?: LiveAiErrorCode): string {
  switch (code) {
    case 'MISSING_API_KEY':
      return 'Fehlender API-Key';
    case 'INVALID_API_KEY':
      return 'Ungültiger API-Key';
    case 'MODEL_NOT_FOUND':
      return 'Ungültiges / nicht verfügbares Modell (404)';
    case 'STATIC_HOST_NO_BACKEND':
      return 'Statisches Hosting ohne Backend-API (404)';
    case 'QUOTA_EXCEEDED':
      return 'Anfragelimit / Kontingent erreicht (429)';
    case 'TIMEOUT':
      return 'Zeitüberschreitung (Timeout)';
    case 'NETWORK_ERROR':
      return 'Netzwerk- oder Verbindungsfehler';
    case 'JSON_PARSE_ERROR':
      return 'Ungültige KI-Antwortstruktur';
    default:
      return 'KI-Dienst vorübergehend gestört';
  }
}

export function assertActiveGeminiModel(model: string): string {
  const cleaned = model.trim();
  if (!cleaned || DEPRECATED_GEMINI_MODEL_PATTERN.test(cleaned)) {
    throw new LiveAiDiagnosticError({
      code: 'MODEL_NOT_FOUND',
      model: cleaned,
      message: `Veraltetes oder ungültiges KI-Modell „${cleaned}“ blockiert. Erlaubt sind nur aktuelle Modelle (${LIVE_AI_ACTIVE_MODELS.join(', ')}).`,
    });
  }
  return cleaned;
}

export function buildDirectGeminiRestUrl(model: string): string {
  const safeModel = assertActiveGeminiModel(model);
  return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:generateContent`;
}

export type LiveAiTransportMode = 'backend' | 'direct' | 'unconfigured';

const PLACEHOLDER_KEYS = new Set([
  'MY_GEMINI_API_KEY',
  'YOUR_GEMINI_API_KEY',
  'REPLACE_ME',
]);

export function cleanOptionalApiKey(raw?: string | null): string {
  const cleaned = (raw || '').trim().replace(/^["']|["']$/g, '');
  if (!cleaned || PLACEHOLDER_KEYS.has(cleaned.toUpperCase())) {
    return '';
  }
  return cleaned;
}

export function decideLiveAiTransportMode(params: {
  hasApiBackend: boolean;
  directApiKey?: string | null;
}): LiveAiTransportMode {
  if (params.hasApiBackend) return 'backend';
  if (cleanOptionalApiKey(params.directApiKey)) return 'direct';
  return 'unconfigured';
}

export function isNonJsonStatic404(params: {
  status: number;
  contentType?: string | null;
  bodyText?: string;
}): boolean {
  if (params.status !== 404 && params.status !== 405) return false;
  const ct = (params.contentType || '').toLowerCase();
  if (!ct.includes('application/json')) return true;
  const body = (params.bodyText || '').trim();
  return /^<!doctype html|^<html|Cannot POST \/api\//i.test(body);
}

export function classifyGeminiHttpError(params: {
  status?: number;
  rawMessage?: string;
  model?: string;
  isStaticHtml404?: boolean;
  endpoint?: string;
}): {
  code: LiveAiErrorCode;
  userMessageDe: string;
  detail?: string;
} {
  const status = params.status;
  const raw = (params.rawMessage || '').trim();

  if (params.isStaticHtml404) {
    return {
      code: 'STATIC_HOST_NO_BACKEND',
      userMessageDe:
        'Auf diesem statischen Hosting existiert kein lokaler /api-Server (HTTP 404). Hinterlege entweder einen aktiven Backend-Server (VITE_API_BASE_URL) oder für rein statisches Hosting einen Gemini-Key (VITE_GEMINI_API_KEY) für den direkten Aufruf an generativelanguage.googleapis.com.',
      detail: params.endpoint ? `Endpunkt nicht gefunden: ${params.endpoint}` : undefined,
    };
  }

  if (
    /MISSING_API_KEY|API key.*missing|kein gültiger gemini api-key/i.test(raw)
  ) {
    return {
      code: 'MISSING_API_KEY',
      userMessageDe:
        'Fehlender Gemini API-Key: Bitte hinterlege GEMINI_API_KEY auf dem Server (oder VITE_GEMINI_API_KEY im statischen Build).',
      detail: raw || undefined,
    };
  }

  if (
    status === 401 ||
    status === 403 ||
    /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|UNAUTHENTICATED|invalid api key/i.test(
      raw
    )
  ) {
    return {
      code: 'INVALID_API_KEY',
      userMessageDe: `Ungültiger oder nicht freigeschalteter Gemini API-Key (HTTP ${status ?? 403}). Bitte prüfe den hinterlegten Schlüssel und die API-Berechtigungen.`,
      detail: raw ? raw.slice(0, 200) : undefined,
    };
  }

  if (
    status === 404 ||
    /NOT_FOUND|not found|is not found for API version|not supported for generateContent|invalid model/i.test(
      raw
    )
  ) {
    const modelHint = params.model ? ` „${params.model}“` : '';
    return {
      code: 'MODEL_NOT_FOUND',
      userMessageDe: `Ungültiges oder nicht verfügbares KI-Modell${modelHint} (HTTP 404). Aktive Modelle: ${LIVE_AI_ACTIVE_MODELS.join(', ')}.`,
      detail: raw ? raw.slice(0, 200) : undefined,
    };
  }

  if (status === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(raw)) {
    return {
      code: 'QUOTA_EXCEEDED',
      userMessageDe:
        'Das Anfrage-Kontingent der Gemini API wurde kurzzeitig erreicht (HTTP 429). Bitte warte wenige Sekunden und klicke auf „Erneut versuchen“.',
      detail: raw ? raw.slice(0, 200) : undefined,
    };
  }

  if (status === 408 || /timeout|timed out/i.test(raw)) {
    return {
      code: 'TIMEOUT',
      userMessageDe:
        'Die KI-Antwort hat zu lange gedauert (Timeout). Bitte klicke auf „Erneut versuchen“.',
      detail: raw ? raw.slice(0, 200) : undefined,
    };
  }

  if (/failed to fetch|networkerror|load failed|fetch failed/i.test(raw)) {
    return {
      code: 'NETWORK_ERROR',
      userMessageDe:
        'Keine Netzwerkverbindung zur Gemini API möglich. Bitte prüfe deine Internetverbindung oder Firewall/CORS-Einstellungen.',
      detail: raw ? raw.slice(0, 200) : undefined,
    };
  }

  return {
    code: 'UPSTREAM_ERROR',
    userMessageDe: status
      ? `Die KI-Anfrage konnte nicht abgeschlossen werden (HTTP ${status}).${raw ? ` Grund: ${raw.slice(0, 160)}` : ''}`
      : raw || 'Die KI-Anfrage konnte nicht abgeschlossen werden. Bitte versuche es erneut.',
    detail: raw ? raw.slice(0, 200) : undefined,
  };
}
