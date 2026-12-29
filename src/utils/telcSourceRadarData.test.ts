import test from 'node:test';
import assert from 'node:assert/strict';
import type { UserProfile } from '../types/account';
import {
  canViewTelcSourceRadar,
  GOOGLE_ALERT_QUERIES,
  GOOGLE_ALERTS_SETUP_URL,
  GOOGLE_ALERTS_WORKFLOW_NOTE,
  TELC_OFFICIAL_RADAR_LINKS,
  TELC_SOCIAL_CHANNELS,
  TELC_SOCIAL_CHANNELS_NOTE,
} from './telcSourceRadarData';

test('TELC_OFFICIAL_RADAR_LINKS contains exact official telc URLs', () => {
  assert.equal(TELC_OFFICIAL_RADAR_LINKS.length, 3);
  assert.deepEqual(
    TELC_OFFICIAL_RADAR_LINKS.map((item) => ({ label: item.label, url: item.url })),
    [
      {
        label: 'telc Aktuelles & Presse',
        url: 'https://www.telc.net/wir-sind-telc/aktuelles/',
      },
      {
        label: 'telc Zentren-Suche',
        url: 'https://www.telc.net/sprachpruefungen/pruefungszentrum-finden/',
      },
      {
        label: 'telc Stellenangebote',
        url: 'https://www.telc.net/wir-sind-telc/stellenangebote/',
      },
    ]
  );
});

test('TELC_SOCIAL_CHANNELS includes LinkedIn, Facebook, and exact announcement note', () => {
  assert.deepEqual(
    TELC_SOCIAL_CHANNELS.map((c) => c.label),
    ['LinkedIn', 'Facebook']
  );
  assert.equal(
    TELC_SOCIAL_CHANNELS_NOTE,
    'Offizielle Ankündigungen werden dort oft zuerst geteilt.'
  );
});

test('Google Alerts config provides exact URL, two queries, and exact workflow note', () => {
  assert.equal(GOOGLE_ALERTS_SETUP_URL, 'https://www.google.com/alerts');
  assert.deepEqual(
    GOOGLE_ALERT_QUERIES.map((q) => q.query),
    ['site:telc.net Marokko', '"telc" "Liaison Office" Marokko']
  );
  assert.equal(
    GOOGLE_ALERTS_WORKFLOW_NOTE,
    'Sobald eine E-Mail eintrifft: Meldung in Ruhe prüfen, kurz auf Deutsch & Arabisch/Darija zusammenfassen und hier im Dozenten-Studio in gogermany.club/newsroom eintragen.'
  );
});

test('canViewTelcSourceRadar restricts visibility strictly to logged-in Prof. Khalid / Dozent', () => {
  assert.equal(canViewTelcSourceRadar(null), false);
  assert.equal(canViewTelcSourceRadar(undefined), false);

  const studentUser: UserProfile = {
    id: 'student-1',
    fullName: 'Amina',
    email: 'amina@example.com',
    targetLevel: 'B1',
    role: 'student',
    firebaseRole: 'teilnehmer',
    status: 'active',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  };
  assert.equal(canViewTelcSourceRadar(studentUser), false);

  const adminUser: UserProfile = {
    id: 'prof-khalid',
    fullName: 'Prof. Khalid',
    email: 'prof.khalid.de@gmail.com',
    targetLevel: 'C2',
    role: 'admin',
    firebaseRole: 'dozent',
    status: 'active',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  };
  assert.equal(canViewTelcSourceRadar(adminUser), true);
});
