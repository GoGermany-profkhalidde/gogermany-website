import { getLocalExamCoursePack } from '../data/examCourseLocalContent';
import { EXAM_PROVIDER_SPECS } from '../data/examProviders';
import { OESD_B1_PREP_MODEL_TESTS } from '../data/oesdB1PrepModelTests';
import type { ExamProviderSpec } from '../types/exam';
import type { ExamCenterProvider } from '../types/examCenter';
import type { LiveCefrLevel } from '../types/liveAiGenerator';
import { PROVIDER_DISPLAY_META } from './examCourseInteriorLogic';

export type ModelTestModuleId = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';

export interface UnifiedModelTestOption {
  key: string;
  label: string;
}

export interface UnifiedModelTestQuestion {
  id: string;
  number: number;
  prompt: string;
  options: readonly UnifiedModelTestOption[];
  correctKey: string;
  explanationDe: string;
  explanationAr?: string;
}

export interface UnifiedModelTestReadingPart {
  id: string;
  partNumber: number;
  title: string;
  instruction: string;
  textHeading: string;
  paragraphs: readonly string[];
  questions: readonly UnifiedModelTestQuestion[];
}

export interface UnifiedModelTestTranscriptLine {
  speaker: string;
  text: string;
}

export interface UnifiedModelTestListeningPart {
  id: string;
  partNumber: number;
  title: string;
  instruction: string;
  situation: string;
  transcriptTitle: string;
  transcriptLines: readonly UnifiedModelTestTranscriptLine[];
  questions: readonly UnifiedModelTestQuestion[];
}

export interface UnifiedModelTestChecklistItem {
  id: string;
  labelDe: string;
  hintDe?: string;
}

export interface UnifiedModelTestWritingTask {
  id: string;
  taskNumber: number;
  title: string;
  durationHint: string;
  targetWords: number;
  situation: string;
  points: readonly string[];
  checklist: readonly UnifiedModelTestChecklistItem[];
  modelAnswer: string;
}

export interface UnifiedModelTestSpeakingPart {
  id: string;
  partNumber: number;
  title: string;
  durationHint: string;
  situation: string;
  bulletPoints: readonly string[];
  usefulPhrases: readonly string[];
  sampleDialogue: readonly UnifiedModelTestTranscriptLine[];
  checklist: readonly UnifiedModelTestChecklistItem[];
}

export interface UnifiedModelTestSpec {
  id: string;
  variantNumber: number;
  provider: ExamCenterProvider;
  providerLabelDe: string;
  level: LiveCefrLevel;
  badgeDe: string;
  titleDe: string;
  titleAr: string;
  variantLabelDe: string;
  subtitleDe: string;
  shortDescriptionDe: string;
  officialReferenceDe: string;
  totalDurationMinutes: number;
  moduleDurationsMin: Record<ModelTestModuleId, number>;
  passingThresholdPercent: number;
  readingParts: readonly UnifiedModelTestReadingPart[];
  listeningParts: readonly UnifiedModelTestListeningPart[];
  writingTasks: readonly UnifiedModelTestWritingTask[];
  speakingParts: readonly UnifiedModelTestSpeakingPart[];
}

export interface ModelTestModuleBadgeSpec {
  id: ModelTestModuleId;
  labelDe: string;
  countSummaryDe: string;
  durationMin: number;
  hasTranscriptFallback?: boolean;
}

export interface ModelTestSavedState {
  readingAnswers: Record<string, string>;
  listeningAnswers: Record<string, string>;
  writingDrafts: Record<string, string>;
  writingChecklist: Record<string, boolean>;
  speakingChecklist: Record<string, boolean>;
  evaluatedReading: boolean;
  evaluatedListening: boolean;
  showSummary: boolean;
  remainingSeconds: number;
  updatedAtIso: string;
}

export interface ModelTestModuleEvaluation {
  moduleId: ModelTestModuleId;
  labelDe: string;
  earned: number;
  total: number;
  percent: number;
  passed: boolean;
  answeredCount: number;
  isAutoGraded: boolean;
  questionDetails?: Record<
    string,
    {
      selected: string;
      correct: string;
      isCorrect: boolean;
    }
  >;
}

export interface ModelTestOverallEvaluation {
  modules: Record<ModelTestModuleId, ModelTestModuleEvaluation>;
  overallPercent: number;
  passedOverall: boolean;
  passingThresholdPercent: number;
  passedModulesCount: number;
  completedActionsCount: number;
}

const STORAGE_KEY_PREFIX = 'gg_reusable_model_test_v1';

export function buildModelTestStorageKey(
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  testId: string
): string {
  return `${STORAGE_KEY_PREFIX}:${provider}:${level}:${testId}`;
}

export function createEmptyModelTestState(totalDurationMinutes: number): ModelTestSavedState {
  return {
    readingAnswers: {},
    listeningAnswers: {},
    writingDrafts: {},
    writingChecklist: {},
    speakingChecklist: {},
    evaluatedReading: false,
    evaluatedListening: false,
    showSummary: false,
    remainingSeconds: Math.max(60, Math.round(totalDurationMinutes * 60)),
    updatedAtIso: '',
  };
}

export function hasSavedModelTestProgress(state: ModelTestSavedState): boolean {
  return (
    Object.keys(state.readingAnswers).length > 0 ||
    Object.keys(state.listeningAnswers).length > 0 ||
    Object.values(state.writingDrafts).some((v) => v.trim().length > 0) ||
    Object.values(state.writingChecklist).some(Boolean) ||
    Object.values(state.speakingChecklist).some(Boolean)
  );
}

export function serializeModelTestState(state: ModelTestSavedState): string {
  return JSON.stringify(state);
}

export function parseModelTestState(
  raw: string | null | undefined,
  fallbackDurationMinutes: number
): ModelTestSavedState {
  const empty = createEmptyModelTestState(fallbackDurationMinutes);
  if (!raw) return empty;
  try {
    const parsed = JSON.parse(raw) as Partial<ModelTestSavedState>;
    if (!parsed || typeof parsed !== 'object') return empty;
    return {
      readingAnswers:
        parsed.readingAnswers && typeof parsed.readingAnswers === 'object'
          ? parsed.readingAnswers
          : {},
      listeningAnswers:
        parsed.listeningAnswers && typeof parsed.listeningAnswers === 'object'
          ? parsed.listeningAnswers
          : {},
      writingDrafts:
        parsed.writingDrafts && typeof parsed.writingDrafts === 'object'
          ? parsed.writingDrafts
          : {},
      writingChecklist:
        parsed.writingChecklist && typeof parsed.writingChecklist === 'object'
          ? parsed.writingChecklist
          : {},
      speakingChecklist:
        parsed.speakingChecklist && typeof parsed.speakingChecklist === 'object'
          ? parsed.speakingChecklist
          : {},
      evaluatedReading: Boolean(parsed.evaluatedReading),
      evaluatedListening: Boolean(parsed.evaluatedListening),
      showSummary: Boolean(parsed.showSummary),
      remainingSeconds:
        typeof parsed.remainingSeconds === 'number' &&
        Number.isFinite(parsed.remainingSeconds) &&
        parsed.remainingSeconds >= 0
          ? Math.floor(parsed.remainingSeconds)
          : empty.remainingSeconds,
      updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : '',
    };
  } catch {
    return empty;
  }
}

export function loadModelTestProgress(
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  testId: string,
  fallbackDurationMinutes: number
): ModelTestSavedState {
  if (typeof window === 'undefined') {
    return createEmptyModelTestState(fallbackDurationMinutes);
  }
  try {
    const raw = window.localStorage.getItem(buildModelTestStorageKey(provider, level, testId));
    return parseModelTestState(raw, fallbackDurationMinutes);
  } catch {
    return createEmptyModelTestState(fallbackDurationMinutes);
  }
}

export function saveModelTestProgress(
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  testId: string,
  state: ModelTestSavedState
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      buildModelTestStorageKey(provider, level, testId),
      serializeModelTestState(state)
    );
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function clearModelTestProgress(
  provider: ExamCenterProvider,
  level: LiveCefrLevel,
  testId: string
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(buildModelTestStorageKey(provider, level, testId));
  } catch {
    // Ignore storage errors
  }
}

function getSafeSpec(provider: ExamCenterProvider, level: LiveCefrLevel): ExamProviderSpec | null {
  if (level === 'C1' || level === 'C2') return null;
  return EXAM_PROVIDER_SPECS[`${provider}-${level}`] ?? null;
}

function getModuleDuration(
  spec: ExamProviderSpec | null,
  moduleId: ModelTestModuleId,
  fallback: number
): number {
  const found = spec?.modules.find((m) => m.id === moduleId);
  return found?.durationMinutes ?? fallback;
}

function buildWritingChecklist(
  taskId: string,
  points: readonly string[],
  targetWords: number
): readonly UnifiedModelTestChecklistItem[] {
  const items: UnifiedModelTestChecklistItem[] = points.map((pt, idx) => ({
    id: `${taskId}-pt-${idx + 1}`,
    labelDe: `Inhaltspunkt ${idx + 1} abgedeckt: ${pt}`,
  }));
  items.push(
    {
      id: `${taskId}-words`,
      labelDe: `Textlänge erreicht (Richtwert: mindestens ca. ${targetWords} Wörter)`,
    },
    {
      id: `${taskId}-structure`,
      labelDe: 'Passende Anrede, klare Absatzstruktur, Verknüpfungen & Grußformel geprüft',
    }
  );
  return items;
}

function buildSpeakingChecklist(
  partId: string,
  partNumber: number,
  bulletPoints: readonly string[]
): readonly UnifiedModelTestChecklistItem[] {
  const items: UnifiedModelTestChecklistItem[] = bulletPoints.slice(0, 3).map((bp, idx) => ({
    id: `${partId}-bp-${idx + 1}`,
    labelDe: `Leitpunkt ${idx + 1} frei gesprochen: ${bp}`,
  }));
  items.push({
    id: `${partId}-phrases`,
    labelDe:
      partNumber === 1
        ? 'Mindestens 2 passende Redemittel für Vorschläge, Zustimmung oder Nachfragen genutzt'
        : 'Klar gegliedert, flüssig und auf Rückfragen souverän reagiert',
  });
  return items;
}

function buildOesdB1Catalog(): readonly UnifiedModelTestSpec[] {
  const spec = getSafeSpec('oesd', 'B1');
  const durations: Record<ModelTestModuleId, number> = {
    lesen: getModuleDuration(spec, 'lesen', 65),
    hoeren: getModuleDuration(spec, 'hoeren', 40),
    schreiben: getModuleDuration(spec, 'schreiben', 60),
    sprechen: getModuleDuration(spec, 'sprechen', 15),
  };
  const totalDurationMinutes =
    spec?.totalDurationMinutes ??
    durations.lesen + durations.hoeren + durations.schreiben + durations.sprechen;

  return OESD_B1_PREP_MODEL_TESTS.map((test) => ({
    id: test.id,
    variantNumber: test.testNumber,
    provider: 'oesd',
    providerLabelDe: 'ÖSD',
    level: 'B1',
    badgeDe: 'Probetest',
    titleDe: 'Modelltest B1 ÖSD',
    titleAr: 'اختبار تجريبي كامل لمستوى B1 ÖSD',
    variantLabelDe: `Modelltest ${test.testNumber}`,
    subtitleDe: test.subtitle,
    shortDescriptionDe:
      'Prüfungsnaher Komplett-Probetest im Stil des ÖSD-Zertifikats B1 mit allen 4 Modulen, Timer, sofortiger Auswertung, Transkript-Fallback sowie Druck- & Lösungsblatt (SW).',
    officialReferenceDe: spec?.officialName ?? 'ÖSD Zertifikat B1 (ZB1)',
    totalDurationMinutes,
    moduleDurationsMin: durations,
    passingThresholdPercent: 60,
    readingParts: test.readingParts.map((part) => ({
      id: `${test.id}-r-${part.partNumber}`,
      partNumber: part.partNumber,
      title: part.title,
      instruction: part.instruction,
      textHeading: part.textHeading,
      paragraphs: part.paragraphs,
      questions: part.questions.map((q) => ({
        id: q.id,
        number: q.number,
        prompt: q.prompt,
        options: q.options,
        correctKey: q.correctKey,
        explanationDe: q.explanationDe,
      })),
    })),
    listeningParts: test.listeningParts.map((part) => ({
      id: `${test.id}-l-${part.partNumber}`,
      partNumber: part.partNumber,
      title: part.title,
      instruction: part.instruction,
      situation: part.situation,
      transcriptTitle: part.transcriptTitle,
      transcriptLines: part.transcriptLines,
      questions: part.questions.map((q) => ({
        id: q.id,
        number: q.number,
        prompt: q.prompt,
        options: q.options,
        correctKey: q.correctKey,
        explanationDe: q.explanationDe,
      })),
    })),
    writingTasks: test.writingTasks.map((task) => {
      const taskId = `${test.id}-w-${task.taskNumber}`;
      return {
        id: taskId,
        taskNumber: task.taskNumber,
        title: task.title,
        durationHint: task.durationHint,
        targetWords: task.targetWords,
        situation: task.situation,
        points: task.points,
        checklist: buildWritingChecklist(taskId, task.points, task.targetWords),
        modelAnswer: task.modelAnswer,
      };
    }),
    speakingParts: test.speakingParts.map((part) => {
      const partId = `${test.id}-s-${part.partNumber}`;
      return {
        id: partId,
        partNumber: part.partNumber,
        title: part.title,
        durationHint: part.durationHint,
        situation: part.situation,
        bulletPoints: part.bulletPoints,
        usefulPhrases: part.usefulPhrases,
        sampleDialogue: part.sampleDialogue,
        checklist: buildSpeakingChecklist(partId, part.partNumber, part.bulletPoints),
      };
    }),
  }));
}

function buildGenericCourseModelTest(
  provider: ExamCenterProvider,
  level: LiveCefrLevel
): UnifiedModelTestSpec {
  const providerMeta = PROVIDER_DISPLAY_META[provider];
  const spec = getSafeSpec(provider, level);
  const pack = getLocalExamCoursePack(provider, level);

  const durations: Record<ModelTestModuleId, number> = {
    lesen: getModuleDuration(spec, 'lesen', level === 'A1' ? 25 : level === 'B2' ? 90 : 65),
    hoeren: getModuleDuration(spec, 'hoeren', level === 'A1' ? 20 : 40),
    schreiben: getModuleDuration(spec, 'schreiben', level === 'A1' ? 20 : level === 'B2' ? 75 : 45),
    sprechen: getModuleDuration(spec, 'sprechen', 15),
  };

  const totalDurationMinutes =
    spec?.totalDurationMinutes ??
    durations.lesen + durations.hoeren + durations.schreiben + durations.sprechen;

  const optionKeys = ['A', 'B', 'C'] as const;
  const testId = `${provider}-${level.toLowerCase()}-model-1`;

  const readingQuestions: UnifiedModelTestQuestion[] = pack.reading.questions.map((q, idx) => ({
    id: `${testId}-r-${q.id}`,
    number: idx + 1,
    prompt: q.promptDe,
    options: q.options.map((optLabel, oi) => ({
      key: optionKeys[oi],
      label: `${optionKeys[oi]}) ${optLabel}`,
    })),
    correctKey: optionKeys[q.correctIndex],
    explanationDe: q.explanationDe,
    explanationAr: q.explanationAr,
  }));

  const grammarBonusQuestions: UnifiedModelTestQuestion[] = pack.grammar.quiz.map((q, idx) => ({
    id: `${testId}-g-${q.id}`,
    number: readingQuestions.length + idx + 1,
    prompt: q.promptDe,
    options: q.options.map((optLabel, oi) => ({
      key: optionKeys[oi],
      label: `${optionKeys[oi]}) ${optLabel}`,
    })),
    correctKey: optionKeys[q.correctIndex],
    explanationDe: q.explanationDe,
    explanationAr: q.explanationAr,
  }));

  const listeningQuestions: UnifiedModelTestQuestion[] = pack.listening.questions.map((q, idx) => ({
    id: `${testId}-l-${q.id}`,
    number: idx + 1,
    prompt: q.promptDe,
    options: q.options.map((optLabel, oi) => ({
      key: optionKeys[oi],
      label: `${optionKeys[oi]}) ${optLabel}`,
    })),
    correctKey: optionKeys[q.correctIndex],
    explanationDe: q.explanationDe,
    explanationAr: q.explanationAr,
  }));

  const writingTaskId = `${testId}-w-1`;
  const speakingPartId = `${testId}-s-1`;

  const readingParts: UnifiedModelTestReadingPart[] = [
    {
      id: `${testId}-r-part-1`,
      partNumber: 1,
      title: `Teil 1 · ${pack.reading.titleDe}`,
      instruction: pack.reading.contextDe,
      textHeading: pack.reading.titleDe,
      paragraphs: [pack.reading.passageDe],
      questions: readingQuestions,
    },
  ];

  if (grammarBonusQuestions.length > 0) {
    readingParts.push({
      id: `${testId}-r-part-2`,
      partNumber: 2,
      title: spec?.includesSprachbausteine
        ? `Teil 2 · Sprachbausteine & Strukturen (${pack.grammar.titleDe})`
        : `Teil 2 · Text- & Strukturverständnis (${pack.grammar.titleDe})`,
      instruction: pack.grammar.ruleDe,
      textHeading: pack.grammar.titleDe,
      paragraphs: pack.grammar.examplesDe,
      questions: grammarBonusQuestions,
    });
  }

  return {
    id: testId,
    variantNumber: 1,
    provider,
    providerLabelDe: providerMeta.nameDe,
    level,
    badgeDe: 'Probetest',
    titleDe: `Modelltest ${level} ${providerMeta.nameDe}`,
    titleAr: `اختبار تجريبي لمستوى ${level} (${providerMeta.nameDe})`,
    variantLabelDe: 'Modelltest 1',
    subtitleDe: `${pack.reading.titleDe} · ${pack.listening.titleDe}`,
    shortDescriptionDe: `Prüfungsnaher Komplett-Probetest im Stil von ${
      spec?.officialName ?? `${providerMeta.nameDe} ${level}`
    } mit Lesen, Hören inkl. Transkript-Fallback, Schreiben, Sprechen, Timer und SW-Lösungsblatt.`,
    officialReferenceDe: spec?.officialName ?? `${providerMeta.nameDe} ${level}`,
    totalDurationMinutes,
    moduleDurationsMin: durations,
    passingThresholdPercent: 60,
    readingParts,
    listeningParts: [
      {
        id: `${testId}-l-part-1`,
        partNumber: 1,
        title: `Teil 1 · ${pack.listening.titleDe}`,
        instruction: pack.listening.replayHintDe,
        situation: pack.listening.situationDe,
        transcriptTitle: `Transkription · ${pack.listening.titleDe}`,
        transcriptLines: [{ speaker: 'Sprecher / Durchsage', text: pack.listening.transcriptDe }],
        questions: listeningQuestions,
      },
    ],
    writingTasks: [
      {
        id: writingTaskId,
        taskNumber: 1,
        title: `${pack.writing.titleDe} (${pack.writing.registerDe})`,
        durationHint: `ca. ${durations.schreiben} Min.`,
        targetWords: pack.writing.minWords,
        situation: pack.writing.promptDe,
        points: pack.writing.bulletPointsDe,
        checklist: buildWritingChecklist(
          writingTaskId,
          pack.writing.bulletPointsDe,
          pack.writing.minWords
        ),
        modelAnswer: pack.writing.modelAnswerDe,
      },
    ],
    speakingParts: [
      {
        id: speakingPartId,
        partNumber: 1,
        title: `${pack.speaking.partLabelDe} · ${pack.speaking.titleDe}`,
        durationHint: `ca. ${durations.sprechen} Min.`,
        situation: pack.speaking.promptDe,
        bulletPoints: [
          'Aufgabenstellung kurz zusammenfassen und eigenen Standpunkt nennen',
          'Konkrete Vorschläge machen und auf die Gesprächspartnerin / den Gesprächspartner reagieren',
          'Ergebnis oder Fazit klar formulieren',
        ],
        usefulPhrases: pack.speaking.usefulPhrasesDe,
        sampleDialogue: pack.speaking.sampleDialogueDe,
        checklist: buildSpeakingChecklist(speakingPartId, 1, [
          'Aufgabenstellung kurz zusammenfassen und eigenen Standpunkt nennen',
          'Konkrete Vorschläge machen und auf Rückfragen reagieren',
          'Ergebnis oder Fazit klar formulieren',
        ]),
      },
    ],
  };
}

export function buildModelTestCatalog(
  provider: ExamCenterProvider,
  level: LiveCefrLevel
): readonly UnifiedModelTestSpec[] {
  if (provider === 'oesd' && level === 'B1') {
    return buildOesdB1Catalog();
  }
  return [buildGenericCourseModelTest(provider, level)];
}

export function computeModelTestModuleBadges(
  modelTest: UnifiedModelTestSpec
): readonly ModelTestModuleBadgeSpec[] {
  const readingPartsCount = modelTest.readingParts.length;
  const readingQuestionsCount = modelTest.readingParts.reduce(
    (sum, part) => sum + part.questions.length,
    0
  );

  const listeningPartsCount = modelTest.listeningParts.length;
  const listeningQuestionsCount = modelTest.listeningParts.reduce(
    (sum, part) => sum + part.questions.length,
    0
  );

  const writingTasksCount = modelTest.writingTasks.length;
  const speakingPartsCount = modelTest.speakingParts.length;

  return [
    {
      id: 'lesen',
      labelDe: 'Lesen',
      countSummaryDe: `${readingPartsCount} ${readingPartsCount === 1 ? 'Teil' : 'Teile'} · ${readingQuestionsCount} Aufgaben`,
      durationMin: modelTest.moduleDurationsMin.lesen,
    },
    {
      id: 'hoeren',
      labelDe: 'Hören',
      countSummaryDe: `${listeningPartsCount} ${listeningPartsCount === 1 ? 'Teil' : 'Teile'} · ${listeningQuestionsCount} Aufgaben · Transkript`,
      durationMin: modelTest.moduleDurationsMin.hoeren,
      hasTranscriptFallback: true,
    },
    {
      id: 'schreiben',
      labelDe: 'Schreiben',
      countSummaryDe: `${writingTasksCount} ${writingTasksCount === 1 ? 'Aufgabe' : 'Aufgaben'}`,
      durationMin: modelTest.moduleDurationsMin.schreiben,
    },
    {
      id: 'sprechen',
      labelDe: 'Sprechen',
      countSummaryDe: `${speakingPartsCount} ${speakingPartsCount === 1 ? 'Teil' : 'Teile'}`,
      durationMin: modelTest.moduleDurationsMin.sprechen,
    },
  ];
}

function gradeQuestions(
  questions: readonly UnifiedModelTestQuestion[],
  selectedAnswers: Record<string, string>,
  thresholdPercent: number,
  moduleId: 'lesen' | 'hoeren',
  labelDe: string
): ModelTestModuleEvaluation {
  let earned = 0;
  let answeredCount = 0;
  const details: NonNullable<ModelTestModuleEvaluation['questionDetails']> = {};

  for (const q of questions) {
    const selected = (selectedAnswers[q.id] ?? '').trim();
    if (selected.length > 0) answeredCount += 1;
    const isCorrect = selected.toLowerCase() === q.correctKey.trim().toLowerCase();
    if (isCorrect) earned += 1;
    details[q.id] = {
      selected,
      correct: q.correctKey,
      isCorrect,
    };
  }

  const total = questions.length;
  const percent = total > 0 ? Math.round((earned / total) * 100) : 0;

  return {
    moduleId,
    labelDe,
    earned,
    total,
    percent,
    passed: percent >= thresholdPercent,
    answeredCount,
    isAutoGraded: true,
    questionDetails: details,
  };
}

function gradeChecklistModule(
  checklistItems: readonly UnifiedModelTestChecklistItem[],
  checkedMap: Record<string, boolean>,
  thresholdPercent: number,
  moduleId: 'schreiben' | 'sprechen',
  labelDe: string
): ModelTestModuleEvaluation {
  const total = checklistItems.length;
  const earned = checklistItems.reduce((sum, item) => sum + (checkedMap[item.id] ? 1 : 0), 0);
  const percent = total > 0 ? Math.round((earned / total) * 100) : 0;

  return {
    moduleId,
    labelDe,
    earned,
    total,
    percent,
    passed: percent >= thresholdPercent,
    answeredCount: earned,
    isAutoGraded: false,
  };
}

export function evaluateModelTestSimulation(
  modelTest: UnifiedModelTestSpec,
  state: ModelTestSavedState
): ModelTestOverallEvaluation {
  const threshold = modelTest.passingThresholdPercent;
  const readingQuestions = modelTest.readingParts.flatMap((part) => part.questions);
  const listeningQuestions = modelTest.listeningParts.flatMap((part) => part.questions);
  const writingChecklistItems = modelTest.writingTasks.flatMap((task) => task.checklist);
  const speakingChecklistItems = modelTest.speakingParts.flatMap((part) => part.checklist);

  const lesen = gradeQuestions(
    readingQuestions,
    state.readingAnswers,
    threshold,
    'lesen',
    'Lesen'
  );
  const hoeren = gradeQuestions(
    listeningQuestions,
    state.listeningAnswers,
    threshold,
    'hoeren',
    'Hören'
  );
  const schreiben = gradeChecklistModule(
    writingChecklistItems,
    state.writingChecklist,
    threshold,
    'schreiben',
    'Schreiben'
  );
  const sprechen = gradeChecklistModule(
    speakingChecklistItems,
    state.speakingChecklist,
    threshold,
    'sprechen',
    'Sprechen'
  );

  const allModules = [lesen, hoeren, schreiben, sprechen] as const;
  const overallPercent = Math.round(
    allModules.reduce((sum, mod) => sum + mod.percent, 0) / allModules.length
  );
  const passedModulesCount = allModules.filter((mod) => mod.passed).length;
  const completedActionsCount = allModules.reduce((sum, mod) => sum + mod.answeredCount, 0);

  return {
    modules: { lesen, hoeren, schreiben, sprechen },
    overallPercent,
    passedOverall: overallPercent >= threshold,
    passingThresholdPercent: threshold,
    passedModulesCount,
    completedActionsCount,
  };
}

export function formatCountdownSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

export function countModelTestWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}
