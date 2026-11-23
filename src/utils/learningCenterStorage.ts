import type { ExamLevel } from '../types/exam';
import type {
  AiTutorExplainResponse,
  AiTutorGeneratedExercise,
  LearningCenterCategory,
  LearningCenterProgress,
  QuizAttemptRecord,
  QuizDifficulty,
  QuizModeFilter,
  QuizQuestion,
} from '../types/learningCenter';
import { parseJson, resolveApiUrl } from './apiClient';

export const LEARNING_CENTER_STORAGE_KEY = 'gogermany-learning-center-progress-v1';

export function createInitialLearningCenterProgress(): LearningCenterProgress {
  return {
    completedTopicIds: [],
    learnedWordIds: [],
    reviewWordIds: [],
    quizHistory: [],
    seenQuestionIds: [],
    weakTopics: {},
    lastLevel: 'A1',
    lastCategory: 'grammatik',
    updatedAt: new Date().toISOString(),
  };
}

export function loadLearningCenterProgress(): LearningCenterProgress {
  if (typeof window === 'undefined') {
    return createInitialLearningCenterProgress();
  }
  try {
    const raw = window.localStorage.getItem(LEARNING_CENTER_STORAGE_KEY);
    if (!raw) return createInitialLearningCenterProgress();
    const parsed = JSON.parse(raw) as Partial<LearningCenterProgress>;
    const initial = createInitialLearningCenterProgress();
    return {
      completedTopicIds: Array.isArray(parsed.completedTopicIds)
        ? parsed.completedTopicIds.filter((x): x is string => typeof x === 'string')
        : initial.completedTopicIds,
      learnedWordIds: Array.isArray(parsed.learnedWordIds)
        ? parsed.learnedWordIds.filter((x): x is string => typeof x === 'string')
        : initial.learnedWordIds,
      reviewWordIds: Array.isArray(parsed.reviewWordIds)
        ? parsed.reviewWordIds.filter((x): x is string => typeof x === 'string')
        : initial.reviewWordIds,
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory.slice(0, 50) : [],
      seenQuestionIds: Array.isArray(parsed.seenQuestionIds)
        ? parsed.seenQuestionIds.filter((x): x is string => typeof x === 'string').slice(-300)
        : [],
      weakTopics:
        parsed.weakTopics && typeof parsed.weakTopics === 'object' ? parsed.weakTopics : {},
      lastLevel:
        parsed.lastLevel && ['A1', 'A2', 'B1', 'B2', 'C1'].includes(parsed.lastLevel)
          ? parsed.lastLevel
          : initial.lastLevel,
      lastCategory:
        typeof parsed.lastCategory === 'string'
          ? (parsed.lastCategory as LearningCenterCategory)
          : initial.lastCategory,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : initial.updatedAt,
    };
  } catch {
    return createInitialLearningCenterProgress();
  }
}

export function saveLearningCenterProgress(progress: LearningCenterProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LEARNING_CENTER_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function toggleCompletedTopic(
  progress: LearningCenterProgress,
  topicId: string
): LearningCenterProgress {
  const exists = progress.completedTopicIds.includes(topicId);
  const completedTopicIds = exists
    ? progress.completedTopicIds.filter((id) => id !== topicId)
    : [...progress.completedTopicIds, topicId];
  return {
    ...progress,
    completedTopicIds,
    updatedAt: new Date().toISOString(),
  };
}

export function toggleLearnedWord(
  progress: LearningCenterProgress,
  wordId: string
): LearningCenterProgress {
  const exists = progress.learnedWordIds.includes(wordId);
  const learnedWordIds = exists
    ? progress.learnedWordIds.filter((id) => id !== wordId)
    : [...progress.learnedWordIds, wordId];
  const reviewWordIds = exists
    ? progress.reviewWordIds
    : progress.reviewWordIds.filter((id) => id !== wordId);
  return {
    ...progress,
    learnedWordIds,
    reviewWordIds,
    updatedAt: new Date().toISOString(),
  };
}

export function toggleReviewWord(
  progress: LearningCenterProgress,
  wordId: string
): LearningCenterProgress {
  const exists = progress.reviewWordIds.includes(wordId);
  const reviewWordIds = exists
    ? progress.reviewWordIds.filter((id) => id !== wordId)
    : [...progress.reviewWordIds, wordId];
  return {
    ...progress,
    reviewWordIds,
    updatedAt: new Date().toISOString(),
  };
}

export function recordQuizAttempt(
  progress: LearningCenterProgress,
  payload: {
    level: ExamLevel;
    mode: QuizModeFilter;
    difficulty: QuizDifficulty;
    questions: QuizQuestion[];
    wrongQuestions: QuizQuestion[];
  }
): LearningCenterProgress {
  const maxScore = payload.questions.length;
  const wrongIds = payload.wrongQuestions.map((q) => q.id);
  const score = Math.max(0, maxScore - wrongIds.length);
  const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  const now = new Date().toISOString();

  const record: QuizAttemptRecord = {
    id: `qa_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: now,
    level: payload.level,
    mode: payload.mode,
    difficulty: payload.difficulty,
    score,
    maxScore,
    percentage,
    wrongQuestionIds: wrongIds,
  };

  const nextWeakTopics = { ...progress.weakTopics };
  const wrongSet = new Set(wrongIds);

  for (const q of payload.questions) {
    const existing = nextWeakTopics[q.topicId];
    if (wrongSet.has(q.id)) {
      nextWeakTopics[q.topicId] = {
        topicId: q.topicId,
        level: q.level,
        category: q.category,
        labelDe: q.topicLabelDe,
        labelAr: q.topicLabelAr,
        mistakes: (existing?.mistakes ?? 0) + 1,
        lastSeen: now,
      };
    } else if (existing && existing.mistakes > 0) {
      const reduced = Math.max(0, existing.mistakes - 1);
      if (reduced === 0) {
        delete nextWeakTopics[q.topicId];
      } else {
        nextWeakTopics[q.topicId] = { ...existing, mistakes: reduced, lastSeen: now };
      }
    }
  }

  const seenSet = new Set(progress.seenQuestionIds);
  for (const q of payload.questions) {
    seenSet.add(q.id);
  }
  const seenQuestionIds = Array.from(seenSet).slice(-300);

  return {
    ...progress,
    quizHistory: [record, ...progress.quizHistory].slice(0, 50),
    seenQuestionIds,
    weakTopics: nextWeakTopics,
    updatedAt: now,
  };
}

export async function requestLearningCenterAiExplain(payload: {
  level: ExamLevel;
  topic: string;
}): Promise<{ explanation: AiTutorExplainResponse }> {
  const res = await fetch(resolveApiUrl('/api/learning-center/ai-tutor'), {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'explain',
      level: payload.level,
      topic: payload.topic,
    }),
  });
  return parseJson<{ explanation: AiTutorExplainResponse }>(res);
}

export async function requestLearningCenterAiExercises(payload: {
  level: ExamLevel;
  topic: string;
  count?: number;
}): Promise<{ exercises: AiTutorGeneratedExercise[] }> {
  const res = await fetch(resolveApiUrl('/api/learning-center/ai-tutor'), {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'exercises',
      level: payload.level,
      topic: payload.topic,
      count: payload.count ?? 4,
    }),
  });
  return parseJson<{ exercises: AiTutorGeneratedExercise[] }>(res);
}
