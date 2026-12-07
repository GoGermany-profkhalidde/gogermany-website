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
import {
  generateLocalCareerStudioPack,
  generateLocalExamExercise,
  generateLocalGrammarExercise,
} from './localTaskGenerator';

export async function fetchLiveGrammarExercise(params: {
  level: LiveCefrLevel;
  topicId: string;
  excludeTheme?: string;
  itemCount?: number;
  signal?: AbortSignal;
}): Promise<LiveGrammarPayload> {
  return generateLocalGrammarExercise({
    level: params.level,
    topicId: params.topicId,
    excludeTheme: params.excludeTheme,
    itemCount: params.itemCount ?? 12,
  });
}

export async function fetchLiveExamExercise(params: {
  provider: LiveExamProvider;
  level: LiveCefrLevel;
  skill: LiveExamSkill;
  part?: LiveLesenPart | LiveSprachbausteinePart | LiveHoerenPart;
  excludeTheme?: string;
  excludeModuleIds?: readonly string[];
  signal?: AbortSignal;
}): Promise<LiveExamPayload> {
  return generateLocalExamExercise({
    provider: params.provider,
    level: params.level,
    skill: params.skill,
    part: params.part,
    excludeTheme: params.excludeTheme,
    excludeModuleIds: params.excludeModuleIds,
  });
}

export async function fetchLiveCareerStudioPack(params: {
  profession: string;
  targetLevel: LiveCefrLevel;
  signal?: AbortSignal;
}): Promise<LiveCareerStudioPayload> {
  return generateLocalCareerStudioPack({
    profession: params.profession,
    targetLevel: params.targetLevel,
  });
}
