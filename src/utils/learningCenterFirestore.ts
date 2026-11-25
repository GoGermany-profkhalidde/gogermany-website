import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  LearningCenterCmsTopic,
  LearningCenterProgress,
} from '../types/learningCenter';

const CMS_COLLECTION = 'learning_center_cms';
const WORKSPACES_COLLECTION = 'learning_center_workspaces';

function toIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value !== null && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

export async function listPublishedLearningCenterCmsTopics(): Promise<LearningCenterCmsTopic[]> {
  try {
    const q = query(
      collection(db, CMS_COLLECTION),
      where('published', '==', true),
      limit(150)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          level: data.level,
          categoryDe: data.categoryDe,
          categoryAr: data.categoryAr,
          titleDe: data.titleDe,
          titleAr: data.titleAr,
          difficulty: data.difficulty,
          summaryDe: data.summaryDe,
          summaryAr: data.summaryAr,
          audioUrl: data.audioUrl || '',
          materialUrl: data.materialUrl || '',
          targetGroups: Array.isArray(data.targetGroups) ? data.targetGroups : [],
          published: Boolean(data.published),
          payloadJson: String(data.payloadJson || '{}'),
          createdByUid: String(data.createdByUid || ''),
          createdAt: toIso(data.createdAt),
          updatedAt: toIso(data.updatedAt),
        } as LearningCenterCmsTopic;
      })
      .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  } catch (error) {
    console.warn('Could not fetch published CMS topics:', error);
    return [];
  }
}

export async function listAllLearningCenterCmsTopicsAdmin(): Promise<LearningCenterCmsTopic[]> {
  try {
    const q = query(collection(db, CMS_COLLECTION), orderBy('updatedAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        level: data.level,
        categoryDe: data.categoryDe,
        categoryAr: data.categoryAr,
        titleDe: data.titleDe,
        titleAr: data.titleAr,
        difficulty: data.difficulty,
        summaryDe: data.summaryDe,
        summaryAr: data.summaryAr,
        audioUrl: data.audioUrl || '',
        materialUrl: data.materialUrl || '',
        targetGroups: Array.isArray(data.targetGroups) ? data.targetGroups : [],
        published: Boolean(data.published),
        payloadJson: String(data.payloadJson || '{}'),
        createdByUid: String(data.createdByUid || ''),
        createdAt: toIso(data.createdAt),
        updatedAt: toIso(data.updatedAt),
      } as LearningCenterCmsTopic;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, CMS_COLLECTION);
  }
}

export async function upsertLearningCenterCmsTopic(
  topic: Omit<LearningCenterCmsTopic, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const path = `${CMS_COLLECTION}/${topic.id}`;
  try {
    const ref = doc(db, CMS_COLLECTION, topic.id);
    const payload = {
      level: topic.level,
      categoryDe: topic.categoryDe.trim().slice(0, 140),
      categoryAr: topic.categoryAr.trim().slice(0, 140),
      titleDe: topic.titleDe.trim().slice(0, 180),
      titleAr: topic.titleAr.trim().slice(0, 180),
      difficulty: topic.difficulty,
      summaryDe: topic.summaryDe.trim().slice(0, 600),
      summaryAr: topic.summaryAr.trim().slice(0, 600),
      audioUrl: (topic.audioUrl || '').trim().slice(0, 1000),
      materialUrl: (topic.materialUrl || '').trim().slice(0, 1000),
      targetGroups: topic.targetGroups.slice(0, 20),
      published: Boolean(topic.published),
      payloadJson: topic.payloadJson.slice(0, 50000),
      createdByUid: topic.createdByUid,
      updatedAt: serverTimestamp(),
      ...(isNew ? { createdAt: serverTimestamp() } : {}),
    };
    await setDoc(ref, payload, { merge: !isNew });
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteLearningCenterCmsTopic(topicId: string): Promise<void> {
  const path = `${CMS_COLLECTION}/${topicId}`;
  try {
    await deleteDoc(doc(db, CMS_COLLECTION, topicId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function loadLearningCenterWorkspaceFromCloud(
  uid: string
): Promise<Partial<LearningCenterProgress> | null> {
  if (!uid) return null;
  try {
    const snap = await getDoc(doc(db, WORKSPACES_COLLECTION, uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    if (!data?.progressJson || typeof data.progressJson !== 'string') return null;
    return JSON.parse(data.progressJson) as Partial<LearningCenterProgress>;
  } catch (error) {
    console.warn('Cloud learning workspace load skipped:', error);
    return null;
  }
}

export async function saveLearningCenterWorkspaceToCloud(
  uid: string,
  progress: LearningCenterProgress
): Promise<void> {
  if (!uid) return;
  try {
    const serialized = JSON.stringify(progress);
    if (serialized.length > 90000) return;
    await setDoc(
      doc(db, WORKSPACES_COLLECTION, uid),
      {
        uid,
        progressJson: serialized,
        fontScale: progress.fontScale || 'normal',
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    console.warn('Cloud learning workspace sync skipped:', error);
  }
}
