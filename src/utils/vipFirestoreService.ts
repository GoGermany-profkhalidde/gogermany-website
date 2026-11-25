import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  VipExamProvider,
  VipLibraryLevel,
  VipRequestInput,
  VipRequestRecord,
  VipStatus,
  VipTargetLevel,
  VipTopicId,
  VipWritingSubmissionRecord,
} from '../types/vip';
import { timestampToIso } from './firebaseAuthHelpers';
import {
  sanitizeAndValidateVipRequest,
  sanitizeVipWritingSubmission,
  VIP_MAX_FIELD_LENGTHS,
} from './vipHelpers';

const VIP_REQUESTS_COLLECTION = 'vip_requests';
const VIP_SUBMISSIONS_COLLECTION = 'vip_submissions';

function generateDocId(prefix: string): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : Math.random().toString(36).slice(2, 14);
  return `${prefix}_${Date.now()}_${randomPart}`;
}

function mapVipRequestDoc(id: string, raw: Record<string, unknown>): VipRequestRecord {
  const nowIso = new Date().toISOString();
  const statusRaw = raw.status;
  const status: VipRequestRecord['status'] =
    statusRaw === 'approved' || statusRaw === 'rejected' || statusRaw === 'pending'
      ? statusRaw
      : 'pending';
  const targetLevelRaw = raw.targetLevel;
  const targetLevel: VipTargetLevel =
    targetLevelRaw === 'B1' || targetLevelRaw === 'B2' || targetLevelRaw === 'B1+B2'
      ? targetLevelRaw
      : 'B1';
  const targetProviderRaw = raw.targetProvider;
  const targetProvider: VipExamProvider =
    targetProviderRaw === 'telc' ||
    targetProviderRaw === 'goethe' ||
    targetProviderRaw === 'oesd'
      ? targetProviderRaw
      : 'telc';

  return {
    id,
    uid: typeof raw.uid === 'string' && raw.uid.trim().length > 0 ? raw.uid.trim() : undefined,
    fullName: typeof raw.fullName === 'string' ? raw.fullName : '',
    email: typeof raw.email === 'string' ? raw.email : '',
    whatsapp: typeof raw.whatsapp === 'string' ? raw.whatsapp : '',
    targetLevel,
    targetProvider,
    plannedExamDate: typeof raw.plannedExamDate === 'string' ? raw.plannedExamDate : '',
    message: typeof raw.message === 'string' ? raw.message : '',
    status,
    adminNote: typeof raw.adminNote === 'string' ? raw.adminNote : '',
    createdAt: timestampToIso(raw.createdAt, nowIso),
    updatedAt: timestampToIso(raw.updatedAt, nowIso),
  };
}

function mapVipSubmissionDoc(
  id: string,
  raw: Record<string, unknown>
): VipWritingSubmissionRecord {
  const nowIso = new Date().toISOString();
  return {
    id,
    uid: typeof raw.uid === 'string' ? raw.uid : '',
    studentName: typeof raw.studentName === 'string' ? raw.studentName : 'VIP Teilnehmer',
    studentEmail: typeof raw.studentEmail === 'string' ? raw.studentEmail : '',
    level: raw.level === 'B2' ? 'B2' : 'B1',
    provider:
      raw.provider === 'goethe' || raw.provider === 'oesd' || raw.provider === 'telc'
        ? raw.provider
        : 'telc',
    topicId: (typeof raw.topicId === 'string' ? raw.topicId : 'arbeit') as VipTopicId,
    topicTitle: typeof raw.topicTitle === 'string' ? raw.topicTitle : '',
    taskTitle: typeof raw.taskTitle === 'string' ? raw.taskTitle : '',
    draftText: typeof raw.draftText === 'string' ? raw.draftText : '',
    wordCount: typeof raw.wordCount === 'number' ? raw.wordCount : 0,
    autoScore: typeof raw.autoScore === 'number' ? raw.autoScore : 0,
    status: raw.status === 'korrigiert' ? 'korrigiert' : 'eingereicht',
    teacherFeedback: typeof raw.teacherFeedback === 'string' ? raw.teacherFeedback : '',
    teacherScore: typeof raw.teacherScore === 'number' ? raw.teacherScore : undefined,
    createdAt: timestampToIso(raw.createdAt, nowIso),
    updatedAt: timestampToIso(raw.updatedAt, nowIso),
  };
}

/**
 * Submits a new VIP B1/B2 exam preparation & consultation request to Firestore `vip_requests`.
 * Works for both unauthenticated guests and signed-in learners.
 * When a signed-in active learner submits, also transitions their `users/{uid}.vipStatus` to `'pending'` (best-effort).
 */
export async function submitVipRequestToFirestore(
  input: VipRequestInput,
  options?: { isSignedInActiveStudent?: boolean }
): Promise<VipRequestRecord> {
  const validation = sanitizeAndValidateVipRequest(input);
  if (!validation.ok || !validation.value) {
    throw new Error(validation.error || 'Ungültige VIP-Anmeldedaten.');
  }

  const sanitized = validation.value;
  const requestId = generateDocId('vipreq');
  const docPath = `${VIP_REQUESTS_COLLECTION}/${requestId}`;

  const payload = {
    id: requestId,
    uid: sanitized.uid,
    fullName: sanitized.fullName,
    email: sanitized.email,
    whatsapp: sanitized.whatsapp,
    targetLevel: sanitized.targetLevel,
    targetProvider: sanitized.targetProvider,
    plannedExamDate: sanitized.plannedExamDate,
    message: sanitized.message,
    status: 'pending' as const,
    adminNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, VIP_REQUESTS_COLLECTION, requestId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }

  if (options?.isSignedInActiveStudent && sanitized.uid) {
    try {
      await updateDoc(doc(db, 'users', sanitized.uid), {
        vipStatus: 'pending' as VipStatus,
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Non-blocking: user might already be pending/approved; vip_requests record is already saved.
    }
  }

  const nowIso = new Date().toISOString();
  return {
    id: requestId,
    uid: sanitized.uid || undefined,
    fullName: sanitized.fullName,
    email: sanitized.email,
    whatsapp: sanitized.whatsapp,
    targetLevel: sanitized.targetLevel,
    targetProvider: sanitized.targetProvider,
    plannedExamDate: sanitized.plannedExamDate,
    message: sanitized.message,
    status: 'pending',
    adminNote: '',
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

/**
 * Real-time subscription to the signed-in user's own VIP requests.
 */
export function subscribeMyVipRequests(
  uid: string,
  onUpdate: (requests: VipRequestRecord[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const q = query(collection(db, VIP_REQUESTS_COLLECTION), where('uid', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const records: VipRequestRecord[] = [];
      snapshot.forEach((docSnap) => {
        records.push(mapVipRequestDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      records.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      onUpdate(records);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

/**
 * Real-time subscription for Prof. Khalid (Admin) to all VIP requests.
 */
export function subscribeAllVipRequestsForAdmin(
  onUpdate: (requests: VipRequestRecord[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const q = query(collection(db, VIP_REQUESTS_COLLECTION), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const records: VipRequestRecord[] = [];
      snapshot.forEach((docSnap) => {
        records.push(mapVipRequestDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      onUpdate(records);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

/**
 * Updates a VIP request's approval status and admin note, and syncs `users/{linkedUid}.vipStatus`.
 */
export async function updateVipRequestStatusByAdmin(params: {
  requestId: string;
  status: Exclude<VipStatus, 'none'>;
  adminNote?: string;
  linkedUid?: string;
}): Promise<void> {
  const docPath = `${VIP_REQUESTS_COLLECTION}/${params.requestId}`;
  const cleanNote = (params.adminNote ?? '').trim().slice(0, VIP_MAX_FIELD_LENGTHS.adminNote);

  try {
    await updateDoc(doc(db, VIP_REQUESTS_COLLECTION, params.requestId), {
      status: params.status,
      adminNote: cleanNote,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }

  if (params.linkedUid && params.linkedUid.trim().length > 0) {
    const uid = params.linkedUid.trim();
    try {
      await updateDoc(doc(db, 'users', uid), {
        vipStatus: params.status,
        updatedAt: serverTimestamp(),
      });
    } catch {
      // If the user doc was removed or not yet created, keep the VIP request status update intact.
    }
  }
}

export async function deleteVipRequestByAdmin(requestId: string): Promise<void> {
  const docPath = `${VIP_REQUESTS_COLLECTION}/${requestId}`;
  try {
    await deleteDoc(doc(db, VIP_REQUESTS_COLLECTION, requestId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

/**
 * Submits a VIP participant's B1/B2 writing text for Prof. Khalid's personal correction.
 */
export async function submitVipWritingForCorrection(input: {
  uid: string;
  studentName: string;
  studentEmail: string;
  level: VipLibraryLevel;
  provider: VipExamProvider;
  topicId: VipTopicId;
  topicTitle: string;
  taskTitle: string;
  draftText: string;
  wordCount: number;
  autoScore: number;
}): Promise<VipWritingSubmissionRecord> {
  const sanitized = sanitizeVipWritingSubmission(input);
  if (sanitized.draftText.length < 20) {
    throw new Error('Bitte schreiben Sie mindestens 20 Zeichen, bevor Sie Ihren Text zur Korrektur senden.');
  }

  const submissionId = generateDocId('vipsub');
  const docPath = `${VIP_SUBMISSIONS_COLLECTION}/${submissionId}`;

  const payload = {
    id: submissionId,
    ...sanitized,
    status: 'eingereicht' as const,
    teacherFeedback: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, VIP_SUBMISSIONS_COLLECTION, submissionId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }

  const nowIso = new Date().toISOString();
  return {
    id: submissionId,
    ...sanitized,
    status: 'eingereicht',
    teacherFeedback: '',
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export function subscribeMyVipSubmissions(
  uid: string,
  onUpdate: (items: VipWritingSubmissionRecord[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const q = query(collection(db, VIP_SUBMISSIONS_COLLECTION), where('uid', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: VipWritingSubmissionRecord[] = [];
      snapshot.forEach((docSnap) => {
        items.push(mapVipSubmissionDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      onUpdate(items);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export function subscribeAllVipSubmissionsForAdmin(
  onUpdate: (items: VipWritingSubmissionRecord[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const q = query(collection(db, VIP_SUBMISSIONS_COLLECTION), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: VipWritingSubmissionRecord[] = [];
      snapshot.forEach((docSnap) => {
        items.push(mapVipSubmissionDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      onUpdate(items);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function saveVipTeacherFeedbackByAdmin(params: {
  submissionId: string;
  teacherFeedback: string;
  teacherScore?: number;
}): Promise<void> {
  const docPath = `${VIP_SUBMISSIONS_COLLECTION}/${params.submissionId}`;
  const cleanFeedback = params.teacherFeedback
    .trim()
    .slice(0, VIP_MAX_FIELD_LENGTHS.teacherFeedback);

  const patch: Record<string, unknown> = {
    status: 'korrigiert',
    teacherFeedback: cleanFeedback,
    updatedAt: serverTimestamp(),
  };
  if (typeof params.teacherScore === 'number' && !Number.isNaN(params.teacherScore)) {
    patch.teacherScore = Math.max(0, Math.min(100, Math.round(params.teacherScore)));
  }

  try {
    await updateDoc(doc(db, VIP_SUBMISSIONS_COLLECTION, params.submissionId), patch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteVipSubmissionByAdmin(submissionId: string): Promise<void> {
  const docPath = `${VIP_SUBMISSIONS_COLLECTION}/${submissionId}`;
  try {
    await deleteDoc(doc(db, VIP_SUBMISSIONS_COLLECTION, submissionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
