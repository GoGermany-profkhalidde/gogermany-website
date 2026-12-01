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
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { resolveApiUrl } from './apiClient';
import { buildDocxBytes } from './deutschlandEngine';
import type {
  ApplicantProfileInput,
  ApplicationDocumentType,
  DeutschlandCmsItem,
  DeutschlandLang,
  DeutschlandNewsArticle,
  DeutschlandUserState,
  ServiceInquiryRecord,
  ServiceInquiryStatus,
} from '../types/deutschlandCenter';

const LS_WORKSPACE_KEY = 'gogermany_deutschland_workspace_v1';
const LS_INQUIRIES_KEY = 'gogermany_deutschland_inquiries_v1';

export const DEFAULT_DEUTSCHLAND_USER_STATE: DeutschlandUserState = {
  goal: 'Ausbildung',
  originCountry: 'Marokko',
  germanLevel: 'B1',
  checkedVisaDocs: [],
  checkedArrivalSteps: [],
  savedAusbildungIds: [],
  savedJobIds: [],
  savedStudyIds: [],
  savedNewsIds: [],
  savedDocuments: [],
  appointments: [],
  updatedAt: new Date().toISOString(),
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadLocalDeutschlandState(): DeutschlandUserState {
  try {
    const parsed = safeParse<Partial<DeutschlandUserState>>(
      localStorage.getItem(LS_WORKSPACE_KEY),
      {}
    );
    return {
      ...DEFAULT_DEUTSCHLAND_USER_STATE,
      ...parsed,
      checkedVisaDocs: Array.isArray(parsed.checkedVisaDocs) ? parsed.checkedVisaDocs : [],
      checkedArrivalSteps: Array.isArray(parsed.checkedArrivalSteps) ? parsed.checkedArrivalSteps : [],
      savedAusbildungIds: Array.isArray(parsed.savedAusbildungIds) ? parsed.savedAusbildungIds : [],
      savedJobIds: Array.isArray(parsed.savedJobIds) ? parsed.savedJobIds : [],
      savedStudyIds: Array.isArray(parsed.savedStudyIds) ? parsed.savedStudyIds : [],
      savedNewsIds: Array.isArray(parsed.savedNewsIds) ? parsed.savedNewsIds : [],
      savedDocuments: Array.isArray(parsed.savedDocuments) ? parsed.savedDocuments : [],
      appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
    };
  } catch {
    return { ...DEFAULT_DEUTSCHLAND_USER_STATE };
  }
}

export function saveLocalDeutschlandState(state: DeutschlandUserState): void {
  try {
    localStorage.setItem(LS_WORKSPACE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export async function loadDeutschlandWorkspaceFromCloud(): Promise<DeutschlandUserState | null> {
  const user = auth.currentUser;
  if (!user) return null;
  try {
    const ref = doc(db, 'deutschland_user_workspaces', user.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data();
    const parsed = safeParse<Partial<DeutschlandUserState>>(
      typeof data.stateJson === 'string' ? data.stateJson : null,
      {}
    );
    return {
      ...DEFAULT_DEUTSCHLAND_USER_STATE,
      ...parsed,
      goal: (data.goal as DeutschlandUserState['goal']) || parsed.goal || 'Ausbildung',
      originCountry:
        typeof data.originCountry === 'string'
          ? data.originCountry
          : parsed.originCountry || 'Marokko',
      germanLevel:
        (data.germanLevel as DeutschlandUserState['germanLevel']) || parsed.germanLevel || 'B1',
    };
  } catch {
    return null;
  }
}

export async function saveDeutschlandWorkspaceToCloud(state: DeutschlandUserState): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  try {
    const ref = doc(db, 'deutschland_user_workspaces', user.uid);
    const existing = await getDoc(ref);
    const serialized = JSON.stringify(state).slice(0, 155000);
    if (existing.exists()) {
      await updateDoc(ref, {
        goal: state.goal,
        originCountry: state.originCountry.slice(0, 80),
        germanLevel: state.germanLevel,
        stateJson: serialized,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid: user.uid,
        goal: state.goal,
        originCountry: state.originCountry.slice(0, 80),
        germanLevel: state.germanLevel,
        stateJson: serialized,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch {
    // Keep local state resilient if offline
  }
}

/* ============================== CMS ITEMS (PUBLIC + ADMIN) ============================== */

export async function fetchDeutschlandCmsItems(includeDrafts = false): Promise<DeutschlandCmsItem[]> {
  try {
    const col = collection(db, 'deutschland_cms');
    const q = includeDrafts
      ? query(col, orderBy('updatedAt', 'desc'), limit(120))
      : query(col, where('published', '==', true), limit(120));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        kind: data.kind,
        title: String(data.title || ''),
        titleAr: typeof data.titleAr === 'string' ? data.titleAr : undefined,
        category: String(data.category || ''),
        summaryDe: String(data.summaryDe || ''),
        summaryAr: typeof data.summaryAr === 'string' ? data.summaryAr : undefined,
        sourceName: typeof data.sourceName === 'string' ? data.sourceName : undefined,
        sourceUrl: typeof data.sourceUrl === 'string' ? data.sourceUrl : undefined,
        priceOrMeta: typeof data.priceOrMeta === 'string' ? data.priceOrMeta : undefined,
        published: Boolean(data.published),
        payloadJson: typeof data.payloadJson === 'string' ? data.payloadJson : undefined,
        createdByUid: typeof data.createdByUid === 'string' ? data.createdByUid : undefined,
        createdAt:
          data.createdAt?.toDate?.()?.toISOString?.() ||
          (typeof data.createdAt === 'string' ? data.createdAt : new Date().toISOString()),
        updatedAt:
          data.updatedAt?.toDate?.()?.toISOString?.() ||
          (typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString()),
      } as DeutschlandCmsItem;
    });
  } catch {
    return [];
  }
}

export async function upsertDeutschlandCmsItem(
  item: Omit<DeutschlandCmsItem, 'createdAt' | 'updatedAt' | 'createdByUid'>,
  isNew: boolean
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Admin-Anmeldung erforderlich.');
  const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120) || `de_${Date.now()}`;
  const ref = doc(db, 'deutschland_cms', safeId);
  try {
    if (isNew) {
      await setDoc(ref, {
        id: safeId,
        kind: item.kind,
        title: item.title.trim().slice(0, 180),
        titleAr: (item.titleAr || '').trim().slice(0, 180),
        category: item.category.trim().slice(0, 80),
        summaryDe: item.summaryDe.trim().slice(0, 4000),
        summaryAr: (item.summaryAr || '').trim().slice(0, 4000),
        sourceName: (item.sourceName || '').trim().slice(0, 120),
        sourceUrl: (item.sourceUrl || '').trim().slice(0, 512),
        priceOrMeta: (item.priceOrMeta || '').trim().slice(0, 160),
        published: Boolean(item.published),
        payloadJson: (item.payloadJson || '').slice(0, 40000),
        createdByUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        kind: item.kind,
        title: item.title.trim().slice(0, 180),
        titleAr: (item.titleAr || '').trim().slice(0, 180),
        category: item.category.trim().slice(0, 80),
        summaryDe: item.summaryDe.trim().slice(0, 4000),
        summaryAr: (item.summaryAr || '').trim().slice(0, 4000),
        sourceName: (item.sourceName || '').trim().slice(0, 120),
        sourceUrl: (item.sourceUrl || '').trim().slice(0, 512),
        priceOrMeta: (item.priceOrMeta || '').trim().slice(0, 160),
        published: Boolean(item.published),
        payloadJson: (item.payloadJson || '').slice(0, 40000),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `deutschland_cms/${safeId}`);
    throw err;
  }
}

export async function deleteDeutschlandCmsItem(itemId: string): Promise<void> {
  const ref = doc(db, 'deutschland_cms', itemId);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `deutschland_cms/${itemId}`);
    throw err;
  }
}

/* ============================== SERVICE INQUIRIES ============================== */

export function loadLocalServiceInquiries(): ServiceInquiryRecord[] {
  try {
    return safeParse<ServiceInquiryRecord[]>(localStorage.getItem(LS_INQUIRIES_KEY), []);
  } catch {
    return [];
  }
}

function saveLocalServiceInquiries(records: ServiceInquiryRecord[]): void {
  try {
    localStorage.setItem(LS_INQUIRIES_KEY, JSON.stringify(records.slice(0, 30)));
  } catch {
    // ignore
  }
}

export async function submitServiceInquiry(input: {
  serviceId: string;
  serviceTitle: string;
  fullName: string;
  email: string;
  phoneOrWhatsapp: string;
  country: string;
  germanLevel: string;
  preferredDate: string;
  message: string;
  privacyAccepted: boolean;
}): Promise<{ record: ServiceInquiryRecord; syncedToCloud: boolean }> {
  const id = `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const user = auth.currentUser;
  const record: ServiceInquiryRecord = {
    id,
    uid: user?.uid || '',
    serviceId: input.serviceId,
    serviceTitle: input.serviceTitle,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phoneOrWhatsapp: input.phoneOrWhatsapp.trim(),
    country: input.country.trim(),
    germanLevel: input.germanLevel.trim(),
    preferredDate: input.preferredDate.trim(),
    message: input.message.trim(),
    privacyAccepted: true,
    status: 'neu',
    adminNote: '',
    createdAt: new Date().toISOString(),
  };

  const localList = [record, ...loadLocalServiceInquiries()];
  saveLocalServiceInquiries(localList);

  let syncedToCloud = false;
  if (user && user.emailVerified) {
    try {
      await setDoc(doc(db, 'deutschland_service_inquiries', id), {
        id,
        uid: user.uid,
        serviceId: record.serviceId.slice(0, 80),
        serviceTitle: record.serviceTitle.slice(0, 180),
        fullName: record.fullName.slice(0, 120),
        email: record.email.slice(0, 254),
        phoneOrWhatsapp: record.phoneOrWhatsapp.slice(0, 40),
        country: record.country.slice(0, 80),
        germanLevel: record.germanLevel.slice(0, 32),
        preferredDate: record.preferredDate.slice(0, 40),
        message: record.message.slice(0, 3000),
        privacyAccepted: true,
        status: 'neu',
        adminNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      syncedToCloud = true;
    } catch {
      syncedToCloud = false;
    }
  }

  return { record, syncedToCloud };
}

export async function fetchOwnServiceInquiries(): Promise<ServiceInquiryRecord[]> {
  const local = loadLocalServiceInquiries();
  const user = auth.currentUser;
  if (!user) return local;
  try {
    const q = query(
      collection(db, 'deutschland_service_inquiries'),
      where('uid', '==', user.uid),
      limit(30)
    );
    const snap = await getDocs(q);
    const cloud: ServiceInquiryRecord[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: String(data.uid || ''),
        serviceId: String(data.serviceId || ''),
        serviceTitle: String(data.serviceTitle || ''),
        fullName: String(data.fullName || ''),
        email: String(data.email || ''),
        phoneOrWhatsapp: String(data.phoneOrWhatsapp || ''),
        country: String(data.country || ''),
        germanLevel: String(data.germanLevel || ''),
        preferredDate: String(data.preferredDate || ''),
        message: String(data.message || ''),
        privacyAccepted: Boolean(data.privacyAccepted),
        status: (data.status as ServiceInquiryStatus) || 'neu',
        adminNote: typeof data.adminNote === 'string' ? data.adminNote : '',
        createdAt: data.createdAt?.toDate?.()?.toISOString?.() || new Date().toISOString(),
      };
    });
    const map = new Map<string, ServiceInquiryRecord>();
    for (const r of [...cloud, ...local]) {
      if (!map.has(r.id)) map.set(r.id, r);
    }
    return Array.from(map.values()).sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    );
  } catch {
    return local;
  }
}

export async function fetchAllServiceInquiriesForAdmin(): Promise<ServiceInquiryRecord[]> {
  try {
    const q = query(
      collection(db, 'deutschland_service_inquiries'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: String(data.uid || ''),
        serviceId: String(data.serviceId || ''),
        serviceTitle: String(data.serviceTitle || ''),
        fullName: String(data.fullName || ''),
        email: String(data.email || ''),
        phoneOrWhatsapp: String(data.phoneOrWhatsapp || ''),
        country: String(data.country || ''),
        germanLevel: String(data.germanLevel || ''),
        preferredDate: String(data.preferredDate || ''),
        message: String(data.message || ''),
        privacyAccepted: Boolean(data.privacyAccepted),
        status: (data.status as ServiceInquiryStatus) || 'neu',
        adminNote: typeof data.adminNote === 'string' ? data.adminNote : '',
        createdAt: data.createdAt?.toDate?.()?.toISOString?.() || new Date().toISOString(),
      };
    });
  } catch {
    return [];
  }
}

export async function updateServiceInquiryStatusAdmin(
  inquiryId: string,
  status: ServiceInquiryStatus,
  adminNote: string
): Promise<void> {
  const ref = doc(db, 'deutschland_service_inquiries', inquiryId);
  try {
    await updateDoc(ref, {
      status,
      adminNote: adminNote.trim().slice(0, 2000),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `deutschland_service_inquiries/${inquiryId}`);
    throw err;
  }
}

export async function deleteServiceInquiryAdmin(inquiryId: string): Promise<void> {
  const ref = doc(db, 'deutschland_service_inquiries', inquiryId);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `deutschland_service_inquiries/${inquiryId}`);
    throw err;
  }
}

/* ============================== SERVER API CALLS ============================== */

export async function fetchLiveGermanNews(refresh = false): Promise<{
  articles: DeutschlandNewsArticle[];
  liveCount: number;
  fetchedAt: string;
}> {
  const resp = await fetch(resolveApiUrl(`/api/deutschland/news${refresh ? '?refresh=1' : ''}`));
  if (!resp.ok) {
    const err = (await resp.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || 'Nachrichten konnten nicht geladen werden.');
  }
  return (await resp.json()) as {
    articles: DeutschlandNewsArticle[];
    liveCount: number;
    fetchedAt: string;
  };
}

export async function requestAiNewsSummary(payload: {
  title: string;
  summary: string;
  sourceName: string;
  lang: DeutschlandLang;
}): Promise<{ summaryText: string; keyTakeaways: string[]; disclaimer: string }> {
  const resp = await fetch(resolveApiUrl('/api/deutschland/news-summary'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await resp.json().catch(() => ({}))) as {
    error?: string;
    summaryText?: string;
    keyTakeaways?: string[];
    disclaimer?: string;
  };
  if (!resp.ok) throw new Error(data.error || 'KI-Zusammenfassung fehlgeschlagen.');
  return {
    summaryText: data.summaryText || '',
    keyTakeaways: data.keyTakeaways || [],
    disclaimer: data.disclaimer || '',
  };
}

export async function requestGenerateApplicationDocument(payload: {
  docType: ApplicationDocumentType;
  profile: ApplicantProfileInput;
  lang: DeutschlandLang;
}): Promise<{ title: string; content: string; tipsDe: string[] }> {
  const resp = await fetch(resolveApiUrl('/api/deutschland/generate-document'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await resp.json().catch(() => ({}))) as {
    error?: string;
    title?: string;
    content?: string;
    tipsDe?: string[];
  };
  if (!resp.ok) throw new Error(data.error || 'Dokumentenerstellung fehlgeschlagen.');
  return {
    title: data.title || 'Bewerbungsdokument',
    content: data.content || '',
    tipsDe: data.tipsDe || [],
  };
}

export async function requestProofreadDocument(payload: {
  content: string;
  docType: string;
}): Promise<{
  improvedContent: string;
  summaryDe: string;
  corrections: { original: string; corrected: string; reasonDe: string }[];
}> {
  const resp = await fetch(resolveApiUrl('/api/deutschland/proofread-document'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await resp.json().catch(() => ({}))) as {
    error?: string;
    improvedContent?: string;
    summaryDe?: string;
    corrections?: { original: string; corrected: string; reasonDe: string }[];
  };
  if (!resp.ok) throw new Error(data.error || 'Sprachprüfung fehlgeschlagen.');
  return {
    improvedContent: data.improvedContent || payload.content,
    summaryDe: data.summaryDe || '',
    corrections: data.corrections || [],
  };
}

export async function requestDeutschlandAssistant(payload: {
  question: string;
  history: { role: 'user' | 'model'; text: string }[];
  userContext: { goal?: string; originCountry?: string; germanLevel?: string };
  lang: DeutschlandLang;
}): Promise<{
  answer: string;
  sources: { title: string; url: string }[];
  disclaimerDe: string;
}> {
  const resp = await fetch(resolveApiUrl('/api/deutschland/assistant'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await resp.json().catch(() => ({}))) as {
    error?: string;
    answer?: string;
    sources?: { title: string; url: string }[];
    disclaimerDe?: string;
  };
  if (!resp.ok) throw new Error(data.error || 'Anfrage an den Deutschland-Assistenten fehlgeschlagen.');
  return {
    answer: data.answer || '',
    sources: data.sources || [],
    disclaimerDe: data.disclaimerDe || '',
  };
}

/* ============================== REAL .DOCX & PRINT-TO-PDF EXPORTS ============================== */

export function downloadDocumentAsDocx(title: string, content: string): void {
  const bytes = buildDocxBytes(title, content);
  const blob = new Blob([bytes.buffer as ArrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
  const safeName = title
    .toLowerCase()
    .replace(/[^a-z0-9äöüß]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'bewerbungsdokument';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeName}.docx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/**
 * Exports a clean, A4-formatted PDF via an invisible iframe print dialog
 * (never uses window.open so it works reliably inside iframes).
 */
export function exportDocumentAsPdf(title: string, content: string): void {
  const escapeHtml = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const htmlParagraphs = content
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '<div style="height:10px"></div>';
      const isHeading =
        /^#{1,3}\s+/.test(trimmed) ||
        (/^[A-ZÄÖÜ0-9\s\-–/:&]{4,60}$/.test(trimmed) && trimmed.length > 3);
      const clean = escapeHtml(line.replace(/^#{1,3}\s+/, ''));
      if (isHeading) {
        return `<h2 style="font-size:13pt;color:#111E36;margin:16px 0 6px;border-bottom:1px solid #d4d8e1;padding-bottom:4px;">${clean}</h2>`;
      }
      return `<p style="margin:0 0 6px;line-height:1.55;font-size:10.5pt;color:#1f2937;">${clean}</p>`;
    })
    .join('');

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const docObj = iframe.contentWindow?.document;
  if (!docObj) {
    document.body.removeChild(iframe);
    return;
  }

  docObj.open();
  docObj.write(`<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { size: A4; margin: 20mm 18mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #111827; margin: 0; }
    .header { border-bottom: 2px solid #111E36; padding-bottom: 10px; margin-bottom: 18px; }
    .header h1 { font-size: 16pt; margin: 0 0 4px; color: #111E36; }
    .header .meta { font-size: 8.5pt; color: #64748b; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${escapeHtml(title)}</h1>
    <div class="meta">Erstellt mit GoGermany – Deutschland-Zentrum (Prof. Khalid)</div>
  </div>
  ${htmlParagraphs}
</body>
</html>`);
  docObj.close();

  setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1500);
    }
  }, 250);
}
