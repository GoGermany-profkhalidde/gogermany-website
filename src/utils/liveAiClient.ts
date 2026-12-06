import type {
  LiveCareerStudioPayload,
  LiveCefrLevel,
  LiveExamPayload,
  LiveExamProvider,
  LiveExamSkill,
  LiveGrammarPayload,
  LiveHoerenPart,
  LiveLesenPart,
  LiveSprachbausteinePart,
} from '../types/liveAiGenerator';
import { resolveApiUrl } from './apiClient';

async function postLiveGenerator<T>(
  endpoint: string,
  body: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const res = await fetch(resolveApiUrl(endpoint), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  const text = await res.text();
  let parsed: Record<string, unknown> = {};
  try {
    parsed = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  } catch {
    parsed = {};
  }

  if (!res.ok) {
    const serverMsg =
      typeof parsed.error === 'string' && parsed.error.trim()
        ? parsed.error.trim()
        : `Der KI-Generator ist vorübergehend nicht erreichbar (HTTP ${res.status}). Bitte versuche es erneut.`;
    throw new Error(serverMsg);
  }

  return parsed as unknown as T;
}

export function fetchLiveGrammarExercise(params: {
  level: LiveCefrLevel;
  topicId: string;
  excludeTheme?: string;
  itemCount?: number;
  signal?: AbortSignal;
}): Promise<LiveGrammarPayload> {
  return postLiveGenerator<LiveGrammarPayload>(
    '/api/ai/live-generate/grammar',
    {
      level: params.level,
      topicId: params.topicId,
      excludeTheme: params.excludeTheme,
      itemCount: params.itemCount ?? 13,
    },
    params.signal
  );
}

export function fetchLiveExamExercise(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  excludeTheme?: string;
  signal?: AbortSignal;
}): Promise<LiveExamPayload> {
  return postLiveGenerator<LiveExamPayload>(
    '/api/ai/live-generate/exam',
    {
      provider: params.provider,
      level: params.level,
      skill: params.skill,
      part: params.part,
      excludeTheme: params.excludeTheme,
    },
    params.signal
  );
}

export function fetchLiveCareerStudioPack(params: {
  profession: string;
  targetLevel: LiveCefrLevel;
  signal?: AbortSignal;
}): Promise<LiveCareerStudioPayload> {
  return postLiveGenerator<LiveCareerStudioPayload>(
    '/api/ai/live-generate/career',
    {
      profession: params.profession,
      targetLevel: params.targetLevel,
    },
    params.signal
  );
}
