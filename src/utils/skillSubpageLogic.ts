import { BUILT_IN_EXAMS } from '../data/examCenter/examsLibrary';
import { THEMATIC_VOCAB_LISTS } from '../data/grammarWorksheets/thematicVocabData';
import {
  IDIOM_ENTRIES,
  REDEMITTEL_ENTRIES,
} from '../data/learningCenter/expressionsData';
import {
  RICH_IDIOM_ENTRIES,
  RICH_REDEMITTEL_ENTRIES,
  RICH_VOCAB_ENTRIES,
} from '../data/learningCenter/richTopicsExpansionData';
import {
  PROVIDER_PRACTICE_SUPPLEMENTS,
  type SupplementalPracticeItem,
} from '../data/providerPracticeSupplements';
import { VOCAB_ENTRIES } from '../data/vocabData';
import type {
  Exercise,
  GrammatikExercise,
  HoerenExercise,
  Lesen1Exercise,
  Lesen2Exercise,
  Lesen3Exercise,
  ModelltestExercise,
  SchreibenExercise,
  Sprachbausteine1Exercise,
  Sprachbausteine2Exercise,
  SprechenExercise,
} from '../types/exam';
import type {
  ExamCenterModelExam,
  ExamCenterPassage,
  ExamCenterProvider,
  ExamCenterQuestion,
  ExamCenterSpeakingPhase,
  ExamCenterSpeakingTask,
  ExamCenterWritingTask,
} from '../types/examCenter';
import type { EntryHubLevel } from './levelHubCatalog';
import { HANGMAN_VOCAB_BY_LEVEL } from './studyPlanData';

export interface HangmanVocabItem {
  word: string;
  hintDe: string;
  hintArDarija: string;
  topic: string;
}

export type DashboardProviderFilter = 'all' | ExamCenterProvider;

export interface ProviderMetaSpec {
  id: DashboardProviderFilter;
  labelDe: string;
  shortLabelDe: string;
  taglineDe: string;
}

export const DASHBOARD_PROVIDER_OPTIONS: ProviderMetaSpec[] = [
  {
    id: 'all',
    labelDe: 'Alle',
    shortLabelDe: 'Alle',
    taglineDe: 'TELC · Goethe · ÖSD',
  },
  {
    id: 'telc',
    labelDe: 'TELC',
    shortLabelDe: 'TELC',
    taglineDe: 'TELC Zertifikat Deutsch',
  },
  {
    id: 'goethe',
    labelDe: 'Goethe',
    shortLabelDe: 'Goethe',
    taglineDe: 'Goethe-Zertifikat',
  },
  {
    id: 'oesd',
    labelDe: 'ÖSD',
    shortLabelDe: 'ÖSD',
    taglineDe: 'Österreichisches Sprachdiplom',
  },
];

export function getProviderDisplayName(provider: DashboardProviderFilter): string {
  switch (provider) {
    case 'telc':
      return 'TELC';
    case 'goethe':
      return 'Goethe';
    case 'oesd':
      return 'ÖSD';
    default:
      return 'TELC · Goethe · ÖSD';
  }
}

export function getProviderShortName(provider: ExamCenterProvider): string {
  switch (provider) {
    case 'telc':
      return 'TELC';
    case 'goethe':
      return 'Goethe';
    case 'oesd':
      return 'ÖSD';
  }
}

export type SkillSubpageId =
  | 'hoeren'
  | 'lesen'
  | 'sprachbausteine'
  | 'schreiben'
  | 'sprechen'
  | 'komplett';

export type SkillPartFilter = 'all' | 'teil-1' | 'teil-2' | 'teil-3' | 'simulation';

export interface LevelEntryCardSpec {
  level: EntryHubLevel;
  titleDe: string;
  badgeDe: string;
  descriptionDe: string;
  descriptionAr: string;
  accentTone: 'navy' | 'gold' | 'crimson' | 'navy-crimson';
}

export const GERMAN_LEVEL_ENTRY_CARDS: LevelEntryCardSpec[] = [
  {
    level: 'A1',
    titleDe: 'A1 · Anfänger',
    badgeDe: 'Start & Grundlagen',
    descriptionDe:
      'Erste Sätze, Alltagswortschatz, Basis-Grammatik und Start-Deutsch-Training.',
    descriptionAr: 'المستوى الأول · البداية والأساسيات اليومية',
    accentTone: 'navy',
  },
  {
    level: 'A2',
    titleDe: 'A2 · Grundstufe',
    badgeDe: 'Alltag & Beruf',
    descriptionDe:
      'Sichere Gespräche im Alltag, E-Mails verstehen, Hören & Lesen Schritt für Schritt.',
    descriptionAr: 'المستوى الثاني · المحادثة والحياة اليومية',
    accentTone: 'gold',
  },
  {
    level: 'B1',
    titleDe: 'B1 · Mittelstufe',
    badgeDe: 'TELC · Goethe · ÖSD',
    descriptionDe:
      'Komplette Prüfungsvorbereitung für Zertifikat B1: Lesen, Hören, Schreiben & Sprechen.',
    descriptionAr: 'المستوى المتوسط B1 · التحضير الشامل للامتحان',
    accentTone: 'crimson',
  },
  {
    level: 'B2',
    titleDe: 'B2 · Beruf & Prüfung',
    badgeDe: 'TELC B2 & Ausbildung',
    descriptionDe:
      'Originalnahe Modelltests, anspruchsvolle Texte, formelle Briefe und Ausbildungsvorbereitung.',
    descriptionAr: 'المستوى المتقدم B2 · الامتحان والتكوين المهني',
    accentTone: 'navy-crimson',
  },
];

export interface SkillExerciseCard {
  id: string;
  level: EntryHubLevel;
  provider: ExamCenterProvider;
  skill: SkillSubpageId;
  part: Exclude<SkillPartFilter, 'all'>;
  partLabelDe: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questionCount: number;
  isFreePreview: boolean;
  isSimulation: boolean;
  exercise?: Exercise;
  examModel?: ExamCenterModelExam;
  examPassage?: ExamCenterPassage;
  examQuestions?: ExamCenterQuestion[];
  examWritingTask?: ExamCenterWritingTask;
  examSpeakingTask?: ExamCenterSpeakingTask;
  examSpeakingPhase?: ExamCenterSpeakingPhase;
  supplement?: SupplementalPracticeItem;
}

export interface SplitScreenQuestionOption {
  key: string;
  label: string;
}

export interface SplitScreenQuestion {
  id: string;
  number: number;
  prompt: string;
  options: SplitScreenQuestionOption[];
  correctKey: string;
  explanationDe: string;
  explanationAr?: string;
}

export interface SplitScreenMeaningEntry {
  term: string;
  meaningDe: string;
  meaningAr: string;
}

export interface SplitScreenPassageSection {
  id: string;
  heading?: string;
  sentences: string[];
}

export interface SplitScreenDialogueTurn {
  speaker: string;
  text: string;
}

export interface SplitScreenPracticePayload {
  id: string;
  level: EntryHubLevel;
  provider: ExamCenterProvider;
  providerLabelDe: string;
  skill: Exclude<SkillSubpageId, 'komplett'>;
  partLabelDe: string;
  title: string;
  instructionsDe: string;
  durationMinutes: number;
  mode: 'reading' | 'listening' | 'writing' | 'speaking';
  sections: SplitScreenPassageSection[];
  audioTranscript?: { speaker: string; line: string }[];
  questions: SplitScreenQuestion[];
  meanings: SplitScreenMeaningEntry[];
  writingPrompt?: {
    situation: string;
    bullets: string[];
    minWords: number;
    sampleLetter: string;
    closingReminder: string;
    redemittel?: string[];
  };
  speakingPrompt?: {
    overview: string;
    tasks: { heading: string; description: string; prompts: string[] }[];
    redemittel: { category: string; phrases: string[] }[];
    sampleDialogue: SplitScreenDialogueTurn[];
  };
}

export interface LearnLevelIdiomCard {
  id: string;
  level: EntryHubLevel;
  kind: 'redewendung' | 'redemittel';
  expressionDe: string;
  meaningDe: string;
  meaningAr: string;
  darijaMeaning?: string;
  exampleDe: string;
  exampleAr: string;
  tipDe?: string;
}

export interface LearnLevelVocabCard {
  id: string;
  level: EntryHubLevel;
  wordDe: string;
  meaningDe: string;
  meaningAr: string;
  topic: string;
}

export function getSkillHeadingDe(
  level: EntryHubLevel,
  skill: SkillSubpageId,
  provider: DashboardProviderFilter = 'all'
): string {
  const providerPrefix =
    provider === 'telc'
      ? `TELC ${level}`
      : provider === 'goethe'
        ? `Goethe ${level}`
        : provider === 'oesd'
          ? `ÖSD ${level}`
          : `Deutsch ${level}`;

  switch (skill) {
    case 'hoeren':
      return `${providerPrefix} Hören`;
    case 'lesen':
      return `${providerPrefix} Lesen`;
    case 'sprachbausteine':
      return `${providerPrefix} Lückentexte / Sprachbausteine`;
    case 'schreiben':
      return `${providerPrefix} Schreiben`;
    case 'sprechen':
      return `${providerPrefix} Sprechen`;
    case 'komplett':
      return provider === 'all'
        ? `Komplette Prüfungen · Deutsch ${level}`
        : `Komplette Prüfungen · ${providerPrefix}`;
  }
}

export function getSkillSubtitleDe(
  level: EntryHubLevel,
  skill: SkillSubpageId,
  provider: DashboardProviderFilter = 'all'
): string {
  const providerScope =
    provider === 'all'
      ? 'TELC, Goethe und ÖSD'
      : getProviderDisplayName(provider);

  switch (skill) {
    case 'hoeren':
      return `Hörverstehen auf Niveau ${level} (${providerScope}) mit Audio-Player, Transkript und direkter Auswertung.`;
    case 'lesen':
      return `Leseverstehen auf Niveau ${level} (${providerScope}) im Split-Screen mit Markier-Stift, Bedeutungen und Timer.`;
    case 'sprachbausteine':
      return `Lückentexte & Sprachbausteine auf Niveau ${level} (${providerScope}) für Grammatik, Konnektoren und Wortschatz im Kontext.`;
    case 'schreiben':
      return `Formulare, E-Mails, Briefe & Stellungnahmen auf Niveau ${level} (${providerScope}) mit Leitpunkten und Musterlösung.`;
    case 'sprechen':
      return `Mündliche Prüfung auf Niveau ${level} (${providerScope}) mit Themenkarten, Redemitteln und Beispiel-Dialogen.`;
    case 'komplett':
      return `Originalnahe Modelltests für Niveau ${level} (${providerScope}) mit allen Prüfungsteilen und Auswertung.`;
  }
}

export function splitIntoHighlightableSentences(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const rawParts = cleaned.split(/(?<=[.!?])\s+/);
  return rawParts.map((s) => s.trim()).filter(Boolean);
}

const FALLBACK_MEANINGS: Record<EntryHubLevel, SplitScreenMeaningEntry[]> = {
  A1: [
    { term: 'Termin', meaningDe: 'festgelegter Zeitpunkt für ein Treffen', meaningAr: 'موعد' },
    { term: 'Anmeldung', meaningDe: 'Registrierung für einen Kurs oder eine Stelle', meaningAr: 'التسجيل' },
    { term: 'geöffnet', meaningDe: 'nicht geschlossen, man kann hineingehen', meaningAr: 'مفتوح' },
    { term: 'Auskunft', meaningDe: 'Information oder Antwort auf eine Frage', meaningAr: 'معلومة / استفسار' },
  ],
  A2: [
    { term: 'Vereinbarung', meaningDe: 'gemeinsame Abmachung zwischen zwei Personen', meaningAr: 'اتفاق' },
    { term: 'Ermäßigung', meaningDe: 'günstigerer Preis (Rabatt)', meaningAr: 'تخفيض' },
    { term: 'Teilnahme', meaningDe: 'das Mitmachen bei einem Kurs oder Event', meaningAr: 'المشاركة' },
    { term: 'Verspätung', meaningDe: 'etwas kommt später als geplant', meaningAr: 'تأخر' },
  ],
  B1: [
    { term: 'Voraussetzung', meaningDe: 'Bedingung, die vorher erfüllt sein muss', meaningAr: 'شرط أساسي' },
    { term: 'Erfahrung', meaningDe: 'Wissen aus eigener Praxis', meaningAr: 'خبرة / تجربة' },
    { term: 'Entscheidung', meaningDe: 'Wahl zwischen mehreren Möglichkeiten', meaningAr: 'قرار' },
    { term: 'Unterstützung', meaningDe: 'Hilfe in einer wichtigen Situation', meaningAr: 'دعم / مساعدة' },
  ],
  B2: [
    { term: 'Maßnahme', meaningDe: 'gezielter Schritt zur Lösung eines Problems', meaningAr: 'إجراء / تدبير' },
    { term: 'Verantwortung', meaningDe: 'Pflicht, für Aufgaben oder Folgen einzustehen', meaningAr: 'مسؤولية' },
    { term: 'Nachhaltigkeit', meaningDe: 'langfristig umwelt- und zukunftsschonendes Handeln', meaningAr: 'الاستدامة' },
    { term: 'Stellungnahme', meaningDe: 'begründete eigene Meinung zu einem Thema', meaningAr: 'موقف / تعليق مكتوب' },
  ],
};

function extractContextualMeanings(
  level: EntryHubLevel,
  fullText: string,
  extraNotes: SplitScreenMeaningEntry[] = []
): SplitScreenMeaningEntry[] {
  const lower = fullText.toLowerCase();
  const matched: SplitScreenMeaningEntry[] = [];
  const seen = new Set<string>();

  for (const note of extraNotes) {
    const key = note.term.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    matched.push(note);
    if (matched.length >= 6) return matched;
  }

  for (const entry of VOCAB_ENTRIES) {
    const base = entry.word.trim();
    if (base.length < 4) continue;
    const key = base.toLowerCase();
    if (seen.has(key)) continue;
    if (lower.includes(key)) {
      seen.add(key);
      matched.push({
        term: entry.article ? `${entry.article} ${base}` : base,
        meaningDe: entry.germanExplanation,
        meaningAr: entry.arabic,
      });
      if (matched.length >= 6) break;
    }
  }

  for (const fb of FALLBACK_MEANINGS[level]) {
    if (matched.length >= 6) break;
    if (!seen.has(fb.term.toLowerCase())) {
      seen.add(fb.term.toLowerCase());
      matched.push(fb);
    }
  }

  return matched;
}

function inferPartFromLabel(
  label: string,
  fallbackIndex: number,
  maxPart: 2 | 3 = 3
): Exclude<SkillPartFilter, 'all' | 'simulation'> {
  const match = label.match(/(?:teil|aufgabe|hörtext|text)\s*([1-5])/i);
  if (match) {
    const num = Number(match[1]);
    if (num === 1) return 'teil-1';
    if (num === 2) return 'teil-2';
    if (num >= 3) return maxPart === 2 ? 'teil-2' : 'teil-3';
  }
  const mod = (fallbackIndex % maxPart) + 1;
  if (mod === 1) return 'teil-1';
  if (mod === 2) return 'teil-2';
  return 'teil-3';
}

function partToLabel(part: Exclude<SkillPartFilter, 'all'>): string {
  switch (part) {
    case 'teil-1':
      return 'Teil 1';
    case 'teil-2':
      return 'Teil 2';
    case 'teil-3':
      return 'Teil 3';
    case 'simulation':
      return 'Simulation';
  }
}

function interleaveByProvider(cards: SkillExerciseCard[]): SkillExerciseCard[] {
  const buckets: Record<ExamCenterProvider, SkillExerciseCard[]> = {
    telc: [],
    goethe: [],
    oesd: [],
  };
  for (const card of cards) {
    buckets[card.provider].push(card);
  }
  const order: ExamCenterProvider[] = ['telc', 'goethe', 'oesd'];
  const result: SkillExerciseCard[] = [];
  let remaining = true;
  while (remaining) {
    remaining = false;
    for (const p of order) {
      const next = buckets[p].shift();
      if (next) {
        result.push(next);
        remaining = true;
      }
    }
  }
  return result;
}

function buildFallbackSpeakingDialogue(
  title: string,
  examinerOpening: string,
  sampleAnswer: string,
  prompts: string[],
  redemittel: string[]
): SplitScreenDialogueTurn[] {
  const firstPrompt = prompts[0] ?? title;
  const secondPrompt = prompts[1] ?? 'Welche Erfahrungen haben Sie damit gemacht?';
  const closingPhrase =
    redemittel[0] ?? 'Das finde ich eine sehr gute Idee. Wollen wir das so vereinbaren?';

  return [
    {
      speaker: 'Prüfer / Partner A',
      text:
        examinerOpening ||
        `Lassen Sie uns kurz über das Thema „${title}“ sprechen. ${firstPrompt}`,
    },
    {
      speaker: 'Kandidat / Partner B',
      text: sampleAnswer,
    },
    {
      speaker: 'Prüfer / Partner A',
      text: `Vielen Dank! Noch eine kurze Nachfrage dazu: ${secondPrompt}`,
    },
    {
      speaker: 'Kandidat / Partner B',
      text: `${closingPhrase} Aus meiner Sicht ist das im Alltag besonders hilfreich, weil man dadurch sicherer kommunizieren kann.`,
    },
  ];
}

function formatGapMarkers(text: string): string {
  return text.replace(/\{\{(\d+)\}\}/g, ' [___ $1 ___] ');
}

export function buildSkillExerciseCards(
  exercises: Exercise[],
  level: EntryHubLevel,
  skill: SkillSubpageId,
  filter: SkillPartFilter = 'all',
  provider: DashboardProviderFilter = 'all'
): SkillExerciseCard[] {
  const matchingExams = BUILT_IN_EXAMS.filter(
    (exam) =>
      exam.published &&
      exam.level === level &&
      (provider === 'all' ? true : exam.provider === provider)
  );

  // KOMPLETTE PRÜFUNGEN: Full Modelltests 1, 2, 3 ... across TELC, Goethe, ÖSD
  if (skill === 'komplett') {
    const providerCounters: Record<ExamCenterProvider, number> = {
      telc: 0,
      goethe: 0,
      oesd: 0,
    };

    const rawModelltests: SkillExerciseCard[] = matchingExams.map((exam) => {
      providerCounters[exam.provider] += 1;
      const modelNum = providerCounters[exam.provider];
      const sectionLabels = exam.sections
        .map((s) =>
          s.skill === 'lesen'
            ? 'Lesen'
            : s.skill === 'hoeren'
              ? 'Hören'
              : s.skill === 'schreiben'
                ? 'Schreiben'
                : s.skill === 'sprechen'
                  ? 'Sprechen'
                  : 'Sprachbausteine'
        )
        .filter((v, idx, arr) => arr.indexOf(v) === idx)
        .join(' · ');

      return {
        id: `komplett-${exam.id}`,
        level,
        provider: exam.provider,
        skill: 'komplett',
        part: 'simulation',
        partLabelDe: `Modelltest ${modelNum}`,
        title: `${getProviderShortName(exam.provider)} ${level} – Modelltest ${modelNum}: ${exam.theme || exam.title}`,
        subtitle: sectionLabels || exam.subtitle,
        durationMinutes: exam.estimatedMinutes || 90,
        questionCount: exam.sections.length,
        isFreePreview: false,
        isSimulation: true,
        examModel: exam,
      };
    });

    const ordered = provider === 'all' ? interleaveByProvider(rawModelltests) : rawModelltests;
    return ordered.map((card, index) => ({
      ...card,
      isFreePreview: index === 0,
    }));
  }

  const practiceCards: SkillExerciseCard[] = [];
  const simulationCards: SkillExerciseCard[] = [];
  const seenIds = new Set<string>();

  const pushPractice = (card: SkillExerciseCard) => {
    if (seenIds.has(card.id)) return;
    seenIds.add(card.id);
    practiceCards.push(card);
  };

  // 1. Extract authentic skill exercises from all 98 BUILT_IN_EXAMS (TELC, Goethe, ÖSD)
  for (const exam of matchingExams) {
    const examProvider = exam.provider;
    const providerLabel = getProviderShortName(examProvider);

    if (skill === 'lesen' || skill === 'hoeren' || skill === 'sprachbausteine') {
      const targetSections = exam.sections.filter((s) => s.skill === skill);
      let passageCounter = 0;

      for (const section of targetSections) {
        const passages = section.passages ?? [];
        const sectionQuestions = section.questions ?? [];

        passages.forEach((passage, pIdx) => {
          const linkedQuestions = sectionQuestions.filter((q) => q.passageId === passage.id);
          const effectiveQuestions =
            linkedQuestions.length > 0 ? linkedQuestions : sectionQuestions.slice(0, 6);
          if (effectiveQuestions.length === 0) return;

          const maxPart: 2 | 3 = skill === 'sprachbausteine' ? 2 : 3;
          const part = inferPartFromLabel(passage.label || section.title, passageCounter, maxPart);
          passageCounter += 1;

          pushPractice({
            id: `ec-${exam.id}-${section.id}-${passage.id}-${pIdx}`,
            level,
            provider: examProvider,
            skill,
            part,
            partLabelDe: partToLabel(part),
            title: passage.title || `${exam.title} · ${passage.label}`,
            subtitle: `${providerLabel} ${level} · ${passage.genre || section.title}`,
            durationMinutes: Math.max(
              8,
              Math.round((section.durationMinutes || 20) / Math.max(1, passages.length))
            ),
            questionCount: effectiveQuestions.length,
            isFreePreview: false,
            isSimulation: false,
            examModel: exam,
            examPassage: passage,
            examQuestions: effectiveQuestions,
          });
        });
      }
    } else if (skill === 'schreiben') {
      const writingSections = exam.sections.filter((s) => s.skill === 'schreiben');
      let taskCounter = 0;

      for (const section of writingSections) {
        const tasks = section.writingTasks ?? [];
        tasks.forEach((task, tIdx) => {
          const part = inferPartFromLabel(task.partLabel || section.title, taskCounter, 2);
          taskCounter += 1;

          pushPractice({
            id: `ec-${exam.id}-${section.id}-${task.id}-${tIdx}`,
            level,
            provider: examProvider,
            skill: 'schreiben',
            part,
            partLabelDe: partToLabel(part),
            title: task.title,
            subtitle: `${providerLabel} ${level} · ${task.partLabel} · mind. ${task.minWords} Wörter`,
            durationMinutes: task.recommendedMinutes || section.durationMinutes || 25,
            questionCount: task.contentPoints.length || 3,
            isFreePreview: false,
            isSimulation: false,
            examModel: exam,
            examWritingTask: task,
          });
        });
      }
    } else if (skill === 'sprechen') {
      const speakingSections = exam.sections.filter((s) => s.skill === 'sprechen');

      for (const section of speakingSections) {
        const spTask = section.speakingTask;
        if (!spTask) continue;

        if (spTask.phases.length > 0) {
          spTask.phases.forEach((phase, phIdx) => {
            const part: Exclude<SkillPartFilter, 'all' | 'simulation'> =
              phase.phaseNumber === 1
                ? 'teil-1'
                : phase.phaseNumber === 2
                  ? 'teil-2'
                  : 'teil-3';

            pushPractice({
              id: `ec-${exam.id}-${section.id}-phase-${phase.phaseNumber}-${phIdx}`,
              level,
              provider: examProvider,
              skill: 'sprechen',
              part,
              partLabelDe: partToLabel(part),
              title: `${phase.title} (${spTask.topic})`,
              subtitle: `${providerLabel} ${level} · ${spTask.formatStyle} · Redemittel & Beispiel-Dialog`,
              durationMinutes: phase.durationMinutes || 5,
              questionCount: Math.max(2, phase.prompts.length),
              isFreePreview: false,
              isSimulation: false,
              examModel: exam,
              examSpeakingTask: spTask,
              examSpeakingPhase: phase,
            });
          });
        }
      }
    }
  }

  // 2. Merge curated PROVIDER_PRACTICE_SUPPLEMENTS for guaranteed A1–B2 × TELC/Goethe/ÖSD breadth
  const matchingSupplements = PROVIDER_PRACTICE_SUPPLEMENTS.filter(
    (s) =>
      s.level === level &&
      s.skill === skill &&
      (provider === 'all' ? true : s.provider === provider)
  );
  for (const supp of matchingSupplements) {
    pushPractice({
      id: supp.id,
      level: supp.level,
      provider: supp.provider,
      skill: supp.skill,
      part: supp.part,
      partLabelDe: supp.partLabelDe,
      title: supp.title,
      subtitle: supp.subtitle,
      durationMinutes: supp.durationMinutes,
      questionCount:
        supp.questions?.length ??
        supp.writingPrompt?.bullets.length ??
        supp.speakingPrompt?.tasks.length ??
        3,
      isFreePreview: false,
      isSimulation: false,
      supplement: supp,
    });
  }

  // 3. For Lückentexte / Sprachbausteine: wire ALL authentic level sprachbausteine-1 & sprachbausteine-2
  //    for TELC, Goethe, and ÖSD so every single provider x level has >= 6 rich interactive Lückentexte!
  const levelExercises = exercises.filter((e) => e.level === level);
  if (skill === 'sprachbausteine') {
    const sb1 = levelExercises.filter(
      (e): e is Sprachbausteine1Exercise => e.category === 'sprachbausteine-1'
    );
    const sb2 = levelExercises.filter(
      (e): e is Sprachbausteine2Exercise => e.category === 'sprachbausteine-2'
    );

    const targetProviders: ExamCenterProvider[] =
      provider === 'all' ? ['telc', 'goethe', 'oesd'] : [provider];

    for (const targetProv of targetProviders) {
      const provLabel = getProviderShortName(targetProv);
      sb1.slice(0, 4).forEach((ex, idx) => {
        pushPractice({
          id: `${targetProv}-sb1-${ex.id}-${idx}`,
          level,
          provider: targetProv,
          skill: 'sprachbausteine',
          part: 'teil-1',
          partLabelDe: 'Teil 1',
          title: ex.title,
          subtitle: `${provLabel} ${level} · Grammatik-Lückentext (a/b/c)`,
          durationMinutes: 12,
          questionCount: ex.gaps.length,
          isFreePreview: false,
          isSimulation: false,
          exercise: ex,
        });
      });

      sb2.slice(0, 4).forEach((ex, idx) => {
        const gapCount = Object.keys(ex.solutions).length;
        pushPractice({
          id: `${targetProv}-sb2-${ex.id}-${idx}`,
          level,
          provider: targetProv,
          skill: 'sprachbausteine',
          part: 'teil-2',
          partLabelDe: 'Teil 2',
          title: ex.title,
          subtitle: `${provLabel} ${level} · Wortschatz-Lückentext (Wortbank)`,
          durationMinutes: 12,
          questionCount: gapCount,
          isFreePreview: false,
          isSimulation: false,
          exercise: ex,
        });
      });
    }
  }

  // 4. Preserve all existing ALL_EXERCISES cards when viewing 'all' or 'telc'
  if (provider === 'all' || provider === 'telc') {
    if (skill === 'lesen') {
      const lesen1 = levelExercises.filter((e): e is Lesen1Exercise => e.category === 'lesen-1');
      const lesen2 = levelExercises.filter((e): e is Lesen2Exercise => e.category === 'lesen-2');
      const lesen3 = levelExercises.filter((e): e is Lesen3Exercise => e.category === 'lesen-3');

      lesen1.slice(0, 4).forEach((ex) => {
        pushPractice({
          id: ex.id,
          level,
          provider: 'telc',
          skill,
          part: 'teil-1',
          partLabelDe: 'Teil 1',
          title: ex.title,
          subtitle: 'TELC · Globalverstehen · Überschriften zuordnen',
          durationMinutes: 15,
          questionCount: ex.texts.length,
          isFreePreview: false,
          isSimulation: false,
          exercise: ex,
        });
      });

      lesen2.slice(0, 4).forEach((ex) => {
        pushPractice({
          id: ex.id,
          level,
          provider: 'telc',
          skill,
          part: 'teil-2',
          partLabelDe: 'Teil 2',
          title: ex.title,
          subtitle: ex.subtitle || 'TELC · Detailverstehen · Multiple Choice (a/b/c)',
          durationMinutes: 20,
          questionCount: ex.questions.length,
          isFreePreview: false,
          isSimulation: false,
          exercise: ex,
        });
      });

      lesen3.slice(0, 4).forEach((ex) => {
        pushPractice({
          id: ex.id,
          level,
          provider: 'telc',
          skill,
          part: 'teil-3',
          partLabelDe: 'Teil 3',
          title: ex.title,
          subtitle: 'TELC · Selektives Lesen · Anzeigen zuordnen',
          durationMinutes: 15,
          questionCount: ex.situations.length,
          isFreePreview: false,
          isSimulation: false,
          exercise: ex,
        });
      });
    } else if (skill === 'hoeren') {
      const hoeren = levelExercises.filter((e): e is HoerenExercise => e.category === 'hoeren');
      hoeren.slice(0, 6).forEach((ex) => {
        const part: Exclude<SkillPartFilter, 'all'> =
          ex.part === 1 ? 'teil-1' : ex.part === 2 ? 'teil-2' : 'teil-3';
        pushPractice({
          id: ex.id,
          level,
          provider: 'telc',
          skill,
          part,
          partLabelDe: `Teil ${ex.part}`,
          title: ex.title,
          subtitle: ex.partLabel || `TELC · Hörverstehen Teil ${ex.part} · Richtig / Falsch`,
          durationMinutes: 10,
          questionCount: ex.statements.length,
          isFreePreview: false,
          isSimulation: false,
          exercise: ex,
        });
      });
    } else if (skill === 'schreiben') {
      const schreiben = levelExercises.filter(
        (e): e is SchreibenExercise => e.category === 'schreiben'
      );
      schreiben.slice(0, 6).forEach((ex, idx) => {
        const partIdx = (idx % 2) + 1;
        const part: Exclude<SkillPartFilter, 'all'> = partIdx === 1 ? 'teil-1' : 'teil-2';
        pushPractice({
          id: ex.id,
          level,
          provider: 'telc',
          skill,
          part,
          partLabelDe: `Teil ${partIdx}`,
          title: ex.title,
          subtitle: `TELC · ${ex.taskType} · mind. ${ex.minWords} Wörter`,
          durationMinutes: ex.durationMinutes || 30,
          questionCount: ex.bullets.length,
          isFreePreview: false,
          isSimulation: false,
          exercise: ex,
        });
      });
    } else if (skill === 'sprechen') {
      const sprechen = levelExercises.filter(
        (e): e is SprechenExercise => e.category === 'sprechen'
      );
      sprechen.slice(0, 6).forEach((ex, idx) => {
        const partIdx = (idx % 3) + 1;
        const part: Exclude<SkillPartFilter, 'all'> =
          partIdx === 1 ? 'teil-1' : partIdx === 2 ? 'teil-2' : 'teil-3';
        pushPractice({
          id: ex.id,
          level,
          provider: 'telc',
          skill,
          part,
          partLabelDe: `Teil ${partIdx}`,
          title: ex.title,
          subtitle: ex.partLabel || 'TELC · Mündliche Prüfung · Gespräch & Redemittel',
          durationMinutes: ex.durationMinutes || 15,
          questionCount: ex.tasks.length,
          isFreePreview: false,
          isSimulation: false,
          exercise: ex,
        });
      });
    }
  }

  // 5. Append full Simulation cards per provider from BUILT_IN_EXAMS (plus legacy modelltest fallback)
  const skillLabelDe =
    skill === 'hoeren'
      ? 'Hören'
      : skill === 'lesen'
        ? 'Lesen'
        : skill === 'sprachbausteine'
          ? 'Sprachbausteine'
          : skill === 'schreiben'
            ? 'Schreiben'
            : 'Sprechen';

  const simCountByProvider: Record<ExamCenterProvider, number> = {
    telc: 0,
    goethe: 0,
    oesd: 0,
  };
  for (const exam of matchingExams) {
    if (simCountByProvider[exam.provider] >= 3) continue;
    simCountByProvider[exam.provider] += 1;
    const simNum = simCountByProvider[exam.provider];
    simulationCards.push({
      id: `${skill}-sim-${exam.id}`,
      level,
      provider: exam.provider,
      skill,
      part: 'simulation',
      partLabelDe: 'Simulation',
      title: `${getProviderShortName(exam.provider)} ${level} Modelltest ${simNum} (${skillLabelDe})`,
      subtitle: `${exam.theme || exam.subtitle} · Komplette Prüfungssimulation`,
      durationMinutes: exam.estimatedMinutes || 60,
      questionCount: Math.max(4, exam.sections.length * 4),
      isFreePreview: false,
      isSimulation: true,
      examModel: exam,
    });
  }

  if (simulationCards.length === 0) {
    const legacyModelltests = exercises
      .filter((e): e is ModelltestExercise => e.level === level && e.category === 'modelltest')
      .slice(0, 2);
    for (const mt of legacyModelltests) {
      simulationCards.push({
        id: `${skill}-sim-${mt.id}`,
        level,
        provider: 'telc',
        skill,
        part: 'simulation',
        partLabelDe: 'Simulation',
        title: `${mt.title} (${skillLabelDe})`,
        subtitle: mt.subtitle || `Komplette Prüfungssimulation ${level}`,
        durationMinutes: mt.durationMinutes || 45,
        questionCount: 15,
        isFreePreview: false,
        isSimulation: true,
        exercise: mt,
      });
    }
  }

  const orderedPractice =
    provider === 'all' ? interleaveByProvider(practiceCards) : practiceCards;
  const orderedSims =
    provider === 'all' ? interleaveByProvider(simulationCards) : simulationCards;

  const combined =
    filter === 'simulation'
      ? orderedSims
      : filter === 'all'
        ? [...orderedPractice.slice(0, 15), ...orderedSims.slice(0, 3)]
        : orderedPractice.filter((c) => c.part === filter);

  return combined.map((card, index) => ({
    ...card,
    isFreePreview: index === 0,
  }));
}

export function buildSplitScreenPracticePayload(
  card: SkillExerciseCard
): SplitScreenPracticePayload | null {
  const providerLabelDe = getProviderShortName(card.provider);

  // 1. Curated supplemental practice item
  if (card.supplement) {
    const s = card.supplement;
    const mode =
      s.skill === 'lesen'
        ? 'reading'
        : s.skill === 'hoeren'
          ? 'listening'
          : s.skill === 'schreiben'
            ? 'writing'
            : 'speaking';

    return {
      id: s.id,
      level: s.level,
      provider: s.provider,
      providerLabelDe,
      skill: s.skill,
      partLabelDe: s.partLabelDe,
      title: s.title,
      instructionsDe: s.instructionsDe,
      durationMinutes: s.durationMinutes,
      mode,
      sections: s.sections,
      audioTranscript: s.audioTranscript,
      questions: s.questions ?? [],
      meanings: s.meanings,
      writingPrompt: s.writingPrompt,
      speakingPrompt: s.speakingPrompt,
    };
  }

  // 2. ExamCenter Reading / Listening / Sprachbausteine passage from BUILT_IN_EXAMS
  if (card.examPassage && card.examQuestions && card.examQuestions.length > 0) {
    const passage = card.examPassage;
    const isListening = card.skill === 'hoeren';
    const targetSkill: Exclude<SkillSubpageId, 'komplett'> =
      card.skill === 'hoeren'
        ? 'hoeren'
        : card.skill === 'sprachbausteine'
          ? 'sprachbausteine'
          : 'lesen';

    const transcript =
      passage.transcript && passage.transcript.length > 0
        ? passage.transcript
        : isListening
          ? passage.paragraphs.map((p, idx) => ({
              speaker: `Sprecher ${idx + 1}`,
              line: p,
            }))
          : undefined;

    const sections: SplitScreenPassageSection[] =
      isListening && transcript
        ? transcript.map((t, idx) => ({
            id: `tr-${idx}`,
            heading: t.speaker,
            sentences: splitIntoHighlightableSentences(t.line),
          }))
        : passage.paragraphs.map((p, idx) => ({
            id: `p-${idx}`,
            heading: idx === 0 ? passage.label : undefined,
            sentences: splitIntoHighlightableSentences(formatGapMarkers(p)),
          }));

    const fullText = [
      passage.title,
      ...passage.paragraphs,
      ...(transcript ? transcript.map((t) => t.line) : []),
    ].join(' ');

    const difficultNotes: SplitScreenMeaningEntry[] = card.examQuestions
      .flatMap((q) => q.explanation?.difficultWords ?? [])
      .map((dw) => ({
        term: dw.word,
        meaningDe: dw.de,
        meaningAr: dw.ar,
      }));

    return {
      id: card.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: targetSkill,
      partLabelDe: card.partLabelDe,
      title: passage.title || card.title,
      instructionsDe:
        passage.instructions ||
        (isListening
          ? 'Hören Sie den Hörtext aufmerksam an und wählen Sie die passende Antwort.'
          : targetSkill === 'sprachbausteine'
            ? 'Lesen Sie den Lückentext aufmerksam und wählen Sie für jede Lücke die passende Lösung.'
            : 'Lesen Sie den Text aufmerksam und wählen Sie die passende Antwort.'),
      durationMinutes: card.durationMinutes,
      mode: isListening ? 'listening' : 'reading',
      sections,
      audioTranscript: transcript,
      questions: card.examQuestions.map((q, idx) => ({
        id: q.id || `ec-q-${idx + 1}`,
        number: idx + 1,
        prompt: q.prompt,
        options: q.options.map((o) => ({ key: o.key, label: o.label })),
        correctKey: q.correctKey,
        explanationDe:
          q.explanation?.reasonCorrectDe ||
          'Vergleichen Sie die Schlüsselwörter im Text mit der Aufgabenstellung.',
        explanationAr: q.explanation?.reasonCorrectAr,
      })),
      meanings: extractContextualMeanings(card.level, fullText, difficultNotes),
    };
  }

  // 3. ExamCenter Writing Task from BUILT_IN_EXAMS
  if (card.examWritingTask) {
    const wt = card.examWritingTask;
    const fullText = [wt.title, wt.situation, wt.instructions, ...wt.contentPoints].join(' ');
    return {
      id: card.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'schreiben',
      partLabelDe: card.partLabelDe,
      title: wt.title,
      instructionsDe: wt.instructions || wt.situation,
      durationMinutes: wt.recommendedMinutes || card.durationMinutes,
      mode: 'writing',
      sections: [
        {
          id: 'wt-situation',
          heading: `${providerLabelDe} · ${wt.partLabel}`,
          sentences: splitIntoHighlightableSentences(`${wt.situation} ${wt.instructions}`),
        },
      ],
      questions: [],
      meanings: extractContextualMeanings(card.level, fullText),
      writingPrompt: {
        situation: wt.situation,
        bullets: wt.contentPoints,
        minWords: wt.minWords,
        sampleLetter: wt.modelSolution,
        closingReminder:
          wt.criteriaNotesDe[0] || 'Achten Sie auf alle Leitpunkte, passende Anrede und Grußformel.',
        redemittel: wt.redemittel,
      },
    };
  }

  // 4. ExamCenter Speaking Task / Phase from BUILT_IN_EXAMS
  if (card.examSpeakingTask) {
    const spTask = card.examSpeakingTask;
    const phases = card.examSpeakingPhase ? [card.examSpeakingPhase] : spTask.phases;
    const primaryPhase = phases[0];
    const fullText = [
      spTask.title,
      spTask.topic,
      ...phases.flatMap((p) => [p.title, p.description, ...p.prompts]),
    ].join(' ');

    const dialogueTurns: SplitScreenDialogueTurn[] =
      primaryPhase?.sampleDialogue && primaryPhase.sampleDialogue.length > 0
        ? primaryPhase.sampleDialogue
        : buildFallbackSpeakingDialogue(
            primaryPhase?.title || spTask.title,
            primaryPhase?.examinerOpening || '',
            primaryPhase?.sampleAnswer ||
              `Ich möchte gern über das Thema ${spTask.topic} sprechen und meine Erfahrungen teilen.`,
            primaryPhase?.prompts || [],
            primaryPhase?.redemittel || []
          );

    return {
      id: card.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'sprechen',
      partLabelDe: card.partLabelDe,
      title: primaryPhase ? `${primaryPhase.title} · ${spTask.topic}` : spTask.title,
      instructionsDe:
        primaryPhase?.description ||
        `${providerLabelDe} ${card.level} Mündliche Prüfung (${spTask.formatStyle}) zum Thema „${spTask.topic}“.`,
      durationMinutes: primaryPhase?.durationMinutes || spTask.totalMinutes || 15,
      mode: 'speaking',
      sections: phases.map((p, idx) => ({
        id: `sp-phase-${idx}`,
        heading: `Teil ${p.phaseNumber}: ${p.title}`,
        sentences: splitIntoHighlightableSentences(
          `${p.description} ${p.examinerOpening ? `Prüfer-Impuls: „${p.examinerOpening}“` : ''}`
        ),
      })),
      questions: [],
      meanings: extractContextualMeanings(card.level, fullText),
      speakingPrompt: {
        overview: `${providerLabelDe} ${card.level} · ${spTask.formatStyle} · Thema: ${spTask.topic}`,
        tasks: phases.map((p) => ({
          heading: `Teil ${p.phaseNumber}: ${p.title}`,
          description: p.description,
          prompts: p.prompts,
        })),
        redemittel: phases
          .filter((p) => p.redemittel.length > 0)
          .map((p) => ({
            category: `Redemittel für ${p.title}`,
            phrases: p.redemittel,
          })),
        sampleDialogue: dialogueTurns,
      },
    };
  }

  // 5. ALL_EXERCISES fallback (Lesen 1-3, Sprachbausteine 1-2, Grammatik, Hören, Schreiben, Sprechen)
  const ex = card.exercise;
  if (!ex) return null;

  if (ex.category === 'sprachbausteine-1') {
    const paragraphs = [ex.salutation, ...ex.paragraphs, ex.closing].filter(Boolean);
    const fullText = paragraphs.join(' ');
    return {
      id: card.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'sprachbausteine',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        'Lesen Sie den Lückentext links und wählen Sie für jede nummerierte Lücke das grammatisch passende Wort (a, b oder c).',
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: paragraphs.map((p, idx) => ({
        id: `sb1-p-${idx}`,
        heading: idx === 0 ? 'Lückentext · Sprachbausteine Teil 1' : undefined,
        sentences: splitIntoHighlightableSentences(formatGapMarkers(p)),
      })),
      questions: ex.gaps.map((g) => ({
        id: `sb1-g-${g.number}`,
        number: g.number,
        prompt: `Welche Form passt in Lücke [${g.number}]?`,
        options: g.options.map((o) => ({ key: o.key, label: o.text })),
        correctKey: g.correct,
        explanationDe: g.explanation,
      })),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'sprachbausteine-2') {
    const fullText = ex.paragraphs.join(' ');
    const gapNumbers = Object.keys(ex.solutions)
      .map((n) => Number(n))
      .filter((n) => !Number.isNaN(n))
      .sort((a, b) => a - b);

    return {
      id: card.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'sprachbausteine',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        'Lesen Sie den Lückentext links und wählen Sie für jede Lücke das passende Wort aus der Wortbank.',
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: ex.paragraphs.map((p, idx) => ({
        id: `sb2-p-${idx}`,
        heading: idx === 0 ? 'Lückentext · Sprachbausteine Teil 2' : undefined,
        sentences: splitIntoHighlightableSentences(formatGapMarkers(p)),
      })),
      questions: gapNumbers.map((gapNum, idx) => {
        const correctWord = ex.solutions[gapNum];
        const distractors = ex.wordBank
          .filter((w) => w.toLowerCase() !== correctWord.toLowerCase())
          .slice((idx * 2) % Math.max(1, ex.wordBank.length - 3), ((idx * 2) % Math.max(1, ex.wordBank.length - 3)) + 3);
        const uniqueWords = Array.from(new Set([correctWord, ...distractors])).slice(0, 4);
        // Deterministic alphabetical order so position varies naturally
        uniqueWords.sort((a, b) => a.localeCompare(b, 'de'));
        const keys = ['a', 'b', 'c', 'd'];
        const options = uniqueWords.map((word, oIdx) => ({
          key: keys[oIdx] ?? String(oIdx + 1),
          label: word,
        }));
        const correctOption = options.find((o) => o.label === correctWord) ?? options[0];

        return {
          id: `sb2-g-${gapNum}`,
          number: gapNum,
          prompt: `Welches Wort aus der Wortbank passt in Lücke [${gapNum}]?`,
          options,
          correctKey: correctOption.key,
          explanationDe:
            ex.explanations[gapNum] || `„${correctWord}“ passt semantisch und grammatisch in Lücke ${gapNum}.`,
        };
      }),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'grammatik') {
    const fullText = [ex.topic, ex.ruleSummary, ...ex.rulePoints].join(' ');
    return {
      id: card.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe: `Deutsch ${card.level}`,
      skill: 'sprachbausteine',
      partLabelDe: 'Grammatik',
      title: ex.title,
      instructionsDe: ex.ruleSummary,
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: [
        {
          id: 'gram-summary',
          heading: `Regelüberblick · ${ex.topic}`,
          sentences: splitIntoHighlightableSentences(ex.ruleSummary),
        },
        ...ex.rulePoints.map((pt, idx) => ({
          id: `gram-rule-${idx}`,
          heading: `Merksatz ${idx + 1}`,
          sentences: splitIntoHighlightableSentences(pt),
        })),
      ],
      questions: ex.questions.map((q) => ({
        id: `gram-q-${q.number}`,
        number: q.number,
        prompt: q.prompt,
        options: q.options.map((o) => ({ key: o.key, label: o.text })),
        correctKey: q.correct,
        explanationDe: q.explanation,
      })),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'lesen-2') {
    const fullText = ex.paragraphs.join(' ');
    return {
      id: ex.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'lesen',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        'Lesen Sie den Text aufmerksam und wählen Sie für jede Aufgabe die richtige Lösung (a, b oder c).',
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: ex.paragraphs.map((p, idx) => ({
        id: `p-${idx}`,
        sentences: splitIntoHighlightableSentences(p),
      })),
      questions: ex.questions.map((q) => ({
        id: `q-${q.number}`,
        number: q.number,
        prompt: q.prompt,
        options: q.options.map((o) => ({ key: o.key, label: o.text })),
        correctKey: q.correct,
        explanationDe: q.explanation,
      })),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'lesen-1') {
    const fullText = ex.texts.map((t) => t.content).join(' ');
    return {
      id: ex.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'lesen',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        ex.instructions ||
        'Lesen Sie die kurzen Texte und ordnen Sie jedem Text die passende Überschrift zu.',
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: ex.texts.map((t) => ({
        id: `t-${t.number}`,
        heading: `Text ${t.number}`,
        sentences: splitIntoHighlightableSentences(t.content),
      })),
      questions: ex.texts.map((t) => {
        const correctHeadline = ex.headlines.find(
          (h) => h.key.toLowerCase() === t.correctHeadline.toLowerCase()
        );
        const distractors = ex.headlines
          .filter((h) => h.key.toLowerCase() !== t.correctHeadline.toLowerCase())
          .slice(0, 3);
        const combined = correctHeadline
          ? [correctHeadline, ...distractors].sort((a, b) => a.key.localeCompare(b.key))
          : ex.headlines.slice(0, 4);
        return {
          id: `t-q-${t.number}`,
          number: t.number,
          prompt: `Welche Überschrift passt am besten zu Text ${t.number}?`,
          options: combined.map((h) => ({ key: h.key, label: h.text })),
          correctKey: t.correctHeadline,
          explanationDe: t.explanation,
        };
      }),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'lesen-3') {
    const fullText = ex.ads.map((a) => `${a.headline} ${a.body}`).join(' ');
    return {
      id: ex.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'lesen',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        ex.instructions ||
        'Lesen Sie die Anzeigen links und finden Sie für jede Situation die passende Anzeige (oder X = nicht passend).',
      durationMinutes: card.durationMinutes,
      mode: 'reading',
      sections: ex.ads.map((ad) => ({
        id: `ad-${ad.key}`,
        heading: `Anzeige ${ad.key.toUpperCase()} · ${ad.headline}`,
        sentences: splitIntoHighlightableSentences(
          ad.contact ? `${ad.body} ${ad.contact}` : ad.body
        ),
      })),
      questions: ex.situations.slice(0, 6).map((sit) => {
        const correctKey = sit.correctAd.toLowerCase();
        const candidateKeys = new Set<string>([correctKey, 'x']);
        for (const ad of ex.ads) {
          if (candidateKeys.size >= 4) break;
          candidateKeys.add(ad.key.toLowerCase());
        }
        const options = Array.from(candidateKeys)
          .sort()
          .map((k) => {
            if (k === 'x') {
              return { key: 'x', label: 'Keine Anzeige passt (X)' };
            }
            const ad = ex.ads.find((a) => a.key.toLowerCase() === k);
            return {
              key: k,
              label: ad
                ? `Anzeige ${k.toUpperCase()}: ${ad.headline}`
                : `Anzeige ${k.toUpperCase()}`,
            };
          });
        return {
          id: `sit-${sit.number}`,
          number: sit.number,
          prompt: sit.text,
          options,
          correctKey,
          explanationDe: sit.explanation,
        };
      }),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'hoeren') {
    const fullText = ex.transcript.map((t) => t.line).join(' ');
    return {
      id: ex.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'hoeren',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe:
        ex.instructions ||
        'Hören Sie den Hörtext aufmerksam an und entscheiden Sie: Richtig oder Falsch.',
      durationMinutes: card.durationMinutes,
      mode: 'listening',
      sections: ex.transcript.map((line, idx) => ({
        id: `tr-${idx}`,
        heading: line.speaker,
        sentences: splitIntoHighlightableSentences(line.line),
      })),
      audioTranscript: ex.transcript,
      questions: ex.statements.map((st) => ({
        id: `h-${st.number}`,
        number: st.number,
        prompt: st.text,
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: st.correct,
        explanationDe: st.explanation,
      })),
      meanings: extractContextualMeanings(card.level, fullText),
    };
  }

  if (ex.category === 'schreiben') {
    const fullText = [...ex.flyerParagraphs, ex.promptIntro, ...ex.bullets].join(' ');
    return {
      id: ex.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'schreiben',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe: ex.promptIntro,
      durationMinutes: ex.durationMinutes || 30,
      mode: 'writing',
      sections: [
        {
          id: 'flyer',
          heading: ex.flyerTitle,
          sentences: ex.flyerParagraphs.flatMap((p) => splitIntoHighlightableSentences(p)),
        },
      ],
      questions: [],
      meanings: extractContextualMeanings(card.level, fullText),
      writingPrompt: {
        situation: ex.promptIntro,
        bullets: ex.bullets,
        minWords: ex.minWords,
        sampleLetter: ex.sampleLetter,
        closingReminder: ex.closingReminder,
      },
    };
  }

  if (ex.category === 'sprechen') {
    const fullText = [
      ex.overview,
      ...ex.tasks.flatMap((t) => [t.heading, t.description, ...t.prompts]),
    ].join(' ');
    const firstTask = ex.tasks[0];
    const firstRedemittel = ex.redemittel[0]?.phrases ?? [];

    return {
      id: ex.id,
      level: card.level,
      provider: card.provider,
      providerLabelDe,
      skill: 'sprechen',
      partLabelDe: card.partLabelDe,
      title: ex.title,
      instructionsDe: ex.overview,
      durationMinutes: ex.durationMinutes || 15,
      mode: 'speaking',
      sections: ex.tasks.map((t, idx) => ({
        id: `sp-${idx}`,
        heading: t.heading,
        sentences: splitIntoHighlightableSentences(t.description),
      })),
      questions: [],
      meanings: extractContextualMeanings(card.level, fullText),
      speakingPrompt: {
        overview: ex.overview,
        tasks: ex.tasks,
        redemittel: ex.redemittel,
        sampleDialogue: buildFallbackSpeakingDialogue(
          ex.title,
          `Beginnen wir mit dem Thema „${ex.title}“. ${firstTask?.prompts[0] ?? ''}`,
          `Sehr gern! Meiner Meinung nach ist dieses Thema im Alltag sehr wichtig. ${firstRedemittel[0] ?? 'Ich habe damit gute Erfahrungen gemacht.'}`,
          firstTask?.prompts ?? [],
          firstRedemittel
        ),
      },
    };
  }

  return null;
}

/* ==================== PATH 1: DEUTSCH LERNEN (STRICTLY LEVEL-FILTERED) ==================== */

export function buildLearnLevelGrammarCards(
  exercises: Exercise[],
  level: EntryHubLevel
): SkillExerciseCard[] {
  const gramList = exercises.filter(
    (e): e is GrammatikExercise => e.level === level && e.category === 'grammatik'
  );
  const sbList = exercises.filter(
    (e): e is Sprachbausteine1Exercise => e.level === level && e.category === 'sprachbausteine-1'
  );

  const cards: SkillExerciseCard[] = [];
  gramList.forEach((ex, idx) => {
    cards.push({
      id: `learn-gram-${ex.id}`,
      level,
      provider: 'telc',
      skill: 'sprachbausteine',
      part: 'teil-1',
      partLabelDe: `Lektion ${idx + 1}`,
      title: ex.title,
      subtitle: `${ex.topic} · Regelübersicht & Übungsfragen`,
      durationMinutes: 12,
      questionCount: ex.questions.length,
      isFreePreview: false,
      isSimulation: false,
      exercise: ex,
    });
  });

  sbList.slice(0, 3).forEach((ex, idx) => {
    cards.push({
      id: `learn-gram-sb-${ex.id}`,
      level,
      provider: 'telc',
      skill: 'sprachbausteine',
      part: 'teil-2',
      partLabelDe: `Praxis ${idx + 1}`,
      title: ex.title,
      subtitle: `Grammatik im Kontext · Lückentext ${level}`,
      durationMinutes: 10,
      questionCount: ex.gaps.length,
      isFreePreview: false,
      isSimulation: false,
      exercise: ex,
    });
  });

  return cards.map((card, index) => ({
    ...card,
    isFreePreview: index === 0,
  }));
}

export function buildLearnLevelMixedPracticeCards(
  exercises: Exercise[],
  level: EntryHubLevel
): SkillExerciseCard[] {
  const reading = buildSkillExerciseCards(exercises, level, 'lesen', 'all', 'all').filter(
    (c) => !c.isSimulation
  );
  const listening = buildSkillExerciseCards(exercises, level, 'hoeren', 'all', 'all').filter(
    (c) => !c.isSimulation
  );
  const cloze = buildSkillExerciseCards(exercises, level, 'sprachbausteine', 'all', 'all').filter(
    (c) => !c.isSimulation
  );
  const grammar = buildLearnLevelGrammarCards(exercises, level);

  const mixed: SkillExerciseCard[] = [];
  const buckets = [grammar, cloze, reading, listening];
  for (let round = 0; round < 3; round += 1) {
    for (const b of buckets) {
      const item = b[round];
      if (item && !mixed.some((m) => m.id === item.id)) {
        mixed.push(item);
      }
    }
  }

  return mixed.slice(0, 12).map((card, index) => ({
    ...card,
    isFreePreview: index === 0,
  }));
}

export function buildLearnLevelIdioms(level: EntryHubLevel): LearnLevelIdiomCard[] {
  const idioms = [...IDIOM_ENTRIES, ...RICH_IDIOM_ENTRIES].filter((i) => i.level === level);
  const redemittel = [...REDEMITTEL_ENTRIES, ...RICH_REDEMITTEL_ENTRIES].filter(
    (r) => r.level === level
  );

  const result: LearnLevelIdiomCard[] = [];
  const seen = new Set<string>();

  for (const item of idioms) {
    if (seen.has(item.expressionDe.toLowerCase())) continue;
    seen.add(item.expressionDe.toLowerCase());
    result.push({
      id: item.id,
      level,
      kind: 'redewendung',
      expressionDe: item.expressionDe,
      meaningDe: item.meaningDe,
      meaningAr: item.meaningAr,
      darijaMeaning: item.darijaMeaning,
      exampleDe: item.exampleDe,
      exampleAr: item.exampleAr,
      tipDe: item.usageTipDe,
    });
  }

  for (const rm of redemittel) {
    if (seen.has(rm.phraseDe.toLowerCase())) continue;
    seen.add(rm.phraseDe.toLowerCase());
    result.push({
      id: rm.id,
      level,
      kind: 'redemittel',
      expressionDe: rm.phraseDe,
      meaningDe: `Redemittel (${rm.register})`,
      meaningAr: rm.meaningAr,
      exampleDe: rm.exampleDe,
      exampleAr: rm.exampleAr,
    });
  }

  return result;
}

export function buildLearnLevelVocabCards(level: EntryHubLevel): LearnLevelVocabCard[] {
  const result: LearnLevelVocabCard[] = [];
  const seen = new Set<string>();

  for (const rv of RICH_VOCAB_ENTRIES) {
    if (rv.level !== level) continue;
    const key = rv.word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({
      id: rv.id,
      level,
      wordDe: rv.article ? `${rv.article} ${rv.word}` : rv.word,
      meaningDe: rv.exampleDe,
      meaningAr: rv.arTranslation,
      topic: rv.theme,
    });
  }

  const hangmanPool = buildExpandedHangmanPool(level).levelWords;
  for (const hw of hangmanPool) {
    const key = hw.word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({
      id: `hw-${level}-${hw.word}`,
      level,
      wordDe: hw.word.charAt(0) + hw.word.slice(1).toLowerCase(),
      meaningDe: hw.hintDe,
      meaningAr: hw.hintArDarija,
      topic: hw.topic,
    });
    if (result.length >= 24) break;
  }

  return result;
}

const VALID_GERMAN_WORD_RE = /^[A-ZÄÖÜß]{3,20}$/;

const EXTRA_A1_A2_HANGMAN_WORDS: Record<'A1' | 'A2', HangmanVocabItem[]> = {
  A1: [
    { word: 'APOTHEKE', hintDe: 'Dort kauft man Medikamente.', hintArDarija: 'الصيدلية', topic: 'Gesundheit' },
    { word: 'ARBEIT', hintDe: 'Tätigkeit im Beruf oder Job.', hintArDarija: 'العمل / الخدمة', topic: 'Beruf' },
    { word: 'BAHNHOF', hintDe: 'Dort fahren die Züge ab.', hintArDarija: 'محطة القطار', topic: 'Verkehr' },
    { word: 'BÄCKEREI', hintDe: 'Geschäft für Brot und Brötchen.', hintArDarija: 'المخبزة', topic: 'Einkaufen' },
    { word: 'BRÜDER', hintDe: 'Plural von Bruder in der Familie.', hintArDarija: 'الإخوة', topic: 'Familie' },
    { word: 'EINKAUFEN', hintDe: 'Lebensmittel oder Kleidung kaufen.', hintArDarija: 'التسوق', topic: 'Alltag' },
    { word: 'FAHRKARTE', hintDe: 'Ticket für Bus oder Zug.', hintArDarija: 'تذكرة القطار أو الحافلة', topic: 'Verkehr' },
    { word: 'FAMILIE', hintDe: 'Eltern, Kinder und Geschwister.', hintArDarija: 'العائلة', topic: 'Familie' },
    { word: 'FENSTER', hintDe: 'Durch das Glas sieht man nach draußen.', hintArDarija: 'النافذة', topic: 'Wohnen' },
    { word: 'FLUGHAFEN', hintDe: 'Ort, an dem Flugzeuge starten und landen.', hintArDarija: 'المطار', topic: 'Reisen' },
    { word: 'FRÜHSTÜCK', hintDe: 'Die erste Mahlzeit am Morgen.', hintArDarija: 'الفطور', topic: 'Essen' },
    { word: 'GESCHENK', hintDe: 'Etwas Schönes zum Geburtstag.', hintArDarija: 'هدية', topic: 'Freizeit' },
    { word: 'HALTESTELLE', hintDe: 'Dort wartet man auf den Bus.', hintArDarija: 'موقف الحافلة', topic: 'Verkehr' },
    { word: 'HAUSAUFGABE', hintDe: 'Übung für den Deutschkurs zu Hause.', hintArDarija: 'الواجب المنزلي', topic: 'Lernen' },
    { word: 'KAFFEE', hintDe: 'Warmes Getränk am Morgen.', hintArDarija: 'القهوة', topic: 'Essen' },
    { word: 'KLEIDUNG', hintDe: 'Jacke, Hose, Hemd und Schuhe.', hintArDarija: 'الملابس', topic: 'Alltag' },
    { word: 'KÜHLSCHRANK', hintDe: 'Hält Lebensmittel in der Küche kalt.', hintArDarija: 'الثلاجة', topic: 'Wohnen' },
    { word: 'LEHRERIN', hintDe: 'Sie unterrichtet im Sprachkurs.', hintArDarija: 'الأستاذة', topic: 'Schule' },
    { word: 'MITTAGESSEN', hintDe: 'Mahlzeit um zwölf oder ein Uhr.', hintArDarija: 'الغداء', topic: 'Essen' },
    { word: 'NACHBAR', hintDe: 'Person, die nebenan wohnt.', hintArDarija: 'الجار', topic: 'Wohnen' },
    { word: 'RECHNUNG', hintDe: 'Papier mit dem Preis zum Bezahlen.', hintArDarija: 'الفاتورة', topic: 'Einkaufen' },
    { word: 'SCHLÜSSEL', hintDe: 'Damit öffnet man die Wohnungstür.', hintArDarija: 'المفتاح', topic: 'Wohnen' },
    { word: 'SONNENSCHEIN', hintDe: 'Warmes, schönes Wetter ohne Regen.', hintArDarija: 'أشعة الشمس', topic: 'Wetter' },
    { word: 'SUPERMARKT', hintDe: 'Großes Geschäft für Lebensmittel.', hintArDarija: 'المتجر الكبير', topic: 'Einkaufen' },
  ],
  A2: [
    { word: 'ANMELDUNG', hintDe: 'Offizielle Registrierung beim Amt oder Kurs.', hintArDarija: 'التسجيل الرسمي', topic: 'Amt' },
    { word: 'AUSKUNFT', hintDe: 'Information am Schalter oder Telefon.', hintArDarija: 'معلومة / استفسار', topic: 'Alltag' },
    { word: 'BEWERBUNG', hintDe: 'Unterlagen für eine neue Arbeitsstelle.', hintArDarija: 'طلب عمل', topic: 'Beruf' },
    { word: 'EINLADUNG', hintDe: 'Brief oder Nachricht zu einer Feier.', hintArDarija: 'دعوة', topic: 'Freizeit' },
    { word: 'EMPFEHLUNG', hintDe: 'Guter Rat für ein Buch oder Restaurant.', hintArDarija: 'توصية / نصيحة', topic: 'Alltag' },
    { word: 'ENTSCHEIDUNG', hintDe: 'Wahl zwischen mehreren Möglichkeiten.', hintArDarija: 'قرار', topic: 'Alltag' },
    { word: 'ERFAHRUNG', hintDe: 'Wissen aus eigener Praxis.', hintArDarija: 'تجربة / خبرة', topic: 'Beruf' },
    { word: 'ERMÄßIGUNG', hintDe: 'Günstigerer Eintritt für Schüler oder Studenten.', hintArDarija: 'تخفيض', topic: 'Einkaufen' },
    { word: 'GESUNDHEIT', hintDe: 'Körperliches und seelisches Wohlbefinden.', hintArDarija: 'الصحة', topic: 'Gesundheit' },
    { word: 'HEIZUNG', hintDe: 'Macht die Wohnung im Winter warm.', hintArDarija: 'التدفئة', topic: 'Wohnen' },
    { word: 'KRANKENHAUS', hintDe: 'Klinik für Behandlungen und Operationen.', hintArDarija: 'المستشفى', topic: 'Gesundheit' },
    { word: 'LEBENSLAUF', hintDe: 'Übersicht über Schule, Studium und Beruf.', hintArDarija: 'السيرة الذاتية', topic: 'Beruf' },
    { word: 'MIETVERTRAG', hintDe: 'Schriftlicher Vertrag für eine Wohnung.', hintArDarija: 'عقد الكراء', topic: 'Wohnen' },
    { word: 'NACHRICHT', hintDe: 'Kurze Mitteilung per Handy oder E-Mail.', hintArDarija: 'رسالة', topic: 'Medien' },
    { word: 'PRÜFUNG', hintDe: 'Offizieller Test für ein Zertifikat.', hintArDarija: 'الامتحان', topic: 'Lernen' },
    { word: 'REISEBÜRO', hintDe: 'Dort bucht man Flüge und Hotels.', hintArDarija: 'وكالة الأسفار', topic: 'Reisen' },
    { word: 'STUNDENPLAN', hintDe: 'Übersicht aller Unterrichtszeiten.', hintArDarija: 'جدول الحصص', topic: 'Schule' },
    { word: 'TEILNAHME', hintDe: 'Mitmachen an einem Kurs oder Projekt.', hintArDarija: 'المشاركة', topic: 'Lernen' },
    { word: 'UMGEBUNG', hintDe: 'Die Gegend rund um einen Ort.', hintArDarija: 'المحيط / الجوار', topic: 'Wohnen' },
    { word: 'UNTERRICHT', hintDe: 'Lernen im Kursraum mit Lehrkraft.', hintArDarija: 'الدرس / الحصة', topic: 'Lernen' },
    { word: 'VERABREDUNG', hintDe: 'Geplantes Treffen mit Freunden.', hintArDarija: 'موعد مع أصدقاء', topic: 'Freizeit' },
    { word: 'VERSPÄTUNG', hintDe: 'Wenn ein Zug später ankommt.', hintArDarija: 'تأخر', topic: 'Verkehr' },
    { word: 'VORSCHLAG', hintDe: 'Eine Idee, die man anderen anbietet.', hintArDarija: 'اقتراح', topic: 'Kommunikation' },
    { word: 'WERKSTATT', hintDe: 'Dort wird ein Auto oder Fahrrad repariert.', hintArDarija: 'ورشة الإصلاح', topic: 'Alltag' },
  ],
};

function normalizeHangmanToken(raw: string): string {
  const withoutArticle = raw.trim().replace(/^(der|die|das|ein|eine)\s+/i, '');
  const firstPart = withoutArticle.split(/[\s,/(-]/)[0] ?? '';
  return firstPart.trim().toUpperCase();
}

/**
 * Merges curated Hangman words + EXTRA A1/A2 core words + VOCAB_ENTRIES + THEMATIC_VOCAB_LISTS
 * into a rich 140+ word bank across A1–B2, prioritizing the selected level first.
 */
export function buildExpandedHangmanPool(level: EntryHubLevel): {
  levelWords: HangmanVocabItem[];
  totalWordsAllLevels: number;
} {
  const extrasByLevel: Record<EntryHubLevel, HangmanVocabItem[]> = {
    A1: [...HANGMAN_VOCAB_BY_LEVEL.A1, ...EXTRA_A1_A2_HANGMAN_WORDS.A1],
    A2: [...HANGMAN_VOCAB_BY_LEVEL.A2, ...EXTRA_A1_A2_HANGMAN_WORDS.A2],
    B1: [...HANGMAN_VOCAB_BY_LEVEL.B1],
    B2: [...HANGMAN_VOCAB_BY_LEVEL.B2],
  };

  const seenGlobal = new Set<string>();
  for (const lvl of ['A1', 'A2', 'B1', 'B2'] as const) {
    extrasByLevel[lvl] = extrasByLevel[lvl].filter((item) => {
      const key = item.word.toUpperCase();
      if (seenGlobal.has(key)) return false;
      seenGlobal.add(key);
      return true;
    });
  }

  for (const v of VOCAB_ENTRIES) {
    const clean = normalizeHangmanToken(v.word);
    if (!VALID_GERMAN_WORD_RE.test(clean) || seenGlobal.has(clean)) continue;
    seenGlobal.add(clean);
    const targetLevel: EntryHubLevel = v.level === 'B2' ? 'B2' : 'B1';
    extrasByLevel[targetLevel].push({
      word: clean,
      hintDe: v.germanExplanation,
      hintArDarija: v.arabic,
      topic: v.topicId.replace('-', ' / '),
    });
  }

  const levelsCycle: EntryHubLevel[] = ['A1', 'A2', 'B1', 'B2'];
  let idx = 0;
  for (const list of THEMATIC_VOCAB_LISTS) {
    for (const entry of list.entries) {
      const clean = normalizeHangmanToken(entry.word);
      if (!VALID_GERMAN_WORD_RE.test(clean) || seenGlobal.has(clean)) continue;
      seenGlobal.add(clean);
      const targetLevel = levelsCycle[idx % levelsCycle.length];
      idx += 1;
      extrasByLevel[targetLevel].push({
        word: clean,
        hintDe: entry.exampleSentence,
        hintArDarija: `${list.title} (${entry.articleAndPlural})`,
        topic: list.title,
      });
    }
  }

  const totalWordsAllLevels =
    extrasByLevel.A1.length +
    extrasByLevel.A2.length +
    extrasByLevel.B1.length +
    extrasByLevel.B2.length;

  return {
    levelWords: extrasByLevel[level],
    totalWordsAllLevels,
  };
}
