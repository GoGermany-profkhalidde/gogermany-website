import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLiveMonitoringSnapshotFromVisits,
  buildSanitizedSiteVisitDoc,
  clampMonitoringSettings,
  DEFAULT_MONITORING_SETTINGS,
  parseClientUserAgent,
  resolveClientApproxGeo,
  SITE_VISIT_LIMITS,
  toUtcDayKey,
  type SiteVisitRecord,
} from './liveMonitoringAggregator';
import { hasConfiguredApiBackend, resolveApiUrl } from './apiClient';

test('hasConfiguredApiBackend prevents relative /api 404s on static hosts like GitHub Pages', () => {
  assert.equal(hasConfiguredApiBackend('', 'gogermany.github.io'), false);
  assert.equal(hasConfiguredApiBackend('   ', 'example.com'), false);
  assert.equal(hasConfiguredApiBackend('not-a-url', 'gogermany.github.io'), false);
  assert.equal(hasConfiguredApiBackend('https://api.gogermany.de', 'gogermany.github.io'), true);
  assert.equal(hasConfiguredApiBackend('', 'localhost'), true);
  assert.equal(hasConfiguredApiBackend('', 'gogermany-service.run.app'), true);
  assert.equal(
    resolveApiUrl('/api/visits/summary', 'https://api.gogermany.de/', 'gogermany.github.io'),
    'https://api.gogermany.de/api/visits/summary'
  );
});

test('parseClientUserAgent accurately classifies desktop, tablet, and smartphone browsers', () => {
  assert.deepEqual(
    parseClientUserAgent(
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
    ),
    { deviceType: 'Smartphone', browser: 'Safari' }
  );
  assert.deepEqual(
    parseClientUserAgent(
      'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/120.0.0.0 Mobile/15E148 Safari/604.1'
    ),
    { deviceType: 'Tablet', browser: 'Chrome' }
  );
  assert.deepEqual(
    parseClientUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 Edg/125.0.0.0'
    ),
    { deviceType: 'Computer', browser: 'Edge' }
  );
});

test('resolveClientApproxGeo resolves Morocco & Germany timezones without IP addresses', () => {
  assert.deepEqual(resolveClientApproxGeo('Africa/Casablanca', 'ar-MA'), {
    country: 'Marokko',
    city: 'Casablanca / Rabat (ca.)',
    countryCode: 'MA',
  });
  assert.deepEqual(resolveClientApproxGeo('Europe/Berlin', 'de-DE'), {
    country: 'Deutschland',
    city: 'Berlin / DE (ca.)',
    countryCode: 'DE',
  });
  assert.deepEqual(resolveClientApproxGeo('', 'de-AT'), {
    country: 'Österreich',
    city: 'Region (ca.)',
    countryCode: 'AT',
  });
});

test('buildSanitizedSiteVisitDoc enforces blueprint bounds, scrubs emails, and protects guest vs auth roles', () => {
  const guestDoc = buildSanitizedSiteVisitDoc({
    visitorId: 'vis_guest12345',
    sessionId: 'ses_guest12345',
    kind: 'pageview',
    page: 'Startseite '.repeat(20),
    activity: 'Test <script>alert(1)</script> '.repeat(15),
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Mobile) Chrome/124.0.0.0 Mobile Safari/537.36',
    timezone: 'Africa/Casablanca',
    authUser: null,
  });

  assert.equal(guestDoc.isRegistered, false);
  assert.equal(guestDoc.userRole, 'guest');
  assert.equal(guestDoc.uid, undefined);
  assert.ok(guestDoc.page.length <= SITE_VISIT_LIMITS.pageMax);
  assert.ok(guestDoc.activity.length <= SITE_VISIT_LIMITS.activityMax);
  assert.equal(guestDoc.deviceType, 'Smartphone');
  assert.equal(guestDoc.country, 'Marokko');

  const studentDoc = buildSanitizedSiteVisitDoc({
    visitorId: 'vis_student123',
    sessionId: 'ses_student123',
    kind: 'activity',
    page: 'Prüfungszentrum B2',
    activity: 'Startet telc B2 Modelltest',
    authUser: {
      uid: 'uid_amina_99',
      displayName: 'Amina amina@example.com',
      isAdmin: false,
    },
  });

  assert.equal(studentDoc.isRegistered, true);
  assert.equal(studentDoc.userRole, 'student');
  assert.equal(studentDoc.uid, 'uid_amina_99');
  assert.equal(studentDoc.displayLabel, 'Amina');
  assert.equal(studentDoc.level, 'B2');
  assert.equal(studentDoc.provider, 'telc');
  assert.equal(studentDoc.area, 'Prüfungszentrum');
});

test('buildLiveMonitoringSnapshotFromVisits computes live sessions, KPIs, deduplication, and charts accurately', () => {
  const nowMs = Date.UTC(2026, 10, 25, 14, 30, 0);
  const todayKey = toUtcDayKey(nowMs);

  const visits: SiteVisitRecord[] = [
    // Guest 1: active 30 seconds ago (online), returning across 2 sessions
    {
      id: 'evt_1',
      visitorId: 'vis_alpha001',
      sessionId: 'ses_alpha_old',
      kind: 'pageview',
      page: 'Startseite',
      area: 'Startseite',
      activity: 'Besucht gerade die Startseite',
      deviceType: 'Smartphone',
      browser: 'Chrome',
      country: 'Marokko',
      city: 'Casablanca / Rabat (ca.)',
      countryCode: 'MA',
      isRegistered: false,
      userRole: 'guest',
      displayLabel: 'Gast A001',
      createdAtMs: nowMs - 2 * 86_400_000,
    },
    {
      id: 'evt_2',
      visitorId: 'vis_alpha001',
      sessionId: 'ses_alpha_now',
      kind: 'pageview',
      page: 'Deutschland-Zentrum · Ausbildung',
      area: 'Deutschland-Zentrum',
      activity: 'Informiert sich über Ausbildung in Deutschland',
      deviceType: 'Smartphone',
      browser: 'Chrome',
      country: 'Marokko',
      city: 'Casablanca / Rabat (ca.)',
      countryCode: 'MA',
      isRegistered: false,
      userRole: 'guest',
      displayLabel: 'Gast A001',
      deutschlandSection: 'Ausbildung',
      createdAtMs: nowMs - 30_000,
    },
    // Duplicate reload within 25s should be deduplicated
    {
      id: 'evt_2_dup',
      visitorId: 'vis_alpha001',
      sessionId: 'ses_alpha_now',
      kind: 'pageview',
      page: 'Deutschland-Zentrum · Ausbildung',
      area: 'Deutschland-Zentrum',
      activity: 'Informiert sich über Ausbildung in Deutschland',
      deviceType: 'Smartphone',
      browser: 'Chrome',
      country: 'Marokko',
      city: 'Casablanca / Rabat (ca.)',
      countryCode: 'MA',
      isRegistered: false,
      userRole: 'guest',
      displayLabel: 'Gast A001',
      deutschlandSection: 'Ausbildung',
      createdAtMs: nowMs - 20_000,
    },
    // Registered student online right now in Prüfungszentrum B2
    {
      id: 'evt_3',
      visitorId: 'vis_student002',
      sessionId: 'ses_student_now',
      kind: 'pageview',
      page: 'telc Prüfungsvorbereitung B2',
      area: 'Prüfungszentrum',
      activity: 'Bearbeitet telc B2 Modelltest',
      deviceType: 'Computer',
      browser: 'Firefox',
      country: 'Deutschland',
      city: 'Berlin / DE (ca.)',
      countryCode: 'DE',
      isRegistered: true,
      userRole: 'student',
      displayLabel: 'Youssef B.',
      uid: 'uid_youssef_2',
      level: 'B2',
      provider: 'telc',
      createdAtMs: nowMs - 90_000,
    },
    // Heartbeat refreshes presence without inflating pageviews
    {
      id: 'evt_3_hb',
      visitorId: 'vis_student002',
      sessionId: 'ses_student_now',
      kind: 'heartbeat',
      page: 'telc Prüfungsvorbereitung B2',
      area: 'Prüfungszentrum',
      activity: 'Bearbeitet telc B2 Modelltest',
      deviceType: 'Computer',
      browser: 'Firefox',
      country: 'Deutschland',
      city: 'Berlin / DE (ca.)',
      countryCode: 'DE',
      isRegistered: true,
      userRole: 'student',
      displayLabel: 'Youssef B.',
      uid: 'uid_youssef_2',
      createdAtMs: nowMs - 15_000,
    },
    // Inactive visitor (3 minutes idle, > 120s online threshold, < 600s expire threshold)
    {
      id: 'evt_4',
      visitorId: 'vis_idle003',
      sessionId: 'ses_idle_now',
      kind: 'pageview',
      page: 'Deutsch-Lernzentrum A1',
      area: 'Deutsch-Lernzentrum',
      activity: 'Lernt A1 Grundlagen',
      deviceType: 'Tablet',
      browser: 'Safari',
      country: 'Österreich',
      city: 'Wien (ca.)',
      countryCode: 'AT',
      isRegistered: false,
      userRole: 'guest',
      displayLabel: 'Gast 003',
      level: 'A1',
      courseTopic: 'A1 Grundlagen',
      createdAtMs: nowMs - 180_000,
    },
  ];

  const snapshot = buildLiveMonitoringSnapshotFromVisits(
    visits,
    DEFAULT_MONITORING_SETTINGS,
    nowMs,
    { totalVisits: 12, todayVisits: 5, uniqueVisitors: 8, todayKey }
  );

  assert.equal(snapshot.summary.currentlyOnline, 2);
  assert.equal(snapshot.summary.currentlyInactive, 1);
  assert.equal(snapshot.summary.signedInStudentsOnline, 1);
  assert.equal(snapshot.summary.signedInStudentsToday, 1);
  assert.equal(snapshot.summary.totalVisits, 12); // Reconciled with persistentStats
  assert.equal(snapshot.summary.visitsToday, 5);
  assert.equal(snapshot.summary.uniqueVisitorsTotal, 8);
  assert.equal(snapshot.summary.returningVisitorsTotal, 1);
  assert.equal(snapshot.summary.newVisitorsTotal, 2);
  assert.equal(snapshot.summary.registeredVisitorsTotal, 1);
  assert.equal(snapshot.summary.guestVisitorsTotal, 2);
  assert.equal(snapshot.summary.countriesCount, 3);

  // Heartbeat & duplicate reload must not appear in activityLog
  assert.equal(snapshot.activityLog.length, 4);
  assert.equal(snapshot.activeSessions.length, 3);
  assert.equal(snapshot.activeSessions[0].status, 'online');
  assert.equal(snapshot.activeSessions[2].status, 'inactive');

  // Charts populated accurately
  assert.equal(snapshot.charts.hourly.length, 24);
  assert.equal(snapshot.charts.daily.length, 14);
  assert.equal(snapshot.charts.levels.find((l) => l.key === 'B2')?.visits, 1);
  assert.equal(snapshot.charts.providers.find((p) => p.key === 'telc')?.visits, 1);
  assert.equal(snapshot.charts.deutschlandCenter[0]?.label, 'Ausbildung');
});

test('clampMonitoringSettings enforces safe threshold hierarchy', () => {
  const clamped = clampMonitoringSettings({
    onlineThresholdSeconds: 10,
    inactiveThresholdSeconds: 20,
    sessionExpireSeconds: 50,
  });
  assert.equal(clamped.onlineThresholdSeconds, 30);
  assert.equal(clamped.inactiveThresholdSeconds, 60);
  assert.equal(clamped.sessionExpireSeconds, 120);
});
