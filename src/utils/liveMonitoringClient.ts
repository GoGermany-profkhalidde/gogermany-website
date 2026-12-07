import { onAuthStateChanged } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  writeBatch,
  type DocumentData,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { PublicVisitorSummary } from '../types/account';
import type {
  LiveMonitoringSnapshot,
  MonitoringArea,
  MonitoringEventKind,
  MonitoringSettings,
  TrackMonitoringPayload,
} from '../types/liveMonitoring';
import { getOrCreateVisitorId } from './apiClient';
import { isDozentEmail } from './firebaseAuthHelpers';
import {
  isFirestoreQuotaCircuitOpen,
  isFirestoreQuotaError,
  markFirestoreQuotaExhausted,
} from './firestoreQuotaGuard';
import {
  buildLiveMonitoringSnapshotFromVisits,
  buildSanitizedSiteVisitDoc,
  clampMonitoringSettings,
  DEFAULT_MONITORING_SETTINGS,
  toUtcDayKey,
  type PersistentVisitorStats,
  type SiteVisitRecord,
} from './liveMonitoringAggregator';

const SESSION_ID_KEY = 'gogermany-live-session-id-v1';
const SESSION_COUNTED_KEY = 'gogermany-fs-session-counted-v1';
const UNIQUE_VISITOR_COUNTED_KEY = 'gogermany-fs-unique-counted-v1';
const VISITOR_SUMMARY_CACHE_KEY = 'gogermany_visitor_summary_cache_v1';
const VISITOR_SUMMARY_FETCHED_SESSION_KEY = 'gogermany_visitor_summary_fetched_v1';
export const ANALYTICS_CONSENT_STORAGE_KEY = 'gogermany-analytics-consent-v1';

const SITE_VISITS_COLLECTION = 'site_visits';
const SITE_SETTINGS_COLLECTION = 'site_settings';
const VISITOR_STATS_DOC_ID = 'visitor_stats';
const LIVE_SETTINGS_DOC_ID = 'live_monitoring';
const MAX_REALTIME_VISITS_QUERY = 600;

export type AnalyticsConsentState = 'accepted' | 'declined' | 'unset';

// In-memory client dedupe & throttle state to keep Firestore writes lean
let lastTrackedEventKey = '';
let lastTrackedEventAtMs = 0;
let lastHeartbeatAtMs = 0;
let sessionCountPromise: Promise<PublicVisitorSummary | null> | null = null;

export function getAnalyticsConsent(): AnalyticsConsentState {
  if (typeof window === 'undefined') return 'unset';
  try {
    const raw = localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY);
    if (raw === 'accepted' || raw === 'declined') return raw;
  } catch {
    // Ignore storage read errors
  }
  return 'unset';
}

export function setAnalyticsConsent(next: 'accepted' | 'declined'): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, next);
  } catch {
    // Ignore storage write errors
  }
  window.dispatchEvent(
    new CustomEvent('gogermany:analytics-consent-changed', { detail: next })
  );
}

export function isAnalyticsOptedOut(): boolean {
  return getAnalyticsConsent() === 'declined';
}

export function getOrCreateLiveSessionId(): string {
  if (typeof window === 'undefined') return 'ses_server_fallback';
  try {
    const existing = sessionStorage.getItem(SESSION_ID_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const generated = `ses_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(SESSION_ID_KEY, generated);
    return generated;
  } catch {
    return `ses_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

export interface ActivityBroadcastDetail {
  kind?: MonitoringEventKind;
  page: string;
  area?: MonitoringArea;
  activity: string;
  level?: string;
  provider?: 'goethe' | 'telc' | 'oesd';
  courseTopic?: string;
  deutschlandSection?: string;
}

/**
 * Lightweight browser event helper so nested screens (Learning Center, Exam Center,
 * Deutschland-Zentrum, Auth Modal) can report fine-grained visitor activities
 * without coupling to backend logic or prop-drilling.
 */
export function emitLiveActivity(detail: ActivityBroadcastDetail): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<ActivityBroadcastDetail>('gogermany:activity', { detail }));
}

function getClientLocaleMeta(): { timezone?: string; language?: string; userAgent?: string } {
  if (typeof window === 'undefined') return {};
  let timezone: string | undefined;
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    timezone = undefined;
  }
  return {
    timezone,
    language: navigator.language || undefined,
    userAgent: navigator.userAgent || undefined,
  };
}

function getCurrentAuthMeta(): { uid: string; displayName?: string | null; isAdmin: boolean } | null {
  const user = auth.currentUser;
  if (!user || !user.uid) return null;
  const isAdmin = Boolean(user.emailVerified && isDozentEmail(user.email));
  return {
    uid: user.uid,
    displayName: user.displayName,
    isAdmin,
  };
}

function parsePersistentVisitorStatsDoc(
  data: DocumentData | undefined,
  nowMs = Date.now()
): PersistentVisitorStats | null {
  if (!data || typeof data !== 'object') return null;
  const todayKey =
    typeof data.todayKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.todayKey)
      ? data.todayKey
      : toUtcDayKey(nowMs);
  return {
    totalVisits: Math.max(0, Math.trunc(Number(data.totalVisits) || 0)),
    todayVisits: Math.max(0, Math.trunc(Number(data.todayVisits) || 0)),
    uniqueVisitors: Math.max(0, Math.trunc(Number(data.uniqueVisitors) || 0)),
    todayKey,
  };
}

function toPublicVisitorSummary(
  stats: PersistentVisitorStats | null,
  nowMs = Date.now()
): PublicVisitorSummary {
  if (!stats) {
    return { totalVisits: 0, uniqueVisitors: 0, todayVisits: 0 };
  }
  const currentDayKey = toUtcDayKey(nowMs);
  return {
    totalVisits: stats.totalVisits,
    uniqueVisitors: stats.uniqueVisitors,
    todayVisits: stats.todayKey === currentDayKey ? stats.todayVisits : 0,
  };
}

function parseSiteVisitDoc(docId: string, data: DocumentData): SiteVisitRecord | null {
  if (!data || typeof data !== 'object') return null;
  const createdAtMs =
    typeof data.createdAt?.toMillis === 'function'
      ? data.createdAt.toMillis()
      : typeof data.createdAt === 'number' && Number.isFinite(data.createdAt)
        ? data.createdAt
        : Date.now();

  if (typeof data.visitorId !== 'string' || typeof data.sessionId !== 'string') {
    return null;
  }

  return {
    id: typeof data.id === 'string' ? data.id : docId,
    visitorId: data.visitorId,
    sessionId: data.sessionId,
    kind: data.kind ?? 'pageview',
    page: typeof data.page === 'string' ? data.page : 'Startseite',
    area: data.area ?? 'Startseite',
    activity: typeof data.activity === 'string' ? data.activity : 'Besucht GoGermany',
    deviceType: data.deviceType ?? 'Computer',
    browser: typeof data.browser === 'string' ? data.browser : 'Unbekannt',
    country: typeof data.country === 'string' ? data.country : 'Nicht ermittelt',
    city: typeof data.city === 'string' ? data.city : '—',
    countryCode: typeof data.countryCode === 'string' ? data.countryCode : 'XX',
    isRegistered: Boolean(data.isRegistered),
    userRole: data.userRole === 'admin' || data.userRole === 'student' ? data.userRole : 'guest',
    displayLabel: typeof data.displayLabel === 'string' ? data.displayLabel : 'Gast',
    ...(typeof data.uid === 'string' && data.uid ? { uid: data.uid } : {}),
    ...(typeof data.level === 'string' ? { level: data.level } : {}),
    ...(data.provider === 'goethe' || data.provider === 'telc' || data.provider === 'oesd'
      ? { provider: data.provider }
      : {}),
    ...(typeof data.courseTopic === 'string' ? { courseTopic: data.courseTopic } : {}),
    ...(typeof data.deutschlandSection === 'string'
      ? { deutschlandSection: data.deutschlandSection }
      : {}),
    createdAtMs,
  };
}

function parseMonitoringSettingsDoc(data: DocumentData | undefined): MonitoringSettings {
  if (!data || typeof data !== 'object') {
    return { ...DEFAULT_MONITORING_SETTINGS };
  }
  return clampMonitoringSettings(
    {
      onlineThresholdSeconds:
        typeof data.onlineThresholdSeconds === 'number' ? data.onlineThresholdSeconds : undefined,
      inactiveThresholdSeconds:
        typeof data.inactiveThresholdSeconds === 'number'
          ? data.inactiveThresholdSeconds
          : undefined,
      sessionExpireSeconds:
        typeof data.sessionExpireSeconds === 'number' ? data.sessionExpireSeconds : undefined,
    },
    DEFAULT_MONITORING_SETTINGS
  );
}

function loadCachedVisitorSummary(): PublicVisitorSummary | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(VISITOR_SUMMARY_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PublicVisitorSummary>;
    return {
      totalVisits: Math.max(0, Math.trunc(Number(parsed.totalVisits) || 0)),
      uniqueVisitors: Math.max(0, Math.trunc(Number(parsed.uniqueVisitors) || 0)),
      todayVisits: Math.max(0, Math.trunc(Number(parsed.todayVisits) || 0)),
    };
  } catch {
    return null;
  }
}

function saveCachedVisitorSummary(summary: PublicVisitorSummary): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VISITOR_SUMMARY_CACHE_KEY, JSON.stringify(summary));
  } catch {
    // ignore
  }
}

/**
 * Atomically increments `/site_settings/visitor_stats` once per browser session
 * (and `uniqueVisitors` once per browser) when Firestore quota is available.
 */
async function ensureSessionCountedInVisitorStats(): Promise<PublicVisitorSummary | null> {
  if (typeof window === 'undefined') return null;
  if (isFirestoreQuotaCircuitOpen()) {
    return loadCachedVisitorSummary();
  }

  const alreadyCountedThisSession = (() => {
    try {
      return sessionStorage.getItem(SESSION_COUNTED_KEY) === '1';
    } catch {
      return false;
    }
  })();

  if (alreadyCountedThisSession) {
    return loadCachedVisitorSummary();
  }

  if (sessionCountPromise) {
    return sessionCountPromise;
  }

  const isNewUniqueVisitor = (() => {
    try {
      return localStorage.getItem(UNIQUE_VISITOR_COUNTED_KEY) !== '1';
    } catch {
      return false;
    }
  })();

  const statsRef = doc(db, SITE_SETTINGS_COLLECTION, VISITOR_STATS_DOC_ID);
  const clientTodayKey = toUtcDayKey(Date.now());

  sessionCountPromise = runTransaction(db, async (tx) => {
    const snap = await tx.get(statsRef);
    if (!snap.exists()) {
      tx.set(statsRef, {
        totalVisits: 1,
        todayVisits: 1,
        uniqueVisitors: 1,
        todayKey: clientTodayKey,
        updatedAt: serverTimestamp(),
      });
      return {
        totalVisits: 1,
        todayVisits: 1,
        uniqueVisitors: 1,
      };
    }

    const prev = parsePersistentVisitorStatsDoc(snap.data()) ?? {
      totalVisits: 0,
      todayVisits: 0,
      uniqueVisitors: 0,
      todayKey: clientTodayKey,
    };
    const effectiveKey = clientTodayKey > prev.todayKey ? clientTodayKey : prev.todayKey;
    const nextTotal = prev.totalVisits + 1;
    const nextToday = effectiveKey > prev.todayKey ? 1 : prev.todayVisits + 1;
    const nextUnique = isNewUniqueVisitor ? prev.uniqueVisitors + 1 : prev.uniqueVisitors;

    tx.update(statsRef, {
      totalVisits: nextTotal,
      todayVisits: nextToday,
      uniqueVisitors: nextUnique,
      todayKey: effectiveKey,
      updatedAt: serverTimestamp(),
    });

    return {
      totalVisits: nextTotal,
      todayVisits: nextToday,
      uniqueVisitors: nextUnique,
    };
  })
    .then((summary) => {
      try {
        sessionStorage.setItem(SESSION_COUNTED_KEY, '1');
        sessionStorage.setItem(VISITOR_SUMMARY_FETCHED_SESSION_KEY, '1');
        if (isNewUniqueVisitor) {
          localStorage.setItem(UNIQUE_VISITOR_COUNTED_KEY, '1');
        }
      } catch {
        // Ignore storage write errors
      }
      saveCachedVisitorSummary(summary);
      return summary;
    })
    .catch((err) => {
      if (isFirestoreQuotaError(err)) {
        markFirestoreQuotaExhausted();
      }
      return loadCachedVisitorSummary();
    })
    .finally(() => {
      sessionCountPromise = null;
    });

  return sessionCountPromise;
}

export async function fetchPublicVisitorSummaryFromFirestore(): Promise<PublicVisitorSummary> {
  const cached = loadCachedVisitorSummary() ?? { totalVisits: 0, uniqueVisitors: 0, todayVisits: 0 };
  if (isFirestoreQuotaCircuitOpen()) {
    return cached;
  }
  try {
    const statsRef = doc(db, SITE_SETTINGS_COLLECTION, VISITOR_STATS_DOC_ID);
    const snap = await getDoc(statsRef);
    try {
      sessionStorage.setItem(VISITOR_SUMMARY_FETCHED_SESSION_KEY, '1');
    } catch {
      // ignore
    }
    if (!snap.exists()) {
      return cached;
    }
    const summary = toPublicVisitorSummary(parsePersistentVisitorStatsDoc(snap.data()));
    saveCachedVisitorSummary(summary);
    return summary;
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
    }
    return cached;
  }
}

/**
 * Loads `/site_settings/visitor_stats` at most once per session and serves cached values
 * immediately (no continuous Firestore onSnapshot listener to avoid quota burn).
 */
export function subscribePublicVisitorSummary(
  onUpdate: (summary: PublicVisitorSummary) => void
): () => void {
  let active = true;
  const cached = loadCachedVisitorSummary();
  if (cached) {
    onUpdate(cached);
  }

  const alreadyFetched = (() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(VISITOR_SUMMARY_FETCHED_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  })();

  if (isFirestoreQuotaCircuitOpen() || alreadyFetched) {
    return () => {
      active = false;
    };
  }

  void fetchPublicVisitorSummaryFromFirestore().then((summary) => {
    if (active) {
      onUpdate(summary);
    }
  });

  return () => {
    active = false;
  };
}

export async function trackLiveMonitoringEvent(
  payload: Omit<TrackMonitoringPayload, 'visitorId' | 'sessionId' | 'timezone' | 'language'>
): Promise<PublicVisitorSummary | null> {
  if (isAnalyticsOptedOut() || isFirestoreQuotaCircuitOpen()) {
    return loadCachedVisitorSummary();
  }

  const visitorId = getOrCreateVisitorId();
  const sessionId = getOrCreateLiveSessionId();
  const { timezone, language, userAgent } = getClientLocaleMeta();
  const authUser = getCurrentAuthMeta();

  const dedupeKey = `${payload.kind ?? 'pageview'}|${payload.page}|${payload.activity ?? ''}|${authUser?.uid ?? 'guest'}`;
  const nowMs = Date.now();
  const isRapidDuplicate = dedupeKey === lastTrackedEventKey && nowMs - lastTrackedEventAtMs < 12_000;

  const docData = buildSanitizedSiteVisitDoc({
    visitorId,
    sessionId,
    kind: payload.kind ?? 'pageview',
    page: payload.page,
    area: payload.area,
    activity: payload.activity,
    level: payload.level,
    provider: payload.provider,
    courseTopic: payload.courseTopic,
    deutschlandSection: payload.deutschlandSection,
    userAgent,
    timezone,
    language,
    authUser,
  });

  if (!isRapidDuplicate) {
    lastTrackedEventKey = dedupeKey;
    lastTrackedEventAtMs = nowMs;
    try {
      const eventRef = doc(db, SITE_VISITS_COLLECTION, docData.id);
      await setDoc(eventRef, {
        ...docData,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      if (isFirestoreQuotaError(err)) {
        markFirestoreQuotaExhausted();
        return loadCachedVisitorSummary();
      }
    }
  }

  return ensureSessionCountedInVisitorStats();
}

export async function sendLiveHeartbeat(
  current: Pick<TrackMonitoringPayload, 'page' | 'area' | 'activity' | 'level' | 'provider'>
): Promise<void> {
  if (isAnalyticsOptedOut() || isFirestoreQuotaCircuitOpen()) return;

  const nowMs = Date.now();
  if (nowMs - lastHeartbeatAtMs < 45_000) {
    return;
  }
  lastHeartbeatAtMs = nowMs;

  const visitorId = getOrCreateVisitorId();
  const sessionId = getOrCreateLiveSessionId();
  const { timezone, language, userAgent } = getClientLocaleMeta();
  const authUser = getCurrentAuthMeta();

  const docData = buildSanitizedSiteVisitDoc({
    visitorId,
    sessionId,
    kind: 'heartbeat',
    page: current.page,
    area: current.area,
    activity: current.activity,
    level: current.level,
    provider: current.provider,
    userAgent,
    timezone,
    language,
    authUser,
  });

  try {
    const eventRef = doc(db, SITE_VISITS_COLLECTION, docData.id);
    await setDoc(eventRef, {
      ...docData,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
    }
  }
}

export function sendLiveLeaveBeacon(page: string): void {
  if (isAnalyticsOptedOut() || isFirestoreQuotaCircuitOpen() || typeof window === 'undefined') return;
  const visitorId = getOrCreateVisitorId();
  const sessionId = getOrCreateLiveSessionId();
  const { timezone, language, userAgent } = getClientLocaleMeta();
  const authUser = getCurrentAuthMeta();

  const docData = buildSanitizedSiteVisitDoc({
    visitorId,
    sessionId,
    kind: 'leave',
    page,
    activity: 'Verlässt die Seite',
    userAgent,
    timezone,
    language,
    authUser,
  });

  const eventRef = doc(db, SITE_VISITS_COLLECTION, docData.id);
  void setDoc(eventRef, {
    ...docData,
    createdAt: serverTimestamp(),
  }).catch((err) => {
    if (isFirestoreQuotaError(err)) {
      markFirestoreQuotaExhausted();
    }
  });
}

/* ============================================================================
 * ADMIN-ONLY LIVE MONITORING (100% CLOUD FIRESTORE REAL-TIME onSnapshot)
 * ============================================================================ */

function assertAdminAuthenticated(): void {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Admin-Sitzung nicht gefunden. Bitte erneut als Prof. Khalid anmelden.');
  }
  if (!user.emailVerified || !isDozentEmail(user.email)) {
    throw new Error('Zugriff verweigert: Nur für Prof. Khalid (Admin) freigegeben.');
  }
}

function mapMonitoringFirestoreError(err: unknown, op: OperationType, path: string): Error {
  try {
    handleFirestoreError(err, op, path);
  } catch {
    // Structured FirestoreErrorInfo has been logged; return clean user-facing German error below
  }
  const code = (err as { code?: string })?.code ?? '';
  if (code === 'permission-denied') {
    return new Error(
      'Zugriff auf Live-Monitoring-Daten in Firestore verweigert. Bitte mit dem Administrator-Konto (prof.khalid.de@gmail.com) anmelden.'
    );
  }
  if (code === 'unavailable' || code === 'failed-precondition') {
    return new Error(
      'Cloud Firestore ist momentan nicht erreichbar. Bitte prüfe deine Internetverbindung und klicke auf „Aktualisieren“.'
    );
  }
  return new Error(
    err instanceof Error && err.message
      ? err.message
      : 'Live-Monitoring-Daten konnten nicht aus Firestore geladen werden.'
  );
}

export async function fetchLiveMonitoringSnapshot(
  _legacyToken?: string | null
): Promise<LiveMonitoringSnapshot> {
  assertAdminAuthenticated();

  try {
    const visitsQuery = query(
      collection(db, SITE_VISITS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(MAX_REALTIME_VISITS_QUERY)
    );
    const [visitsSnap, settingsSnap, statsSnap] = await Promise.all([
      getDocs(visitsQuery),
      getDoc(doc(db, SITE_SETTINGS_COLLECTION, LIVE_SETTINGS_DOC_ID)),
      getDoc(doc(db, SITE_SETTINGS_COLLECTION, VISITOR_STATS_DOC_ID)),
    ]);

    const visits: SiteVisitRecord[] = [];
    visitsSnap.forEach((docSnap) => {
      const parsed = parseSiteVisitDoc(docSnap.id, docSnap.data());
      if (parsed) visits.push(parsed);
    });

    const settings = settingsSnap.exists()
      ? parseMonitoringSettingsDoc(settingsSnap.data())
      : { ...DEFAULT_MONITORING_SETTINGS };
    const persistentStats = statsSnap.exists()
      ? parsePersistentVisitorStatsDoc(statsSnap.data())
      : null;

    return buildLiveMonitoringSnapshotFromVisits(visits, settings, Date.now(), persistentStats);
  } catch (err) {
    throw mapMonitoringFirestoreError(err, OperationType.LIST, SITE_VISITS_COLLECTION);
  }
}

export async function updateLiveMonitoringSettings(
  settings: Partial<MonitoringSettings>,
  _legacyToken?: string | null
): Promise<MonitoringSettings> {
  assertAdminAuthenticated();
  const path = `${SITE_SETTINGS_COLLECTION}/${LIVE_SETTINGS_DOC_ID}`;

  try {
    const settingsRef = doc(db, SITE_SETTINGS_COLLECTION, LIVE_SETTINGS_DOC_ID);
    const existingSnap = await getDoc(settingsRef);
    const current = existingSnap.exists()
      ? parseMonitoringSettingsDoc(existingSnap.data())
      : { ...DEFAULT_MONITORING_SETTINGS };
    const next = clampMonitoringSettings(settings, current);

    await setDoc(settingsRef, {
      onlineThresholdSeconds: next.onlineThresholdSeconds,
      inactiveThresholdSeconds: next.inactiveThresholdSeconds,
      sessionExpireSeconds: next.sessionExpireSeconds,
      updatedAt: serverTimestamp(),
    });
    return next;
  } catch (err) {
    throw mapMonitoringFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function clearLiveMonitoringLogs(
  _legacyToken?: string | null
): Promise<LiveMonitoringSnapshot> {
  assertAdminAuthenticated();

  try {
    // Delete documents in Firestore batches (chunks of 400 to stay well under 500-op limit)
    let hasMore = true;
    let safetyPasses = 0;
    while (hasMore && safetyPasses < 10) {
      safetyPasses += 1;
      const snap = await getDocs(
        query(collection(db, SITE_VISITS_COLLECTION), limit(400))
      );
      if (snap.empty) {
        hasMore = false;
        break;
      }
      const batch = writeBatch(db);
      snap.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
      if (snap.size < 400) {
        hasMore = false;
      }
    }

    return await fetchLiveMonitoringSnapshot();
  } catch (err) {
    throw mapMonitoringFirestoreError(err, OperationType.DELETE, SITE_VISITS_COLLECTION);
  }
}

export type StreamConnectionState = 'connecting' | 'connected' | 'reconnecting' | 'error';

/**
 * Real-time Cloud Firestore subscription (`onSnapshot`) for `site_visits`,
 * `site_settings/live_monitoring`, and `site_settings/visitor_stats`.
 * Works reliably on all hosts (including GitHub Pages) with zero Express dependencies.
 */
export function subscribeLiveMonitoringStream(options: {
  legacyToken?: string | null;
  onSnapshot: (snapshot: LiveMonitoringSnapshot) => void;
  onStatusChange?: (status: StreamConnectionState) => void;
  onError?: (message: string) => void;
}): () => void {
  let closed = false;
  let unsubVisits: (() => void) | null = null;
  let unsubSettings: (() => void) | null = null;
  let unsubStats: (() => void) | null = null;
  let tickTimer: ReturnType<typeof setInterval> | null = null;

  let latestVisits: SiteVisitRecord[] = [];
  let latestSettings: MonitoringSettings = { ...DEFAULT_MONITORING_SETTINGS };
  let latestPersistentStats: PersistentVisitorStats | null = null;
  let visitsLoaded = false;

  const emitComputedSnapshot = () => {
    if (closed || !visitsLoaded) return;
    const snap = buildLiveMonitoringSnapshotFromVisits(
      latestVisits,
      latestSettings,
      Date.now(),
      latestPersistentStats
    );
    options.onSnapshot(snap);
  };

  const cleanupListeners = () => {
    if (unsubVisits) {
      unsubVisits();
      unsubVisits = null;
    }
    if (unsubSettings) {
      unsubSettings();
      unsubSettings = null;
    }
    if (unsubStats) {
      unsubStats();
      unsubStats = null;
    }
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  };

  const attachFirestoreListeners = () => {
    cleanupListeners();
    if (closed) return;

    const user = auth.currentUser;
    if (!user) {
      options.onStatusChange?.('connecting');
      return;
    }
    if (!user.emailVerified || !isDozentEmail(user.email)) {
      options.onStatusChange?.('error');
      options.onError?.('Zugriff verweigert: Nur für Prof. Khalid (Admin) freigegeben.');
      return;
    }

    options.onStatusChange?.('connecting');

    const visitsQuery = query(
      collection(db, SITE_VISITS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(MAX_REALTIME_VISITS_QUERY)
    );

    unsubVisits = onSnapshot(
      visitsQuery,
      (querySnap) => {
        if (closed) return;
        const nextVisits: SiteVisitRecord[] = [];
        querySnap.forEach((docSnap) => {
          const parsed = parseSiteVisitDoc(docSnap.id, docSnap.data());
          if (parsed) nextVisits.push(parsed);
        });
        latestVisits = nextVisits;
        visitsLoaded = true;
        options.onStatusChange?.('connected');
        emitComputedSnapshot();
      },
      (err) => {
        if (closed) return;
        const mapped = mapMonitoringFirestoreError(err, OperationType.LIST, SITE_VISITS_COLLECTION);
        options.onStatusChange?.('error');
        options.onError?.(mapped.message);
      }
    );

    unsubSettings = onSnapshot(
      doc(db, SITE_SETTINGS_COLLECTION, LIVE_SETTINGS_DOC_ID),
      (docSnap) => {
        if (closed) return;
        latestSettings = docSnap.exists()
          ? parseMonitoringSettingsDoc(docSnap.data())
          : { ...DEFAULT_MONITORING_SETTINGS };
        emitComputedSnapshot();
      },
      (err) => {
        console.warn('[LiveMonitoring] Settings snapshot warning:', err);
      }
    );

    unsubStats = onSnapshot(
      doc(db, SITE_SETTINGS_COLLECTION, VISITOR_STATS_DOC_ID),
      (docSnap) => {
        if (closed) return;
        latestPersistentStats = docSnap.exists()
          ? parsePersistentVisitorStatsDoc(docSnap.data())
          : null;
        emitComputedSnapshot();
      },
      (err) => {
        console.warn('[LiveMonitoring] Stats snapshot warning:', err);
      }
    );

    // Local timer recalculates online/inactive thresholds smoothly every 15s without extra Firestore reads
    tickTimer = setInterval(() => {
      emitComputedSnapshot();
    }, 15_000);
  };

  const unsubAuth = onAuthStateChanged(auth, (firebaseUser) => {
    if (closed) return;
    if (firebaseUser) {
      attachFirestoreListeners();
    } else {
      cleanupListeners();
      options.onStatusChange?.('error');
      options.onError?.('Admin-Sitzung nicht gefunden. Bitte erneut als Prof. Khalid anmelden.');
    }
  });

  if (auth.currentUser) {
    attachFirestoreListeners();
  }

  return () => {
    closed = true;
    unsubAuth();
    cleanupListeners();
  };
}
