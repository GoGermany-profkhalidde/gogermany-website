import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  LiveMonitoringStore,
  parseUserAgentDetails,
  resolveApproximateLocation,
} from './liveMonitoring.ts';

function makeTempDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'gogermany-mon-test-'));
}

test('parseUserAgentDetails classifies Smartphone, Tablet, Computer and browsers accurately', () => {
  const iphone = parseUserAgentDetails(
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1'
  );
  assert.equal(iphone.deviceType, 'Smartphone');
  assert.equal(iphone.browser, 'Safari');

  const ipad = parseUserAgentDetails(
    'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/120.0 Mobile/15E148 Safari/604.1'
  );
  assert.equal(ipad.deviceType, 'Tablet');

  const desktopChrome = parseUserAgentDetails(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
  );
  assert.equal(desktopChrome.deviceType, 'Computer');
  assert.equal(desktopChrome.browser, 'Chrome');

  const desktopEdge = parseUserAgentDetails(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Edg/126.0.0.0'
  );
  assert.equal(desktopEdge.deviceType, 'Computer');
  assert.equal(desktopEdge.browser, 'Edge');

  const firefox = parseUserAgentDetails(
    'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0'
  );
  assert.equal(firefox.deviceType, 'Computer');
  assert.equal(firefox.browser, 'Firefox');
});

test('resolveApproximateLocation uses proxy geo headers or IANA timezone without storing raw IPs', () => {
  const fromHeaders = resolveApproximateLocation({
    geoHeaders: { countryCode: 'MA', city: 'Casablanca' },
    timezone: 'Europe/Berlin',
  });
  assert.equal(fromHeaders.country, 'Marokko');
  assert.equal(fromHeaders.city, 'Casablanca');
  assert.equal(fromHeaders.countryCode, 'MA');

  const fromTz = resolveApproximateLocation({
    timezone: 'Europe/Berlin',
    language: 'de-DE',
  });
  assert.equal(fromTz.country, 'Deutschland');
  assert.equal(fromTz.countryCode, 'DE');

  const fromMoroccoTz = resolveApproximateLocation({
    timezone: 'Africa/Casablanca',
  });
  assert.equal(fromMoroccoTz.country, 'Marokko');
  assert.equal(fromMoroccoTz.countryCode, 'MA');
});

test('LiveMonitoringStore tracks real visitors, deduplicates rapid reloads, and separates visits vs pageviews', () => {
  const dir = makeTempDir();
  let now = Date.parse('2026-06-15T10:00:00.000Z');
  const store = new LiveMonitoringStore(dir, { now: () => now });

  // Initial pageview
  const r1 = store.recordEvent({
    visitorId: 'vis_alpha001',
    sessionId: 'ses_alpha001',
    kind: 'pageview',
    page: 'Startseite',
    area: 'Startseite',
    activity: 'Besucht gerade die Startseite',
    timezone: 'Africa/Casablanca',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0.0.0 Safari/537.36',
  });
  assert.equal(r1.deduplicated, false);
  assert.equal(r1.summary.totalVisits, 1);
  assert.equal(r1.summary.uniqueVisitors, 1);

  // Rapid reload of same page within 25s -> deduplicated
  now += 5_000;
  const r2 = store.recordEvent({
    visitorId: 'vis_alpha001',
    sessionId: 'ses_alpha001',
    kind: 'pageview',
    page: 'Startseite',
    area: 'Startseite',
    activity: 'Besucht gerade die Startseite',
    timezone: 'Africa/Casablanca',
  });
  assert.equal(r2.deduplicated, true);
  assert.equal(r2.summary.totalVisits, 1);

  // Navigate to B1 telc exam -> same session (totalVisits still 1, pageviews becomes 2)
  now += 15_000;
  const r3 = store.recordEvent({
    visitorId: 'vis_alpha001',
    sessionId: 'ses_alpha001',
    kind: 'pageview',
    page: 'Prüfungszentrum · telc B1',
    area: 'Prüfungszentrum',
    activity: 'Bearbeitet gerade eine B1-Prüfung',
    level: 'B1',
    provider: 'telc',
    timezone: 'Africa/Casablanca',
  });
  assert.equal(r3.deduplicated, false);

  const snap = store.getSnapshot();
  assert.equal(snap.summary.totalVisits, 1);
  assert.equal(snap.summary.totalPageviews, 2);
  assert.equal(snap.summary.currentlyOnline, 1);
  assert.equal(snap.summary.uniqueVisitorsTotal, 1);
  assert.equal(snap.summary.newVisitorsTotal, 1);
  assert.equal(snap.summary.returningVisitorsTotal, 0);
  assert.equal(snap.summary.guestVisitorsTotal, 1);
  assert.equal(snap.summary.countriesCount, 1);

  assert.equal(snap.activeSessions.length, 1);
  assert.equal(snap.activeSessions[0].displayLabel, 'Gast 001');
  assert.equal(snap.activeSessions[0].status, 'online');
  assert.equal(snap.activeSessions[0].country, 'Marokko');
  assert.equal(snap.activeSessions[0].currentActivity, 'Bearbeitet gerade eine B1-Prüfung');
  assert.equal(snap.activeSessions[0].durationSeconds, 20);

  // Verify level and provider charts
  const b1Bucket = snap.charts.levels.find((b) => b.key === 'B1');
  assert.equal(b1Bucket?.visits, 1);
  const telcBucket = snap.charts.providers.find((b) => b.key === 'telc');
  assert.equal(telcBucket?.visits, 1);

  fs.rmSync(dir, { recursive: true, force: true });
});

test('LiveMonitoringStore handles online -> inactive -> auto-expire transitions and returning registered students', () => {
  const dir = makeTempDir();
  let now = Date.parse('2026-06-15T12:00:00.000Z');
  const store = new LiveMonitoringStore(dir, { now: () => now });

  // Student session 1
  store.recordEvent({
    visitorId: 'vis_student01',
    sessionId: 'ses_student_1',
    kind: 'pageview',
    page: 'Deutsch-Lernzentrum · A1',
    area: 'Deutsch-Lernzentrum',
    activity: 'Lernt gerade Deutsch A1',
    level: 'A1',
    courseTopic: 'Grammatik A1',
    timezone: 'Europe/Berlin',
    user: {
      id: 'uid_amina',
      displayName: 'Amina El Mansouri',
      role: 'student',
    },
  });

  // 1 minute later -> still online (default threshold = 120s)
  now += 60_000;
  let snap = store.getSnapshot();
  assert.equal(snap.summary.currentlyOnline, 1);
  assert.equal(snap.summary.currentlyInactive, 0);
  assert.equal(snap.summary.signedInStudentsOnline, 1);
  assert.equal(snap.activeSessions[0].displayLabel, 'Amina El Mansouri');
  assert.equal(snap.activeSessions[0].isRegistered, true);

  // Heartbeat keeps session online
  now += 80_000;
  store.recordEvent({
    visitorId: 'vis_student01',
    sessionId: 'ses_student_1',
    kind: 'heartbeat',
    page: 'Deutsch-Lernzentrum · A1',
    user: { id: 'uid_amina', displayName: 'Amina El Mansouri', role: 'student' },
  });
  snap = store.getSnapshot();
  assert.equal(snap.summary.currentlyOnline, 1);

  // 3 minutes idle -> transitions to inactive
  now += 180_000;
  snap = store.getSnapshot();
  assert.equal(snap.summary.currentlyOnline, 0);
  assert.equal(snap.summary.currentlyInactive, 1);
  assert.equal(snap.activeSessions[0].status, 'inactive');

  // 11 minutes total idle -> auto-removed (default expire = 600s)
  now += 500_000;
  snap = store.getSnapshot();
  assert.equal(snap.activeSessions.length, 0);
  assert.equal(snap.summary.currentlyOnline, 0);
  assert.equal(snap.summary.currentlyInactive, 0);

  // Returning session next day
  now += 86_400_000;
  store.recordEvent({
    visitorId: 'vis_student01',
    sessionId: 'ses_student_2',
    kind: 'pageview',
    page: 'Deutschland-Zentrum · Ausbildung',
    area: 'Deutschland-Zentrum',
    activity: 'Sucht nach einer Ausbildung',
    deutschlandSection: 'Ausbildung in Deutschland',
    timezone: 'Europe/Berlin',
    user: { id: 'uid_amina', displayName: 'Amina El Mansouri', role: 'student' },
  });
  snap = store.getSnapshot();
  assert.equal(snap.summary.totalVisits, 2);
  assert.equal(snap.summary.returningVisitorsTotal, 1);
  assert.equal(snap.summary.newVisitorsTotal, 0);
  assert.equal(snap.summary.registeredVisitorsTotal, 1);
  assert.equal(snap.summary.visitorsLast7Days, 1);
  assert.equal(snap.charts.deutschlandCenter[0]?.label, 'Ausbildung in Deutschland');
  assert.equal(snap.charts.onlineCourses[0]?.label, 'Grammatik A1');

  fs.rmSync(dir, { recursive: true, force: true });
});

test('LiveMonitoringStore persists state to disk, broadcasts to subscribers, updates settings, and strips email addresses from display names', () => {
  const dir = makeTempDir();
  const now = Date.parse('2026-06-20T15:30:00.000Z');
  const store = new LiveMonitoringStore(dir, { now: () => now });

  let broadcastCount = 0;
  const unsub = store.subscribe(() => {
    broadcastCount += 1;
  });

  store.recordEvent({
    visitorId: 'vis_privacy_1',
    sessionId: 'ses_privacy_1',
    kind: 'login',
    page: 'Anmeldung',
    area: 'Konto & Anmeldung',
    activity: 'Meldet sich an',
    user: {
      id: 'uid_karim',
      displayName: 'karim.benali@example.com',
      role: 'student',
    },
  });

  assert.equal(broadcastCount, 1);
  const snap = store.getSnapshot();
  // Privacy check: email address must never be exposed in live visitor labels
  assert.equal(snap.activeSessions[0].displayLabel.includes('@'), false);
  assert.equal(snap.activityLog[0].visitorLabel.includes('@'), false);

  // Settings update + persistence
  const updated = store.updateSettings({
    onlineThresholdSeconds: 90,
    inactiveThresholdSeconds: 240,
    sessionExpireSeconds: 480,
  });
  assert.equal(updated.onlineThresholdSeconds, 90);
  assert.equal(updated.sessionExpireSeconds, 480);

  store.flushToDisk();
  unsub();

  // Reload from disk in a fresh instance
  const reloaded = new LiveMonitoringStore(dir, { now: () => now });
  const reloadedSnap = reloaded.getSnapshot();
  assert.equal(reloadedSnap.summary.totalVisits, 1);
  assert.equal(reloadedSnap.settings.onlineThresholdSeconds, 90);
  assert.equal(reloadedSnap.activityLog.length, 1);

  // Clear log
  const cleared = reloaded.clearActivityLog();
  assert.equal(cleared.activityLog.length, 0);

  fs.rmSync(dir, { recursive: true, force: true });
});

test('resolveApiUrl routes live monitoring endpoints to same-origin on *.run.app and localhost', async () => {
  const { resolveApiUrl } = await import('../src/utils/apiClient.ts');
  assert.equal(
    resolveApiUrl(
      '/api/admin/live-monitoring',
      undefined,
      'ais-dev-ietknnspu5dwnryi7vvqrw-678630514450.europe-west3.run.app'
    ),
    '/api/admin/live-monitoring'
  );
  assert.equal(
    resolveApiUrl(
      '/api/admin/live-monitoring/stream',
      undefined,
      'ais-pre-ietknnspu5dwnryi7vvqrw-678630514450.europe-west3.run.app'
    ),
    '/api/admin/live-monitoring/stream'
  );
  assert.equal(
    resolveApiUrl('/api/monitoring/event', undefined, 'localhost'),
    '/api/monitoring/event'
  );
});
