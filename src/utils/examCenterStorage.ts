import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { resolveApiUrl } from './apiClient';
import type {
  ExamCenterAttemptRecord,
  ExamCenterLevel,
  ExamCenterModelExam,
  ExamCenterProvider,
  ExamCenterQuestion,
  ExamCenterSection,
  ExamCenterSkill,
  FontSizeScale,
  SavedExamQuestionBookmark,
  TextHighlight,
} from '../types/examCenter';

const LS_ATTEMPTS_KEY = 'gogermany_exam_center_attempts_v1';
const LS_BOOKMARKS_KEY = 'gogermany_exam_center_bookmarks_v1';
const LS_FONT_SCALE_KEY = 'gogermany_exam_center_font_scale_v1';
const LS_HIGHLIGHTS_PREFIX = 'gogermany_exam_center_hl_v1_';

function safeJsonParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/* ============================== FONT SIZE PREFERENCE ============================== */

export function loadFontSizeScale(): FontSizeScale {
  try {
    const val = localStorage.getItem(LS_FONT_SCALE_KEY);
    if (val === 'normal' || val === 'large' || val === 'xlarge' || val === 'xxlarge') {
      return val;
    }
  } catch {
    // ignore storage errors
  }
  return 'large'; // Generous readable default (~19px+)
}

export function saveFontSizeScale(scale: FontSizeScale): void {
  try {
    localStorage.setItem(LS_FONT_SCALE_KEY, scale);
  } catch {
    // ignore storage errors
  }
}

export function getFontScaleClasses(scale: FontSizeScale): {
  readingBody: string;
  questionPrompt: string;
  optionText: string;
  label: string;
} {
  switch (scale) {
    case 'normal':
      return {
        readingBody: 'text-[17px] leading-[1.75]',
        questionPrompt: 'text-[17px] leading-[1.55]',
        optionText: 'text-[16px] leading-[1.5]',
        label: 'Normal',
      };
    case 'large':
      return {
        readingBody: 'text-[19px] leading-[1.82]',
        questionPrompt: 'text-[19px] leading-[1.55]',
        optionText: 'text-[17px] leading-[1.55]',
        label: 'Groß',
      };
    case 'xlarge':
      return {
        readingBody: 'text-[22px] leading-[1.85]',
        questionPrompt: 'text-[21px] leading-[1.6]',
        optionText: 'text-[19px] leading-[1.55]',
        label: 'Sehr groß',
      };
    case 'xxlarge':
      return {
        readingBody: 'text-[25px] leading-[1.9]',
        questionPrompt: 'text-[23px] leading-[1.6]',
        optionText: 'text-[21px] leading-[1.6]',
        label: 'Extra groß',
      };
  }
}

/* ============================== HIGHLIGHTS PER EXAM ============================== */

export function loadExamHighlights(examId: string): TextHighlight[] {
  try {
    return safeJsonParse<TextHighlight[]>(
      localStorage.getItem(`${LS_HIGHLIGHTS_PREFIX}${examId}`),
      []
    );
  } catch {
    return [];
  }
}

export function saveExamHighlights(examId: string, highlights: TextHighlight[]): void {
  try {
    localStorage.setItem(`${LS_HIGHLIGHTS_PREFIX}${examId}`, JSON.stringify(highlights));
  } catch {
    // ignore
  }
}

/* ============================== SAVED BOOKMARKED TASKS ============================== */

export function loadSavedQuestionBookmarks(): SavedExamQuestionBookmark[] {
  try {
    return safeJsonParse<SavedExamQuestionBookmark[]>(
      localStorage.getItem(LS_BOOKMARKS_KEY),
      []
    );
  } catch {
    return [];
  }
}

export function toggleQuestionBookmark(
  bookmark: SavedExamQuestionBookmark
): SavedExamQuestionBookmark[] {
  const existing = loadSavedQuestionBookmarks();
  const exists = existing.some((b) => b.id === bookmark.id);
  const next = exists
    ? existing.filter((b) => b.id !== bookmark.id)
    : [bookmark, ...existing].slice(0, 120);
  try {
    localStorage.setItem(LS_BOOKMARKS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

/* ============================== ATTEMPTS (LOCAL + FIRESTORE) ============================== */

export function loadLocalAttempts(): ExamCenterAttemptRecord[] {
  try {
    return safeJsonParse<ExamCenterAttemptRecord[]>(localStorage.getItem(LS_ATTEMPTS_KEY), []);
  } catch {
    return [];
  }
}

export async function loadStudentAttempts(uid?: string): Promise<ExamCenterAttemptRecord[]> {
  const local = loadLocalAttempts();
  if (!uid || !auth.currentUser) return local;

  try {
    const q = query(
      collection(db, 'exam_center_attempts'),
      where('uid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(60)
    );
    const snap = await getDocs(q);
    const remote: ExamCenterAttemptRecord[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: String(data.uid || uid),
        studentName: data.studentName ? String(data.studentName) : undefined,
        examId: String(data.examId || ''),
        examTitle: String(data.examTitle || ''),
        formatId: String(data.formatId || ''),
        provider: data.provider as ExamCenterProvider,
        level: data.level as ExamCenterLevel,
        mode: data.mode === 'training' ? 'training' : 'exam',
        completedAt: String(data.completedAt || new Date().toISOString()),
        durationSeconds: Number(data.durationSeconds || 0),
        totalEarned: Number(data.totalEarned || 0),
        totalMax: Number(data.totalMax || 0),
        overallPercentage: Number(data.overallPercentage || 0),
        passed: Boolean(data.passed),
        correctCount: Number(data.correctCount || 0),
        wrongCount: Number(data.wrongCount || 0),
        sectionScores: (data.sectionScores || {
          lesen: null,
          sprachbausteine: null,
          hoeren: null,
          schreiben: null,
          sprechen: null,
        }) as Record<ExamCenterSkill, number | null>,
        weakSkills: Array.isArray(data.weakSkills) ? (data.weakSkills as ExamCenterSkill[]) : [],
        wrongQuestionIds: [],
      };
    });

    // Merge remote + local deduplicated by id
    const byId = new Map<string, ExamCenterAttemptRecord>();
    for (const item of [...remote, ...local]) {
      if (!byId.has(item.id)) byId.set(item.id, item);
    }
    return Array.from(byId.values()).sort((a, b) =>
      b.completedAt.localeCompare(a.completedAt)
    );
  } catch {
    // Fallback gracefully to local history if Firestore index/auth is unavailable
    return local;
  }
}

export async function saveStudentAttempt(
  attempt: ExamCenterAttemptRecord
): Promise<ExamCenterAttemptRecord[]> {
  const existing = loadLocalAttempts();
  const next = [attempt, ...existing.filter((a) => a.id !== attempt.id)].slice(0, 80);
  try {
    localStorage.setItem(LS_ATTEMPTS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }

  const fbUser = auth.currentUser;
  if (fbUser && fbUser.emailVerified) {
    const safeId = attempt.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100) || `att_${Date.now()}`;
    try {
      await setDoc(doc(db, 'exam_center_attempts', safeId), {
        uid: fbUser.uid,
        studentName: (attempt.studentName || fbUser.displayName || 'Teilnehmer').slice(0, 120),
        examId: attempt.examId.slice(0, 128),
        examTitle: attempt.examTitle.slice(0, 160),
        formatId: attempt.formatId.slice(0, 64),
        provider: attempt.provider,
        level: attempt.level,
        mode: attempt.mode,
        durationSeconds: Math.max(0, Math.min(86400, Math.round(attempt.durationSeconds))),
        totalEarned: Math.max(0, Math.min(1000, attempt.totalEarned)),
        totalMax: Math.max(0, Math.min(1000, attempt.totalMax)),
        overallPercentage: Math.max(0, Math.min(100, attempt.overallPercentage)),
        passed: Boolean(attempt.passed),
        correctCount: Math.max(0, attempt.correctCount),
        wrongCount: Math.max(0, attempt.wrongCount),
        weakSkills: attempt.weakSkills.slice(0, 5),
        sectionScores: attempt.sectionScores,
        completedAt: attempt.completedAt.slice(0, 40),
        createdAt: serverTimestamp(),
      });
    } catch {
      // Non-fatal: attempt is already saved locally
    }
  }
  return next;
}

/* ============================== CUSTOM ADMIN EXAMS (FIRESTORE) ============================== */

export async function fetchCustomAdminExams(
  includeUnpublished = false
): Promise<ExamCenterModelExam[]> {
  try {
    const baseRef = collection(db, 'exam_center_exams');
    const q = includeUnpublished
      ? query(baseRef, limit(100))
      : query(baseRef, where('published', '==', true), limit(100));
    const snap = await getDocs(q);
    const list: ExamCenterModelExam[] = [];
    for (const d of snap.docs) {
      const data = d.data();
      if (String(data.formatId || '').startsWith('telc-sim-')) {
        continue;
      }
      let sections: ExamCenterSection[] = [];
      try {
        sections = JSON.parse(String(data.sectionsJson || '[]')) as ExamCenterSection[];
      } catch {
        sections = [];
      }
      list.push({
        id: d.id,
        formatId: String(data.formatId || 'goethe-b1'),
        provider: data.provider as ExamCenterProvider,
        level: data.level as ExamCenterLevel,
        title: String(data.title || 'Eigene Prüfung'),
        subtitle: String(data.subtitle || ''),
        theme: String(data.theme || 'Allgemein'),
        difficulty:
          data.difficulty === 'Einstieg' || data.difficulty === 'Anspruchsvoll'
            ? data.difficulty
            : 'Standard',
        category: String(data.category || 'Allgemein'),
        estimatedMinutes: Number(data.estimatedMinutes || 60),
        published: Boolean(data.published),
        isCustomAdminExam: true,
        createdBy: String(data.createdByUid || ''),
        sections,
      });
    }
    return list;
  } catch {
    return [];
  }
}

export async function saveCustomAdminExam(
  exam: ExamCenterModelExam,
  isNew: boolean
): Promise<void> {
  const fbUser = auth.currentUser;
  if (!fbUser) {
    throw new Error('Bitte melden Sie sich als Dozent (Google/Firebase) an, um Prüfungen zu speichern.');
  }
  const safeId = exam.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100);
  const path = `exam_center_exams/${safeId}`;
  try {
    const payload = {
      id: safeId,
      formatId: exam.formatId,
      provider: exam.provider,
      level: exam.level,
      title: exam.title.trim().slice(0, 160),
      subtitle: (exam.subtitle || '').trim().slice(0, 240),
      theme: (exam.theme || 'Allgemein').trim().slice(0, 120),
      difficulty: exam.difficulty,
      category: (exam.category || 'Allgemein').trim().slice(0, 80),
      estimatedMinutes: Math.max(5, Math.min(400, Number(exam.estimatedMinutes) || 60)),
      published: Boolean(exam.published),
      sectionsJson: JSON.stringify(exam.sections),
      createdByUid: exam.createdBy || fbUser.uid,
      updatedAt: serverTimestamp(),
      ...(isNew ? { createdAt: serverTimestamp() } : {}),
    };
    await setDoc(doc(db, 'exam_center_exams', safeId), payload, { merge: !isNew });
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteCustomAdminExam(examId: string): Promise<void> {
  const path = `exam_center_exams/${examId}`;
  try {
    await deleteDoc(doc(db, 'exam_center_exams', examId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function fetchAllAttemptsForAdmin(): Promise<ExamCenterAttemptRecord[]> {
  try {
    const q = query(
      collection(db, 'exam_center_attempts'),
      orderBy('createdAt', 'desc'),
      limit(150)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: String(data.uid || ''),
        studentName: String(data.studentName || 'Teilnehmer'),
        examId: String(data.examId || ''),
        examTitle: String(data.examTitle || ''),
        formatId: String(data.formatId || ''),
        provider: data.provider as ExamCenterProvider,
        level: data.level as ExamCenterLevel,
        mode: data.mode === 'training' ? 'training' : 'exam',
        completedAt: String(data.completedAt || ''),
        durationSeconds: Number(data.durationSeconds || 0),
        totalEarned: Number(data.totalEarned || 0),
        totalMax: Number(data.totalMax || 0),
        overallPercentage: Number(data.overallPercentage || 0),
        passed: Boolean(data.passed),
        correctCount: Number(data.correctCount || 0),
        wrongCount: Number(data.wrongCount || 0),
        sectionScores: (data.sectionScores || {}) as Record<ExamCenterSkill, number | null>,
        weakSkills: Array.isArray(data.weakSkills) ? (data.weakSkills as ExamCenterSkill[]) : [],
        wrongQuestionIds: [],
      };
    });
  } catch {
    return [];
  }
}

/* ============================== BACKEND AI & MEDIA API CALLS ============================== */

export async function requestExamCenterWritingEval(payload: {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  formatName: string;
  taskTitle: string;
  situation: string;
  instructions: string;
  contentPoints: string[];
  register: string;
  minWords: number;
  studentText: string;
}) {
  const res = await fetch(resolveApiUrl('/api/exam-center/evaluate-writing'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'KI-Schreibbewertung fehlgeschlagen.');
  return data.evaluation;
}

export async function requestExamCenterSpeakingTurn(payload: {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  formatName: string;
  topic: string;
  phaseTitle: string;
  phaseDescription: string;
  history: { role: 'examiner' | 'student'; text: string }[];
  studentText?: string;
  audioBase64?: string;
  audioMimeType?: string;
  withVoiceReply?: boolean;
}) {
  const res = await fetch(resolveApiUrl('/api/exam-center/speaking-turn'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'KI-Prüfer gerade nicht erreichbar.');
  return data as {
    transcript: string;
    examinerReply: string;
    coachingHintDe: string;
    coachingHintAr: string;
    replyAudioBase64?: string;
    replyAudioMimeType?: string;
  };
}

export async function requestExamCenterSpeakingEval(payload: {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  formatName: string;
  topic: string;
  dialogue: { role: 'examiner' | 'student'; text: string }[];
}) {
  const res = await fetch(resolveApiUrl('/api/exam-center/evaluate-speaking'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Mündliche KI-Auswertung fehlgeschlagen.');
  return data.feedback;
}

export async function requestExamCenterExtraExercises(payload: {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  skill: ExamCenterSkill;
  theme: string;
  weakTopics?: string[];
}): Promise<{ passageTitle: string; passageText: string; questions: ExamCenterQuestion[] }> {
  const res = await fetch(resolveApiUrl('/api/exam-center/extra-exercises'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'KI-Zusatzübungen konnten nicht geladen werden.');
  return data;
}

export async function requestExamCenterStudyPlan(payload: {
  level: ExamCenterLevel;
  provider: ExamCenterProvider;
  totalAttempts: number;
  passRatePercent: number;
  weakSkills: string[];
  strongSkills: string[];
}) {
  const res = await fetch(resolveApiUrl('/api/exam-center/study-plan'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'KI-Lernplan konnte nicht erzeugt werden.');
  return data.plan as {
    headlineDe: string;
    headlineAr: string;
    days: {
      dayLabel: string;
      focusSkill: string;
      taskDe: string;
      taskAr: string;
      minutes: number;
    }[];
  };
}

export async function uploadAdminExamMedia(
  file: File,
  bearerToken: string
): Promise<{ url: string; mimeType: string; sizeBytes: number }> {
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden.'));
    reader.readAsDataURL(file);
  });

  const res = await fetch(resolveApiUrl('/api/exam-center/upload-media'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${bearerToken}`,
    },
    body: JSON.stringify({
      mimeType: file.type,
      dataBase64: base64,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Upload fehlgeschlagen.');
  return data;
}
