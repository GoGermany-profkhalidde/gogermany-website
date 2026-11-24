import type {
  ExamCenterLevel,
  ExamCenterModelExam,
  ExamCenterPassage,
  ExamCenterProvider,
  ExamCenterQuestion,
  ExamCenterSkill,
} from '../types/examCenter';
import type { LearningCenterLevel, VocabEntry } from '../types/learningCenter';
import type { PlacementQuestion } from '../data/learningCenter/proExpansionData';

export interface LevelScoreStat {
  level: LearningCenterLevel;
  correct: number;
  total: number;
  percentage: number;
}

export interface PlacementResult {
  recommendedLevel: LearningCenterLevel;
  totalCorrect: number;
  totalQuestions: number;
  overallPercentage: number;
  levelBreakdown: LevelScoreStat[];
  summaryDe: string;
  summaryAr: string;
  recommendedExamDe: string;
  weakSkills: string[];
}

const ORDERED_LEVELS: LearningCenterLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/**
 * Wertet den 18-Fragen-Einstufungstest deterministisch aus:
 * Ein Niveau gilt als sicher beherrscht, wenn >= 2 von 3 Fragen (66 %) richtig sind
 * und die vorherige Stufe ebenfalls solide ist.
 */
export function evaluatePlacementTest(
  questions: PlacementQuestion[],
  answersById: Record<string, string>
): PlacementResult {
  let totalCorrect = 0;
  const skillMisses: Record<string, number> = {};

  const levelBreakdown: LevelScoreStat[] = ORDERED_LEVELS.map((lvl) => {
    const lvlQs = questions.filter((q) => q.level === lvl);
    let correct = 0;
    for (const q of lvlQs) {
      if (answersById[q.id] === q.correctAnswer) {
        correct += 1;
        totalCorrect += 1;
      } else {
        skillMisses[q.skill] = (skillMisses[q.skill] || 0) + 1;
      }
    }
    const percentage = lvlQs.length > 0 ? Math.round((correct / lvlQs.length) * 100) : 0;
    return { level: lvl, correct, total: lvlQs.length, percentage };
  });

  // Bestimme das höchste stabil erreichte Niveau
  let highestMasteredIdx = -1;
  for (let i = 0; i < levelBreakdown.length; i++) {
    const stat = levelBreakdown[i];
    if (stat.total > 0 && stat.percentage >= 67) {
      highestMasteredIdx = i;
    } else {
      break;
    }
  }

  // Empfohlenes Lern-/Zielniveau: die nächste Stufe oder C2 wenn alles gemeistert
  const recommendedIdx = Math.min(ORDERED_LEVELS.length - 1, Math.max(0, highestMasteredIdx + 1));
  const recommendedLevel = ORDERED_LEVELS[recommendedIdx];
  const overallPercentage =
    questions.length > 0 ? Math.round((totalCorrect / questions.length) * 100) : 0;

  const weakSkills = Object.entries(skillMisses)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([skill]) => skill);

  const summaryMap: Record<LearningCenterLevel, { de: string; ar: string; exam: string }> = {
    A1: {
      de: 'Perfekter Start auf Niveau A1: Baue zuerst Artikel, Satzklammer, Modalverben und deinen Grundwortschatz systematisch auf.',
      ar: 'بداية مثالية في مستوى A1: ركّز أولاً على أدوات التعريف وبناء الجملة والأفعال المساعدة والمفردات الأساسية.',
      exam: 'Goethe-Zertifikat A1: Start Deutsch 1 / telc Deutsch A1 / ÖSD A1',
    },
    A2: {
      de: 'Deine A1-Basis steht! Auf Niveau A2 festigst du jetzt Wechselpräpositionen, Nebensätze (weil/dass/wenn) und Perfekt.',
      ar: 'أساس A1 لديك جيد! في مستوى A2 ستركز الآن على حروف الجر المتغيرة والجمل الفرعية والماضي التام.',
      exam: 'Goethe-Zertifikat A2 / telc Deutsch A2 / ÖSD A2',
    },
    B1: {
      de: 'Sehr gute Grundlage! Mit B1 erreichst du das wichtigste Zertifikat für Ausbildung, Einbürgerung und Alltag.',
      ar: 'أساس قوي جداً! بمستوى B1 تحقق أهم شهادة للتدريب المهني والاندماج والحياة اليومية.',
      exam: 'Goethe-Zertifikat B1 / telc Deutsch B1 / ÖSD Zertifikat B1',
    },
    B2: {
      de: 'Starkes Mittelstufenniveau! Trainiere jetzt B2-Konnektoren, Nomen-Verb-Verbindungen, Stellungnahmen und Diskussionen.',
      ar: 'مستوى متوسط متقدم ممتاز! تدرّب الآن على الروابط المزدوجة والتراكيب الرسمية والمقالات والنقاشات لمستوى B2.',
      exam: 'Goethe-Zertifikat B2 / telc Deutsch B2 / ÖSD Zertifikat B2',
    },
    C1: {
      de: 'Hohe Sprachkompetenz! Auf C1 perfektionierst du Nominalisierung, subjektive Modalverben und akademische Argumentation.',
      ar: 'كفاءة لغوية عالية! في مستوى C1 تتقن الأسلوب الاسمي والكتابة الأكاديمية والتحضير للجامعة.',
      exam: 'telc Deutsch C1 Hochschule / Goethe-Zertifikat C1 / ÖSD C1',
    },
    C2: {
      de: 'Herausragendes Niveau! Feile jetzt an C2-Stilistik, Konjunktiv I/II, idiomatischen Nuancen und präziser Rhetorik.',
      ar: 'مستوى متفوق جداً! صقل الآن الأسلوب الرفيع و Konjunktiv I/II والدقة البلاغية لمستوى C2.',
      exam: 'Goethe-Zertifikat C2 (GDS) / telc Deutsch C2 / ÖSD C2',
    },
  };

  return {
    recommendedLevel,
    totalCorrect,
    totalQuestions: questions.length,
    overallPercentage,
    levelBreakdown,
    summaryDe: summaryMap[recommendedLevel].de,
    summaryAr: summaryMap[recommendedLevel].ar,
    recommendedExamDe: summaryMap[recommendedLevel].exam,
    weakSkills,
  };
}

export interface SentenceCheckResult {
  isExactMatch: boolean;
  firstMismatchIndex: number | null;
  assembledSentence: string;
}

export function checkSentenceOrder(
  selectedTokens: string[],
  targetTokens: string[]
): SentenceCheckResult {
  const assembledSentence = selectedTokens.join(' ');
  let firstMismatchIndex: number | null = null;
  const maxLen = Math.max(selectedTokens.length, targetTokens.length);
  for (let i = 0; i < maxLen; i++) {
    if (selectedTokens[i] !== targetTokens[i]) {
      firstMismatchIndex = i;
      break;
    }
  }
  return {
    isExactMatch: firstMismatchIndex === null && selectedTokens.length === targetTokens.length,
    firstMismatchIndex,
    assembledSentence,
  };
}

export function filterNounEntriesForArticleTrainer(entries: VocabEntry[]): VocabEntry[] {
  return entries.filter(
    (e) => e.partOfSpeech === 'Nomen' && (e.article === 'der' || e.article === 'die' || e.article === 'das')
  );
}

export function checkArticleChoice(
  entry: VocabEntry,
  chosen: 'der' | 'die' | 'das'
): boolean {
  return entry.article === chosen;
}

export interface ExamSkillDrillItem {
  drillId: string;
  examId: string;
  examTitle: string;
  provider: ExamCenterProvider;
  level: ExamCenterLevel;
  skill: ExamCenterSkill;
  sectionTitle: string;
  passage?: ExamCenterPassage;
  question: ExamCenterQuestion;
}

/**
 * Extrahiert alle prüfungsnahen Drill-Aufgaben (Lesen, Sprachbausteine, Hören)
 * für das gewählte Niveau, den Anbieter und die Fertigkeit aus den Modellprüfungen.
 */
export function buildExamSkillDrillItems(
  exams: ExamCenterModelExam[],
  level: ExamCenterLevel,
  provider: ExamCenterProvider | 'all',
  skill: Extract<ExamCenterSkill, 'lesen' | 'sprachbausteine' | 'hoeren'>
): ExamSkillDrillItem[] {
  const items: ExamSkillDrillItem[] = [];

  for (const exam of exams) {
    if (!exam.published) continue;
    if (exam.level !== level) continue;
    if (provider !== 'all' && exam.provider !== provider) continue;

    for (const sec of exam.sections) {
      if (sec.skill !== skill) continue;
      const questions = sec.questions || [];
      const passages = sec.passages || [];

      for (const q of questions) {
        const passage = passages.find((p) => p.id === q.passageId) || passages[0];
        items.push({
          drillId: `${exam.id}::${sec.id}::${q.id}`,
          examId: exam.id,
          examTitle: exam.title,
          provider: exam.provider,
          level: exam.level,
          skill: sec.skill,
          sectionTitle: sec.title,
          passage,
          question: q,
        });
      }
    }
  }

  return items;
}
