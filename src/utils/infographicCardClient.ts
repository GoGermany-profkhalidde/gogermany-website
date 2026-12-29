import type {
  InfographicCardData,
  InfographicLevel,
  InfographicTopicId,
} from '../types/infographicCard';
import { resolveApiUrl } from './apiClient';
import {
  buildPresetInfographicCard,
  createRandomInfographicSeed,
  normalizeInfographicCardPayload,
  resolveInfographicTopicLabel,
} from './infographicCardLogic';

export interface GenerateInfographicCardRequest {
  level: InfographicLevel;
  topicId: InfographicTopicId;
  customTopic?: string;
}

export interface GenerateInfographicCardResponse {
  card: InfographicCardData;
  usedFallback: boolean;
  diagnosticReason?: string;
}

const REQUEST_TIMEOUT_MS = 22_000;

function formatDiagnosticReason(status?: number, errorCode?: string, fallbackMsg?: string): string {
  if (status === 401 || errorCode === 'API_KEY_MISSING' || errorCode === 'AUTH_ERROR') {
    return '401 Key fehlt/ungültig';
  }
  if (status === 404 || errorCode === 'MODEL_NOT_FOUND') {
    return '404 Modellname';
  }
  if (status === 429 || errorCode === 'RATE_LIMITED') {
    return '429 Limit';
  }
  if (status === 503 || errorCode === 'SERVICE_UNAVAILABLE') {
    return '503 überlastet';
  }
  if (status === 504 || errorCode === 'TIMEOUT') {
    return 'Timeout';
  }
  if (status) {
    return `HTTP ${status}`;
  }
  return fallbackMsg ? fallbackMsg.slice(0, 60) : 'Netzwerk/Timeout';
}

export async function requestGenerateInfographicCard(
  req: GenerateInfographicCardRequest
): Promise<GenerateInfographicCardResponse> {
  const seed = createRandomInfographicSeed();
  const topicLabel = resolveInfographicTopicLabel(req.topicId, req.customTopic);
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(resolveApiUrl('/api/ai/infographic-card'), {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        level: req.level,
        topicId: req.topicId,
        topicLabel,
        customTopic: (req.customTopic || '').trim() || undefined,
        seed,
      }),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data || typeof data !== 'object') {
      const reason = formatDiagnosticReason(
        response.status,
        typeof data?.errorCode === 'string' ? data.errorCode : undefined,
        typeof data?.error === 'string' ? data.error : undefined
      );
      return {
        card: buildPresetInfographicCard(req.level, req.topicId, req.customTopic, seed),
        usedFallback: true,
        diagnosticReason: reason,
      };
    }

    const normalized = normalizeInfographicCardPayload(data, {
      level: req.level,
      topicId: req.topicId,
      topicLabel,
      seed,
      source: 'ai',
    });

    if (!normalized) {
      return {
        card: buildPresetInfographicCard(req.level, req.topicId, req.customTopic, seed),
        usedFallback: true,
        diagnosticReason: 'Ungültiges Antwortformat',
      };
    }

    return {
      card: normalized,
      usedFallback: false,
    };
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    return {
      card: buildPresetInfographicCard(req.level, req.topicId, req.customTopic, seed),
      usedFallback: true,
      diagnosticReason: isAbort ? 'Timeout' : 'Netzwerk/CORS',
    };
  } finally {
    window.clearTimeout(timer);
  }
}
