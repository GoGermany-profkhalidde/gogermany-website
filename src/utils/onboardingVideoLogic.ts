export type OnboardingStepIconKey =
  | 'register'
  | 'learning-center'
  | 'exam-center'
  | 'deutschland-center'
  | 'vip-portal';

export interface OnboardingVideoStep {
  id: string;
  stepNumber: number;
  icon: OnboardingStepIconKey;
  accentGradient: string;
  badgeDe: string;
  titleDe: string;
  titleAr: string;
  narrationDe: string;
  explanationAr: string;
  highlightsDe: string[];
}

export const ONBOARDING_WHATSAPP_NUMBER = '+212607949632';
export const ONBOARDING_WHATSAPP_URL = 'https://wa.me/212607949632';

export const ONBOARDING_VIDEO_STEPS: OnboardingVideoStep[] = [
  {
    id: 'step-1-registrierung',
    stepNumber: 1,
    icon: 'register',
    accentGradient: 'from-amber-400 to-yellow-500',
    badgeDe: 'Schritt 1 · Start',
    titleDe: 'Registrierung & Freischaltung',
    titleAr: 'التسجيل وتفعيل الحساب',
    narrationDe:
      'Schritt 1: Registriere dich kostenlos mit deinem Namen. Sobald Prof. Khalid deinen Account freischaltet, erhältst du beim Einloggen sofort deine Bestätigung.',
    explanationAr:
      'الخطوة 1: سجل حسابك مجاناً باسمك. بمجرد تفعيل حسابك من طرف الأستاذ خالد، ستظهر لك رسالة التفعيل فور تسجيل الدخول.',
    highlightsDe: [
      'Kostenlose Registrierung nur mit deinem Namen',
      'Persönliche Freischaltung durch Prof. Khalid',
      'Sofortige Bestätigung beim Einloggen',
    ],
  },
  {
    id: 'step-2-lernzentrum',
    stepNumber: 2,
    icon: 'learning-center',
    accentGradient: 'from-rose-500 to-red-600',
    badgeDe: 'Schritt 2 · Lernen',
    titleDe: 'Deutsch-Lernzentrum (A1–C2 & Video-Lektionen)',
    titleAr: 'مركز تعلم الألمانية (A1–C2 ودروس الفيديو)',
    narrationDe:
      'Schritt 2: Öffne das Deutsch-Lernzentrum mit 30 Themenbereichen und interaktiven Video-Lektionen von A1 bis C2 inklusive Sprachausgabe.',
    explanationAr:
      'الخطوة 2: ادخل إلى مركز تعلم اللغة الألمانية (30 مجالاً تعليمياً ودروس فيديو تفاعلية بالصوت من A1 إلى C2).',
    highlightsDe: [
      '30 strukturierte Themenbereiche (A1–C2)',
      'Interaktive Video-Lektionen direkt im Browser',
      'Klare deutsche Sprachausgabe (1.0x & 0.75x)',
    ],
  },
  {
    id: 'step-3-pruefungszentrum',
    stepNumber: 3,
    icon: 'exam-center',
    accentGradient: 'from-amber-500 to-orange-500',
    badgeDe: 'Schritt 3 · Prüfung',
    titleDe: 'Prüfungszentrum (Goethe · telc · ÖSD)',
    titleAr: 'مركز الامتحانات (Goethe · telc · ÖSD)',
    narrationDe:
      'Schritt 3: Trainiere im Prüfungszentrum mit echten Modelltests für Goethe, telc und ÖSD inklusive Timer und Musterlösungen.',
    explanationAr:
      'الخطوة 3: تدرب في مركز الامتحانات على نماذج حقيقية لامتحانات غوته وتيلك مع المؤقت والحلول النموذجية.',
    highlightsDe: [
      'Modelltests für Goethe, telc & ÖSD',
      'Realistischer Prüfungs-Timer',
      'Direkte Auswertung & Musterlösungen',
    ],
  },
  {
    id: 'step-4-deutschland-zentrum',
    stepNumber: 4,
    icon: 'deutschland-center',
    accentGradient: 'from-emerald-500 to-teal-500',
    badgeDe: 'Schritt 4 · Zukunft',
    titleDe: 'Deutschland-Zentrum & Interview-Trainer',
    titleAr: 'مركز ألمانيا ومدرب المقابلات',
    narrationDe:
      'Schritt 4: Entdecke im Deutschland-Zentrum offizielle Wege zu Ausbildung, Studium und Visum ohne Vermittler sowie den Video-Interview-Trainer mit 15 Fragen.',
    explanationAr:
      'الخطوة 4: اكتشف في مركز ألمانيا الطرق الرسمية للتكوين المهني والدراسة والتأشيرة بدون وسطاء، بالإضافة إلى مدرب المقابلات.',
    highlightsDe: [
      'Ausbildung, Studium & Visum ohne Vermittler',
      'Offizielle Portale & geprüfte Adressen',
      'Video-Interview-Trainer mit 15 Fragen',
    ],
  },
  {
    id: 'step-5-vip-bereich',
    stepNumber: 5,
    icon: 'vip-portal',
    accentGradient: 'from-violet-500 to-indigo-500',
    badgeDe: 'Schritt 5 · VIP & Beratung',
    titleDe: 'VIP-Bereich & Persönliche Beratung',
    titleAr: 'بوابة VIP والاستشارة الفردية',
    narrationDe:
      'Schritt 5: Nutze das VIP-Portal für gezielte B1/B2-Prüfungsvorbereitung und 1:1-Beratung mit Prof. Khalid.',
    explanationAr:
      'الخطوة 5: استفد من بوابة VIP للتحضير المكثف لامتحانات B1 و B2 والاستشارة الفردية مع الأستاذ خالد.',
    highlightsDe: [
      'Gezielte B1/B2-Prüfungsvorbereitung',
      'Persönliche 1:1-Beratung mit Prof. Khalid',
      'Direkte Unterstützung über WhatsApp',
    ],
  },
];

export function clampOnboardingStep(stepIndex: number): number {
  const maxIndex = ONBOARDING_VIDEO_STEPS.length - 1;
  if (!Number.isFinite(stepIndex)) return 0;
  return Math.max(0, Math.min(maxIndex, Math.trunc(stepIndex)));
}

export function computeOnboardingProgressPercent(stepIndex: number): number {
  const clamped = clampOnboardingStep(stepIndex);
  return Math.round(((clamped + 1) / ONBOARDING_VIDEO_STEPS.length) * 100);
}

export function isFinalOnboardingStep(stepIndex: number): boolean {
  return clampOnboardingStep(stepIndex) === ONBOARDING_VIDEO_STEPS.length - 1;
}

export function estimateOnboardingSpeechDurationMs(
  textDe: string,
  speechRate: 0.95 | 0.8 = 0.95
): number {
  const words = textDe.trim().split(/\s+/).filter(Boolean).length;
  const baseMs = Math.max(3600, words * 440 + 1200);
  return Math.round(speechRate === 0.8 ? baseMs * 1.25 : baseMs);
}
