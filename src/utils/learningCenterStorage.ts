import type {
  AiTutorAskResponse,
  AiTutorCorrectionResponse,
  AiTutorDialogueResponse,
  AiTutorDialogueTurn,
  AiTutorExplainResponse,
  AiTutorGeneratedExercise,
  CustomVocabList,
  LearningCenterCategory,
  LearningCenterLevel,
  LearningCenterProgress,
  LearningFontScale,
  PersonalLearningGoal,
  QuizAttemptRecord,
  QuizDifficulty,
  QuizModeFilter,
  QuizQuestion,
} from '../types/learningCenter';
import { parseJson, resolveApiUrl } from './apiClient';

export const LEARNING_CENTER_STORAGE_KEY = 'gogermany-learning-center-progress-v1';

const VALID_LEVELS: LearningCenterLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function createDefaultLearningGoals(): PersonalLearningGoal {
  return {
    targetLevel: 'B2',
    dailyMinutes: 30,
    weeklyTopicsGoal: 5,
    customGoalText: '',
  };
}

export function createInitialLearningCenterProgress(): LearningCenterProgress {
  return {
    completedTopicIds: [],
    learnedWordIds: [],
    reviewWordIds: [],
    favoriteIds: [],
    notesByTopicId: {},
    customVocabLists: [],
    fontScale: 'normal',
    learningGoals: createDefaultLearningGoals(),
    quizHistory: [],
    seenQuestionIds: [],
    weakTopics: {},
    lastLevel: 'A1',
    lastCategory: 'themenbibliothek',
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
    const parsedGoals = parsed.learningGoals as Partial<PersonalLearningGoal> | undefined;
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
      favoriteIds: Array.isArray(parsed.favoriteIds)
        ? parsed.favoriteIds.filter((x): x is string => typeof x === 'string')
        : initial.favoriteIds,
      notesByTopicId:
        parsed.notesByTopicId && typeof parsed.notesByTopicId === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.notesByTopicId).filter(
                ([k, v]) => typeof k === 'string' && typeof v === 'string'
              )
            )
          : initial.notesByTopicId,
      customVocabLists: Array.isArray(parsed.customVocabLists)
        ? parsed.customVocabLists.slice(0, 30)
        : initial.customVocabLists,
      fontScale:
        parsed.fontScale === 'large' || parsed.fontScale === 'xlarge'
          ? parsed.fontScale
          : 'normal',
      learningGoals: {
        targetLevel:
          parsedGoals?.targetLevel && VALID_LEVELS.includes(parsedGoals.targetLevel)
            ? parsedGoals.targetLevel
            : initial.learningGoals.targetLevel,
        dailyMinutes:
          typeof parsedGoals?.dailyMinutes === 'number' && parsedGoals.dailyMinutes >= 5
            ? Math.min(240, Math.round(parsedGoals.dailyMinutes))
            : initial.learningGoals.dailyMinutes,
        weeklyTopicsGoal:
          typeof parsedGoals?.weeklyTopicsGoal === 'number' && parsedGoals.weeklyTopicsGoal >= 1
            ? Math.min(50, Math.round(parsedGoals.weeklyTopicsGoal))
            : initial.learningGoals.weeklyTopicsGoal,
        customGoalText:
          typeof parsedGoals?.customGoalText === 'string'
            ? parsedGoals.customGoalText.slice(0, 240)
            : initial.learningGoals.customGoalText,
      },
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory.slice(0, 50) : [],
      seenQuestionIds: Array.isArray(parsed.seenQuestionIds)
        ? parsed.seenQuestionIds.filter((x): x is string => typeof x === 'string').slice(-300)
        : [],
      weakTopics:
        parsed.weakTopics && typeof parsed.weakTopics === 'object' ? parsed.weakTopics : {},
      lastLevel:
        parsed.lastLevel && VALID_LEVELS.includes(parsed.lastLevel)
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

export function toggleFavoriteTopic(
  progress: LearningCenterProgress,
  topicId: string
): LearningCenterProgress {
  const exists = progress.favoriteIds.includes(topicId);
  const favoriteIds = exists
    ? progress.favoriteIds.filter((id) => id !== topicId)
    : [...progress.favoriteIds, topicId];
  return {
    ...progress,
    favoriteIds,
    updatedAt: new Date().toISOString(),
  };
}

export function saveTopicNote(
  progress: LearningCenterProgress,
  topicId: string,
  noteText: string
): LearningCenterProgress {
  const trimmed = noteText.trim();
  const nextNotes = { ...progress.notesByTopicId };
  if (!trimmed) {
    delete nextNotes[topicId];
  } else {
    nextNotes[topicId] = trimmed.slice(0, 1500);
  }
  return {
    ...progress,
    notesByTopicId: nextNotes,
    updatedAt: new Date().toISOString(),
  };
}

export function updateLearningGoals(
  progress: LearningCenterProgress,
  goals: Partial<PersonalLearningGoal>
): LearningCenterProgress {
  return {
    ...progress,
    learningGoals: {
      ...progress.learningGoals,
      ...goals,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function setLearningFontScale(
  progress: LearningCenterProgress,
  fontScale: LearningFontScale
): LearningCenterProgress {
  return {
    ...progress,
    fontScale,
    updatedAt: new Date().toISOString(),
  };
}

export function updateCustomVocabLists(
  progress: LearningCenterProgress,
  customVocabLists: CustomVocabList[]
): LearningCenterProgress {
  return {
    ...progress,
    customVocabLists,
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
    level: LearningCenterLevel;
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

async function getAiTutorAuthHeaders(): Promise<Record<string, string>> {
  const { getFreshFirebaseIdToken } = await import('./firebaseTokenHelper');
  const token = await getFreshFirebaseIdToken();
  if (!token) {
    throw new Error(
      'Der GoGermany Lernassistent ist erst nach der Anmeldung zugänglich. Bitte melde dich zuerst an.'
    );
  }
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function requestLearningCenterAiExplain(payload: {
  level: LearningCenterLevel;
  topic: string;
}): Promise<{ explanation: AiTutorExplainResponse }> {
  const headers = await getAiTutorAuthHeaders();
  const res = await fetch(resolveApiUrl('/api/learning-center/ai-tutor'), {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify({
      action: 'explain',
      level: payload.level,
      topic: payload.topic,
    }),
  });
  return parseJson<{ explanation: AiTutorExplainResponse }>(res);
}

export async function requestLearningCenterAiExercises(payload: {
  level: LearningCenterLevel;
  topic: string;
  count?: number;
}): Promise<{ exercises: AiTutorGeneratedExercise[] }> {
  const headers = await getAiTutorAuthHeaders();
  const res = await fetch(resolveApiUrl('/api/learning-center/ai-tutor'), {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify({
      action: 'exercises',
      level: payload.level,
      topic: payload.topic,
      count: payload.count ?? 4,
    }),
  });
  return parseJson<{ exercises: AiTutorGeneratedExercise[] }>(res);
}

export async function requestLearningCenterAiAsk(payload: {
  level: LearningCenterLevel;
  question: string;
}): Promise<{ answer: AiTutorAskResponse }> {
  const headers = await getAiTutorAuthHeaders();
  const res = await fetch(resolveApiUrl('/api/learning-center/ai-tutor'), {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify({
      action: 'ask',
      level: payload.level,
      question: payload.question,
    }),
  });
  return parseJson<{ answer: AiTutorAskResponse }>(res);
}

export async function requestLearningCenterAiCorrection(payload: {
  level: LearningCenterLevel;
  text: string;
}): Promise<{ correction: AiTutorCorrectionResponse }> {
  const headers = await getAiTutorAuthHeaders();
  const res = await fetch(resolveApiUrl('/api/learning-center/ai-tutor'), {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify({
      action: 'correct',
      level: payload.level,
      text: payload.text,
    }),
  });
  return parseJson<{ correction: AiTutorCorrectionResponse }>(res);
}

export async function requestLearningCenterAiDialogue(payload: {
  level: LearningCenterLevel;
  topic: string;
  studentMessage: string;
  history: AiTutorDialogueTurn[];
}): Promise<{ dialogue: AiTutorDialogueResponse }> {
  const headers = await getAiTutorAuthHeaders();
  const res = await fetch(resolveApiUrl('/api/learning-center/ai-tutor'), {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify({
      action: 'dialogue',
      level: payload.level,
      topic: payload.topic,
      studentMessage: payload.studentMessage,
      history: payload.history.slice(-8),
    }),
  });
  return parseJson<{ dialogue: AiTutorDialogueResponse }>(res);
}
