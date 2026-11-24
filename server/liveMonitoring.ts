import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { PublicVisitorSummary } from '../src/types/account.ts';
import type {
  LiveActivityLogEntry,
  LiveMonitoringSnapshot,
  LiveVisitorSession,
  MonitoringArea,
  MonitoringEventKind,
  MonitoringMetricBucket,
  MonitoringSettings,
  VisitorDeviceType,
} from '../src/types/liveMonitoring.ts';

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{6,64}$/;
const VALID_AREAS = new Set<MonitoringArea>([
  'Startseite',
  'Deutsch-Lernzentrum',
  'Prüfungszentrum',
  'Deutschland-Zentrum',
  'Online-Kurse',
  'KI-Assistent',
  'Konto & Anmeldung',
  'Sonstiges',
]);
const VALID_LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_PROVIDERS = new Set<'goethe' | 'telc' | 'oesd'>(['goethe', 'telc', 'oesd']);

const MAX_LOG_ENTRIES = 400;
const MAX_KNOWN_VISITORS = 15000;
const MAX_DAILY_BUCKETS = 365;
const MAX_HOURLY_BUCKETS = 72;
const RELOAD_DEDUPE_MS = 25_000;
const ACTIVE_SESSION_HARD_CAP = 5000;

interface StoredVisitorRecord {
  visitorId: string;
  guestNumber: number;
  firstSeenAt: string;
  lastSeenAt: string;
  seenDays: string[];
  sessionsCount: number;
  isRegistered: boolean;
  lastCountry: string;
}

interface StoredDayBucket {
  visits: number;
  pageviews: number;
  uniqueVisitorIds: string[];
  registeredStudentIds: string[];
}

interface StoredHourBucket {
  visits: number;
  pageviews: number;
  uniqueVisitorIds: string[];
}

interface StoredMonitoringState {
  version: number;
  nextGuestNumber: number;
  totalVisits: number;
  totalPageviews: number;
  settings: MonitoringSettings;
  visitors: Record<string, StoredVisitorRecord>;
  hourly: Record<string, StoredHourBucket>;
  daily: Record<string, StoredDayBucket>;
  countries: Record<string, number>;
  pages: Record<string, number>;
  areas: Record<string, number>;
  levels: Record<string, number>;
  providers: Record<string, number>;
  onlineCourses: Record<string, number>;
  deutschlandCenter: Record<string, number>;
  activityLog: LiveActivityLogEntry[];
}

interface InternalLiveSession {
  sessionId: string;
  visitorId: string;
  displayLabel: string;
  isRegistered: boolean;
  userId?: string;
  userRole: 'guest' | 'student' | 'admin';
  country: string;
  city: string;
  countryCode: string;
  deviceType: VisitorDeviceType;
  browser: string;
  currentPage: string;
  currentArea: MonitoringArea;
  currentActivity: string;
  activeLevel?: string;
  activeProvider?: 'goethe' | 'telc' | 'oesd';
  startedAtMs: number;
  lastActivityAtMs: number;
  lastPageviewAtMs: number;
  pageviewsInSession: number;
  isReturning: boolean;
  explicitlyLeft: boolean;
  lastRecordedPageKey: string;
  lastRecordedPageAtMs: number;
}

export interface ResolvedTrackingUser {
  id: string;
  displayName: string;
  role: 'student' | 'admin';
}

export interface IncomingTrackingRequest {
  visitorId?: unknown;
  sessionId?: unknown;
  kind?: unknown;
  page?: unknown;
  area?: unknown;
  activity?: unknown;
  level?: unknown;
  provider?: unknown;
  courseTopic?: unknown;
  deutschlandSection?: unknown;
  timezone?: unknown;
  language?: unknown;
  userAgent?: string;
  geoHeaders?: {
    countryCode?: string;
    city?: string;
    region?: string;
  };
  user?: ResolvedTrackingUser;
}

const COUNTRY_NAME_MAP: Record<string, string> = {
  DE: 'Deutschland',
  AT: 'Österreich',
  CH: 'Schweiz',
  MA: 'Marokko',
  DZ: 'Algerien',
  TN: 'Tunesien',
  EG: 'Ägypten',
  FR: 'Frankreich',
  ES: 'Spanien',
  IT: 'Italien',
  NL: 'Niederlande',
  BE: 'Belgien',
  LU: 'Luxemburg',
  GB: 'Vereinigtes Königreich',
  UK: 'Vereinigtes Königreich',
  US: 'USA',
  CA: 'Kanada',
  TR: 'Türkei',
  SY: 'Syrien',
  JO: 'Jordanien',
  LB: 'Libanon',
  IQ: 'Irak',
  SA: 'Saudi-Arabien',
  AE: 'VAE',
  PL: 'Polen',
  SE: 'Schweden',
  IN: 'Indien',
  BR: 'Brasilien',
};

const TIMEZONE_APPROX_GEO: Record<string, { country: string; city: string; code: string }> = {
  'africa/casablanca': { country: 'Marokko', city: 'Casablanca / Rabat (ca.)', code: 'MA' },
  'africa/algiers': { country: 'Algerien', city: 'Algier (ca.)', code: 'DZ' },
  'africa/tunis': { country: 'Tunesien', city: 'Tunis (ca.)', code: 'TN' },
  'africa/cairo': { country: 'Ägypten', city: 'Kairo (ca.)', code: 'EG' },
  'europe/berlin': { country: 'Deutschland', city: 'Berlin / DE (ca.)', code: 'DE' },
  'europe/busingen': { country: 'Deutschland', city: 'Süddeutschland (ca.)', code: 'DE' },
  'europe/vienna': { country: 'Österreich', city: 'Wien (ca.)', code: 'AT' },
  'europe/zurich': { country: 'Schweiz', city: 'Zürich (ca.)', code: 'CH' },
  'europe/paris': { country: 'Frankreich', city: 'Paris (ca.)', code: 'FR' },
  'europe/madrid': { country: 'Spanien', city: 'Madrid (ca.)', code: 'ES' },
  'europe/rome': { country: 'Italien', city: 'Rom (ca.)', code: 'IT' },
  'europe/amsterdam': { country: 'Niederlande', city: 'Amsterdam (ca.)', code: 'NL' },
  'europe/brussels': { country: 'Belgien', city: 'Brüssel (ca.)', code: 'BE' },
  'europe/london': { country: 'Vereinigtes Königreich', city: 'London (ca.)', code: 'GB' },
  'europe/istanbul': { country: 'Türkei', city: 'Istanbul (ca.)', code: 'TR' },
  'asia/damascus': { country: 'Syrien', city: 'Damaskus (ca.)', code: 'SY' },
  'asia/amman': { country: 'Jordanien', city: 'Amman (ca.)', code: 'JO' },
  'asia/beirut': { country: 'Libanon', city: 'Beirut (ca.)', code: 'LB' },
  'asia/baghdad': { country: 'Irak', city: 'Bagdad (ca.)', code: 'IQ' },
  'asia/riyadh': { country: 'Saudi-Arabien', city: 'Riad (ca.)', code: 'SA' },
  'asia/dubai': { country: 'VAE', city: 'Dubai (ca.)', code: 'AE' },
  'america/new_york': { country: 'USA', city: 'New York (ca.)', code: 'US' },
  'america/los_angeles': { country: 'USA', city: 'Los Angeles (ca.)', code: 'US' },
  'america/toronto': { country: 'Kanada', city: 'Toronto (ca.)', code: 'CA' },
};

export function sanitizeTrackingText(raw: unknown, fallback: string, maxLen = 96): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw
    .replace(/[\r\n\t<>`{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
  return cleaned || fallback;
}

export function sanitizeSafeId(raw: unknown, prefix: string): string {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (VALID_ID_REGEX.test(trimmed)) {
      return trimmed;
    }
  }
  return `${prefix}_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`;
}

export function parseUserAgentDetails(userAgent: unknown): {
  deviceType: VisitorDeviceType;
  browser: string;
} {
  if (typeof userAgent !== 'string' || !userAgent.trim()) {
    return { deviceType: 'Computer', browser: 'Unbekannt' };
  }
  const ua = userAgent.toLowerCase();

  let deviceType: VisitorDeviceType = 'Computer';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    deviceType = 'Tablet';
  } else if (/iphone|ipod|android.*mobile|windows phone|blackberry|mobile/i.test(ua)) {
    deviceType = 'Smartphone';
  }

  let browser = 'Sonstige';
  if (ua.includes('edg/') || ua.includes('edga/') || ua.includes('edgios/')) {
    browser = 'Edge';
  } else if (ua.includes('opr/') || ua.includes('opera')) {
    browser = 'Opera';
  } else if (ua.includes('firefox/') || ua.includes('fxios/')) {
    browser = 'Firefox';
  } else if (ua.includes('samsungbrowser/')) {
    browser = 'Samsung Internet';
  } else if (ua.includes('chrome/') || ua.includes('crios/')) {
    browser = 'Chrome';
  } else if (ua.includes('safari/')) {
    browser = 'Safari';
  } else if (ua.includes('headlesschrome')) {
    browser = 'Chrome';
  }

  return { deviceType, browser };
}

/**
 * Privacy-compliant approximate location resolution.
 * Never persists or exposes raw IP addresses.
 * Priority: 1) Trusted reverse-proxy country/city headers -> 2) Browser IANA timezone -> 3) Browser language region.
 */
export function resolveApproximateLocation(input: {
  geoHeaders?: { countryCode?: string; city?: string; region?: string };
  timezone?: unknown;
  language?: unknown;
}): { country: string; city: string; countryCode: string } {
  const headerCode =
    typeof input.geoHeaders?.countryCode === 'string'
      ? input.geoHeaders.countryCode.trim().toUpperCase()
      : '';
  if (headerCode && /^[A-Z]{2}$/.test(headerCode) && headerCode !== 'XX' && headerCode !== 'ZZ') {
    const country = COUNTRY_NAME_MAP[headerCode] || headerCode;
    const rawCity = sanitizeTrackingText(input.geoHeaders?.city, '', 48);
    const city =
      rawCity && rawCity !== '?' && rawCity.toLowerCase() !== 'unknown'
        ? decodeSafeCity(rawCity)
        : 'Region (ca.)';
    return { country, city, countryCode: headerCode };
  }

  if (typeof input.timezone === 'string') {
    const tzKey = input.timezone.trim().toLowerCase();
    const mapped = TIMEZONE_APPROX_GEO[tzKey];
    if (mapped) {
      return { country: mapped.country, city: mapped.city, countryCode: mapped.code };
    }
    if (tzKey.includes('/')) {
      const [continent, rawCity] = tzKey.split('/');
      const cityLabel = rawCity
        ? rawCity
            .replaceAll('_', ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase())
            .slice(0, 36)
        : 'Region';
      const continentLabel =
        continent === 'europe'
          ? 'Europa'
          : continent === 'africa'
            ? 'Afrika'
            : continent === 'asia'
              ? 'Asien'
              : continent === 'america'
                ? 'Amerika'
                : 'International';
      return { country: continentLabel, city: `${cityLabel} (ca.)`, countryCode: 'INT' };
    }
  }

  if (typeof input.language === 'string') {
    const match = input.language.trim().match(/^[a-z]{2,3}[-_]([A-Za-z]{2})\b/);
    if (match) {
      const code = match[1].toUpperCase();
      if (COUNTRY_NAME_MAP[code]) {
        return { country: COUNTRY_NAME_MAP[code], city: 'Region (ca.)', countryCode: code };
      }
    }
  }

  return { country: 'Nicht ermittelt', city: '—', countryCode: 'XX' };
}

function decodeSafeCity(raw: string): string {
  try {
    return decodeURIComponent(raw).replace(/[<>]/g, '').trim().slice(0, 48) || 'Region (ca.)';
  } catch {
    return raw.slice(0, 48);
  }
}

function toDayKey(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function toHourKey(ms: number): string {
  return new Date(ms).toISOString().slice(0, 13); // YYYY-MM-DDTHH
}

function toIsoWeekKey(date: Date): string {
  const utc = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${utc.getUTCFullYear()}-KW${String(weekNo).padStart(2, '0')}`;
}

function formatGuestLabel(guestNumber: number): string {
  return `Gast ${String(guestNumber).padStart(3, '0')}`;
}

function sanitizeDisplayName(name: string): string {
  // Never show email addresses in live monitoring labels; keep first name + initial or safe short name
  const cleaned = name
    .replace(/[\r\n\t<>`]/g, ' ')
    .replace(/\S+@\S+\.\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return 'Schüler';
  return cleaned.slice(0, 42);
}

function inferAreaFromPage(page: string, explicitArea?: unknown): MonitoringArea {
  if (typeof explicitArea === 'string' && VALID_AREAS.has(explicitArea as MonitoringArea)) {
    return explicitArea as MonitoringArea;
  }
  const lower = page.toLowerCase();
  if (lower.includes('deutschland') || lower.includes('ausbildung') || lower.includes('visum') || lower.includes('lebenslauf')) {
    return 'Deutschland-Zentrum';
  }
  if (lower.includes('prüfungszentrum') || lower.includes('pruefung') || lower.includes('goethe') || lower.includes('telc') || lower.includes('ösd') || lower.includes('modelltest')) {
    return 'Prüfungszentrum';
  }
  if (lower.includes('lernzentrum') || lower.includes('grammatik') || lower.includes('wortschatz')) {
    return 'Deutsch-Lernzentrum';
  }
  if (lower.includes('kurs')) {
    return 'Online-Kurse';
  }
  if (lower.includes('ki-') || lower.includes('assistent')) {
    return 'KI-Assistent';
  }
  if (lower.includes('registrier') || lower.includes('anmeld') || lower.includes('login')) {
    return 'Konto & Anmeldung';
  }
  if (lower.includes('startseite')) {
    return 'Startseite';
  }
  return 'Sonstiges';
}

function inferLevel(rawLevel: unknown, page: string, activity: string): string | undefined {
  if (typeof rawLevel === 'string') {
    const upper = rawLevel.trim().toUpperCase();
    if (VALID_LEVELS.has(upper)) return upper;
  }
  const combined = `${page} ${activity}`.toUpperCase();
  const match = combined.match(/\b(A1|A2|B1|B2|C1|C2)\b/);
  return match ? match[1] : undefined;
}

function inferProvider(
  rawProvider: unknown,
  page: string,
  activity: string
): 'goethe' | 'telc' | 'oesd' | undefined {
  if (typeof rawProvider === 'string') {
    const lower = rawProvider.trim().toLowerCase();
    if (VALID_PROVIDERS.has(lower as 'goethe' | 'telc' | 'oesd')) {
      return lower as 'goethe' | 'telc' | 'oesd';
    }
  }
  const combined = `${page} ${activity}`.toLowerCase();
  if (combined.includes('goethe')) return 'goethe';
  if (combined.includes('telc')) return 'telc';
  if (combined.includes('ösd') || combined.includes('oesd')) return 'oesd';
  return undefined;
}

export class LiveMonitoringStore {
  private readonly filePath: string;
  private readonly nowFn: () => number;
  private state: StoredMonitoringState;
  private readonly sessions = new Map<string, InternalLiveSession>();
  private readonly subscribers = new Set<(snapshot: LiveMonitoringSnapshot) => void>();
  private persistTimer: ReturnType<typeof setTimeout> | null = null;
  private dirty = false;

  constructor(
    dataDir: string,
    options?: {
      now?: () => number;
      seedLegacyTotals?: { totalVisits?: number; uniqueVisitorIds?: string[]; dailyCounts?: Record<string, number> };
    }
  ) {
    this.filePath = path.resolve(dataDir, 'live-monitoring.json');
    this.nowFn = options?.now ?? (() => Date.now());
    this.state = this.loadState(options?.seedLegacyTotals);
  }

  private createEmptyState(): StoredMonitoringState {
    return {
      version: 1,
      nextGuestNumber: 1,
      totalVisits: 0,
      totalPageviews: 0,
      settings: {
        onlineThresholdSeconds: 120, // 2 minutes active window
        inactiveThresholdSeconds: 300, // 5 minutes inactive visibility
        sessionExpireSeconds: 600, // 10 minutes auto-remove
      },
      visitors: {},
      hourly: {},
      daily: {},
      countries: {},
      pages: {},
      areas: {},
      levels: {},
      providers: {},
      onlineCourses: {},
      deutschlandCenter: {},
      activityLog: [],
    };
  }

  private loadState(seed?: {
    totalVisits?: number;
    uniqueVisitorIds?: string[];
    dailyCounts?: Record<string, number>;
  }): StoredMonitoringState {
    const fallback = this.createEmptyState();
    if (fs.existsSync(this.filePath)) {
      try {
        const raw = fs.readFileSync(this.filePath, 'utf8');
        const parsed = JSON.parse(raw) as Partial<StoredMonitoringState>;
        return {
          ...fallback,
          ...parsed,
          settings: {
            onlineThresholdSeconds: this.clampNumber(
              parsed.settings?.onlineThresholdSeconds,
              30,
              600,
              120
            ),
            inactiveThresholdSeconds: this.clampNumber(
              parsed.settings?.inactiveThresholdSeconds,
              60,
              1800,
              300
            ),
            sessionExpireSeconds: this.clampNumber(
              parsed.settings?.sessionExpireSeconds,
              120,
              3600,
              600
            ),
          },
          visitors: parsed.visitors && typeof parsed.visitors === 'object' ? parsed.visitors : {},
          hourly: parsed.hourly && typeof parsed.hourly === 'object' ? parsed.hourly : {},
          daily: parsed.daily && typeof parsed.daily === 'object' ? parsed.daily : {},
          countries: parsed.countries && typeof parsed.countries === 'object' ? parsed.countries : {},
          pages: parsed.pages && typeof parsed.pages === 'object' ? parsed.pages : {},
          areas: parsed.areas && typeof parsed.areas === 'object' ? parsed.areas : {},
          levels: parsed.levels && typeof parsed.levels === 'object' ? parsed.levels : {},
          providers: parsed.providers && typeof parsed.providers === 'object' ? parsed.providers : {},
          onlineCourses:
            parsed.onlineCourses && typeof parsed.onlineCourses === 'object'
              ? parsed.onlineCourses
              : {},
          deutschlandCenter:
            parsed.deutschlandCenter && typeof parsed.deutschlandCenter === 'object'
              ? parsed.deutschlandCenter
              : {},
          activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog.slice(0, MAX_LOG_ENTRIES) : [],
        };
      } catch {
        // Fall through to fresh state
      }
    }

    // Carry over real historical counters from legacy activity.json if present (never synthetic data)
    if (seed) {
      if (typeof seed.totalVisits === 'number' && seed.totalVisits > 0) {
        fallback.totalVisits = seed.totalVisits;
        fallback.totalPageviews = seed.totalVisits;
      }
      if (seed.dailyCounts && typeof seed.dailyCounts === 'object') {
        for (const [day, count] of Object.entries(seed.dailyCounts)) {
          if (/^\d{4}-\d{2}-\d{2}$/.test(day) && typeof count === 'number' && count > 0) {
            fallback.daily[day] = {
              visits: count,
              pageviews: count,
              uniqueVisitorIds: [],
              registeredStudentIds: [],
            };
          }
        }
      }
      if (Array.isArray(seed.uniqueVisitorIds)) {
        const nowIso = new Date(this.nowFn()).toISOString();
        const today = nowIso.slice(0, 10);
        for (const vid of seed.uniqueVisitorIds.slice(-MAX_KNOWN_VISITORS)) {
          if (typeof vid === 'string' && VALID_ID_REGEX.test(vid)) {
            fallback.visitors[vid] = {
              visitorId: vid,
              guestNumber: fallback.nextGuestNumber++,
              firstSeenAt: nowIso,
              lastSeenAt: nowIso,
              seenDays: [today],
              sessionsCount: 1,
              isRegistered: false,
              lastCountry: 'Nicht ermittelt',
            };
          }
        }
      }
    }

    return fallback;
  }

  private clampNumber(raw: unknown, min: number, max: number, fallback: number): number {
    if (typeof raw !== 'number' || !Number.isFinite(raw)) return fallback;
    return Math.min(max, Math.max(min, Math.round(raw)));
  }

  private schedulePersist(immediate = false): void {
    this.dirty = true;
    if (immediate) {
      if (this.persistTimer) {
        clearTimeout(this.persistTimer);
        this.persistTimer = null;
      }
      this.flushToDisk();
      return;
    }
    if (this.persistTimer) return;
    this.persistTimer = setTimeout(() => {
      this.persistTimer = null;
      this.flushToDisk();
    }, 1200);
    if (typeof this.persistTimer.unref === 'function') {
      this.persistTimer.unref();
    }
  }

  flushToDisk(): void {
    if (!this.dirty) return;
    this.dirty = false;
    try {
      this.pruneState();
      fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
      const tmp = path.join(path.dirname(this.filePath), `.tmp-mon-${crypto.randomUUID()}.json`);
      fs.writeFileSync(tmp, JSON.stringify(this.state), 'utf8');
      fs.renameSync(tmp, this.filePath);
    } catch {
      // Non-fatal disk persistence warning
    }
  }

  private pruneState(): void {
    const hourKeys = Object.keys(this.state.hourly).sort();
    if (hourKeys.length > MAX_HOURLY_BUCKETS) {
      for (const oldKey of hourKeys.slice(0, hourKeys.length - MAX_HOURLY_BUCKETS)) {
        delete this.state.hourly[oldKey];
      }
    }
    const dayKeys = Object.keys(this.state.daily).sort();
    if (dayKeys.length > MAX_DAILY_BUCKETS) {
      for (const oldKey of dayKeys.slice(0, dayKeys.length - MAX_DAILY_BUCKETS)) {
        delete this.state.daily[oldKey];
      }
    }
    if (this.state.activityLog.length > MAX_LOG_ENTRIES) {
      this.state.activityLog = this.state.activityLog.slice(0, MAX_LOG_ENTRIES);
    }
    const visitorKeys = Object.keys(this.state.visitors);
    if (visitorKeys.length > MAX_KNOWN_VISITORS) {
      const sorted = visitorKeys.sort((a, b) =>
        this.state.visitors[a].lastSeenAt.localeCompare(this.state.visitors[b].lastSeenAt)
      );
      for (const oldKey of sorted.slice(0, visitorKeys.length - MAX_KNOWN_VISITORS)) {
        delete this.state.visitors[oldKey];
      }
    }
  }

  private pruneExpiredSessions(nowMs: number): boolean {
    const expireMs = this.state.settings.sessionExpireSeconds * 1000;
    let removed = false;
    for (const [sid, session] of this.sessions.entries()) {
      const age = nowMs - session.lastActivityAtMs;
      if (age > expireMs || (session.explicitlyLeft && age > 30_000)) {
        this.sessions.delete(sid);
        removed = true;
      }
    }
    if (this.sessions.size > ACTIVE_SESSION_HARD_CAP) {
      const oldest = Array.from(this.sessions.values())
        .sort((a, b) => a.lastActivityAtMs - b.lastActivityAtMs)
        .slice(0, this.sessions.size - ACTIVE_SESSION_HARD_CAP);
      for (const s of oldest) {
        this.sessions.delete(s.sessionId);
        removed = true;
      }
    }
    return removed;
  }

  subscribe(listener: (snapshot: LiveMonitoringSnapshot) => void): () => void {
    this.subscribers.add(listener);
    return () => {
      this.subscribers.delete(listener);
    };
  }

  private broadcast(): void {
    if (this.subscribers.size === 0) return;
    const snapshot = this.getSnapshot();
    for (const listener of this.subscribers) {
      try {
        listener(snapshot);
      } catch {
        // Ignore broken subscriber callback
      }
    }
  }

  recordEvent(input: IncomingTrackingRequest): {
    summary: PublicVisitorSummary;
    visitorId: string;
    sessionId: string;
    deduplicated: boolean;
  } {
    const nowMs = this.nowFn();
    const nowIso = new Date(nowMs).toISOString();
    const dayKey = toDayKey(nowMs);
    const hourKey = toHourKey(nowMs);

    this.pruneExpiredSessions(nowMs);

    const visitorId = sanitizeSafeId(input.visitorId, 'vis');
    const sessionId = sanitizeSafeId(input.sessionId, 'ses');
    const kind: MonitoringEventKind =
      input.kind === 'activity' ||
      input.kind === 'register' ||
      input.kind === 'login' ||
      input.kind === 'heartbeat' ||
      input.kind === 'leave'
        ? input.kind
        : 'pageview';

    const page = sanitizeTrackingText(input.page, 'Startseite', 90);
    const area = inferAreaFromPage(page, input.area);
    const defaultActivity =
      kind === 'register'
        ? 'Registriert sich gerade'
        : kind === 'login'
          ? 'Meldet sich an'
          : page === 'Startseite'
            ? 'Besucht gerade die Startseite'
            : `Öffnet ${page}`;
    const activity = sanitizeTrackingText(input.activity, defaultActivity, 110);
    const level = inferLevel(input.level, page, activity);
    const provider = inferProvider(input.provider, page, activity);
    const courseTopic =
      typeof input.courseTopic === 'string' && input.courseTopic.trim()
        ? sanitizeTrackingText(input.courseTopic, '', 70)
        : undefined;
    const deutschlandSection =
      typeof input.deutschlandSection === 'string' && input.deutschlandSection.trim()
        ? sanitizeTrackingText(input.deutschlandSection, '', 70)
        : undefined;

    const { deviceType, browser } = parseUserAgentDetails(input.userAgent);
    const geo = resolveApproximateLocation({
      geoHeaders: input.geoHeaders,
      timezone: input.timezone,
      language: input.language,
    });

    // Ensure visitor registry entry
    let visitor = this.state.visitors[visitorId];
    const existingSession = this.sessions.get(sessionId);
    const isNewSession = !existingSession;

    if (!visitor) {
      visitor = {
        visitorId,
        guestNumber: this.state.nextGuestNumber++,
        firstSeenAt: nowIso,
        lastSeenAt: nowIso,
        seenDays: [dayKey],
        sessionsCount: 1,
        isRegistered: Boolean(input.user),
        lastCountry: geo.country,
      };
      this.state.visitors[visitorId] = visitor;
    } else {
      visitor.lastSeenAt = nowIso;
      if (!visitor.seenDays.includes(dayKey)) {
        visitor.seenDays.push(dayKey);
        if (visitor.seenDays.length > 60) {
          visitor.seenDays = visitor.seenDays.slice(-60);
        }
      }
      if (isNewSession) {
        visitor.sessionsCount += 1;
      }
      if (input.user) {
        visitor.isRegistered = true;
      }
      if (geo.country !== 'Nicht ermittelt') {
        visitor.lastCountry = geo.country;
      }
    }

    const isReturning = visitor.sessionsCount > 1 || visitor.seenDays.length > 1;
    const displayLabel = input.user
      ? sanitizeDisplayName(input.user.displayName)
      : formatGuestLabel(visitor.guestNumber);
    const userRole: 'guest' | 'student' | 'admin' = input.user
      ? input.user.role === 'admin'
        ? 'admin'
        : 'student'
      : 'guest';
    const isRegistered = Boolean(input.user) || visitor.isRegistered;

    // Handle explicit leave
    if (kind === 'leave') {
      if (existingSession) {
        existingSession.explicitlyLeft = true;
        existingSession.lastActivityAtMs = nowMs - (this.state.settings.onlineThresholdSeconds * 1000 + 1000);
        this.broadcast();
      }
      return {
        summary: this.getPublicSummary(),
        visitorId,
        sessionId,
        deduplicated: true,
      };
    }

    // Create or update live session
    let session = existingSession;
    if (!session) {
      session = {
        sessionId,
        visitorId,
        displayLabel,
        isRegistered,
        userId: input.user?.id,
        userRole,
        country: geo.country,
        city: geo.city,
        countryCode: geo.countryCode,
        deviceType,
        browser,
        currentPage: page,
        currentArea: area,
        currentActivity: activity,
        activeLevel: level,
        activeProvider: provider,
        startedAtMs: nowMs,
        lastActivityAtMs: nowMs,
        lastPageviewAtMs: nowMs,
        pageviewsInSession: 0,
        isReturning,
        explicitlyLeft: false,
        lastRecordedPageKey: '',
        lastRecordedPageAtMs: 0,
      };
      this.sessions.set(sessionId, session);
    } else {
      session.explicitlyLeft = false;
      session.lastActivityAtMs = nowMs;
      session.displayLabel = displayLabel;
      session.isRegistered = isRegistered;
      if (input.user?.id) session.userId = input.user.id;
      session.userRole = userRole;
      if (geo.country !== 'Nicht ermittelt') {
        session.country = geo.country;
        session.city = geo.city;
        session.countryCode = geo.countryCode;
      }
      session.deviceType = deviceType;
      session.browser = browser;
      if (kind !== 'heartbeat') {
        session.currentPage = page;
        session.currentArea = area;
        session.currentActivity = activity;
        session.activeLevel = level ?? session.activeLevel;
        session.activeProvider = provider ?? session.activeProvider;
      }
    }

    // Heartbeat only refreshes presence without inflating pageview/visit counters
    if (kind === 'heartbeat') {
      this.broadcast();
      return {
        summary: this.getPublicSummary(),
        visitorId,
        sessionId,
        deduplicated: true,
      };
    }

    // Reload deduplication: ignore identical page+activity within 25s in same session
    const dedupeKey = `${kind}|${page}|${activity}`;
    const isReloadDuplicate =
      !isNewSession &&
      session.lastRecordedPageKey === dedupeKey &&
      nowMs - session.lastRecordedPageAtMs < RELOAD_DEDUPE_MS;

    if (isReloadDuplicate) {
      this.broadcast();
      return {
        summary: this.getPublicSummary(),
        visitorId,
        sessionId,
        deduplicated: true,
      };
    }

    session.lastRecordedPageKey = dedupeKey;
    session.lastRecordedPageAtMs = nowMs;
    session.lastPageviewAtMs = nowMs;
    session.pageviewsInSession += 1;

    // Ensure hourly & daily buckets
    if (!this.state.hourly[hourKey]) {
      this.state.hourly[hourKey] = { visits: 0, pageviews: 0, uniqueVisitorIds: [] };
    }
    if (!this.state.daily[dayKey]) {
      this.state.daily[dayKey] = {
        visits: 0,
        pageviews: 0,
        uniqueVisitorIds: [],
        registeredStudentIds: [],
      };
    }

    const hourBucket = this.state.hourly[hourKey];
    const dayBucket = this.state.daily[dayKey];

    // Total visits counts distinct sessions (not every page refresh), while totalPageviews counts views
    if (isNewSession) {
      this.state.totalVisits += 1;
      hourBucket.visits += 1;
      dayBucket.visits += 1;
      if (geo.country) {
        this.state.countries[geo.country] = (this.state.countries[geo.country] ?? 0) + 1;
      }
    }

    this.state.totalPageviews += 1;
    hourBucket.pageviews += 1;
    dayBucket.pageviews += 1;

    if (!hourBucket.uniqueVisitorIds.includes(visitorId)) {
      hourBucket.uniqueVisitorIds.push(visitorId);
    }
    if (!dayBucket.uniqueVisitorIds.includes(visitorId)) {
      dayBucket.uniqueVisitorIds.push(visitorId);
    }
    if (input.user && input.user.role === 'student') {
      if (!dayBucket.registeredStudentIds.includes(input.user.id)) {
        dayBucket.registeredStudentIds.push(input.user.id);
      }
    }

    // Breakdown counters
    this.state.pages[page] = (this.state.pages[page] ?? 0) + 1;
    this.state.areas[area] = (this.state.areas[area] ?? 0) + 1;

    if (level) {
      this.state.levels[level] = (this.state.levels[level] ?? 0) + 1;
    }
    if (provider) {
      const providerLabel =
        provider === 'goethe' ? 'Goethe-Institut' : provider === 'oesd' ? 'ÖSD' : 'telc';
      this.state.providers[providerLabel] = (this.state.providers[providerLabel] ?? 0) + 1;
    }
    if (area === 'Deutsch-Lernzentrum' || area === 'Online-Kurse') {
      const courseKey = courseTopic || page;
      this.state.onlineCourses[courseKey] = (this.state.onlineCourses[courseKey] ?? 0) + 1;
    }
    if (area === 'Deutschland-Zentrum') {
      const deKey = deutschlandSection || page;
      this.state.deutschlandCenter[deKey] = (this.state.deutschlandCenter[deKey] ?? 0) + 1;
    }

    // Chronological activity log (real events only, strictly PII-safe)
    const logEntry: LiveActivityLogEntry = {
      id: `evt_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`,
      timestamp: nowIso,
      visitorId,
      visitorLabel: displayLabel,
      isRegistered,
      userRole,
      activity,
      area,
      page,
      ...(level ? { level } : {}),
      ...(provider ? { provider } : {}),
      country: geo.country,
      deviceType,
    };
    this.state.activityLog.unshift(logEntry);
    if (this.state.activityLog.length > MAX_LOG_ENTRIES) {
      this.state.activityLog = this.state.activityLog.slice(0, MAX_LOG_ENTRIES);
    }

    this.schedulePersist(false);
    this.broadcast();

    return {
      summary: this.getPublicSummary(),
      visitorId,
      sessionId,
      deduplicated: false,
    };
  }

  updateSettings(partial: Partial<MonitoringSettings>): MonitoringSettings {
    const online = this.clampNumber(
      partial.onlineThresholdSeconds,
      30,
      600,
      this.state.settings.onlineThresholdSeconds
    );
    const inactive = Math.max(
      online + 30,
      this.clampNumber(
        partial.inactiveThresholdSeconds,
        60,
        1800,
        this.state.settings.inactiveThresholdSeconds
      )
    );
    const expire = Math.max(
      inactive + 60,
      this.clampNumber(
        partial.sessionExpireSeconds,
        120,
        3600,
        this.state.settings.sessionExpireSeconds
      )
    );
    this.state.settings = {
      onlineThresholdSeconds: online,
      inactiveThresholdSeconds: inactive,
      sessionExpireSeconds: expire,
    };
    this.pruneExpiredSessions(this.nowFn());
    this.schedulePersist(true);
    this.broadcast();
    return { ...this.state.settings };
  }

  clearActivityLog(): LiveMonitoringSnapshot {
    this.state.activityLog = [];
    this.schedulePersist(true);
    this.broadcast();
    return this.getSnapshot();
  }

  getPublicSummary(): PublicVisitorSummary {
    const today = toDayKey(this.nowFn());
    const todayBucket = this.state.daily[today];
    return {
      totalVisits: this.state.totalVisits,
      uniqueVisitors: Object.keys(this.state.visitors).length,
      todayVisits: todayBucket ? todayBucket.visits : 0,
    };
  }

  getSnapshot(): LiveMonitoringSnapshot {
    const nowMs = this.nowFn();
    this.pruneExpiredSessions(nowMs);

    const onlineThresholdMs = this.state.settings.onlineThresholdSeconds * 1000;
    const activeSessions: LiveVisitorSession[] = [];
    let currentlyOnline = 0;
    let currentlyInactive = 0;
    const onlineStudentIds = new Set<string>();
    const liveActivityMap = new Map<string, { activity: string; area: MonitoringArea; activeCount: number }>();
    const liveAreaMap = new Map<MonitoringArea, number>();

    for (const s of this.sessions.values()) {
      const idleMs = nowMs - s.lastActivityAtMs;
      const isOnline = !s.explicitlyLeft && idleMs <= onlineThresholdMs;
      const status = isOnline ? 'online' : 'inactive';
      if (isOnline) {
        currentlyOnline += 1;
        if (s.userRole === 'student' && s.userId) {
          onlineStudentIds.add(s.userId);
        }
        const actKey = `${s.currentArea}|${s.currentActivity}`;
        const existingAct = liveActivityMap.get(actKey);
        if (existingAct) {
          existingAct.activeCount += 1;
        } else {
          liveActivityMap.set(actKey, {
            activity: s.currentActivity,
            area: s.currentArea,
            activeCount: 1,
          });
        }
        liveAreaMap.set(s.currentArea, (liveAreaMap.get(s.currentArea) ?? 0) + 1);
      } else {
        currentlyInactive += 1;
      }

      activeSessions.push({
        sessionId: s.sessionId,
        visitorId: s.visitorId,
        displayLabel: s.displayLabel,
        isRegistered: s.isRegistered,
        userRole: s.userRole,
        status,
        country: s.country,
        city: s.city,
        countryCode: s.countryCode,
        deviceType: s.deviceType,
        browser: s.browser,
        currentPage: s.currentPage,
        currentArea: s.currentArea,
        currentActivity: s.currentActivity,
        ...(s.activeLevel ? { activeLevel: s.activeLevel } : {}),
        ...(s.activeProvider ? { activeProvider: s.activeProvider } : {}),
        startedAt: new Date(s.startedAtMs).toISOString(),
        lastActivityAt: new Date(s.lastActivityAtMs).toISOString(),
        lastPageviewAt: new Date(s.lastPageviewAtMs).toISOString(),
        pageviewsInSession: s.pageviewsInSession,
        durationSeconds: Math.max(0, Math.floor((nowMs - s.startedAtMs) / 1000)),
        isReturning: s.isReturning,
      });
    }

    activeSessions.sort((a, b) => {
      if (a.status !== b.status) return a.status === 'online' ? -1 : 1;
      return b.lastActivityAt.localeCompare(a.lastActivityAt);
    });

    // Date-range unique visitor calculations
    const todayKey = toDayKey(nowMs);
    const todayBucket = this.state.daily[todayKey];
    const visitorsTodaySet = new Set<string>(todayBucket?.uniqueVisitorIds ?? []);
    const visitors7dSet = new Set<string>();
    const visitors30dSet = new Set<string>();

    for (let i = 0; i < 30; i++) {
      const k = toDayKey(nowMs - i * 86_400_000);
      const b = this.state.daily[k];
      if (!b) continue;
      for (const vid of b.uniqueVisitorIds) {
        visitors30dSet.add(vid);
        if (i < 7) visitors7dSet.add(vid);
      }
    }

    const allVisitors = Object.values(this.state.visitors);
    let newVisitorsTotal = 0;
    let returningVisitorsTotal = 0;
    let registeredVisitorsTotal = 0;
    let guestVisitorsTotal = 0;
    const distinctCountries = new Set<string>();

    for (const v of allVisitors) {
      if (v.sessionsCount > 1 || v.seenDays.length > 1) {
        returningVisitorsTotal += 1;
      } else {
        newVisitorsTotal += 1;
      }
      if (v.isRegistered) {
        registeredVisitorsTotal += 1;
      } else {
        guestVisitorsTotal += 1;
      }
      if (v.lastCountry && v.lastCountry !== 'Nicht ermittelt') {
        distinctCountries.add(v.lastCountry);
      }
    }
    for (const countryName of Object.keys(this.state.countries)) {
      if (countryName && countryName !== 'Nicht ermittelt') {
        distinctCountries.add(countryName);
      }
    }

    // Build chart series (always exact real buckets, 0 when no events occurred)
    const hourly: MonitoringMetricBucket[] = [];
    for (let h = 23; h >= 0; h--) {
      const t = nowMs - h * 3_600_000;
      const key = toHourKey(t);
      const bucket = this.state.hourly[key];
      const hourLabel = `${key.slice(11, 13)}:00`;
      hourly.push({
        key,
        label: hourLabel,
        visits: bucket?.visits ?? 0,
        uniqueVisitors: bucket?.uniqueVisitorIds.length ?? 0,
        pageviews: bucket?.pageviews ?? 0,
      });
    }

    const daily: MonitoringMetricBucket[] = [];
    for (let d = 13; d >= 0; d--) {
      const t = nowMs - d * 86_400_000;
      const key = toDayKey(t);
      const bucket = this.state.daily[key];
      daily.push({
        key,
        label: `${key.slice(8, 10)}.${key.slice(5, 7)}.`,
        visits: bucket?.visits ?? 0,
        uniqueVisitors: bucket?.uniqueVisitorIds.length ?? 0,
        pageviews: bucket?.pageviews ?? 0,
      });
    }

    const weeklyMap = new Map<string, { visits: number; pageviews: number; unique: Set<string> }>();
    const orderedWeekKeys: string[] = [];
    for (let w = 11; w >= 0; w--) {
      const wk = toIsoWeekKey(new Date(nowMs - w * 7 * 86_400_000));
      if (!weeklyMap.has(wk)) {
        weeklyMap.set(wk, { visits: 0, pageviews: 0, unique: new Set() });
        orderedWeekKeys.push(wk);
      }
    }
    for (const [day, b] of Object.entries(this.state.daily)) {
      const wk = toIsoWeekKey(new Date(`${day}T12:00:00Z`));
      const target = weeklyMap.get(wk);
      if (target) {
        target.visits += b.visits;
        target.pageviews += b.pageviews;
        for (const vid of b.uniqueVisitorIds) target.unique.add(vid);
      }
    }
    const weekly: MonitoringMetricBucket[] = orderedWeekKeys.map((wk) => {
      const entry = weeklyMap.get(wk)!;
      return {
        key: wk,
        label: wk.slice(5), // KWxx
        visits: entry.visits,
        uniqueVisitors: entry.unique.size,
        pageviews: entry.pageviews,
      };
    });

    const monthlyMap = new Map<string, { visits: number; pageviews: number; unique: Set<string> }>();
    const orderedMonthKeys: string[] = [];
    const nowDate = new Date(nowMs);
    for (let m = 11; m >= 0; m--) {
      const dt = new Date(Date.UTC(nowDate.getUTCFullYear(), nowDate.getUTCMonth() - m, 1));
      const mk = `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}`;
      monthlyMap.set(mk, { visits: 0, pageviews: 0, unique: new Set() });
      orderedMonthKeys.push(mk);
    }
    for (const [day, b] of Object.entries(this.state.daily)) {
      const mk = day.slice(0, 7);
      const target = monthlyMap.get(mk);
      if (target) {
        target.visits += b.visits;
        target.pageviews += b.pageviews;
        for (const vid of b.uniqueVisitorIds) target.unique.add(vid);
      }
    }
    const MONTH_NAMES = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
    const monthly: MonitoringMetricBucket[] = orderedMonthKeys.map((mk) => {
      const entry = monthlyMap.get(mk)!;
      const monthIdx = Number(mk.slice(5, 7)) - 1;
      return {
        key: mk,
        label: `${MONTH_NAMES[monthIdx] || mk.slice(5)} ${mk.slice(2, 4)}`,
        visits: entry.visits,
        uniqueVisitors: entry.unique.size,
        pageviews: entry.pageviews,
      };
    });

    const toSortedBuckets = (record: Record<string, number>, limit = 10): MonitoringMetricBucket[] =>
      Object.entries(record)
        .filter(([, count]) => count > 0)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([label, visits]) => ({ key: label, label, visits }));

    const levels: MonitoringMetricBucket[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => ({
      key: lvl,
      label: lvl,
      visits: this.state.levels[lvl] ?? 0,
    }));

    const providers: MonitoringMetricBucket[] = ['Goethe-Institut', 'telc', 'ÖSD'].map((p) => ({
      key: p,
      label: p,
      visits: this.state.providers[p] ?? 0,
    }));

    const allAreasList = Array.from(
      new Set<MonitoringArea>([
        ...(Object.keys(this.state.areas) as MonitoringArea[]),
        ...Array.from(liveAreaMap.keys()),
      ])
    );
    const hotAreasLive = allAreasList
      .map((area) => ({
        area,
        activeCount: liveAreaMap.get(area) ?? 0,
        totalHits: this.state.areas[area] ?? 0,
      }))
      .filter((item) => item.activeCount > 0 || item.totalHits > 0)
      .sort((a, b) => b.activeCount - a.activeCount || b.totalHits - a.totalHits);

    return {
      generatedAt: new Date(nowMs).toISOString(),
      settings: { ...this.state.settings },
      summary: {
        currentlyOnline,
        currentlyInactive,
        visitorsToday: visitorsTodaySet.size || (todayBucket?.visits ?? 0),
        visitsToday: todayBucket?.visits ?? 0,
        visitorsLast7Days: visitors7dSet.size,
        visitorsLast30Days: visitors30dSet.size,
        totalVisits: this.state.totalVisits,
        totalPageviews: this.state.totalPageviews,
        uniqueVisitorsTotal: allVisitors.length,
        newVisitorsTotal,
        returningVisitorsTotal,
        registeredVisitorsTotal,
        guestVisitorsTotal,
        signedInStudentsOnline: onlineStudentIds.size,
        signedInStudentsToday: todayBucket?.registeredStudentIds.length ?? 0,
        countriesCount: distinctCountries.size,
      },
      activeSessions,
      currentActivitiesSummary: Array.from(liveActivityMap.values()).sort(
        (a, b) => b.activeCount - a.activeCount
      ),
      hotAreasLive,
      activityLog: this.state.activityLog.slice(0, 150),
      charts: {
        hourly,
        daily,
        weekly,
        monthly,
        countries: toSortedBuckets(this.state.countries, 10),
        topPages: toSortedBuckets(this.state.pages, 10),
        levels,
        providers,
        onlineCourses: toSortedBuckets(this.state.onlineCourses, 8),
        deutschlandCenter: toSortedBuckets(this.state.deutschlandCenter, 10),
      },
    };
  }
}
