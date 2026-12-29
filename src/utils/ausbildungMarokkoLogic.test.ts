import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AUSBILDUNG_PROFESSIONS,
  BUNDESLAENDER_OPTIONS,
  DEFAULT_EXCLUSIVE_OFFERS,
  TOP_EMPLOYERS_DIRECTORY,
} from '../data/ausbildungMarokkoData';
import {
  buildLivePortalLinks,
  buildWhatsAppShareUrl,
  computeTrackerCounts,
  evaluateChancenCheck,
  formatTodayGermanDate,
  isSafeHttpsUrl,
  parseFavoritesJson,
  sortExclusiveOffers,
  toggleFavoriteItem,
  updateFavoriteStatus,
  validateExclusiveOfferDraft,
} from './ausbildungMarokkoLogic';

test('formatTodayGermanDate produces dynamic German date string for 2026/2027', () => {
  const sampleDate = new Date(2026, 4, 7); // 07.05.2026
  const formatted = formatTodayGermanDate(sampleDate);
  assert.equal(formatted, 'Stand: Heute, 07.05.2026 – Aktuelle Ausbildungsplätze 2026 / 2027');
});

test('TOP_EMPLOYERS_DIRECTORY contains all 31 required German employers with safe HTTPS links', () => {
  assert.ok(TOP_EMPLOYERS_DIRECTORY.length >= 31);
  const expectedNames = [
    'Asklepios Kliniken',
    'Helios Kliniken',
    'Sana Kliniken',
    'AMEOS Gruppe',
    'Korian Deutschland',
    'Alloheim Senioren-Residenzen',
    'Caritas Deutschland',
    'Diakonie Deutschland',
    'Charité – Universitätsmedizin Berlin',
    'Universitätskliniken Deutschland (VUD)',
    'Maritim Hotels',
    'Leonardo Hotels',
    'Accor Hotels Deutschland',
    'Dorint Hotels & Resorts',
    'B&B Hotels Germany',
    "McDonald's Deutschland",
    'Burger King Deutschland',
    'Tank & Rast Gruppe',
    'Deutsche Bahn (DB)',
    'Bosch Deutschland',
    'Siemens Deutschland',
    'Würth Gruppe',
    'STRABAG Deutschland',
    'Handwerkskammern (HWK) – Das Handwerk',
    'DHL Group (Deutsche Post DHL)',
    'ALDI SÜD',
    'ALDI Nord',
    'Lidl Deutschland',
    'REWE Group',
    'EDEKA Verbund',
    'Deichmann SE',
  ];
  for (const name of expectedNames) {
    const found = TOP_EMPLOYERS_DIRECTORY.find((item) => item.name === name);
    assert.ok(found, `Missing employer: ${name}`);
    assert.equal(isSafeHttpsUrl(found.careerUrl), true, `Unsafe URL for ${name}: ${found.careerUrl}`);
  }
});

test('BUNDESLAENDER_OPTIONS includes Ganz Deutschland plus all 16 federal states', () => {
  assert.equal(BUNDESLAENDER_OPTIONS.length, 17);
  assert.equal(BUNDESLAENDER_OPTIONS[0], 'Ganz Deutschland');
  assert.ok(BUNDESLAENDER_OPTIONS.includes('Bayern'));
  assert.ok(BUNDESLAENDER_OPTIONS.includes('Nordrhein-Westfalen'));
  assert.ok(BUNDESLAENDER_OPTIONS.includes('Berlin'));
});

test('evaluateChancenCheck handles A2, B1, B2_PLUS and degree filters accurately', () => {
  const a2Eval = evaluateChancenCheck('A2', 'bac', 'pflege');
  assert.equal(a2Eval.trafficLight, 'amber');
  assert.ok(a2Eval.matchingProfessions.every((p) => p.sector === 'pflege'));
  assert.ok(a2Eval.avgSalaryYear1 >= 1200);

  const b1NoBac = evaluateChancenCheck('B1', 'no_bac', 'all');
  assert.equal(b1NoBac.trafficLight, 'green');
  assert.ok(b1NoBac.matchingProfessions.length >= 8);
  assert.ok(b1NoBac.matchingProfessions.every((p) => !p.bacRequired));

  const b2Studium = evaluateChancenCheck('B2_PLUS', 'studium', 'all');
  assert.equal(b2Studium.trafficLight, 'green');
  assert.equal(b2Studium.matchingProfessions.length, AUSBILDUNG_PROFESSIONS.length);
  assert.ok(b2Studium.badgeDe.includes('§ 16a'));
});

test('buildLivePortalLinks creates 5 properly encoded HTTPS deep links for profession and region', () => {
  const linksGermany = buildLivePortalLinks('Pflegefachmann', 'Ganz Deutschland');
  assert.equal(linksGermany.length, 5);
  assert.deepEqual(
    linksGermany.map((l) => l.id),
    ['ba', 'ihk', 'hwk', 'make-it', 'azubiyo']
  );
  for (const link of linksGermany) {
    assert.equal(isSafeHttpsUrl(link.url), true);
    assert.ok(link.url.includes('Pflegefachmann'));
  }
  assert.ok(linksGermany[0].url.includes('angebotsart=4'));
  assert.equal(linksGermany[0].url.includes('&wo='), false);

  const linksBavaria = buildLivePortalLinks('Anlagenmechaniker SHK', 'Baden-Württemberg');
  assert.ok(linksBavaria[0].url.includes('wo=Baden-W%C3%BCrttemberg'));
  assert.ok(linksBavaria[1].url.includes('location=Baden-W%C3%BCrttemberg'));
  assert.ok(linksBavaria[2].url.includes('ort=Baden-W%C3%BCrttemberg'));
  assert.ok(linksBavaria[4].url.includes('l=Baden-W%C3%BCrttemberg'));
});

test('buildWhatsAppShareUrl encodes bilingual message and GoGermany link safely', () => {
  const url = buildWhatsAppShareUrl({
    title: 'Pflegefachmann / Pflegefachfrau',
    subtitle: 'Engpassberuf § 16a',
    salaryHint: '1.340 € – 1.503 € brutto',
  });
  assert.ok(url.startsWith('https://wa.me/?text='));
  const decoded = decodeURIComponent(url.replace('https://wa.me/?text=', ''));
  assert.ok(decoded.includes('Pflegefachmann / Pflegefachfrau'));
  assert.ok(decoded.includes('gogermany.club'));
  assert.ok(decoded.includes('التكوين المهني'));
});

test('isSafeHttpsUrl blocks javascript:, http:, and invalid URLs', () => {
  assert.equal(isSafeHttpsUrl('https://gogermany.club'), true);
  assert.equal(isSafeHttpsUrl('http://insecure.example.com'), false);
  assert.equal(isSafeHttpsUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpsUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeHttpsUrl(''), false);
});

test('Merkliste toggle, status progression, counts, and JSON round-trip work reliably', () => {
  const initial = toggleFavoriteItem([], {
    key: 'prof:pflegefachmann',
    kind: 'profession',
    title: 'Pflegefachmann / Pflegefachfrau',
    subtitle: 'Pflege & Gesundheit',
    sectorLabel: 'Pflege & Gesundheit',
    professionForStudio: 'Pflegefachmann / Pflegefachfrau',
    studioPresetId: 'pflege',
  });
  assert.equal(initial.length, 1);
  assert.equal(initial[0].status, 'gemerkt');

  const updated = updateFavoriteStatus(initial, 'prof:pflegefachmann', 'beworben');
  assert.equal(updated[0].status, 'beworben');

  const counts = computeTrackerCounts(updated);
  assert.equal(counts.beworben, 1);
  assert.equal(counts.gemerkt, 0);

  const parsed = parseFavoritesJson(JSON.stringify(updated));
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].status, 'beworben');

  // Toggle again removes it
  const removed = toggleFavoriteItem(updated, {
    key: 'prof:pflegefachmann',
    kind: 'profession',
    title: 'Pflegefachmann / Pflegefachfrau',
    subtitle: 'Pflege & Gesundheit',
    sectorLabel: 'Pflege & Gesundheit',
    professionForStudio: 'Pflegefachmann / Pflegefachfrau',
    studioPresetId: 'pflege',
  });
  assert.equal(removed.length, 0);
});

test('sortExclusiveOffers pins Top-Empfehlung Spotlight first and validates admin drafts', () => {
  const sorted = sortExclusiveOffers(DEFAULT_EXCLUSIVE_OFFERS);
  assert.equal(sorted[0].isTopRecommendation, true);

  const badDraft = validateExclusiveOfferDraft({
    title: 'Pflege Ausbildung',
    employer: 'Klinik',
    location: 'Berlin',
    applyUrl: 'http://not-https.de',
    summaryDe: 'Gute Ausbildung in Berlin für Marokkaner.',
  });
  assert.equal(badDraft.valid, false);

  const goodDraft = validateExclusiveOfferDraft({
    title: 'Pflege Ausbildung Berlin',
    employer: 'Charité Partner',
    location: 'Berlin',
    applyUrl: 'https://karriere.charite.de/ausbildung',
    summaryDe: 'Direktbewerbung mit B1/B2 für marokkanische Azubis.',
  });
  assert.equal(goodDraft.valid, true);
});
