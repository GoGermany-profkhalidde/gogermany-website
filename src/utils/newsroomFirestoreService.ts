import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
  OperationType,
} from '../firebase';
import { DEFAULT_NEWSROOM_ARTICLES } from '../data/newsroomDefaultArticles';
import type { NewsroomArticle, NewsroomArticleInput, NewsroomVocabPair } from '../types/newsroom';
import {
  isValidNewsroomImageUrl,
  mergeNewsroomArticles,
  resolveNewsroomSourceBrand,
  sanitizeNewsroomArticleInput,
  sortNewsroomArticlesDesc,
  VALID_NEWSROOM_CATEGORY_IDS,
  VALID_NEWSROOM_LEVELS,
  validateNewsroomArticleInput,
} from './newsroomLogic';

export const NEWSROOM_COLLECTION = 'newsroom_articles';
const NEWSROOM_CACHE_KEY = 'gogermany_newsroom_articles_cache_v1';

function parseVocabList(raw: unknown): NewsroomVocabPair[] {
  if (!Array.isArray(raw)) return [];
  const pairs: NewsroomVocabPair[] = [];
  for (const item of raw) {
    if (item && typeof item === 'object') {
      const rec = item as Record<string, unknown>;
      const de = typeof rec.de === 'string' ? rec.de.trim() : '';
      const ar = typeof rec.ar === 'string' ? rec.ar.trim() : '';
      if (de && ar) {
        pairs.push({ de, ar });
      }
    }
  }
  return pairs.slice(0, 5);
}

function parseArticleDoc(id: string, data: DocumentData): NewsroomArticle | null {
  const titleDe = typeof data.titleDe === 'string' ? data.titleDe.trim() : '';
  const summaryDe = typeof data.summaryDe === 'string' ? data.summaryDe.trim() : '';
  const contextAr = typeof data.contextAr === 'string' ? data.contextAr.trim() : '';
  const sourceName = typeof data.sourceName === 'string' ? data.sourceName.trim() : '';
  const sourceUrl = typeof data.sourceUrl === 'string' ? data.sourceUrl.trim() : '';
  const rawImageUrl = typeof data.imageUrl === 'string' ? data.imageUrl.trim() : '';
  const publishedDate =
    typeof data.publishedDate === 'string' ? data.publishedDate.trim() : '';

  if (!titleDe || !summaryDe || !sourceUrl.startsWith('https://')) {
    return null;
  }

  const category = VALID_NEWSROOM_CATEGORY_IDS.includes(data.category)
    ? data.category
    : 'ausbildung-arbeit-visum';
  const level = VALID_NEWSROOM_LEVELS.includes(data.level) ? data.level : 'B1';
  const vocabulary = parseVocabList(data.vocabulary);
  const sourceBrand = resolveNewsroomSourceBrand(
    typeof data.sourceBrand === 'string' ? data.sourceBrand : undefined,
    sourceName,
    sourceUrl
  );
  const imageUrl =
    rawImageUrl && isValidNewsroomImageUrl(rawImageUrl) ? rawImageUrl : undefined;

  return {
    id,
    titleDe,
    summaryDe,
    contextAr,
    category,
    level,
    publishedDate: publishedDate || new Date().toISOString().slice(0, 10),
    vocabulary,
    sourceBrand,
    sourceName: sourceName || 'gogermany.club',
    sourceUrl,
    imageUrl,
    published: data.published !== false,
    isDefaultSeed: false,
    createdByUid: typeof data.createdByUid === 'string' ? data.createdByUid : undefined,
  };
}

export function loadCachedNewsroomArticles(): NewsroomArticle[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(NEWSROOM_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is NewsroomArticle =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as NewsroomArticle).id === 'string' &&
        typeof (item as NewsroomArticle).titleDe === 'string'
    );
  } catch {
    return [];
  }
}

function saveCachedNewsroomArticles(articles: NewsroomArticle[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(NEWSROOM_CACHE_KEY, JSON.stringify(articles));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Fetches published Newsroom articles from Firestore (bounded to 50 docs) and merges
 * them with GoGermany's curated default editorial entries. Works 100% without login.
 */
export async function fetchPublicNewsroomArticles(): Promise<NewsroomArticle[]> {
  const cachedRemote = loadCachedNewsroomArticles();
  if (isFirestoreQuotaCircuitOpen()) {
    return mergeNewsroomArticles(cachedRemote, DEFAULT_NEWSROOM_ARTICLES);
  }

  try {
    const q = query(
      collection(db, NEWSROOM_COLLECTION),
      where('published', '==', true),
      limit(50)
    );
    const snap = await getDocs(q);
    const remote: NewsroomArticle[] = [];
    snap.forEach((docSnap) => {
      const parsed = parseArticleDoc(docSnap.id, docSnap.data());
      if (parsed) {
        remote.push(parsed);
      }
    });
    saveCachedNewsroomArticles(remote);
    return mergeNewsroomArticles(remote, DEFAULT_NEWSROOM_ARTICLES);
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
    }
    return mergeNewsroomArticles(cachedRemote, DEFAULT_NEWSROOM_ARTICLES);
  }
}

/**
 * Admin-only fetch for Prof. Khalid inside the Dozenten-Studio (includes drafts & published items).
 */
export async function fetchAdminNewsroomArticles(): Promise<NewsroomArticle[]> {
  if (isFirestoreQuotaCircuitOpen()) {
    return loadCachedNewsroomArticles();
  }
  try {
    const q = query(collection(db, NEWSROOM_COLLECTION), limit(100));
    const snap = await getDocs(q);
    const items: NewsroomArticle[] = [];
    snap.forEach((docSnap) => {
      const parsed = parseArticleDoc(docSnap.id, docSnap.data());
      if (parsed) {
        items.push(parsed);
      }
    });
    const sorted = sortNewsroomArticlesDesc(items);
    saveCachedNewsroomArticles(sorted.filter((a) => a.published));
    return sorted;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, NEWSROOM_COLLECTION);
  }
}

function generateSafeNewsroomId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `news-${ts}-${rand}`;
}

export async function saveNewsroomArticle(
  rawInput: NewsroomArticleInput,
  existingArticleId?: string
): Promise<NewsroomArticle> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Bitte als Prof. Khalid anmelden, um Newsroom-Meldungen zu speichern.');
  }

  const validation = validateNewsroomArticleInput(rawInput);
  if (!validation.valid) {
    throw new Error(validation.errors[0] || 'Ungültige Eingaben für die Newsroom-Meldung.');
  }

  const clean = sanitizeNewsroomArticleInput(rawInput);
  const isUpdate = Boolean(existingArticleId && existingArticleId.trim().length > 0);
  const articleId = isUpdate ? existingArticleId!.trim() : generateSafeNewsroomId();
  const docPath = `${NEWSROOM_COLLECTION}/${articleId}`;
  const ref = doc(db, NEWSROOM_COLLECTION, articleId);
  const resolvedBrand =
    clean.sourceBrand ??
    resolveNewsroomSourceBrand(undefined, clean.sourceName, clean.sourceUrl);
  const resolvedImageUrl = clean.imageUrl ?? '';

  try {
    if (isUpdate) {
      await updateDoc(ref, {
        titleDe: clean.titleDe,
        summaryDe: clean.summaryDe,
        contextAr: clean.contextAr,
        category: clean.category,
        level: clean.level,
        publishedDate: clean.publishedDate,
        vocabulary: clean.vocabulary,
        sourceBrand: resolvedBrand,
        sourceName: clean.sourceName,
        sourceUrl: clean.sourceUrl,
        imageUrl: resolvedImageUrl,
        published: clean.published !== false,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        id: articleId,
        titleDe: clean.titleDe,
        summaryDe: clean.summaryDe,
        contextAr: clean.contextAr,
        category: clean.category,
        level: clean.level,
        publishedDate: clean.publishedDate,
        vocabulary: clean.vocabulary,
        sourceBrand: resolvedBrand,
        sourceName: clean.sourceName,
        sourceUrl: clean.sourceUrl,
        imageUrl: resolvedImageUrl,
        published: clean.published !== false,
        createdByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    const saved: NewsroomArticle = {
      id: articleId,
      titleDe: clean.titleDe,
      summaryDe: clean.summaryDe,
      contextAr: clean.contextAr,
      category: clean.category,
      level: clean.level,
      publishedDate: clean.publishedDate,
      vocabulary: clean.vocabulary,
      sourceBrand: resolvedBrand,
      sourceName: clean.sourceName,
      sourceUrl: clean.sourceUrl,
      imageUrl: resolvedImageUrl || undefined,
      published: clean.published !== false,
      isDefaultSeed: false,
      createdByUid: uid,
    };

    const cached = loadCachedNewsroomArticles().filter((a) => a.id !== articleId);
    if (saved.published) {
      cached.push(saved);
    }
    saveCachedNewsroomArticles(sortNewsroomArticlesDesc(cached));

    return saved;
  } catch (err) {
    handleFirestoreError(
      err,
      isUpdate ? OperationType.UPDATE : OperationType.CREATE,
      docPath
    );
  }
}

export async function deleteNewsroomArticle(articleId: string): Promise<void> {
  const cleanId = articleId.trim();
  if (!cleanId) return;
  const docPath = `${NEWSROOM_COLLECTION}/${cleanId}`;
  try {
    await deleteDoc(doc(db, NEWSROOM_COLLECTION, cleanId));
    const nextCache = loadCachedNewsroomArticles().filter((a) => a.id !== cleanId);
    saveCachedNewsroomArticles(nextCache);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, docPath);
  }
}
