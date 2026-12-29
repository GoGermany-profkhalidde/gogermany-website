import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_TELC_BULLETINS } from '../data/telcDefaultBulletins';
import type { TelcBulletin, TelcBulletinInput } from '../types/telcBulletins';
import {
  buildTelcBulletinShareLinks,
  filterPublicTelcBulletins,
  getLatestTelcStandLabel,
  isTelcBulletinPubliclyVisible,
  mergeTelcBulletins,
  sanitizeTelcBulletinInput,
  TELC_BULLETIN_CATEGORIES,
  validateTelcBulletinInput,
} from './telcBulletinLogic';

test('DEFAULT_TELC_BULLETINS covers all 4 telc categories with DE + AR/Darija copy and released status', () => {
  assert.equal(DEFAULT_TELC_BULLETINS.length, 4);
  assert.equal(TELC_BULLETIN_CATEGORIES.length, 5);

  const cats = new Set<string>();
  const statuses = new Set<string>();
  for (const item of DEFAULT_TELC_BULLETINS) {
    cats.add(item.category);
    statuses.add(item.status);
    assert.equal(isTelcBulletinPubliclyVisible(item), true);
    assert.ok(item.titleDe.length >= 10);
    assert.ok(item.summaryDe.length >= 30);
    assert.ok(item.summaryAr.length >= 20);
    assert.ok(item.sourceUrl.startsWith('https://'));
    assert.equal(item.standLabel, '12/2026');
  }

  assert.ok(cats.has('termine-fristen'));
  assert.ok(cats.has('digital-aussenstellen'));
  assert.ok(cats.has('b1-b2-pflege'));
  assert.ok(cats.has('marokko-check'));
  assert.ok(statuses.has('bestaetigt'));
  assert.ok(statuses.has('hinweis'));
});

test('draft telc bulletins (status === "entwurf") are strictly excluded from public /newsroom filtering', () => {
  const draftEntry: TelcBulletin = {
    ...DEFAULT_TELC_BULLETINS[0],
    id: 'telc-draft-unpublished',
    status: 'entwurf',
    sortDate: '2026-12-31',
    standLabel: '01/2027',
  };

  assert.equal(isTelcBulletinPubliclyVisible(draftEntry), false);

  const allPublic = filterPublicTelcBulletins(
    [draftEntry, ...DEFAULT_TELC_BULLETINS],
    'alle'
  );
  assert.equal(allPublic.length, 4);
  assert.equal(allPublic.some((b) => b.id === 'telc-draft-unpublished'), false);
  assert.equal(getLatestTelcStandLabel([draftEntry, ...DEFAULT_TELC_BULLETINS]), '12/2026');

  const marokkoOnly = filterPublicTelcBulletins(
    [draftEntry, ...DEFAULT_TELC_BULLETINS],
    'marokko-check'
  );
  assert.equal(marokkoOnly.length, 1);
  assert.equal(marokkoOnly[0].category, 'marokko-check');
});

test('validateTelcBulletinInput validates required fields, HTTPS URL, and defaults unknown status to "entwurf"', () => {
  const validDraft: TelcBulletinInput = {
    titleDe: 'telc B2 Termin-Update für Rabat & Casablanca',
    standLabel: '12/2026',
    category: 'marokko-check',
    levelTag: 'B2',
    status: 'entwurf',
    sourceUrl: 'https://www.telc.net/pruefungsteilnehmende/pruefungszentrum-finden/',
    summaryDe: 'Aktuelle Prüfungszentren bitte vor der Zahlung direkt im telc-Verzeichnis überprüfen.',
    summaryAr: 'تأكد دائماً من المركز المعتمد في موقع telc.net قبل أداء رسوم الامتحان.',
    marokkoNote: 'Gilt besonders für B1/B2 Termine im Frühjahr.',
  };

  assert.equal(validateTelcBulletinInput(validDraft).valid, true);

  const badUrl = validateTelcBulletinInput({
    ...validDraft,
    sourceUrl: 'http://telc.net/insecure',
  });
  assert.equal(badUrl.valid, false);

  const sanitizedInvalidStatus = sanitizeTelcBulletinInput({
    ...validDraft,
    status: 'invalid-status' as TelcBulletinInput['status'],
  });
  assert.equal(sanitizedInvalidStatus.status, 'entwurf');
});

test('mergeTelcBulletins and buildTelcBulletinShareLinks produce deep links cleanly', () => {
  const customReleased: TelcBulletin = {
    ...DEFAULT_TELC_BULLETINS[0],
    id: 'telc-custom-1',
    titleDe: 'Neue Pflege-Prüfungstermine Q1/2027',
    standLabel: '01/2027',
    status: 'bestaetigt',
    sortDate: '2027-01-05',
  };

  const merged = mergeTelcBulletins([customReleased], DEFAULT_TELC_BULLETINS);
  assert.equal(merged.length, 5);
  assert.equal(merged[0].id, 'telc-custom-1');
  assert.equal(getLatestTelcStandLabel(merged), '01/2027');

  const links = buildTelcBulletinShareLinks(
    customReleased,
    'https://www.gogermany.club/newsroom'
  );
  assert.equal(links.directUrl, 'https://www.gogermany.club/newsroom#telc-telc-custom-1');
  assert.ok(links.whatsapp.startsWith('https://wa.me/?text='));
  assert.ok(links.telegram.startsWith('https://t.me/share/url?'));
});
