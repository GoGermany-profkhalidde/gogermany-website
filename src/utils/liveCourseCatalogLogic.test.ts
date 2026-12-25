import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildLiveCoursesAdviceWhatsAppHref,
  buildRegistrationWhatsAppHref,
  formatCoursePriceLabel,
  formatSelectedCourseSlot,
  getCoursesByCategory,
  LIVE_COURSE_LEVEL_OPTIONS,
  LIVE_COURSE_PAYMENT_METHODS,
  validateLiveCourseRegistration,
} from './liveCourseCatalogLogic';

test('Category 1 includes A1, A2, B1, B2, C1/C2 rows with MAD/EUR prices and clickable schedule slots', () => {
  const intensiveCourses = getCoursesByCategory('intensive-evening');
  assert.deepEqual(
    intensiveCourses.map((c) => c.levelCode),
    ['A1', 'A2', 'B1', 'B2', 'C1/C2']
  );

  for (const course of intensiveCourses) {
    assert.ok(course.priceMad > 0, `Expected MAD price for ${course.id}`);
    assert.ok(course.priceEur > 0, `Expected EUR price for ${course.id}`);
    assert.ok(course.slots.length >= 2, `Expected >=2 schedule chips for ${course.id}`);
    assert.match(formatCoursePriceLabel(course), /MAD \/ \d+ €/);
  }
});

test('Category 2 includes B1 telc Spezial, B2 telc MASTERCLASS, and Goethe / ÖSD Prüfungstraining', () => {
  const examCourses = getCoursesByCategory('exam-prep');
  assert.deepEqual(
    examCourses.map((c) => c.titleDe),
    [
      'B1 telc Spezial',
      'B2 telc MASTERCLASS',
      'Goethe / ÖSD Prüfungstraining',
    ]
  );

  for (const course of examCourses) {
    assert.ok(course.slots.length >= 2);
  }
});

test('formatSelectedCourseSlot builds clear pre-filled course + schedule label', () => {
  const examCourses = getCoursesByCategory('exam-prep');
  const b2Masterclass = examCourses[1];
  const label = formatSelectedCourseSlot(b2Masterclass, b2Masterclass.slots[0]);
  assert.equal(label, 'B2 telc MASTERCLASS · Di & Do · 19:00–21:00');
});

test('validateLiveCourseRegistration enforces required fields, email confirmation match, phone, level, and payment method', () => {
  // Missing fields rejected
  const emptyRes = validateLiveCourseRegistration({
    courseSelection: '',
    fullName: '',
    email: 'invalid',
    emailConfirm: '',
    phoneWhatsapp: '123',
    currentLevel: 'B1',
    paymentMethod: 'Banküberweisung (Marokko)',
  });
  assert.equal(emptyRes.ok, false);
  assert.ok(emptyRes.errors.courseSelection);
  assert.ok(emptyRes.errors.fullName);
  assert.ok(emptyRes.errors.email);
  assert.ok(emptyRes.errors.phoneWhatsapp);

  // Mismatched confirmation email rejected
  const mismatchRes = validateLiveCourseRegistration({
    courseSelection: 'B1 telc Spezial · Mo/Mi/Fr · 19:30–21:15',
    fullName: 'Sara Benali',
    email: 'sara@example.com',
    emailConfirm: 'other@example.com',
    phoneWhatsapp: '+212 6 12 34 56 78',
    currentLevel: 'A2',
    paymentMethod: 'Cash Plus / Wafacash',
  });
  assert.equal(mismatchRes.ok, false);
  assert.ok(mismatchRes.errors.emailConfirm);

  // Valid submission passes cleanly
  const validRes = validateLiveCourseRegistration({
    courseSelection: 'B2 telc MASTERCLASS · Di & Do · 19:00–21:00',
    courseId: 'exam-b2-telc-masterclass',
    slotId: 'b2-telc-di-do',
    fullName: '  Youssef El Amrani  ',
    email: 'Youssef@Example.com ',
    emailConfirm: 'youssef@example.com',
    phoneWhatsapp: '+212 6 55 44 33 22',
    currentLevel: 'Weiß ich noch nicht',
    paymentMethod: 'Online-Zahlung',
  });
  assert.equal(validRes.ok, true);
  assert.equal(validRes.value?.fullName, 'Youssef El Amrani');
  assert.equal(validRes.value?.email, 'youssef@example.com');
  assert.equal(validRes.value?.currentLevel, 'Weiß ich noch nicht');
  assert.equal(validRes.value?.paymentMethod, 'Online-Zahlung');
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
  const adviceUrl = buildLiveCoursesAdviceWhatsAppHref('B1 Mittelstufe · Mo–Fr · 18:00–20:00');
  assert.match(adviceUrl, /^https:\/\/wa\.me\/212607949632\?text=/);
  assert.ok(decodeURIComponent(adviceUrl).includes('B1 Mittelstufe'));

  const regUrl = buildRegistrationWhatsAppHref({
    referenceCode: 'GG-AB12CD',
    courseSelection: 'B2 telc MASTERCLASS · Di & Do · 19:00–21:00',
    courseId: 'exam-b2-telc-masterclass',
    slotId: 'b2-telc-di-do',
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
