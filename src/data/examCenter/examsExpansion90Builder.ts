import type {
  DifficultWordNote,
  ExamCenterLevel,
  ExamCenterModelExam,
  ExamCenterOption,
  ExamCenterProvider,
  ExamCenterQuestion,
  ExamCenterQuestionType,
  ExamCenterSection,
  ExamCenterSpeakingPhase,
} from '../../types/examCenter';
import { getFormatById } from './formatsCatalog';

export type ExpansionQuestionTypeInput =
  | ExamCenterQuestionType
  | 'single_choice'
  | 'true_false'
  | 'cloze_choice';

export interface ShorthandSpeakingPhaseSeed {
  phaseLabel: string;
  durationMinutes: number;
  promptDe: string;
  promptAr: string;
  usefulPhrases: string[];
  sampleDialogue?: { speaker: string; line: string }[];
}

export type ExpansionSpeakingPhaseInput =
  | ExamCenterSpeakingPhase
  | ShorthandSpeakingPhaseSeed;

export interface ExpansionQuestionSeed {
  type: ExpansionQuestionTypeInput;
  prompt: string;
  options: ExamCenterOption[];
  correctKey: string;
  evidenceQuote: string;
  reasonCorrectDe: string;
  reasonCorrectAr: string;
  whyOthersWrongDe: string;
  whyOthersWrongAr: string;
  synonymsDe: string;
  synonymsAr: string;
  grammarRuleDe: string;
  grammarRuleAr: string;
  difficultWords: DifficultWordNote[];
  typicalMistakeDe: string;
  typicalMistakeAr: string;
  timeTipDe: string;
  timeTipAr: string;
  studyTipDe: string;
  studyTipAr: string;
}

export interface ExpansionModelSeed {
  id: string;
  formatId: string;
  provider: ExamCenterProvider;
  level: ExamCenterLevel;
  title: string;
  subtitle: string;
  theme: string;
  difficulty: 'Einstieg' | 'Standard' | 'Anspruchsvoll';
  category: string;
  readingPassage: {
    label: string;
    genre: string;
    title: string;
    instructions: string;
    paragraphs: string[];
  };
  readingQuestions: ExpansionQuestionSeed[];
  sprachbausteine?: {
    title: string;
    instructions: string;
    paragraphs: string[];
    questions: ExpansionQuestionSeed[];
  };
  listeningPassage: {
    label: string;
    genre: string;
    title: string;
    instructions: string;
    maxReplaysInExam: 1 | 2;
    transcript: { speaker: string; line: string }[];
  };
  listeningQuestions: ExpansionQuestionSeed[];
  writingTask: {
    partLabel: string;
    title: string;
    situation: string;
    instructions: string;
    contentPoints: string[];
    register: 'informell' | 'halbformell' | 'formell' | 'akademisch' | 'fachsprachlich';
    minWords: number;
    recommendedMinutes: number;
    redemittel: string[];
    checklistItems: string[];
    modelSolution: string;
  };
  speakingTask: {
    title: string;
    topic: string;
    prepMinutes: number;
    totalMinutes: number;
    formatStyle: 'Einzelprüfung' | 'Paarprüfung' | 'Gruppenprüfung';
    phases: ExpansionSpeakingPhaseInput[];
  };
}

function normalizeQuestionType(type: ExpansionQuestionTypeInput): ExamCenterQuestionType {
  if (type === 'single_choice') return 'multiple-choice';
  if (type === 'true_false') return 'richtig-falsch';
  if (type === 'cloze_choice') return 'lueckentext';
  return type;
}

function normalizeSpeakingPhase(
  phase: ExpansionSpeakingPhaseInput,
  index: number
): ExamCenterSpeakingPhase {
  if ('phaseNumber' in phase) {
    return phase;
  }
  const dialogue = (phase.sampleDialogue ?? []).map((t) => ({
    speaker: t.speaker,
    text: t.line,
  }));
  const opening =
    dialogue[0]?.text ||
    `Willkommen zu ${phase.phaseLabel}. Bitte beginnen Sie mit Ihrer Stellungnahme.`;
  const sampleAnswer =
    dialogue.map((t) => `${t.speaker}: ${t.text}`).join(' ') ||
    phase.usefulPhrases.join(' ');
  return {
    phaseNumber: index + 1,
    title: phase.phaseLabel,
    durationMinutes: phase.durationMinutes,
    description: `${phase.promptDe} (${phase.promptAr})`,
    prompts: [phase.promptDe, ...phase.usefulPhrases.slice(0, 2)],
    examinerOpening: opening,
    sampleAnswer,
    sampleDialogue: dialogue.length > 0 ? dialogue : undefined,
    redemittel: phase.usefulPhrases,
  };
}

function buildQuestions(
  examId: string,
  sectionTag: string,
  passageId: string,
  seeds: ExpansionQuestionSeed[],
  maxPoints: number
): ExamCenterQuestion[] {
  const count = Math.max(1, seeds.length);
  const perQuestion = Math.max(1, Math.round(maxPoints / count));
  return seeds.map((q, idx) => ({
    id: `${examId}-${sectionTag}-q${idx + 1}`,
    number: idx + 1,
    type: normalizeQuestionType(q.type),
    prompt: q.prompt,
    passageId,
    options: q.options,
    correctKey: q.correctKey,
    points: perQuestion,
    explanation: {
      reasonCorrectDe: q.reasonCorrectDe,
      reasonCorrectAr: q.reasonCorrectAr,
      whyOthersWrongDe: q.whyOthersWrongDe,
      whyOthersWrongAr: q.whyOthersWrongAr,
      evidenceQuote: q.evidenceQuote,
      synonymsDe: q.synonymsDe,
      synonymsAr: q.synonymsAr,
      difficultWords: q.difficultWords,
      grammarRuleDe: q.grammarRuleDe,
      grammarRuleAr: q.grammarRuleAr,
      typicalMistakeDe: q.typicalMistakeDe,
      typicalMistakeAr: q.typicalMistakeAr,
      timeTipDe: q.timeTipDe,
      timeTipAr: q.timeTipAr,
      studyTipDe: q.studyTipDe,
      studyTipAr: q.studyTipAr,
    },
  }));
}

export function buildExpandedModelExam(seed: ExpansionModelSeed): ExamCenterModelExam {
  const fmt = getFormatById(seed.formatId);
  const findRule = (skill: ExamCenterSection['skill']) =>
    fmt?.sections.find((s) => s.skill === skill);

  const lesenRule = findRule('lesen');
  const sbRule = findRule('sprachbausteine');
  const hoerenRule = findRule('hoeren');
  const schreibenRule = findRule('schreiben');
  const sprechenRule = findRule('sprechen');

  const lesenPassageId = `${seed.id}-lesen-p1`;
  const hoerenPassageId = `${seed.id}-hoeren-p1`;

  const sections: ExamCenterSection[] = [
    {
      id: `${seed.id}-sec-lesen`,
      skill: 'lesen',
      title: lesenRule?.labelDe ?? `Lesen (${seed.level})`,
      subtitle: lesenRule?.partsDescriptionDe ?? seed.readingPassage.title,
      durationMinutes: lesenRule?.durationMinutes ?? 40,
      maxPoints: lesenRule?.maxPoints ?? 25,
      passingPoints: lesenRule?.passingPoints ?? 15,
      passages: [
        {
          id: lesenPassageId,
          label: seed.readingPassage.label,
          genre: seed.readingPassage.genre,
          title: seed.readingPassage.title,
          instructions: seed.readingPassage.instructions,
          paragraphs: seed.readingPassage.paragraphs,
        },
      ],
      questions: buildQuestions(
        seed.id,
        'lesen',
        lesenPassageId,
        seed.readingQuestions,
        lesenRule?.maxPoints ?? 25
      ),
    },
  ];

  if (seed.sprachbausteine) {
    const sbPassageId = `${seed.id}-sb-p1`;
    sections.push({
      id: `${seed.id}-sec-sprachbausteine`,
      skill: 'sprachbausteine',
      title: sbRule?.labelDe ?? `Sprachbausteine (${seed.level})`,
      subtitle: sbRule?.partsDescriptionDe ?? seed.sprachbausteine.title,
      durationMinutes: sbRule?.durationMinutes ?? 20,
      maxPoints: sbRule?.maxPoints ?? 30,
      passingPoints: sbRule?.passingPoints ?? 18,
      passages: [
        {
          id: sbPassageId,
          label: 'Sprachbausteine · Grammatik & Wortschatz',
          genre: 'Lückentext',
          title: seed.sprachbausteine.title,
          instructions: seed.sprachbausteine.instructions,
          paragraphs: seed.sprachbausteine.paragraphs,
        },
      ],
      questions: buildQuestions(
        seed.id,
        'sb',
        sbPassageId,
        seed.sprachbausteine.questions,
        sbRule?.maxPoints ?? 30
      ),
    });
  }

  sections.push(
    {
      id: `${seed.id}-sec-hoeren`,
      skill: 'hoeren',
      title: hoerenRule?.labelDe ?? `Hören (${seed.level})`,
      subtitle: hoerenRule?.partsDescriptionDe ?? seed.listeningPassage.title,
      durationMinutes: hoerenRule?.durationMinutes ?? 25,
      maxPoints: hoerenRule?.maxPoints ?? 25,
      passingPoints: hoerenRule?.passingPoints ?? 15,
      passages: [
        {
          id: hoerenPassageId,
          label: seed.listeningPassage.label,
          genre: seed.listeningPassage.genre,
          title: seed.listeningPassage.title,
          instructions: seed.listeningPassage.instructions,
          paragraphs: seed.listeningPassage.transcript.map(
            (t) => `${t.speaker}: ${t.line}`
          ),
          transcript: seed.listeningPassage.transcript,
          maxReplaysInExam: seed.listeningPassage.maxReplaysInExam,
        },
      ],
      questions: buildQuestions(
        seed.id,
        'hoeren',
        hoerenPassageId,
        seed.listeningQuestions,
        hoerenRule?.maxPoints ?? 25
      ),
    },
    {
      id: `${seed.id}-sec-schreiben`,
      skill: 'schreiben',
      title: schreibenRule?.labelDe ?? `Schreiben (${seed.level})`,
      subtitle: schreibenRule?.partsDescriptionDe ?? seed.writingTask.partLabel,
      durationMinutes: schreibenRule?.durationMinutes ?? seed.writingTask.recommendedMinutes,
      maxPoints: schreibenRule?.maxPoints ?? 25,
      passingPoints: schreibenRule?.passingPoints ?? 15,
      writingTasks: [
        {
          id: `${seed.id}-write-1`,
          partLabel: seed.writingTask.partLabel,
          title: seed.writingTask.title,
          situation: seed.writingTask.situation,
          instructions: seed.writingTask.instructions,
          contentPoints: seed.writingTask.contentPoints,
          register: seed.writingTask.register,
          minWords: seed.writingTask.minWords,
          recommendedMinutes: seed.writingTask.recommendedMinutes,
          maxPoints: schreibenRule?.maxPoints ?? 25,
          criteriaNotesDe: [
            'Aufgabenbewältigung: Alle Leitpunkte vollständig und nachvollziehbar behandeln.',
            'Textaufbau & Kohärenz: Klare Absätze, passende Anrede/Grußformel und Konnektoren.',
            'Ausdruck & Sprachrichtigkeit: Niveauangemessener Wortschatz und korrekte Verbstellung.',
          ],
          criteriaNotesAr: [
            'إنجاز المهمة: معالجة جميع النقاط المطلوبة بشكل كامل وواضح.',
            'تنظيم النص وترابطه: فقرات واضحة، تحية وخاتمة مناسبتان وروابط لغوية سليمة.',
            'الدقة اللغوية والمفردات: مفردات ملائمة للمستوى وترتيب صحيح للأفعال.',
          ],
          redemittel: seed.writingTask.redemittel,
          checklistItems: seed.writingTask.checklistItems,
          modelSolution: seed.writingTask.modelSolution,
        },
      ],
    },
    {
      id: `${seed.id}-sec-sprechen`,
      skill: 'sprechen',
      title: sprechenRule?.labelDe ?? `Sprechen (${seed.level})`,
      subtitle: sprechenRule?.partsDescriptionDe ?? seed.speakingTask.title,
      durationMinutes: sprechenRule?.durationMinutes ?? seed.speakingTask.totalMinutes,
      maxPoints: sprechenRule?.maxPoints ?? 25,
      passingPoints: sprechenRule?.passingPoints ?? 15,
      speakingTask: {
        id: `${seed.id}-speak-1`,
        title: seed.speakingTask.title,
        topic: seed.speakingTask.topic,
        prepMinutes: seed.speakingTask.prepMinutes,
        totalMinutes: seed.speakingTask.totalMinutes,
        maxPoints: sprechenRule?.maxPoints ?? 25,
        formatStyle: seed.speakingTask.formatStyle,
        criteriaNotesDe: [
          'Aufgabenbewältigung & Interaktion: Aktiv auf Partner/Prüfer reagieren und nachfragen.',
          'Flüssigkeit & Aussprache: Ruhiges Tempo, deutliche Betonung und natürliche Satzmelodie.',
          'Wortschatz & Strukturen: Passende Redemittel sicher einsetzen.',
        ],
        criteriaNotesAr: [
          'التفاعل وإنجاز المهمة: الاستجابة النشطة للشريك أو الممتحِن وطرح الأسئلة.',
          'الطلاقة والنطق: سرعة هادئة ونطق واضح ونغمة طبيعية.',
          'المفردات والتراكيب: توظيف العبارات الجاهزة المناسبة بثقة.',
        ],
        phases: seed.speakingTask.phases.map(normalizeSpeakingPhase),
      },
    }
  );

  return {
    id: seed.id,
    formatId: seed.formatId,
    provider: seed.provider,
    level: seed.level,
    title: seed.title,
    subtitle: seed.subtitle,
    theme: seed.theme,
    difficulty: seed.difficulty,
    category: seed.category,
    estimatedMinutes: fmt?.totalDurationMinutes ?? 120,
    published: true,
    sections,
  };
}
