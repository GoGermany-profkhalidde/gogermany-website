import type { PublicVisitorSummary } from '../types/account';
import type {
  LiveMonitoringSnapshot,
  MonitoringArea,
  MonitoringEventKind,
  MonitoringSettings,
  TrackMonitoringPayload,
} from '../types/liveMonitoring';
import { getOrCreateVisitorId, resolveApiUrl } from './apiClient';
import { getFreshFirebaseIdToken } from './firebaseTokenHelper';

const SESSION_ID_KEY = 'gogermany-live-session-id-v1';
export const ANALYTICS_CONSENT_STORAGE_KEY = 'gogermany-analytics-consent-v1';

export type AnalyticsConsentState = 'accepted' | 'declined' | 'unset';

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

function getClientLocaleMeta(): { timezone?: string; language?: string } {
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
  };
}

async function resolveOptionalBearerToken(
  overrideToken?: string | null,
  forceRefresh = false
): Promise<string | null> {
  if (overrideToken && overrideToken.trim()) {
    return overrideToken.trim();
  }
  return getFreshFirebaseIdToken(forceRefresh);
}

export async function trackLiveMonitoringEvent(
  payload: Omit<TrackMonitoringPayload, 'visitorId' | 'sessionId' | 'timezone' | 'language'>
): Promise<PublicVisitorSummary | null> {
  if (isAnalyticsOptedOut()) return null;

  const visitorId = getOrCreateVisitorId();
  const sessionId = getOrCreateLiveSessionId();
  const { timezone, language } = getClientLocaleMeta();
  const token = await resolveOptionalBearerToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(resolveApiUrl('/api/monitoring/event'), {
      method: 'POST',
      credentials: 'include',
      headers,
      body: JSON.stringify({
        visitorId,
        sessionId,
        ...payload,
        timezone,
        language,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as PublicVisitorSummary & {
      visitorId?: string;
      sessionId?: string;
    };
    return {
      totalVisits: data.totalVisits,
      uniqueVisitors: data.uniqueVisitors,
      todayVisits: data.todayVisits,
    };
  } catch {
    return null;
  }
}

export async function sendLiveHeartbeat(
  current: Pick<TrackMonitoringPayload, 'page' | 'area' | 'activity' | 'level' | 'provider'>
): Promise<void> {
  if (isAnalyticsOptedOut()) return;

  const visitorId = getOrCreateVisitorId();
  const sessionId = getOrCreateLiveSessionId();
  const { timezone, language } = getClientLocaleMeta();
  const token = await resolveOptionalBearerToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    await fetch(resolveApiUrl('/api/monitoring/heartbeat'), {
      method: 'POST',
      credentials: 'include',
      headers,
      body: JSON.stringify({
        visitorId,
        sessionId,
        kind: 'heartbeat',
        ...current,
        timezone,
        language,
      }),
    });
  } catch {
    // Heartbeat failures are non-fatal
  }
}

export function sendLiveLeaveBeacon(page: string): void {
  if (isAnalyticsOptedOut() || typeof window === 'undefined') return;
  const body = JSON.stringify({
    visitorId: getOrCreateVisitorId(),
    sessionId: getOrCreateLiveSessionId(),
    kind: 'leave',
    page,
  });

  const url = resolveApiUrl('/api/monitoring/leave');
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon(url, blob);
      return;
    }
    void fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    });
  } catch {
    // Non-fatal on tab close
  }
}

/* ============================================================================
 * ADMIN-ONLY LIVE MONITORING API & REAL-TIME SSE STREAM
 * ============================================================================ */

async function getAdminAuthHeaders(
  legacyToken?: string | null,
  forceRefresh = false
): Promise<Record<string, string>> {
  const token = await resolveOptionalBearerToken(legacyToken, forceRefresh);
  if (!token) {
    throw new Error('Admin-Sitzung nicht gefunden. Bitte erneut als Prof. Khalid anmelden.');
  }
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

async function adminMonitoringFetch(
  apiPath: string,
  init: RequestInit,
  legacyToken?: string | null
): Promise<Response> {
  const url = resolveApiUrl(apiPath);
  const headers = await getAdminAuthHeaders(legacyToken, false);
  let res = await fetch(url, {
    credentials: 'include',
    cache: 'no-store',
    ...init,
    headers: {
      ...headers,
      ...(init.headers as Record<string, string> | undefined),
    },
  });

  // If Firebase token just expired, force-refresh once and retry seamlessly
  if (res.status === 401 && !legacyToken) {
    const refreshedHeaders = await getAdminAuthHeaders(null, true);
    res = await fetch(url, {
      credentials: 'include',
      cache: 'no-store',
      ...init,
      headers: {
        ...refreshedHeaders,
        ...(init.headers as Record<string, string> | undefined),
      },
    });
  }

  return res;
}

export async function fetchLiveMonitoringSnapshot(
  legacyToken?: string | null
): Promise<LiveMonitoringSnapshot> {
  const res = await adminMonitoringFetch(
    '/api/admin/live-monitoring',
    { method: 'GET' },
    legacyToken
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data.error === 'string'
        ? data.error
        : `Live-Monitoring-Daten konnten nicht geladen werden (HTTP ${res.status}).`
    );
  }
  return data as LiveMonitoringSnapshot;
}

export async function updateLiveMonitoringSettings(
  settings: Partial<MonitoringSettings>,
  legacyToken?: string | null
): Promise<MonitoringSettings> {
  const res = await adminMonitoringFetch(
    '/api/admin/live-monitoring/settings',
    {
      method: 'PATCH',
      body: JSON.stringify(settings),
    },
    legacyToken
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data.error === 'string'
        ? data.error
        : `Monitoring-Einstellungen konnten nicht gespeichert werden (HTTP ${res.status}).`
    );
  }
  return (data.settings ?? data) as MonitoringSettings;
}

export async function clearLiveMonitoringLogs(
  legacyToken?: string | null
): Promise<LiveMonitoringSnapshot> {
  const res = await adminMonitoringFetch(
    '/api/admin/live-monitoring/logs',
    { method: 'DELETE' },
    legacyToken
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data.error === 'string'
        ? data.error
        : `Aktivitätsprotokoll konnte nicht geleert werden (HTTP ${res.status}).`
    );
  }
  return data as LiveMonitoringSnapshot;
}

export type StreamConnectionState = 'connecting' | 'connected' | 'reconnecting' | 'error';

/**
 * Authenticated Server-Sent Events (SSE) subscription using streaming fetch so the
 * Bearer token is sent safely in headers (never exposed in query strings).
 */
export function subscribeLiveMonitoringStream(options: {
  legacyToken?: string | null;
  onSnapshot: (snapshot: LiveMonitoringSnapshot) => void;
  onStatusChange?: (status: StreamConnectionState) => void;
  onError?: (message: string) => void;
}): () => void {
  let closed = false;
  let controller: AbortController | null = null;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  let reconnectAttempts = 0;

  const connect = async (forceRefreshToken = false) => {
    if (closed) return;
    options.onStatusChange?.(reconnectAttempts === 0 ? 'connecting' : 'reconnecting');

    try {
      const token = await resolveOptionalBearerToken(options.legacyToken, forceRefreshToken);
      if (!token) {
        options.onStatusChange?.('error');
        options.onError?.('Kein gültiges Admin-Token für den Echtzeit-Stream gefunden.');
        return;
      }

      controller = new AbortController();
      const res = await fetch(resolveApiUrl('/api/admin/live-monitoring/stream'), {
        method: 'GET',
        credentials: 'include',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'text/event-stream',
        },
        signal: controller.signal,
        cache: 'no-store',
      });

      if (res.status === 401 && !forceRefreshToken && !options.legacyToken) {
        void connect(true);
        return;
      }

      if (res.status === 401 || res.status === 403) {
        options.onStatusChange?.('error');
        const errBody = await res.json().catch(() => ({}));
        options.onError?.(
          typeof errBody.error === 'string'
            ? errBody.error
            : 'Zugriff verweigert: Nur für Prof. Khalid (Admin) freigegeben.'
        );
        return;
      }

      if (!res.ok || !res.body) {
        throw new Error(`HTTP ${res.status}`);
      }

      reconnectAttempts = 0;
      options.onStatusChange?.('connected');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (!closed) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let sepIndex = buffer.indexOf('\n\n');
        while (sepIndex !== -1) {
          const rawEvent = buffer.slice(0, sepIndex);
          buffer = buffer.slice(sepIndex + 2);

          const dataLines = rawEvent
            .split('\n')
            .filter((line) => line.startsWith('data:'))
            .map((line) => line.slice(5).trim());

          if (dataLines.length > 0) {
            try {
              const parsed = JSON.parse(dataLines.join('\n')) as LiveMonitoringSnapshot;
              if (parsed && parsed.summary && Array.isArray(parsed.activeSessions)) {
                options.onSnapshot(parsed);
              }
            } catch {
              // Ignore malformed keepalive chunk
            }
          }

          sepIndex = buffer.indexOf('\n\n');
        }
      }
    } catch (err) {
      if (closed || (err instanceof DOMException && err.name === 'AbortError')) {
        return;
      }
    }

    if (!closed) {
      reconnectAttempts += 1;
      options.onStatusChange?.('reconnecting');
      const delayMs = Math.min(15_000, 1500 * Math.pow(1.5, Math.min(reconnectAttempts, 6)));
      reconnectTimer = setTimeout(() => {
        void connect(false);
      }, delayMs);
    }
  };

  void connect(false);

  return () => {
    closed = true;
    if (reconnectTimer) clearTimeout(reconnectTimer);
    if (controller) controller.abort();
  };
}
