import type {
  VideoExampleSentence,
  VideoHighlightColor,
  VideoLessonLevel,
  VideoNarrationStep,
  VideoSceneType,
  VideoSpeechRate,
  VideoStudioLesson,
} from '../types/videoStudio';

export interface VideoSceneMeta {
  index: number;
  type: VideoSceneType;
  labelDe: string;
  labelAr: string;
}

export const VIDEO_SCENE_META: VideoSceneMeta[] = [
  { index: 0, type: 'intro', labelDe: '1. Intro', labelAr: 'المقدمة' },
  { index: 1, type: 'grammar', labelDe: '2. Regel', labelAr: 'القاعدة' },
  { index: 2, type: 'examples', labelDe: '3. Beispiele', labelAr: 'الأمثلة' },
  { index: 3, type: 'exam-tip', labelDe: '4. Prüfungs-Tipp', labelAr: 'نصيحة الامتحان' },
  { index: 4, type: 'quiz', labelDe: '5. Quiz', labelAr: 'الاختبار' },
];

export const VALID_VIDEO_LEVELS: VideoLessonLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const VALID_HIGHLIGHT_COLORS: VideoHighlightColor[] = ['gold', 'emerald', 'sky', 'rose'];

/**
 * Estimate natural reading duration in milliseconds for fallback playback when
 * Web Speech API is muted or unavailable.
 */
export function estimateGermanSpeechMs(textDe: string, rate: VideoSpeechRate = 0.95): number {
  const words = textDe.trim().split(/\s+/).filter(Boolean).length;
  const baseMs = Math.max(2200, Math.round(words * 460 + 900));
  return Math.round(baseMs / (rate === 0.8 ? 0.8 : 0.95));
}

/**
 * Build the ordered list of German narration steps for a given scene index (0..4).
 */
export function buildSceneNarrationSteps(
  lesson: VideoStudioLesson,
  sceneIndex: number,
  rate: VideoSpeechRate = 0.95
): VideoNarrationStep[] {
  const clampedScene = Math.max(0, Math.min(VIDEO_SCENE_META.length - 1, sceneIndex));
  const meta = VIDEO_SCENE_META[clampedScene];

  if (meta.type === 'intro') {
    const lines =
      lesson.intro.narrationDe.length > 0
        ? lesson.intro.narrationDe
        : [lesson.intro.headlineDe, lesson.intro.taglineDe].filter(Boolean);
    return lines.map((textDe, stepIndex) => ({
      sceneIndex: 0,
      sceneType: 'intro',
      stepIndex,
      textDe,
      fallbackDurationMs: estimateGermanSpeechMs(textDe, rate),
    }));
  }

  if (meta.type === 'grammar') {
    const lines =
      lesson.grammar.narrationDe.length > 0
        ? lesson.grammar.narrationDe
        : [lesson.grammar.headingDe, ...lesson.grammar.rulePointsDe].filter(Boolean);
    return lines.map((textDe, stepIndex) => ({
      sceneIndex: 1,
      sceneType: 'grammar',
      stepIndex,
      textDe,
      fallbackDurationMs: estimateGermanSpeechMs(textDe, rate),
    }));
  }

  if (meta.type === 'examples') {
    return lesson.examples.sentences.map((sentence, stepIndex) => ({
      sceneIndex: 2,
      sceneType: 'examples',
      stepIndex,
      textDe: sentence.fullDe,
      exampleIndex: stepIndex,
      fallbackDurationMs: estimateGermanSpeechMs(sentence.fullDe, rate),
    }));
  }

  if (meta.type === 'exam-tip') {
    const lines =
      lesson.examTip.narrationDe.length > 0
        ? lesson.examTip.narrationDe
        : [lesson.examTip.tipTitleDe, lesson.examTip.tipBodyDe].filter(Boolean);
    return lines.map((textDe, stepIndex) => ({
      sceneIndex: 3,
      sceneType: 'exam-tip',
      stepIndex,
      textDe,
      fallbackDurationMs: estimateGermanSpeechMs(textDe, rate),
    }));
  }

  // Scene 4: Quiz intro narration (stops on quiz so learner can answer interactively)
  const quizText = `Abschluss-Quiz: ${lesson.quiz.questionDe}`;
  return [
    {
      sceneIndex: 4,
      sceneType: 'quiz',
      stepIndex: 0,
      textDe: quizText,
      fallbackDurationMs: estimateGermanSpeechMs(quizText, rate),
    },
  ];
}

/**
 * Compute smooth timeline progress percentage across all 5 scenes (0..100).
 */
export function computeVideoProgressPercent(
  sceneIndex: number,
  stepIndex: number,
  totalStepsInScene: number,
  totalScenes: number = VIDEO_SCENE_META.length
): number {
  if (totalScenes <= 0) return 0;
  const safeScene = Math.max(0, Math.min(totalScenes - 1, sceneIndex));
  const safeTotalSteps = Math.max(1, totalStepsInScene);
  const safeStep = Math.max(0, Math.min(safeTotalSteps - 1, stepIndex));
  const fractionalScene = safeScene + (safeStep + 1) / safeTotalSteps;
  return Math.max(0, Math.min(100, Math.round((fractionalScene / totalScenes) * 100)));
}

export function evaluateVideoQuizAnswer(
  quiz: VideoStudioLesson['quiz'],
  selectedIndex: number
): { isCorrect: boolean; correctIndex: number } {
  return {
    isCorrect: selectedIndex === quiz.correctIndex,
    correctIndex: quiz.correctIndex,
  };
}

/**
 * Get the strictly Arabic explanation text matching the active scene.
 */
export function getArabicExplanationForScene(
  lesson: VideoStudioLesson,
  sceneIndex: number
): string {
  switch (sceneIndex) {
    case 0:
      return lesson.intro.explanationAr;
    case 1:
      return lesson.grammar.explanationAr;
    case 2:
      return lesson.examples.explanationAr;
    case 3:
      return lesson.examTip.explanationAr;
    case 4:
      return lesson.quiz.questionAr;
    default:
      return lesson.intro.explanationAr;
  }
}

/**
 * Build a Firestore-safe document ID matching `^[a-zA-Z0-9_-]{3,80}$`.
 */
export function slugifyVideoLessonId(
  titleDe: string,
  level: VideoLessonLevel,
  suffix?: string
): string {
  const normalized = titleDe
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  const baseSlug = normalized.length >= 2 ? normalized : 'lektion';
  const uniquePart =
    suffix && /^[a-z0-9]{4,12}$/i.test(suffix)
      ? suffix.toLowerCase()
      : Date.now().toString(36).slice(-6);
  return `vid-${level.toLowerCase()}-${baseSlug}-${uniquePart}`.slice(0, 76);
}

function cleanStr(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

function cleanStringArray(value: unknown, fallback: string[], maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(value)) return fallback;
  const cleaned = value
    .map((item) => (typeof item === 'string' ? item.trim().slice(0, maxLen) : ''))
    .filter(Boolean)
    .slice(0, maxItems);
  return cleaned.length > 0 ? cleaned : fallback;
}

/**
 * Validate and normalize an AI-generated or Firestore-loaded video lesson payload
 * so all 5 scenes, highlight segments, and LTR/RTL fields are guaranteed complete.
 */
export function validateAndNormalizeVideoLesson(
  raw: Record<string, unknown>,
  defaults?: {
    id?: string;
    level?: VideoLessonLevel;
    source?: 'starter' | 'ai-generated';
    published?: boolean;
  }
): VideoStudioLesson {
  const rawLevel = typeof raw.level === 'string' ? raw.level.toUpperCase() : '';
  const level: VideoLessonLevel = VALID_VIDEO_LEVELS.includes(rawLevel as VideoLessonLevel)
    ? (rawLevel as VideoLessonLevel)
    : defaults?.level ?? 'B1';

  const titleDe = cleanStr(raw.titleDe, 'Interaktive Deutsch-Lektion', 140);
  const titleAr = cleanStr(raw.titleAr, 'درس تفاعلي في اللغة الألمانية', 160);
  const subtitleDe = cleanStr(
    raw.subtitleDe,
    `Kompakte Video-Erklärung auf Niveau ${level} mit Beispielen & Quiz`,
    220
  );
  const subtitleAr = cleanStr(
    raw.subtitleAr,
    `شرح فيديو تفاعلي لمستوى ${level} مع أمثلة واختبار ختامي`,
    240
  );

  const id =
    typeof raw.id === 'string' && /^[a-zA-Z0-9_-]{3,80}$/.test(raw.id)
      ? raw.id
      : defaults?.id && /^[a-zA-Z0-9_-]{3,80}$/.test(defaults.id)
        ? defaults.id
        : slugifyVideoLessonId(titleDe, level);

  const rawIntro = (raw.intro && typeof raw.intro === 'object' ? raw.intro : {}) as Record<string, unknown>;
  const rawGrammar = (raw.grammar && typeof raw.grammar === 'object' ? raw.grammar : {}) as Record<string, unknown>;
  const rawExamples = (raw.examples && typeof raw.examples === 'object' ? raw.examples : {}) as Record<string, unknown>;
  const rawExamTip = (raw.examTip && typeof raw.examTip === 'object' ? raw.examTip : {}) as Record<string, unknown>;
  const rawQuiz = (raw.quiz && typeof raw.quiz === 'object' ? raw.quiz : {}) as Record<string, unknown>;

  const rawSentences = Array.isArray(rawExamples.sentences) ? rawExamples.sentences : [];
  const sentences: VideoExampleSentence[] = rawSentences
    .slice(0, 4)
    .map((item, idx) => {
      const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const highlightDe = cleanStr(obj.highlightDe, 'Deutsch', 120);
      const prefixDe = typeof obj.prefixDe === 'string' ? obj.prefixDe.slice(0, 140) : '';
      const suffixDe = typeof obj.suffixDe === 'string' ? obj.suffixDe.slice(0, 140) : '';
      const computedFull = `${prefixDe}${highlightDe}${suffixDe}`.replace(/\s+/g, ' ').trim();
      const fullDe = cleanStr(obj.fullDe, computedFull || highlightDe, 240);
      const colorCandidate = typeof obj.highlightColor === 'string' ? obj.highlightColor : '';
      const highlightColor: VideoHighlightColor = VALID_HIGHLIGHT_COLORS.includes(
        colorCandidate as VideoHighlightColor
      )
        ? (colorCandidate as VideoHighlightColor)
        : VALID_HIGHLIGHT_COLORS[idx % VALID_HIGHLIGHT_COLORS.length];

      return {
        id: cleanStr(obj.id, `${id}-ex-${idx + 1}`, 60),
        prefixDe,
        highlightDe,
        suffixDe,
        fullDe,
        highlightColor,
        noteDe: typeof obj.noteDe === 'string' && obj.noteDe.trim() ? obj.noteDe.trim().slice(0, 100) : undefined,
        ar: cleanStr(obj.ar, 'مثال تطبيقي على القاعدة.', 240),
      };
    })
    .filter((s) => s.fullDe.length >= 2);

  if (sentences.length === 0) {
    sentences.push({
      id: `${id}-ex-1`,
      prefixDe: 'Ich übe heute ',
      highlightDe: titleDe,
      suffixDe: ' mit Prof. Khalid.',
      fullDe: `Ich übe heute ${titleDe} mit Prof. Khalid.`,
      highlightColor: 'gold',
      ar: 'أتدرب اليوم على هذا الدرس مع الأستاذ خالد.',
    });
  }

  const options = cleanStringArray(
    rawQuiz.options,
    ['Antwort A', 'Antwort B', 'Antwort C'],
    4,
    180
  );
  while (options.length < 2) {
    options.push(`Option ${options.length + 1}`);
  }
  const rawCorrect = Number(rawQuiz.correctIndex);
  const correctIndex =
    Number.isInteger(rawCorrect) && rawCorrect >= 0 && rawCorrect < options.length ? rawCorrect : 0;

  return {
    id,
    level,
    titleDe,
    titleAr,
    subtitleDe,
    subtitleAr,
    durationLabel: cleanStr(raw.durationLabel, '02:00', 12),
    source: raw.source === 'starter' ? 'starter' : defaults?.source ?? 'ai-generated',
    published: typeof raw.published === 'boolean' ? raw.published : defaults?.published ?? true,
    intro: {
      headlineDe: cleanStr(rawIntro.headlineDe, titleDe, 140),
      taglineDe: cleanStr(rawIntro.taglineDe, subtitleDe, 180),
      narrationDe: cleanStringArray(
        rawIntro.narrationDe,
        [`Willkommen zu unserer ${level}-Video-Lektion: ${titleDe}.`],
        3,
        260
      ),
      explanationAr: cleanStr(rawIntro.explanationAr, subtitleAr, 600),
    },
    grammar: {
      headingDe: cleanStr(rawGrammar.headingDe, `Wichtige Regel (${level})`, 140),
      formulaDe: cleanStr(rawGrammar.formulaDe, 'Struktur & Anwendung im Alltag', 200),
      rulePointsDe: cleanStringArray(
        rawGrammar.rulePointsDe,
        ['Achte auf die klare Satzstruktur und das konjugierte Verb.'],
        4,
        220
      ),
      narrationDe: cleanStringArray(
        rawGrammar.narrationDe,
        ['Schauen wir uns zuerst die wichtigste Regel dieser Lektion an.'],
        4,
        280
      ),
      explanationAr: cleanStr(
        rawGrammar.explanationAr,
        'شرح مبسط للقاعدة الأساسية في هذا الدرس وكيفية تطبيقها بشكل صحيح.',
        700
      ),
    },
    examples: {
      headingDe: cleanStr(rawExamples.headingDe, 'Beispielsätze zum Nachsprechen', 120),
      sentences,
      explanationAr: cleanStr(
        rawExamples.explanationAr,
        'اقرأ الأمثلة الألمانية بالأعلى واستمع إلى النطق ثم كررها بصوت مرتفع لترسيخ القاعدة.',
        600
      ),
    },
    examTip: {
      examBadgeDe: cleanStr(rawExamTip.examBadgeDe, `Goethe & telc ${level}`, 80),
      tipTitleDe: cleanStr(rawExamTip.tipTitleDe, 'Prüfungs-Tipp von Prof. Khalid', 140),
      tipBodyDe: cleanStr(
        rawExamTip.tipBodyDe,
        'Verwende diese Struktur gezielt in deinen Prüfungsaufgaben für mehr Sicherheit und Punkte.',
        400
      ),
      mistakeDe: cleanStr(rawExamTip.mistakeDe, 'Häufigen Wortstellungsfehler vermeiden.', 220),
      correctDe: cleanStr(rawExamTip.correctDe, 'Klare, grammatisch richtige Formulierung wählen.', 220),
      narrationDe: cleanStringArray(
        rawExamTip.narrationDe,
        ['Merke dir diesen wichtigen Prüfungs-Tipp für Goethe und telc!'],
        3,
        280
      ),
      explanationAr: cleanStr(
        rawExamTip.explanationAr,
        'نصيحة مهمة لتجنب الأخطاء الشائعة وتحقيق درجة أعلى في الامتحان.',
        600
      ),
    },
    quiz: {
      questionDe: cleanStr(rawQuiz.questionDe, 'Welche Antwort ist grammatisch richtig?', 240),
      questionAr: cleanStr(rawQuiz.questionAr, 'اختر الإجابة الصحيحة في الاختبار الختامي:', 260),
      options,
      correctIndex,
      explanationDe: cleanStr(rawQuiz.explanationDe, 'Sehr gut! Diese Lösung entspricht genau der Regel.', 320),
      explanationAr: cleanStr(rawQuiz.explanationAr, 'أحسنت! هذه الإجابة تطبق القاعدة بالشكل الصحيح.', 360),
    },
    sceneAudio: sanitizeSceneAudioMap(raw.sceneAudio),
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : undefined,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
  };
}

function sanitizeSceneAudioMap(raw: unknown): Partial<Record<VideoSceneType, string>> | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const src = raw as Record<string, unknown>;
  const validKeys: VideoSceneType[] = ['intro', 'grammar', 'examples', 'exam-tip', 'quiz'];
  const cleaned: Partial<Record<VideoSceneType, string>> = {};
  let hasAny = false;
  for (const key of validKeys) {
    const val = src[key];
    if (typeof val === 'string' && (val.startsWith('data:audio/') || val.startsWith('https://'))) {
      cleaned[key] = val;
      hasAny = true;
    }
  }
  return hasAny ? cleaned : undefined;
}

export interface VideoBuilderSentenceInput {
  fullDe: string;
  highlightDe: string;
  noteDe?: string;
  ar: string;
}

export interface VideoBuilderFormInput {
  id?: string;
  level: VideoLessonLevel;
  titleDe: string;
  titleAr: string;
  subtitleDe?: string;
  subtitleAr?: string;
  introSentenceDe: string;
  introExplanationAr: string;
  grammarHeadingDe: string;
  grammarFormulaDe: string;
  grammarPointsDe: string[];
  grammarExplanationAr: string;
  sentences: VideoBuilderSentenceInput[];
  examplesExplanationAr: string;
  examBadgeDe?: string;
  examTipTitleDe: string;
  examTipBodyDe: string;
  examMistakeDe: string;
  examCorrectDe: string;
  examExplanationAr: string;
  quizQuestionDe: string;
  quizQuestionAr: string;
  quizOptions: [string, string, string];
  quizCorrectIndex: number;
  quizExplanationDe: string;
  quizExplanationAr: string;
  sceneAudio?: Partial<Record<VideoSceneType, string>>;
  published?: boolean;
}

/**
 * Split a full German sentence around an optional highlight keyword so the player
 * highlights the exact target phrase cleanly without manual prefix/suffix editing.
 */
export function splitSentenceForHighlight(
  fullDe: string,
  highlightDe: string
): { prefixDe: string; highlightDe: string; suffixDe: string; fullDe: string } {
  const cleanFull = fullDe.trim();
  const cleanHighlight = highlightDe.trim();
  if (!cleanFull) {
    return { prefixDe: '', highlightDe: cleanHighlight || 'Deutsch', suffixDe: '', fullDe: cleanHighlight || 'Deutsch' };
  }
  if (!cleanHighlight) {
    const words = cleanFull.split(/\s+/);
    const picked = words.length >= 2 ? words[1] : words[0];
    const idx = cleanFull.indexOf(picked);
    return {
      prefixDe: cleanFull.slice(0, idx),
      highlightDe: picked,
      suffixDe: cleanFull.slice(idx + picked.length),
      fullDe: cleanFull,
    };
  }
  const lowerIdx = cleanFull.toLowerCase().indexOf(cleanHighlight.toLowerCase());
  if (lowerIdx === -1) {
    return {
      prefixDe: '',
      highlightDe: cleanFull,
      suffixDe: '',
      fullDe: cleanFull,
    };
  }
  return {
    prefixDe: cleanFull.slice(0, lowerIdx),
    highlightDe: cleanFull.slice(lowerIdx, lowerIdx + cleanHighlight.length),
    suffixDe: cleanFull.slice(lowerIdx + cleanHighlight.length),
    fullDe: cleanFull,
  };
}

/**
 * Build a validated 5-scene VideoStudioLesson purely in the browser from Prof. Khalid's
 * structured Admin Video-Builder form (zero external AI or media server needed).
 */
export function buildCustomVideoLessonFromForm(
  form: VideoBuilderFormInput
): VideoStudioLesson {
  const titleDe = form.titleDe.trim();
  const titleAr = form.titleAr.trim() || `درس فيديو تفاعلي (${form.level})`;
  const id = form.id && /^[a-zA-Z0-9_-]{3,80}$/.test(form.id)
    ? form.id
    : slugifyVideoLessonId(titleDe, form.level);

  const colors: VideoHighlightColor[] = ['gold', 'emerald', 'sky', 'rose'];
  const builtSentences = form.sentences
    .filter((s) => s.fullDe.trim().length >= 2)
    .slice(0, 4)
    .map((s, idx) => {
      const split = splitSentenceForHighlight(s.fullDe, s.highlightDe);
      return {
        id: `${id}-ex-${idx + 1}`,
        prefixDe: split.prefixDe,
        highlightDe: split.highlightDe,
        suffixDe: split.suffixDe,
        fullDe: split.fullDe,
        highlightColor: colors[idx % colors.length],
        noteDe: s.noteDe?.trim() || undefined,
        ar: s.ar.trim() || 'ترجمة المثال بالعربية.',
      };
    });

  const cleanRulePoints = form.grammarPointsDe
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 4);

  return validateAndNormalizeVideoLesson(
    {
      id,
      level: form.level,
      titleDe,
      titleAr,
      subtitleDe:
        form.subtitleDe?.trim() ||
        `Interaktive Video-Lektion (${form.level}) von Prof. Khalid mit Sprachausgabe & Quiz`,
      subtitleAr:
        form.subtitleAr?.trim() ||
        `درس فيديو تفاعلي لمستوى ${form.level} من إعداد الأستاذ خالد مع النطق والاختبار`,
      durationLabel: '02:00',
      source: 'ai-generated',
      published: form.published ?? true,
      intro: {
        headlineDe: titleDe,
        taglineDe:
          form.subtitleDe?.trim() || `Niveau ${form.level} · Deutsch lernen mit Prof. Khalid`,
        narrationDe: [
          `Willkommen im GoGermany Video-Lernstudio mit Prof. Khalid!`,
          form.introSentenceDe.trim() || `Heute lernen wir auf Niveau ${form.level}: ${titleDe}.`,
        ],
        explanationAr: form.introExplanationAr.trim() || titleAr,
      },
      grammar: {
        headingDe: form.grammarHeadingDe.trim() || `Wichtige Regel (${form.level})`,
        formulaDe: form.grammarFormulaDe.trim() || 'Struktur & Beispiel-Formel',
        rulePointsDe: cleanRulePoints.length > 0 ? cleanRulePoints : [form.grammarHeadingDe.trim() || titleDe],
        narrationDe: [
          form.grammarHeadingDe.trim() || titleDe,
          ...cleanRulePoints.slice(0, 2),
        ].filter(Boolean),
        explanationAr: form.grammarExplanationAr.trim() || titleAr,
      },
      examples: {
        headingDe: `${builtSentences.length || 1} Beispielsätze zum Nachsprechen`,
        sentences: builtSentences,
        explanationAr:
          form.examplesExplanationAr.trim() ||
          'استمع إلى الجمل الألمانية بالأعلى وكررها بصوت مرتفع باستخدام السرعة البطيئة أو العادية.',
      },
      examTip: {
        examBadgeDe: form.examBadgeDe?.trim() || `Goethe & telc ${form.level}`,
        tipTitleDe: form.examTipTitleDe.trim() || 'Prüfungs-Tipp von Prof. Khalid',
        tipBodyDe:
          form.examTipBodyDe.trim() ||
          'Nutze diese Struktur gezielt beim Sprechen und Schreiben in der Prüfung.',
        mistakeDe: form.examMistakeDe.trim() || 'Falsch: Typischen Satzstellungsfehler vermeiden.',
        correctDe: form.examCorrectDe.trim() || 'Richtig: Klare, grammatisch richtige Struktur nutzen.',
        narrationDe: [
          form.examTipTitleDe.trim() || 'Wichtiger Prüfungs-Tipp:',
          form.examTipBodyDe.trim() || form.examCorrectDe.trim(),
        ].filter(Boolean),
        explanationAr:
          form.examExplanationAr.trim() ||
          'نصيحة مهمة لتجنب الأخطاء الشائعة وتحقيق أفضل نتيجة في الامتحان.',
      },
      quiz: {
        questionDe: form.quizQuestionDe.trim() || `Welcher Satz zum Thema „${titleDe}“ ist richtig?`,
        questionAr: form.quizQuestionAr.trim() || 'اختر الإجابة الصحيحة في الاختبار الختامي:',
        options: form.quizOptions.map((o) => o.trim()).filter(Boolean),
        correctIndex: form.quizCorrectIndex,
        explanationDe:
          form.quizExplanationDe.trim() || 'Sehr gut! Diese Lösung wendet die Regel korrekt an.',
        explanationAr:
          form.quizExplanationAr.trim() || 'ممتاز! هذه الإجابة تطبق القاعدة بالشكل الصحيح.',
      },
      sceneAudio: form.sceneAudio,
    },
    { id, level: form.level, source: 'ai-generated', published: form.published ?? true }
  );
}

