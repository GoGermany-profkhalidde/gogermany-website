import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDocxBytes,
  computeChancenkartePoints,
  computeVisaChecklistProgress,
  filterAndSortNews,
  filterAusbildung,
  filterJobs,
  filterUniversities,
  isNewsArticleArchived,
  pickLocalized,
  sanitizeExternalUrl,
} from './deutschlandEngine';
import { AUSBILDUNG_BRANCHES, AUSBILDUNG_OCCUPATIONS } from '../data/deutschland/ausbildungData';
import { CURATED_JOB_LISTINGS, UNIVERSITY_PROGRAMS } from '../data/deutschland/arbeitAndStudiumData';
import { CURATED_OFFICIAL_NEWS, VISA_CATEGORY_GUIDES } from '../data/deutschland/visumAndLifeData';

test('Ausbildung catalog covers all 9 requested branches', () => {
  const presentBranches = new Set(AUSBILDUNG_OCCUPATIONS.map((o) => o.branch));
  for (const branch of AUSBILDUNG_BRANCHES) {
    assert.ok(presentBranches.has(branch), `Missing branch: ${branch}`);
  }
});

test('filterAusbildung filters by branch, city, trainingType, startMonth, and query', () => {
  const pflege = filterAusbildung(AUSBILDUNG_OCCUPATIONS, {
    query: '',
    branch: 'Pflege & Gesundheit',
    bundesland: 'Alle',
    city: '',
    trainingType: 'Alle',
    startMonth: 'Alle',
  });
  assert.ok(pflege.length >= 2);
  assert.ok(pflege.every((p) => p.branch === 'Pflege & Gesundheit'));

  const aprilStart = filterAusbildung(AUSBILDUNG_OCCUPATIONS, {
    query: 'Pflege',
    branch: 'Alle',
    bundesland: 'Bayern',
    city: 'München',
    trainingType: 'Schulisch',
    startMonth: 'April',
  });
  assert.equal(aprilStart.length, 1);
  assert.equal(aprilStart[0].id, 'pflegefachfrau-pflegefachmann');
});

test('filterJobs filters by Bundesland, qualification, employmentType, and minimum salary', () => {
  const highSalaryStudy = filterJobs(CURATED_JOB_LISTINGS, {
    query: '',
    city: '',
    bundesland: 'Berlin',
    employmentType: 'Vollzeit',
    experienceLevel: 'Alle',
    qualification: 'Studium',
    minSalaryAnnualEur: 50000,
  });
  assert.ok(highSalaryStudy.length >= 1);
  assert.ok(highSalaryStudy.every((j) => (j.salaryMinAnnualEur ?? 0) >= 50000));
});

test('filterUniversities filters by degree, Bundesland, and field', () => {
  const dual = filterUniversities(UNIVERSITY_PROGRAMS, {
    query: '',
    field: 'Informatik',
    bundesland: 'Baden-Württemberg',
    degree: 'Duales Studium',
  });
  assert.equal(dual.length, 1);
  assert.equal(dual[0].id, 'dhbw-wirtschaftsinformatik-dual');

  const promos = filterUniversities(UNIVERSITY_PROGRAMS, {
    query: '',
    field: 'Alle',
    bundesland: 'Alle',
    degree: 'Promotion',
  });
  assert.ok(promos.length >= 1);
});

test('computeVisaChecklistProgress accurately tracks required and missing documents', () => {
  const ausbildungVisa = VISA_CATEGORY_GUIDES.find((v) => v.id === 'ausbildungsvisum');
  assert.ok(ausbildungVisa);
  const res = computeVisaChecklistProgress(ausbildungVisa.checklist, ['ausb-pass', 'ausb-vertrag']);
  assert.equal(res.checkedCount, 2);
  assert.equal(res.requiredChecked, 2);
  assert.ok(res.missingRequired.length > 0);
  assert.equal(res.missingRequired.some((m) => m.id === 'ausb-pass'), false);
  assert.equal(res.missingRequired.some((m) => m.id === 'ausb-sprache'), true);
});

test('computeChancenkartePoints enforces basic prerequisites and calculates § 20a points', () => {
  const eligible = computeChancenkartePoints({
    hasBasicRequirement: true,
    hasLanguageBasic: true,
    hasFinancialMeans: true,
    partialRecognition: false,
    germanLevel: 'B1', // +2
    englishC1: false,
    workExperienceYears: '2to4', // +2
    ageGroup: 'under35', // +2
    priorStayGermany6Months: false,
    shortageOccupation: true, // +1
    partnerQualifies: false,
  });
  assert.equal(eligible.points, 7);
  assert.equal(eligible.meetsBasicPrerequisites, true);
  assert.equal(eligible.reachesSixPoints, true);

  const missingPrereq = computeChancenkartePoints({
    hasBasicRequirement: false,
    hasLanguageBasic: true,
    hasFinancialMeans: true,
    partialRecognition: true, // +4
    germanLevel: 'B2plus', // +3
    englishC1: true, // +1
    workExperienceYears: '5plus', // +3
    ageGroup: 'under35', // +2
    priorStayGermany6Months: false,
    shortageOccupation: false,
    partnerQualifies: false,
  });
  assert.equal(missingPrereq.points, 13);
  assert.equal(missingPrereq.meetsBasicPrerequisites, false);
  assert.equal(missingPrereq.reachesSixPoints, false);
});

test('news filtering sorts newest first and flags archived articles older than 180 days', () => {
  const nowMs = Date.parse('2026-04-20T12:00:00Z');
  assert.equal(isNewsArticleArchived('2025-01-01T00:00:00Z', nowMs), true);
  assert.equal(isNewsArticleArchived('2026-04-10T00:00:00Z', nowMs), false);

  const articles = [
    ...CURATED_OFFICIAL_NEWS,
    {
      id: 'very-old-item',
      title: 'Archivmeldung 2024',
      summaryDe: 'Ältere Meldung',
      category: 'Aktuelles Deutschland' as const,
      sourceName: 'Archiv',
      sourceUrl: 'https://www.bundesregierung.de/',
      publishedAt: '2024-06-01T00:00:00Z',
      published: true,
    },
  ];

  const activeOnly = filterAndSortNews(articles, {
    query: '',
    category: 'Alle',
    includeArchive: false,
    nowMs,
  });
  assert.equal(activeOnly.some((a) => a.id === 'very-old-item'), false);
  assert.ok(Date.parse(activeOnly[0].publishedAt) >= Date.parse(activeOnly[activeOnly.length - 1].publishedAt));

  const withArchive = filterAndSortNews(articles, {
    query: 'Archivmeldung',
    category: 'Alle',
    includeArchive: true,
    nowMs,
  });
  assert.equal(withArchive.length, 1);
  assert.equal(withArchive[0].id, 'very-old-item');
});

test('sanitizeExternalUrl blocks javascript/data URLs and allows http/https', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeExternalUrl('data:text/html,<b>x</b>'), '');
  assert.equal(sanitizeExternalUrl('https://rabat.diplo.de/'), 'https://rabat.diplo.de/');
  assert.equal(pickLocalized({ de: 'Hallo', ar: 'مرحبا' }, 'ar'), 'مرحبا');
  assert.equal(pickLocalized({ de: 'Hallo', ar: 'مرحبا' }, 'fr'), 'Hallo');
});

test('buildDocxBytes creates a valid OOXML PKZIP archive with escaped user text', () => {
  const bytes = buildDocxBytes('Lebenslauf & Bewerbung', 'Name: Amina <Test>\nErfahrung: Pflege & IT');
  // PKZIP Local File Header signature: 0x50 0x4B 0x03 0x04
  assert.equal(bytes[0], 0x50);
  assert.equal(bytes[1], 0x4b);
  assert.equal(bytes[2], 0x03);
  assert.equal(bytes[3], 0x04);

  const decoded = new TextDecoder().decode(bytes);
  assert.ok(decoded.includes('[Content_Types].xml'));
  assert.ok(decoded.includes('word/document.xml'));
  assert.ok(decoded.includes('Lebenslauf &amp; Bewerbung'));
  assert.ok(decoded.includes('Name: Amina &lt;Test&gt;'));
});
