import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db } from '../firebase';
import { TelcSavedAttempt, TelcSimExamSet } from '../types/telcSimulator';
import { validateTelcSimExamJson } from './telcSimulatorEngine';

const CUSTOM_EXAMS_KEY = 'gogermany_telc_sim_custom_exams_v1';
const ATTEMPTS_KEY = 'gogermany_telc_sim_attempts_v1';

export function loadLocalCustomTelcExams(): TelcSimExamSet[] {
  try {
    const raw = localStorage.getItem(CUSTOM_EXAMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validExams: TelcSimExamSet[] = [];
    for (const item of parsed) {
      const check = validateTelcSimExamJson(item);
      if (check.valid && check.exam) {
        validExams.push(check.exam);
      }
    }
    return validExams;
  } catch {
    return [];
  }
}

export function saveLocalCustomTelcExams(exams: TelcSimExamSet[]): void {
  try {
    localStorage.setItem(CUSTOM_EXAMS_KEY, JSON.stringify(exams));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function loadTelcSimAttempts(): TelcSavedAttempt[] {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTelcSimAttempt(attempt: TelcSavedAttempt): TelcSavedAttempt[] {
  const existing = loadTelcSimAttempts();
  const updated = [attempt, ...existing].slice(0, 40);
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

/**
 * Fetches published custom telc simulator sets from Firestore `exam_center_exams`
 * (using formatId 'telc-sim-b1' | 'telc-sim-b2') and merges with browser-local sets.
 */
export async function fetchAllCustomTelcExams(): Promise<TelcSimExamSet[]> {
  const localExams = loadLocalCustomTelcExams();
  const merged = new Map<string, TelcSimExamSet>();
  for (const exam of localExams) {
    merged.set(exam.id, exam);
  }

  try {
    const colRef = collection(db, 'exam_center_exams');
    const q = query(colRef, where('published', '==', true));
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (data.formatId === 'telc-sim-b1' || data.formatId === 'telc-sim-b2') {
        try {
          const parsed = JSON.parse(String(data.sectionsJson ?? '{}'));
          const check = validateTelcSimExamJson({ ...parsed, id: docSnap.id });
          if (check.valid && check.exam) {
            merged.set(check.exam.id, check.exam);
          }
        } catch {
          // Skip malformed remote doc
        }
      }
    });
  } catch {
    // Offline or unauthenticated fallback: local exams remain available
  }

  return Array.from(merged.values());
}

/**
 * Persists a custom telc exam set locally (immediate) and mirrors it to Firestore
 * when signed in as verified Dozent (Prof. Khalid) so all students receive it.
 */
export async function saveCustomTelcExam(
  exam: TelcSimExamSet,
  isNew = true
): Promise<{ savedLocally: boolean; syncedToCloud: boolean }> {
  const safeId =
    exam.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100) ||
    `telc-sim-${exam.level.toLowerCase()}-${Date.now()}`;
  const normalizedExam: TelcSimExamSet = { ...exam, id: safeId, isBuiltIn: false };

  const existing = loadLocalCustomTelcExams().filter((e) => e.id !== safeId);
  const nextList = [normalizedExam, ...existing];
  saveLocalCustomTelcExams(nextList);

  let syncedToCloud = false;
  const user = auth.currentUser;
  if (user && user.email?.toLowerCase() === 'prof.khalid.de@gmail.com') {
    try {
      const docRef = doc(db, 'exam_center_exams', safeId);
      const payload = {
        id: safeId,
        formatId: exam.level === 'B1' ? 'telc-sim-b1' : 'telc-sim-b2',
        provider: 'telc',
        level: exam.level,
        title: exam.title.trim().slice(0, 160),
        subtitle: (exam.subtitle ?? `Interaktive telc ${exam.level} Prüfungssimulation`).slice(0, 240),
        theme: 'telc Original-Simulation',
        difficulty: 'Standard',
        category: 'telc-simulator',
        estimatedMinutes: Math.max(5, Math.min(400, Number(exam.durationMinutes) || 90)),
        published: true,
        sectionsJson: JSON.stringify(normalizedExam),
        createdByUid: user.uid,
        updatedAt: serverTimestamp(),
        ...(isNew ? { createdAt: serverTimestamp() } : {}),
      };
      await setDoc(docRef, payload, { merge: !isNew });
      syncedToCloud = true;
    } catch {
      syncedToCloud = false;
    }
  }

  return { savedLocally: true, syncedToCloud };
}

export async function deleteCustomTelcExam(examId: string): Promise<void> {
  const existing = loadLocalCustomTelcExams().filter((e) => e.id !== examId);
  saveLocalCustomTelcExams(existing);

  const user = auth.currentUser;
  if (user && user.email?.toLowerCase() === 'prof.khalid.de@gmail.com') {
    try {
      await deleteDoc(doc(db, 'exam_center_exams', examId));
    } catch {
      // Ignore if not stored in Firestore
    }
  }
}
