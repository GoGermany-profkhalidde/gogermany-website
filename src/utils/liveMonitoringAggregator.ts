import type {
  LiveActivityLogEntry,
  LiveMonitoringSnapshot,
  LiveVisitorSession,
  MonitoringArea,
  MonitoringEventKind,
  MonitoringMetricBucket,
  MonitoringSettings,
  VisitorDeviceType,
} from '../types/liveMonitoring';

export const SITE_VISIT_LIMITS = {
  idMax: 128,
  visitorIdMin: 6,
  visitorIdMax: 64,
  sessionIdMin: 6,
  sessionIdMax: 64,
  pageMax: 96,
  activityMax: 120,
  browserMax: 40,
  countryMax: 64,
  cityMax: 64,
  countryCodeMax: 8,
  displayLabelMax: 48,
  courseTopicMax: 72,
  deutschlandSectionMax: 72,
} as const;

export const DEFAULT_MONITORING_SETTINGS: MonitoringSettings = {
  onlineThresholdSeconds: 120,
  inactiveThresholdSeconds: 300,
  sessionExpireSeconds: 600,
};

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const VALID_TRACKING_ID_REGEX = /^[a-zA-Z0-9_-]{6,64}$/;
const VALID_COUNTRY_CODE_REGEX = /^[A-Z]{2,4}$/;
const VALID_DAY_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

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

const VALID_KINDS = new Set<MonitoringEventKind>([
  'pageview',
  'activity',
  'register',
  'login',
  'heartbeat',
  'leave',
]);

const VALID_LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const VALID_PROVIDERS = new Set<'goethe' | 'telc' | 'oesd'>(['goethe', 'telc', 'oesd']);

const RELOAD_DEDUPE_MS = 25_000;
const MAX_LOG_ENTRIES = 400;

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

export interface SiteVisitRecord {
  id: string;
  visitorId: string;
  sessionId: string;
  kind: MonitoringEventKind;
  page: string;
  area: MonitoringArea;
  activity: string;
  deviceType: VisitorDeviceType;
  browser: string;
  country: string;
  city: string;
  countryCode: string;
  isRegistered: boolean;
  userRole: 'guest' | 'student' | 'admin';
  displayLabel: string;
  uid?: string;
  level?: string;
  provider?: 'goethe' | 'telc' | 'oesd';
  courseTopic?: string;
  deutschlandSection?: string;
  createdAtMs: number;
}

export interface PersistentVisitorStats {
  totalVisits: number;
  todayVisits: number;
  uniqueVisitors: number;
  todayKey: string;
}

export interface SiteVisitWritePayload {
  id: string;
  visitorId: string;
  sessionId: string;
  kind: MonitoringEventKind;
  page: string;
  area: MonitoringArea;
  activity: string;
  deviceType: VisitorDeviceType;
  browser: string;
  country: string;
  city: string;
  countryCode: string;
  isRegistered: boolean;
  userRole: 'guest' | 'student' | 'admin';
  displayLabel: string;
  uid?: string;
  level?: string;
  provider?: 'goethe' | 'telc' | 'oesd';
  courseTopic?: string;
  deutschlandSection?: string;
}

export function toUtcDayKey(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function toUtcHourKey(ms: number): string {
  return new Date(ms).toISOString().slice(0, 13);
}

function toIsoWeekKey(date: Date): string {
  const utc = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
  return `${utc.getUTCFullYear()}-KW${String(weekNo).padStart(2, '0')}`;
}

export function sanitizeTrackingText(raw: unknown, fallback: string, maxLen: number): string {
  if (typeof raw !== 'string') return fallback.slice(0, maxLen);
  const cleaned = raw
    .replace(/[\r\n\t<>`{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
  return cleaned || fallback.slice(0, maxLen);
}

export function sanitizeSiteVisitLabel(raw: unknown, fallback = 'Gast'): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw
    .replace(/[\r\n\t<>`{}]/g, ' ')
    .replace(/\S+@\S+\.\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, SITE_VISIT_LIMITS.displayLabelMax);
  return cleaned || fallback;
}

export function parseClientUserAgent(userAgent?: string): {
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
  } else if (ua.includes('chrome/') || ua.includes('crios/') || ua.includes('headlesschrome')) {
    browser = 'Chrome';
  } else if (ua.includes('safari/')) {
    browser = 'Safari';
  }

  return { deviceType, browser };
}

export function resolveClientApproxGeo(
  timezone?: string,
  language?: string
): { country: string; city: string; countryCode: string } {
  if (typeof timezone === 'string' && timezone.trim()) {
    const tzKey = timezone.trim().toLowerCase();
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

  if (typeof language === 'string' && language.trim()) {
    const match = language.trim().match(/^[a-z]{2,3}[-_]([A-Za-z]{2})\b/);
    if (match) {
      const code = match[1].toUpperCase();
      if (COUNTRY_NAME_MAP[code]) {
        return { country: COUNTRY_NAME_MAP[code], city: 'Region (ca.)', countryCode: code };
      }
    }
  }

  return { country: 'Nicht ermittelt', city: '—', countryCode: 'XX' };
}

export function inferMonitoringArea(page: string, explicitArea?: unknown): MonitoringArea {
  if (typeof explicitArea === 'string' && VALID_AREAS.has(explicitArea as MonitoringArea)) {
    return explicitArea as MonitoringArea;
  }
  const lower = page.toLowerCase();
  if (
    lower.includes('deutschland') ||
    lower.includes('ausbildung') ||
    lower.includes('visum') ||
    lower.includes('lebenslauf')
  ) {
    return 'Deutschland-Zentrum';
  }
  if (
    lower.includes('prüfungszentrum') ||
    lower.includes('pruefung') ||
    lower.includes('goethe') ||
    lower.includes('telc') ||
    lower.includes('ösd') ||
    lower.includes('modelltest')
  ) {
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

export function inferMonitoringLevel(
  rawLevel: unknown,
  page: string,
  activity: string
): string | undefined {
  if (typeof rawLevel === 'string') {
    const upper = rawLevel.trim().toUpperCase();
    if (VALID_LEVELS.has(upper)) return upper;
  }
  const combined = `${page} ${activity}`.toUpperCase();
  const match = combined.match(/\b(A1|A2|B1|B2|C1|C2)\b/);
  return match ? match[1] : undefined;
}

export function inferMonitoringProvider(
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

function clampNumber(raw: unknown, min: number, max: number, fallback: number): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return fallback;
  return Math.min(max, Math.max(min, Math.round(raw)));
}

export function clampMonitoringSettings(
  partial: Partial<MonitoringSettings> | null | undefined,
  current: MonitoringSettings = DEFAULT_MONITORING_SETTINGS
): MonitoringSettings {
  const online = clampNumber(
    partial?.onlineThresholdSeconds,
    30,
    600,
    current.onlineThresholdSeconds
  );
  const inactive = Math.max(
    online + 30,
    clampNumber(partial?.inactiveThresholdSeconds, 60, 1800, current.inactiveThresholdSeconds)
  );
  const expire = Math.max(
    inactive + 60,
    clampNumber(partial?.sessionExpireSeconds, 120, 3600, current.sessionExpireSeconds)
  );
  return {
    onlineThresholdSeconds: online,
    inactiveThresholdSeconds: Math.min(1800, inactive),
    sessionExpireSeconds: Math.min(3600, expire),
  };
}

export function generateSafeVisitDocId(nowMs = Date.now()): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `evt_${nowMs.toString(36)}_${rand}`;
}

/**
 * Produces a strictly validated, blueprint-compliant document payload for /site_visits/{id}.
 * Guarantees all string lengths, regexes, enum values, and role/UID invariants pass firestore.rules.
 */
export function buildSanitizedSiteVisitDoc(input: {
  id?: string;
  visitorId: string;
  sessionId: string;
  kind?: MonitoringEventKind;
  page: string;
  area?: MonitoringArea;
  activity?: string;
  level?: string;
  provider?: 'goethe' | 'telc' | 'oesd';
  courseTopic?: string;
  deutschlandSection?: string;
  userAgent?: string;
  timezone?: string;
  language?: string;
  authUser?: {
    uid: string;
    displayName?: string | null;
    isAdmin: boolean;
  } | null;
}): SiteVisitWritePayload {
  const safeId =
    typeof input.id === 'string' && VALID_ID_REGEX.test(input.id)
      ? input.id
      : generateSafeVisitDocId();
  const safeVisitorId = VALID_TRACKING_ID_REGEX.test(input.visitorId)
    ? input.visitorId
    : `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const safeSessionId = VALID_TRACKING_ID_REGEX.test(input.sessionId)
    ? input.sessionId
    : `ses_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

  const kind: MonitoringEventKind =
    input.kind && VALID_KINDS.has(input.kind) ? input.kind : 'pageview';
  const page = sanitizeTrackingText(input.page, 'Startseite', SITE_VISIT_LIMITS.pageMax);
  const area = inferMonitoringArea(page, input.area);
  const defaultActivity =
    kind === 'register'
      ? 'Registriert sich gerade'
      : kind === 'login'
        ? 'Meldet sich an'
        : kind === 'leave'
          ? 'Verlässt die Seite'
          : page === 'Startseite'
            ? 'Besucht gerade die Startseite'
            : `Öffnet ${page}`;
  const activity = sanitizeTrackingText(
    input.activity,
    defaultActivity,
    SITE_VISIT_LIMITS.activityMax
  );
  const { deviceType, browser } = parseClientUserAgent(input.userAgent);
  const geo = resolveClientApproxGeo(input.timezone, input.language);

  const safeCountryCode = VALID_COUNTRY_CODE_REGEX.test(geo.countryCode) ? geo.countryCode : 'XX';
  const safeBrowser = sanitizeTrackingText(browser, 'Unbekannt', SITE_VISIT_LIMITS.browserMax);
  const safeCountry = sanitizeTrackingText(
    geo.country,
    'Nicht ermittelt',
    SITE_VISIT_LIMITS.countryMax
  );
  const safeCity = sanitizeTrackingText(geo.city, '—', SITE_VISIT_LIMITS.cityMax);

  const hasValidAuth = Boolean(input.authUser?.uid && VALID_ID_REGEX.test(input.authUser.uid));
  const isRegistered = hasValidAuth;
  const userRole: 'guest' | 'student' | 'admin' = hasValidAuth
    ? input.authUser!.isAdmin
      ? 'admin'
      : 'student'
    : 'guest';
  const displayLabel = hasValidAuth
    ? sanitizeSiteVisitLabel(
        input.authUser?.displayName || (userRole === 'admin' ? 'Prof. Khalid' : 'Schüler'),
        userRole === 'admin' ? 'Prof. Khalid' : 'Schüler'
      )
    : `Gast ${safeVisitorId.slice(-4).toUpperCase()}`;

  const level = inferMonitoringLevel(input.level, page, activity);
  const provider = inferMonitoringProvider(input.provider, page, activity);
  const courseTopic =
    typeof input.courseTopic === 'string' && input.courseTopic.trim()
      ? sanitizeTrackingText(input.courseTopic, '', SITE_VISIT_LIMITS.courseTopicMax)
      : undefined;
  const deutschlandSection =
    typeof input.deutschlandSection === 'string' && input.deutschlandSection.trim()
      ? sanitizeTrackingText(
          input.deutschlandSection,
          '',
          SITE_VISIT_LIMITS.deutschlandSectionMax
        )
      : undefined;

  const docPayload: SiteVisitWritePayload = {
    id: safeId,
    visitorId: safeVisitorId,
    sessionId: safeSessionId,
    kind,
    page,
    area,
    activity,
    deviceType,
    browser: safeBrowser,
    country: safeCountry,
    city: safeCity,
    countryCode: safeCountryCode,
    isRegistered,
    userRole,
    displayLabel,
  };

  if (hasValidAuth && input.authUser?.uid) {
    docPayload.uid = input.authUser.uid;
  }
  if (level) {
    docPayload.level = level;
  }
  if (provider) {
    docPayload.provider = provider;
  }
  if (courseTopic) {
    docPayload.courseTopic = courseTopic;
  }
  if (deutschlandSection) {
    docPayload.deutschlandSection = deutschlandSection;
  }

  return docPayload;
}

interface AggregatedVisitor {
  visitorId: string;
  guestNumber: number;
  seenDays: Set<string>;
  sessionIds: Set<string>;
  isRegistered: boolean;
  lastCountry: string;
}

interface AggregatedSession {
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
  explicitlyLeft: boolean;
  lastRecordedKey: string;
  lastRecordedAtMs: number;
}

interface TimeBucketAgg {
  visits: number;
  pageviews: number;
  uniqueVisitorIds: Set<string>;
  registeredStudentIds: Set<string>;
}

/**
 * Pure deterministic aggregator turning Firestore `site_visits` documents into the full
 * LiveMonitoringSnapshot used by GoGermany's Admin Live-Besucher dashboard.
 */
export function buildLiveMonitoringSnapshotFromVisits(
  visits: SiteVisitRecord[],
  settingsInput: Partial<MonitoringSettings> | null | undefined,
  nowMs: number,
  persistentStats?: PersistentVisitorStats | null
): LiveMonitoringSnapshot {
  const settings = clampMonitoringSettings(settingsInput, DEFAULT_MONITORING_SETTINGS);
  const sortedVisits = [...visits].sort((a, b) => a.createdAtMs - b.createdAtMs);

  let nextGuestNumber = 1;
  const visitors = new Map<string, AggregatedVisitor>();
  const sessions = new Map<string, AggregatedSession>();

  const hourlyBuckets = new Map<string, TimeBucketAgg>();
  const dailyBuckets = new Map<string, TimeBucketAgg>();

  const countriesCountMap: Record<string, number> = {};
  const pagesCountMap: Record<string, number> = {};
  const areasCountMap: Record<string, number> = {};
  const levelsCountMap: Record<string, number> = {};
  const providersCountMap: Record<string, number> = {};
  const onlineCoursesMap: Record<string, number> = {};
  const deutschlandCenterMap: Record<string, number> = {};

  let computedTotalVisits = 0;
  let computedTotalPageviews = 0;
  const activityLog: LiveActivityLogEntry[] = [];

  const getOrCreateBucket = (map: Map<string, TimeBucketAgg>, key: string): TimeBucketAgg => {
    let bucket = map.get(key);
    if (!bucket) {
      bucket = {
        visits: 0,
        pageviews: 0,
        uniqueVisitorIds: new Set(),
        registeredStudentIds: new Set(),
      };
      map.set(key, bucket);
    }
    return bucket;
  };

  for (const evt of sortedVisits) {
    const evtMs = Number.isFinite(evt.createdAtMs) ? evt.createdAtMs : nowMs;
    const dayKey = toUtcDayKey(evtMs);
    const hourKey = toUtcHourKey(evtMs);

    let visitor = visitors.get(evt.visitorId);
    if (!visitor) {
      visitor = {
        visitorId: evt.visitorId,
        guestNumber: nextGuestNumber++,
        seenDays: new Set([dayKey]),
        sessionIds: new Set([evt.sessionId]),
        isRegistered: evt.isRegistered,
        lastCountry: evt.country,
      };
      visitors.set(evt.visitorId, visitor);
    } else {
      visitor.seenDays.add(dayKey);
      visitor.sessionIds.add(evt.sessionId);
      if (evt.isRegistered) visitor.isRegistered = true;
      if (evt.country && evt.country !== 'Nicht ermittelt') {
        visitor.lastCountry = evt.country;
      }
    }

    const displayLabel = evt.isRegistered
      ? sanitizeSiteVisitLabel(evt.displayLabel, evt.userRole === 'admin' ? 'Prof. Khalid' : 'Schüler')
      : `Gast ${String(visitor.guestNumber).padStart(3, '0')}`;

    const existingSession = sessions.get(evt.sessionId);
    const isNewSession = !existingSession;

    if (evt.kind === 'leave') {
      if (existingSession) {
        existingSession.explicitlyLeft = true;
        existingSession.lastActivityAtMs = Math.min(
          existingSession.lastActivityAtMs,
          evtMs - (settings.onlineThresholdSeconds * 1000 + 1000)
        );
      }
      continue;
    }

    let session = existingSession;
    if (!session) {
      session = {
        sessionId: evt.sessionId,
        visitorId: evt.visitorId,
        displayLabel,
        isRegistered: evt.isRegistered || visitor.isRegistered,
        userId: evt.uid,
        userRole: evt.userRole,
        country: evt.country,
        city: evt.city,
        countryCode: evt.countryCode,
        deviceType: evt.deviceType,
        browser: evt.browser,
        currentPage: evt.page,
        currentArea: evt.area,
        currentActivity: evt.activity,
        activeLevel: evt.level,
        activeProvider: evt.provider,
        startedAtMs: evtMs,
        lastActivityAtMs: evtMs,
        lastPageviewAtMs: evtMs,
        pageviewsInSession: 0,
        explicitlyLeft: false,
        lastRecordedKey: '',
        lastRecordedAtMs: 0,
      };
      sessions.set(evt.sessionId, session);
    } else {
      session.explicitlyLeft = false;
      session.lastActivityAtMs = Math.max(session.lastActivityAtMs, evtMs);
      session.displayLabel = displayLabel;
      session.isRegistered = evt.isRegistered || visitor.isRegistered;
      if (evt.uid) session.userId = evt.uid;
      if (evt.userRole !== 'guest') session.userRole = evt.userRole;
      if (evt.country && evt.country !== 'Nicht ermittelt') {
        session.country = evt.country;
        session.city = evt.city;
        session.countryCode = evt.countryCode;
      }
      session.deviceType = evt.deviceType;
      session.browser = evt.browser;
      if (evt.kind !== 'heartbeat') {
        session.currentPage = evt.page;
        session.currentArea = evt.area;
        session.currentActivity = evt.activity;
        if (evt.level) session.activeLevel = evt.level;
        if (evt.provider) session.activeProvider = evt.provider;
      }
    }

    if (evt.kind === 'heartbeat') {
      continue;
    }

    const dedupeKey = `${evt.kind}|${evt.page}|${evt.activity}`;
    const isReloadDuplicate =
      !isNewSession &&
      session.lastRecordedKey === dedupeKey &&
      evtMs - session.lastRecordedAtMs < RELOAD_DEDUPE_MS;

    if (isReloadDuplicate) {
      continue;
    }

    session.lastRecordedKey = dedupeKey;
    session.lastRecordedAtMs = evtMs;
    session.lastPageviewAtMs = evtMs;
    session.pageviewsInSession += 1;

    const hourBucket = getOrCreateBucket(hourlyBuckets, hourKey);
    const dayBucket = getOrCreateBucket(dailyBuckets, dayKey);

    if (isNewSession) {
      computedTotalVisits += 1;
      hourBucket.visits += 1;
      dayBucket.visits += 1;
      if (evt.country) {
        countriesCountMap[evt.country] = (countriesCountMap[evt.country] ?? 0) + 1;
      }
    }

    computedTotalPageviews += 1;
    hourBucket.pageviews += 1;
    dayBucket.pageviews += 1;
    hourBucket.uniqueVisitorIds.add(evt.visitorId);
    dayBucket.uniqueVisitorIds.add(evt.visitorId);

    if (evt.userRole === 'student') {
      dayBucket.registeredStudentIds.add(evt.uid || evt.visitorId);
    }

    pagesCountMap[evt.page] = (pagesCountMap[evt.page] ?? 0) + 1;
    areasCountMap[evt.area] = (areasCountMap[evt.area] ?? 0) + 1;

    if (evt.level) {
      levelsCountMap[evt.level] = (levelsCountMap[evt.level] ?? 0) + 1;
    }
    if (evt.provider) {
      const providerLabel =
        evt.provider === 'goethe' ? 'Goethe-Institut' : evt.provider === 'oesd' ? 'ÖSD' : 'telc';
      providersCountMap[providerLabel] = (providersCountMap[providerLabel] ?? 0) + 1;
    }
    if (evt.area === 'Deutsch-Lernzentrum' || evt.area === 'Online-Kurse') {
      const courseKey = evt.courseTopic || evt.page;
      onlineCoursesMap[courseKey] = (onlineCoursesMap[courseKey] ?? 0) + 1;
    }
    if (evt.area === 'Deutschland-Zentrum') {
      const deKey = evt.deutschlandSection || evt.page;
      deutschlandCenterMap[deKey] = (deutschlandCenterMap[deKey] ?? 0) + 1;
    }

    activityLog.push({
      id: evt.id,
      timestamp: new Date(evtMs).toISOString(),
      visitorId: evt.visitorId,
      visitorLabel: displayLabel,
      isRegistered: session.isRegistered,
      userRole: session.userRole,
      activity: evt.activity,
      area: evt.area,
      page: evt.page,
      ...(evt.level ? { level: evt.level } : {}),
      ...(evt.provider ? { provider: evt.provider } : {}),
      country: evt.country,
      deviceType: evt.deviceType,
    });
  }

  // Active sessions evaluation against online / expire thresholds
  const onlineThresholdMs = settings.onlineThresholdSeconds * 1000;
  const expireThresholdMs = settings.sessionExpireSeconds * 1000;
  const activeSessions: LiveVisitorSession[] = [];
  let currentlyOnline = 0;
  let currentlyInactive = 0;
  const onlineStudentIds = new Set<string>();
  const liveActivityMap = new Map<string, { activity: string; area: MonitoringArea; activeCount: number }>();
  const liveAreaMap = new Map<MonitoringArea, number>();

  for (const s of sessions.values()) {
    const idleMs = Math.max(0, nowMs - s.lastActivityAtMs);
    if (idleMs > expireThresholdMs || (s.explicitlyLeft && idleMs > 30_000)) {
      continue;
    }
    const visitor = visitors.get(s.visitorId);
    const isReturning = Boolean(
      visitor && (visitor.sessionIds.size > 1 || visitor.seenDays.size > 1)
    );
    const isOnline = !s.explicitlyLeft && idleMs <= onlineThresholdMs;
    const status = isOnline ? 'online' : 'inactive';

    if (isOnline) {
      currentlyOnline += 1;
      if (s.userRole === 'student') {
        onlineStudentIds.add(s.userId || s.visitorId);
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
      isReturning,
    });
  }

  activeSessions.sort((a, b) => {
    if (a.status !== b.status) return a.status === 'online' ? -1 : 1;
    return b.lastActivityAt.localeCompare(a.lastActivityAt);
  });

  // Date-range unique visitor calculations
  const todayKey = toUtcDayKey(nowMs);
  const todayBucket = dailyBuckets.get(todayKey);
  const visitors7dSet = new Set<string>();
  const visitors30dSet = new Set<string>();

  for (let i = 0; i < 30; i++) {
    const k = toUtcDayKey(nowMs - i * 86_400_000);
    const b = dailyBuckets.get(k);
    if (!b) continue;
    for (const vid of b.uniqueVisitorIds) {
      visitors30dSet.add(vid);
      if (i < 7) visitors7dSet.add(vid);
    }
  }

  let newVisitorsTotal = 0;
  let returningVisitorsTotal = 0;
  let registeredVisitorsTotal = 0;
  let guestVisitorsTotal = 0;
  const distinctCountries = new Set<string>();

  for (const v of visitors.values()) {
    if (v.sessionIds.size > 1 || v.seenDays.size > 1) {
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
  for (const c of Object.keys(countriesCountMap)) {
    if (c && c !== 'Nicht ermittelt') {
      distinctCountries.add(c);
    }
  }

  // Reconcile with persistent counters in site_settings/visitor_stats
  const persistentValidToday =
    persistentStats &&
    VALID_DAY_KEY_REGEX.test(persistentStats.todayKey) &&
    persistentStats.todayKey === todayKey
      ? Math.max(0, persistentStats.todayVisits)
      : 0;
  const totalVisits = Math.max(computedTotalVisits, persistentStats?.totalVisits ?? 0);
  const visitsToday = Math.max(todayBucket?.visits ?? 0, persistentValidToday);
  const uniqueVisitorsTotal = Math.max(visitors.size, persistentStats?.uniqueVisitors ?? 0);
  const visitorsToday = Math.max(todayBucket?.uniqueVisitorIds.size ?? 0, visitsToday > 0 ? 1 : 0);

  // Build chart series
  const hourly: MonitoringMetricBucket[] = [];
  for (let h = 23; h >= 0; h--) {
    const t = nowMs - h * 3_600_000;
    const key = toUtcHourKey(t);
    const bucket = hourlyBuckets.get(key);
    hourly.push({
      key,
      label: `${key.slice(11, 13)}:00`,
      visits: bucket?.visits ?? 0,
      uniqueVisitors: bucket?.uniqueVisitorIds.size ?? 0,
      pageviews: bucket?.pageviews ?? 0,
    });
  }

  const daily: MonitoringMetricBucket[] = [];
  for (let d = 13; d >= 0; d--) {
    const t = nowMs - d * 86_400_000;
    const key = toUtcDayKey(t);
    const bucket = dailyBuckets.get(key);
    daily.push({
      key,
      label: `${key.slice(8, 10)}.${key.slice(5, 7)}.`,
      visits: bucket?.visits ?? 0,
      uniqueVisitors: bucket?.uniqueVisitorIds.size ?? 0,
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
  for (const [day, b] of dailyBuckets.entries()) {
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
      label: wk.slice(5),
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
  for (const [day, b] of dailyBuckets.entries()) {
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
      .map(([label, v]) => ({ key: label, label, visits: v }));

  const levels: MonitoringMetricBucket[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => ({
    key: lvl,
    label: lvl,
    visits: levelsCountMap[lvl] ?? 0,
  }));

  const providers: MonitoringMetricBucket[] = ['Goethe-Institut', 'telc', 'ÖSD'].map((p) => ({
    key: p,
    label: p,
    visits: providersCountMap[p] ?? 0,
  }));

  const allAreasList = Array.from(
    new Set<MonitoringArea>([
      ...(Object.keys(areasCountMap) as MonitoringArea[]),
      ...Array.from(liveAreaMap.keys()),
    ])
  );
  const hotAreasLive = allAreasList
    .map((area) => ({
      area,
      activeCount: liveAreaMap.get(area) ?? 0,
      totalHits: areasCountMap[area] ?? 0,
    }))
    .filter((item) => item.activeCount > 0 || item.totalHits > 0)
    .sort((a, b) => b.activeCount - a.activeCount || b.totalHits - a.totalHits);

  const currentActivitiesSummary = Array.from(liveActivityMap.values()).sort(
    (a, b) => b.activeCount - a.activeCount || a.activity.localeCompare(b.activity)
  );

  return {
    generatedAt: new Date(nowMs).toISOString(),
    settings,
    summary: {
      currentlyOnline,
      currentlyInactive,
      visitorsToday,
      visitsToday,
      visitorsLast7Days: Math.max(visitors7dSet.size, visitorsToday),
      visitorsLast30Days: Math.max(visitors30dSet.size, visitors7dSet.size, visitorsToday),
      totalVisits,
      totalPageviews: Math.max(computedTotalPageviews, totalVisits),
      uniqueVisitorsTotal,
      newVisitorsTotal,
      returningVisitorsTotal,
      registeredVisitorsTotal,
      guestVisitorsTotal,
      signedInStudentsOnline: onlineStudentIds.size,
      signedInStudentsToday: todayBucket?.registeredStudentIds.size ?? 0,
      countriesCount: distinctCountries.size,
    },
    activeSessions,
    currentActivitiesSummary,
    hotAreasLive,
    activityLog: activityLog.reverse().slice(0, MAX_LOG_ENTRIES),
    charts: {
      hourly,
      daily,
      weekly,
      monthly,
      countries: toSortedBuckets(countriesCountMap, 10),
      topPages: toSortedBuckets(pagesCountMap, 10),
      levels,
      providers,
      onlineCourses: toSortedBuckets(onlineCoursesMap, 8),
      deutschlandCenter: toSortedBuckets(deutschlandCenterMap, 8),
    },
  };
}
