import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildCourseSelectionSummary,
  buildLiveCoursesAdviceWhatsAppHref,
  buildRegistrationWhatsAppHref,
  formatCoursePriceLabel,
  formatCourseScheduleLabel,
  getCoursesByCategory,
  buildLiveCoursePdfDocumentModel,
  LIVE_COURSE_BY_ARRANGEMENT,
  LIVE_COURSE_LEVEL_OPTIONS,
  LIVE_COURSE_MATRIX,
  LIVE_COURSE_PAYMENT_METHODS,
  LIVE_COURSE_PROGRAMS,
  toggleExpandedProgramId,
  validateLiveCourseRegistration,
} from './liveCourseCatalogLogic';

test('buildLiveCoursePdfDocumentModel generates dynamic A4 letterhead content for each of the 4 courses without fixed prices/times', () => {
  for (const program of LIVE_COURSE_PROGRAMS) {
    const model = buildLiveCoursePdfDocumentModel(program);
    assert.equal(model.programId, program.id);
    assert.equal(model.letterheadTitle, 'GoGermany – Deutsch lernen mit Prof. Khalid');
    assert.equal(
      model.letterheadSubtitle,
      'www.gogermany.club · Live-Online-Kurse & Prüfungsvorbereitung'
    );
    assert.equal(model.watermarkText, 'GoGermany');
    assert.equal(model.courseTitleDe, program.titleDe);
    assert.equal(model.courseTitleAr, program.titleAr);
    assert.equal(model.suitableForDe, program.suitableForDe);
    assert.equal(model.suitableForAr, program.suitableForAr);
    assert.ok(model.includedItems.length >= 4);
    assert.ok(
      model.includedItems.some((item) => item.de.includes('Zoom') && item.de.includes('Meet'))
    );
    assert.ok(
      model.includedItems.some((item) => item.de.includes('PDF-Arbeitsblätter'))
    );
    assert.ok(
      model.includedItems.some((item) => item.de.includes('gogermany.club'))
    );
    assert.ok(
      model.includedItems.some((item) => item.de.includes('Zweisprachige Erklärungen'))
    );
    assert.equal(
      model.timesAndPricesText,
      'Individuell nach Absprache mit Prof. Khalid (حسب الاتفاق)'
    );
    assert.equal(
      model.nextStepDe,
      'Schreib mir kurz auf WhatsApp mit dem Kurstitel, dann klären wir Gruppe, Uhrzeit und Preis.'
    );
    assert.ok(model.nextStepAr.includes('واتساب'));
    assert.ok(model.footerContactLine.includes('WhatsApp'));
    assert.ok(model.footerContactLine.includes('Telegram'));
    assert.ok(model.footerContactLine.includes('@prof.khalid.de'));
    assert.ok(model.footerContactLine.includes('www.gogermany.club'));
    assert.equal(model.footerArrangementNote, 'Zeit & Preis nach Absprache');

    const serialized = JSON.stringify(model);
    assert.equal(/\b(EUR|MAD)\b|€/.test(serialized), false);
    assert.equal(/\b\d{2}:\d{2}\b/.test(serialized), false);
  }
});

test('LIVE_COURSE_PROGRAMS defines all 4 requested courses with DE+AR included details, suitableFor, and "nach Absprache (حسب الاتفاق)"', () => {
  assert.deepEqual(
    LIVE_COURSE_PROGRAMS.map((p) => p.titleDe),
    [
      'Live-Gruppenkurse (A1–C1)',
      'Prüfungsvorbereitung Live (telc / Goethe / ÖSD)',
      'Einzelunterricht (1:1 Coaching)',
      'Konversation & Grammatik-Boost',
    ]
  );

  for (const program of LIVE_COURSE_PROGRAMS) {
    assert.ok(
      program.shortHighlightsDe.length >= 2 && program.shortHighlightsDe.length <= 3,
      `${program.id} has 2–3 short highlights`
    );
    for (const bullet of program.shortHighlightsDe) {
      assert.ok(bullet.length <= 42, `Short bullet stays compact: ${bullet}`);
    }
    assert.ok(program.includedDe.length >= 3, `${program.id} has >= 3 DE included items`);
    assert.ok(program.includedAr.length >= 3, `${program.id} has >= 3 AR included items`);
    const joinedDe = program.includedDe.join(' ');
    assert.ok(joinedDe.includes('Zoom') || joinedDe.includes('Meet'));
    assert.ok(joinedDe.includes('PDF-Arbeitsblätter'));
    assert.ok(joinedDe.includes('gogermany.club'));
    assert.ok(program.suitableForDe.length > 20);
    assert.ok(program.suitableForAr.length > 20);
    assert.equal(program.scheduleAndPriceDe, 'nach Absprache');
    assert.equal(program.scheduleAndPriceAr, 'حسب الاتفاق');

    const serialized = JSON.stringify(program);
    assert.equal(/\b(EUR|MAD)\b|€/.test(serialized), false, `No fixed currency in ${program.id}`);
    assert.equal(/\b\d{2}:\d{2}\b/.test(serialized), false, `No fixed clock times in ${program.id}`);
  }

  assert.equal(
    toggleExpandedProgramId(null, 'program-einzelunterricht'),
    'program-einzelunterricht'
  );
  assert.equal(
    toggleExpandedProgramId('program-einzelunterricht', 'program-einzelunterricht'),
    null
  );
  assert.equal(
    toggleExpandedProgramId('program-einzelunterricht', 'program-live-gruppenkurse'),
    'program-live-gruppenkurse'
  );
});

test('All courses in Category 1 (A1–C2) and Category 2 (telc/Goethe/ÖSD) show "nach Absprache" / "حسب الاتفاق" without fixed EUR/MAD prices or fixed times', () => {
  const intensiveCourses = getCoursesByCategory('intensive-evening');
  assert.deepEqual(
    intensiveCourses.map((c) => c.levelCode),
    ['A1', 'A2', 'B1', 'B2', 'C1/C2']
  );

  const examCourses = getCoursesByCategory('exam-prep');
  assert.deepEqual(
    examCourses.map((c) => c.titleDe),
    [
      'B1 telc Spezial',
      'B2 telc MASTERCLASS',
      'Goethe / ÖSD Prüfungstraining',
    ]
  );

  for (const course of LIVE_COURSE_MATRIX) {
    assert.equal(formatCoursePriceLabel(course), 'nach Absprache');
    assert.equal(course.priceLabelAr, 'حسب الاتفاق');
    assert.equal(formatCourseScheduleLabel(course), 'nach Absprache');
    assert.equal(course.scheduleLabelAr, 'حسب الاتفاق');

    const serialized = JSON.stringify(course);
    assert.equal(/\b(EUR|MAD)\b|€/.test(serialized), false, `No fixed currency in ${course.id}`);
    assert.equal(/\d{2}:\d{2}/.test(serialized), false, `No fixed clock times in ${course.id}`);
  }

  assert.equal(
    LIVE_COURSE_BY_ARRANGEMENT.noticeDe,
    'Zeiten und Preise für Live-Gruppenkurse sowie Einzel- oder Prüfungstraining werden individuell nach Absprache mit Prof. Khalid festgelegt.'
  );
  assert.ok(LIVE_COURSE_BY_ARRANGEMENT.noticeAr.includes('حسب الاتفاق'));
});

test('buildCourseSelectionSummary combines optional course and schedule note cleanly with Firestore-safe default', () => {
  assert.equal(
    buildCourseSelectionSummary('', ''),
    'Live-Kurs · nach Absprache'
  );
  assert.equal(
    buildCourseSelectionSummary('B2 telc MASTERCLASS', ''),
    'B2 telc MASTERCLASS · nach Absprache'
  );
  assert.equal(
    buildCourseSelectionSummary('B2 telc MASTERCLASS', 'Abends ab 19 Uhr'),
    'B2 telc MASTERCLASS · Abends ab 19 Uhr'
  );
  assert.equal(
    buildCourseSelectionSummary('', 'Wochenende bevorzugt'),
    'Nach Absprache · Wochenende bevorzugt'
  );
});

test('validateLiveCourseRegistration allows optional schedule note and enforces required contact fields', () => {
  // Missing contact fields rejected, but empty schedule note does NOT cause an error
  const emptyRes = validateLiveCourseRegistration({
    selectedCourseTitle: '',
    preferredScheduleNote: '',
    fullName: '',
    email: 'invalid',
    emailConfirm: '',
    phoneWhatsapp: '123',
    currentLevel: 'B1',
    paymentMethod: 'Banküberweisung (Marokko)',
  });
  assert.equal(emptyRes.ok, false);
  assert.equal(emptyRes.errors.courseSelection, undefined);
  assert.equal(emptyRes.errors.preferredScheduleNote, undefined);
  assert.ok(emptyRes.errors.fullName);
  assert.ok(emptyRes.errors.email);
  assert.ok(emptyRes.errors.phoneWhatsapp);

  // Valid submission with empty optional schedule note succeeds cleanly
  const validOptionalRes = validateLiveCourseRegistration({
    selectedCourseTitle: '',
    preferredScheduleNote: '',
    fullName: '  Youssef El Amrani  ',
    email: 'Youssef@Example.com ',
    emailConfirm: 'youssef@example.com',
    phoneWhatsapp: '+212 6 55 44 33 22',
    currentLevel: 'Weiß ich noch nicht',
    paymentMethod: 'Online-Zahlung',
  });
  assert.equal(validOptionalRes.ok, true);
  assert.equal(validOptionalRes.value?.courseSelection, 'Live-Kurs · nach Absprache');
  assert.equal(validOptionalRes.value?.preferredScheduleNote, '');
  assert.equal(validOptionalRes.value?.fullName, 'Youssef El Amrani');
  assert.equal(validOptionalRes.value?.email, 'youssef@example.com');

  // Mismatched confirmation email still rejected
  const mismatchRes = validateLiveCourseRegistration({
    preferredScheduleNote: 'Abends',
    fullName: 'Sara Benali',
    email: 'sara@example.com',
    emailConfirm: 'other@example.com',
    phoneWhatsapp: '+212 6 12 34 56 78',
    currentLevel: 'A2',
    paymentMethod: 'Cash Plus / Wafacash',
  });
  assert.equal(mismatchRes.ok, false);
  assert.ok(mismatchRes.errors.emailConfirm);
});

test('Level dropdown and payment methods match required options verbatim', () => {
  assert.deepEqual(LIVE_COURSE_LEVEL_OPTIONS, [
    'A1',
    'A2',
    'B1',
    'B2',
    'C1',
    'Weiß ich noch nicht',
  ]);
  assert.deepEqual(
    LIVE_COURSE_PAYMENT_METHODS.map((m) => m.id),
    [
      'Banküberweisung (Marokko)',
      'Cash Plus / Wafacash',
      'Online-Zahlung',
    ]
  );
});

test('WhatsApp consultation and registration confirmation URLs encode fields safely', () => {
  const adviceUrl = buildLiveCoursesAdviceWhatsAppHref('B1 Mittelstufe · Live-Kurs');
  assert.match(adviceUrl, /^https:\/\/wa\.me\/212607949632\?text=/);
  assert.ok(decodeURIComponent(adviceUrl).includes('nach Absprache'));

  const regUrl = buildRegistrationWhatsAppHref({
    referenceCode: 'GG-AB12CD',
    courseSelection: 'B2 telc MASTERCLASS · Abends ab 19 Uhr',
    selectedCourseTitle: 'B2 telc MASTERCLASS',
    preferredScheduleNote: 'Abends ab 19 Uhr',
    courseId: 'exam-b2-telc-masterclass',
    slotId: 'nach-absprache',
    fullName: 'Amina Idrissi',
    email: 'amina@example.com',
    phoneWhatsapp: '+212 6 11 22 33 44',
    currentLevel: 'B1',
    paymentMethod: 'Cash Plus / Wafacash',
  });
  const decoded = decodeURIComponent(regUrl);
  assert.ok(decoded.includes('GG-AB12CD'));
  assert.ok(decoded.includes('B2 telc MASTERCLASS'));
  assert.ok(decoded.includes('Cash Plus / Wafacash'));
  assert.ok(decoded.includes('Amina Idrissi'));
});
