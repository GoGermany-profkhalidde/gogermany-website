import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampOnboardingStep,
  computeOnboardingProgressPercent,
  estimateOnboardingSpeechDurationMs,
  isFinalOnboardingStep,
  ONBOARDING_VIDEO_STEPS,
  ONBOARDING_WHATSAPP_NUMBER,
  ONBOARDING_WHATSAPP_URL,
} from './onboardingVideoLogic';

test('ONBOARDING_VIDEO_STEPS defines all 5 bilingual walkthrough scenes with exact German and Arabic texts', () => {
  assert.equal(ONBOARDING_VIDEO_STEPS.length, 5);
  assert.deepEqual(
    ONBOARDING_VIDEO_STEPS.map((s) => s.stepNumber),
    [1, 2, 3, 4, 5]
  );

  assert.equal(
    ONBOARDING_VIDEO_STEPS[0].narrationDe,
    'Schritt 1: Registriere dich kostenlos mit deinem Namen. Sobald Prof. Khalid deinen Account freischaltet, erhältst du beim Einloggen sofort deine Bestätigung.'
  );
  assert.equal(
    ONBOARDING_VIDEO_STEPS[0].explanationAr,
    'الخطوة 1: سجل حسابك مجاناً باسمك. بمجرد تفعيل حسابك من طرف الأستاذ خالد، ستظهر لك رسالة التفعيل فور تسجيل الدخول.'
  );

  assert.equal(
    ONBOARDING_VIDEO_STEPS[1].narrationDe,
    'Schritt 2: Öffne das Deutsch-Lernzentrum mit 30 Themenbereichen und interaktiven Video-Lektionen von A1 bis C2 inklusive Sprachausgabe.'
  );
  assert.equal(
    ONBOARDING_VIDEO_STEPS[1].explanationAr,
    'الخطوة 2: ادخل إلى مركز تعلم اللغة الألمانية (30 مجالاً تعليمياً ودروس فيديو تفاعلية بالصوت من A1 إلى C2).'
  );

  assert.equal(
    ONBOARDING_VIDEO_STEPS[2].narrationDe,
    'Schritt 3: Trainiere im Prüfungszentrum mit echten Modelltests für Goethe, telc und ÖSD inklusive Timer und Musterlösungen.'
  );
  assert.equal(
    ONBOARDING_VIDEO_STEPS[2].explanationAr,
    'الخطوة 3: تدرب في مركز الامتحانات على نماذج حقيقية لامتحانات غوته وتيلك مع المؤقت والحلول النموذجية.'
  );

  assert.equal(
    ONBOARDING_VIDEO_STEPS[3].narrationDe,
    'Schritt 4: Entdecke im Deutschland-Zentrum offizielle Wege zu Ausbildung, Studium und Visum ohne Vermittler sowie den Video-Interview-Trainer mit 15 Fragen.'
  );
  assert.equal(
    ONBOARDING_VIDEO_STEPS[3].explanationAr,
    'الخطوة 4: اكتشف في مركز ألمانيا الطرق الرسمية للتكوين المهني والدراسة والتأشيرة بدون وسطاء، بالإضافة إلى مدرب المقابلات.'
  );

  assert.equal(
    ONBOARDING_VIDEO_STEPS[4].narrationDe,
    'Schritt 5: Nutze das VIP-Portal für gezielte B1/B2-Prüfungsvorbereitung und 1:1-Beratung mit Prof. Khalid.'
  );
  assert.equal(
    ONBOARDING_VIDEO_STEPS[4].explanationAr,
    'الخطوة 5: استفد من بوابة VIP للتحضير المكثف لامتحانات B1 و B2 والاستشارة الفردية مع الأستاذ خالد.'
  );
});

test('step clamping, progress percent, final step detection, speech duration, and WhatsApp contact work accurately', () => {
  assert.equal(clampOnboardingStep(-3), 0);
  assert.equal(clampOnboardingStep(2), 2);
  assert.equal(clampOnboardingStep(99), 4);

  assert.equal(computeOnboardingProgressPercent(0), 20);
  assert.equal(computeOnboardingProgressPercent(2), 60);
  assert.equal(computeOnboardingProgressPercent(4), 100);

  assert.equal(isFinalOnboardingStep(0), false);
  assert.equal(isFinalOnboardingStep(3), false);
  assert.equal(isFinalOnboardingStep(4), true);

  const normalMs = estimateOnboardingSpeechDurationMs(ONBOARDING_VIDEO_STEPS[0].narrationDe, 1.0);
  const slowMs = estimateOnboardingSpeechDurationMs(ONBOARDING_VIDEO_STEPS[0].narrationDe, 0.75);
  assert.ok(slowMs > normalMs);

  assert.equal(ONBOARDING_WHATSAPP_NUMBER, '+212607949632');
  assert.equal(ONBOARDING_WHATSAPP_URL, 'https://wa.me/212607949632');
});
