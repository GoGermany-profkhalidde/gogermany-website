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
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export type KnowledgeCategory =
  | 'grammatik'
  | 'pruefung'
  | 'ausbildung'
  | 'kurse'
  | 'alltag'
  | 'faq'
  | 'sonstiges';

export type KnowledgeLevel = 'ALL' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface ChatbotKnowledgeEntry {
  id: string;
  title: string;
  category: KnowledgeCategory;
  level: KnowledgeLevel;
  content: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  updatedByUid: string;
}

export type FaqTopicKey =
  | 'grammatik'
  | 'wortschatz'
  | 'pruefung'
  | 'schreiben'
  | 'sprechen'
  | 'ausbildung'
  | 'lernplan'
  | 'kurse'
  | 'sonstiges';

export interface ChatbotFaqLogEntry {
  id: string;
  uid: string;
  topic: FaqTopicKey;
  level: KnowledgeLevel;
  language: 'de' | 'ar' | 'darija' | 'fr' | 'en';
  questionPreview: string;
  createdAt: string;
}

export interface ChatbotFaqAnalyticsSummary {
  totalQuestions: number;
  byTopic: Array<{ topic: FaqTopicKey; count: number; percent: number }>;
  byLevel: Array<{ level: KnowledgeLevel; count: number }>;
  byLanguage: Array<{ language: ChatbotFaqLogEntry['language']; count: number }>;
}

const KNOWLEDGE_COLLECTION = 'chatbot_knowledge';
const FAQ_LOGS_COLLECTION = 'chatbot_faq_logs';

function toIsoString(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    try {
      return (val as Timestamp).toDate().toISOString();
    } catch {
      return new Date().toISOString();
    }
  }
  return new Date().toISOString();
}

export function summarizeChatbotFaqLogs(
  logs: ChatbotFaqLogEntry[]
): ChatbotFaqAnalyticsSummary {
  const totalQuestions = logs.length;
  const topicCounts = new Map<FaqTopicKey, number>();
  const levelCounts = new Map<KnowledgeLevel, number>();
  const langCounts = new Map<ChatbotFaqLogEntry['language'], number>();

  for (const log of logs) {
    topicCounts.set(log.topic, (topicCounts.get(log.topic) ?? 0) + 1);
    levelCounts.set(log.level, (levelCounts.get(log.level) ?? 0) + 1);
    langCounts.set(log.language, (langCounts.get(log.language) ?? 0) + 1);
  }

  const byTopic = Array.from(topicCounts.entries())
    .map(([topic, count]) => ({
      topic,
      count,
      percent: totalQuestions > 0 ? Math.round((count / totalQuestions) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const byLevel = Array.from(levelCounts.entries())
    .map(([level, count]) => ({ level, count }))
    .sort((a, b) => b.count - a.count);

  const byLanguage = Array.from(langCounts.entries())
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count);

  return { totalQuestions, byTopic, byLevel, byLanguage };
}

export async function fetchAllChatbotKnowledgeEntries(): Promise<ChatbotKnowledgeEntry[]> {
  try {
    const q = query(collection(db, KNOWLEDGE_COLLECTION), orderBy('updatedAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title ?? ''),
        category: (data.category as KnowledgeCategory) || 'faq',
        level: (data.level as KnowledgeLevel) || 'ALL',
        content: String(data.content ?? ''),
        published: data.published !== false,
        createdAt: toIsoString(data.createdAt),
        updatedAt: toIsoString(data.updatedAt),
        updatedByUid: String(data.updatedByUid ?? ''),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, KNOWLEDGE_COLLECTION);
  }
}

export async function createChatbotKnowledgeEntry(
  input: {
    title: string;
    category: KnowledgeCategory;
    level: KnowledgeLevel;
    content: string;
    published: boolean;
  },
  adminUid: string
): Promise<string> {
  const entryId = `kb_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `${KNOWLEDGE_COLLECTION}/${entryId}`;
  try {
    await setDoc(doc(db, KNOWLEDGE_COLLECTION, entryId), {
      title: input.title.trim().slice(0, 140),
      category: input.category,
      level: input.level,
      content: input.content.trim().slice(0, 4000),
      published: Boolean(input.published),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      updatedByUid: adminUid,
    });
    return entryId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateChatbotKnowledgeEntry(
  entryId: string,
  input: {
    title: string;
    category: KnowledgeCategory;
    level: KnowledgeLevel;
    content: string;
    published: boolean;
  },
  adminUid: string
): Promise<void> {
  const path = `${KNOWLEDGE_COLLECTION}/${entryId}`;
  try {
    await updateDoc(doc(db, KNOWLEDGE_COLLECTION, entryId), {
      title: input.title.trim().slice(0, 140),
      category: input.category,
      level: input.level,
      content: input.content.trim().slice(0, 4000),
      published: Boolean(input.published),
      updatedAt: serverTimestamp(),
      updatedByUid: adminUid,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteChatbotKnowledgeEntry(entryId: string): Promise<void> {
  const path = `${KNOWLEDGE_COLLECTION}/${entryId}`;
  try {
    await deleteDoc(doc(db, KNOWLEDGE_COLLECTION, entryId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function fetchChatbotFaqLogs(maxItems = 120): Promise<ChatbotFaqLogEntry[]> {
  try {
    const q = query(
      collection(db, FAQ_LOGS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: String(data.uid ?? ''),
        topic: (data.topic as FaqTopicKey) || 'sonstiges',
        level: (data.level as KnowledgeLevel) || 'ALL',
        language: (data.language as ChatbotFaqLogEntry['language']) || 'de',
        questionPreview: String(data.questionPreview ?? ''),
        createdAt: toIsoString(data.createdAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, FAQ_LOGS_COLLECTION);
  }
}

export async function deleteChatbotFaqLog(logId: string): Promise<void> {
  const path = `${FAQ_LOGS_COLLECTION}/${logId}`;
  try {
    await deleteDoc(doc(db, FAQ_LOGS_COLLECTION, logId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
