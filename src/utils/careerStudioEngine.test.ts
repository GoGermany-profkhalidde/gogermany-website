import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CV_TEMPLATE_META,
  CV_TEMPLATE_ORDER,
  DEFAULT_PHOTO_FRAME,
  applyCareerPresetToWorkspace,
  buildDin5008CoverLetter,
  createDefaultCoverLetterInput,
  createDefaultCvData,
  estimateLanguageProficiencyPercent,
  formatDin5008PlainText,
  formatGermanDate,
  normalizeCvTemplateId,
  normalizePhotoFrame,
  syncCoverLetterFromCv,
  validateCoverLetterInput,
  validateCvPhotoFile,
} from './careerStudioEngine';
import { CAREER_PROFESSION_PRESETS } from '../data/careerStudioPresets';

test('validateCvPhotoFile accepts valid JPEG, PNG, and WebP up to 4 MB', () => {
  assert.equal(validateCvPhotoFile({ type: 'image/jpeg', size: 250_000 }).valid, true);
  assert.equal(validateCvPhotoFile({ type: 'image/png', size: 1_500_000 }).valid, true);
  assert.equal(validateCvPhotoFile({ type: 'image/webp', size: 4 * 1024 * 1024 }).valid, true);
});

test('validateCvPhotoFile rejects SVG, PDF, empty, and oversized files', () => {
  assert.equal(validateCvPhotoFile({ type: 'image/svg+xml', size: 1024 }).valid, false);
  assert.equal(validateCvPhotoFile({ type: 'application/pdf', size: 1024 }).valid, false);
  assert.equal(validateCvPhotoFile({ type: 'image/jpeg', size: 0 }).valid, false);
  assert.equal(validateCvPhotoFile({ type: 'image/jpeg', size: 4 * 1024 * 1024 + 1 }).valid, false);
});

test('createDefaultCvData provides structured German CV defaults and realistic language entries', () => {
  const cv = createDefaultCvData({ fullName: 'Amina Bennani', email: 'amina@example.com' });
  assert.equal(cv.fullName, 'Amina Bennani');
  assert.equal(cv.email, 'amina@example.com');
  assert.equal(cv.theme, 'berlin-modern');
  assert.ok(cv.education.length >= 2);
  assert.ok(cv.experience.length >= 2);
  assert.ok(cv.languages.some((l) => /arabisch/i.test(l.language)));
  assert.ok(cv.languages.some((l) => /deutsch/i.test(l.language)));
  assert.ok(cv.languages.some((l) => /französisch/i.test(l.language)));
});

test('all 5 modern design templates exist and legacy theme IDs normalize cleanly', () => {
  assert.equal(CV_TEMPLATE_ORDER.length, 5);
  assert.deepEqual(CV_TEMPLATE_ORDER, [
    'berlin-modern',
    'muenchen-klassik',
    'frankfurt-executive',
    'hamburg-kreativ',
    'kompakt-einseiter',
  ]);
  for (const id of CV_TEMPLATE_ORDER) {
    assert.ok(CV_TEMPLATE_META[id].label.startsWith('Vorlage '));
  }
  assert.equal(normalizeCvTemplateId('classic-navy'), 'berlin-modern');
  assert.equal(normalizeCvTemplateId('modern-anthracite-green'), 'frankfurt-executive');
  assert.equal(normalizeCvTemplateId('hamburg-kreativ'), 'hamburg-kreativ');
  assert.equal(normalizeCvTemplateId('unknown'), 'berlin-modern');
});

test('estimateLanguageProficiencyPercent maps CEFR A1-C2 and Muttersprache monotonically', () => {
  const a1 = estimateLanguageProficiencyPercent('Grundkenntnisse (A1)');
  const a2 = estimateLanguageProficiencyPercent('A2');
  const b1 = estimateLanguageProficiencyPercent('telc B1');
  const b2 = estimateLanguageProficiencyPercent('telc Deutsch B2');
  const c1 = estimateLanguageProficiencyPercent('Fließend (C1)');
  const c2 = estimateLanguageProficiencyPercent('C2');
  const native = estimateLanguageProficiencyPercent('Muttersprache');

  assert.ok(a1 < a2 && a2 < b1 && b1 < b2 && b2 < c1 && c1 < c2 && c2 < native);
  assert.equal(native, 100);
});

test('all 5 profession presets populate CV + matching Cover Letter while preserving uploaded photo and chosen template', () => {
  assert.equal(CAREER_PROFESSION_PRESETS.length, 5);
  const currentCv = createDefaultCvData();
  currentCv.photoDataUrl = 'data:image/png;base64,TEST_PHOTO';
  currentCv.photoFrame = { shape: 'modern-round', zoom: 1.25, offsetX: 48, offsetY: 35 };
  currentCv.theme = 'frankfurt-executive';

  const currentCover = createDefaultCoverLetterInput();
  currentCover.showPhotoInHeader = true;

  for (const preset of CAREER_PROFESSION_PRESETS) {
    const applied = applyCareerPresetToWorkspace(preset.id, currentCv, currentCover, new Date(2026, 4, 10));
    assert.ok(applied);
    assert.equal(applied.cv.photoDataUrl, 'data:image/png;base64,TEST_PHOTO');
    assert.equal(applied.cv.theme, 'frankfurt-executive');
    assert.equal(applied.cv.photoFrame.shape, 'modern-round');
    assert.equal(applied.coverInput.showPhotoInHeader, true);
    assert.ok(applied.cv.education.length >= 2);
    assert.ok(applied.cv.experience.length >= 2);
    assert.ok(applied.cv.languages.length >= 3);
    assert.ok(applied.letter.bodyText.length > 200);
    assert.equal(applied.letter.senderName, applied.cv.fullName);
  }
});

test('validateCoverLetterInput requires applicant name, target role, and organization', () => {
  const base = createDefaultCoverLetterInput();
  assert.equal(validateCoverLetterInput(base), null);
  assert.ok(validateCoverLetterInput({ ...base, applicantName: '' }) !== null);
  assert.ok(validateCoverLetterInput({ ...base, targetRole: ' ' }) !== null);
  assert.ok(validateCoverLetterInput({ ...base, targetOrganization: 'A' }) !== null);
});

test('buildDin5008CoverLetter generates complete DIN-5008 Ausbildung letter with personalized details', () => {
  const input = createDefaultCoverLetterInput();
  const fixedDate = new Date(2026, 2, 15);
  const letter = buildDin5008CoverLetter(
    {
      ...input,
      applicationType: 'ausbildung',
      applicantName: 'Karim Idrissi',
      targetRole: 'Pflegefachmann',
      targetOrganization: 'Charité Berlin',
      contactPerson: 'Frau Dr. Weber',
      languageLevel: 'telc B2',
      previousExperience: 'Praktikum im Krankenhaus Rabat',
      personalMotivation: 'Menschen im Alltag professionell begleiten',
      signatureCity: 'Rabat',
    },
    fixedDate
  );

  assert.equal(letter.senderName, 'Karim Idrissi');
  assert.equal(letter.recipientOrganization, 'Charité Berlin');
  assert.equal(letter.cityAndDate, `Rabat, den ${formatGermanDate(fixedDate)}`);
  assert.equal(letter.subject, 'Bewerbung um einen Ausbildungsplatz als Pflegefachmann');
  assert.equal(letter.salutation, 'Sehr geehrte Frau Dr. Weber,');
  assert.match(letter.bodyText, /Praktikum im Krankenhaus Rabat/);
  assert.match(letter.bodyText, /telc B2/);
  assert.match(letter.bodyText, /Menschen im Alltag professionell begleiten/);
  assert.equal(letter.closing, 'Mit freundlichen Grüßen');
  assert.equal(letter.signatureName, 'Karim Idrissi');
});

test('buildDin5008CoverLetter adapts subject and phrasing for Studium and Arbeitsplatz', () => {
  const base = createDefaultCoverLetterInput();

  const studiumLetter = buildDin5008CoverLetter({
    ...base,
    applicationType: 'studium',
    targetRole: 'Bachelor Informatik',
    targetOrganization: 'TU München',
    contactPerson: '',
  });
  assert.match(studiumLetter.subject, /Motivationsschreiben.*Bachelor Informatik/);
  assert.equal(studiumLetter.salutation, 'Sehr geehrte Damen und Herren,');

  const jobLetter = buildDin5008CoverLetter({
    ...base,
    applicationType: 'arbeitsplatz',
    targetRole: 'Mechatroniker',
    targetOrganization: 'Siemens AG',
    contactPerson: 'Herr Müller',
  });
  assert.equal(jobLetter.subject, 'Bewerbung als Mechatroniker');
  assert.equal(jobLetter.salutation, 'Sehr geehrter Herr Müller,');
});

test('syncCoverLetterFromCv transfers applicant contact, German level, and experience cleanly', () => {
  const cv = createDefaultCvData({ fullName: 'Salma Tazi', email: 'salma@example.com' });
  cv.goal = 'studium';
  cv.signatureCity = 'Marrakesch';
  const synced = syncCoverLetterFromCv(createDefaultCoverLetterInput(), cv);

  assert.equal(synced.applicationType, 'studium');
  assert.equal(synced.applicantName, 'Salma Tazi');
  assert.equal(synced.applicantEmail, 'salma@example.com');
  assert.equal(synced.signatureCity, 'Marrakesch');
  assert.match(synced.languageLevel, /telc B2/);
  assert.match(synced.previousExperience, /Clinique Al Amal/);
});

test('formatDin5008PlainText outputs clean multi-block DIN-5008 text for clipboard copy', () => {
  const letter = buildDin5008CoverLetter(createDefaultCoverLetterInput(), new Date(2026, 4, 10));
  const plain = formatDin5008PlainText(letter);
  assert.match(plain, /Youssef El Mansouri/);
  assert.match(plain, /Universitätsklinikum Köln/);
  assert.match(plain, /Casablanca, den 10\.05\.2026/);
  assert.match(plain, /Bewerbung um einen Ausbildungsplatz als Pflegefachmann/);
  assert.match(plain, /Mit freundlichen Grüßen/);
});

test('normalizePhotoFrame clamps zoom/offsets and defaults shape safely', () => {
  assert.deepEqual(normalizePhotoFrame(undefined), DEFAULT_PHOTO_FRAME);
  assert.deepEqual(
    normalizePhotoFrame({ shape: 'modern-round', zoom: 3.5, offsetX: -12, offsetY: 140 }),
    { shape: 'modern-round', zoom: 1.8, offsetX: 0, offsetY: 100 }
  );
  assert.equal(createDefaultCvData().photoFrame.shape, 'classic-rect');
  assert.equal(createDefaultCoverLetterInput().showPhotoInHeader, true);
});
