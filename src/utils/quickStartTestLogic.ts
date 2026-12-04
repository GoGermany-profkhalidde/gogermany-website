import { BUILT_IN_EXAMS } from '../data/examCenter/examsLibrary';
import type { ExamCenterOption } from '../types/examCenter';
import type { EntryHubLevel } from './levelHubCatalog';

export interface QuickStartQuestionItem {
  id: string;
  examTitle: string;
  passageTitle: string;
  passageParagraphs: string[];
  prompt: string;
  options: ExamCenterOption[];
  correctKey: string;
  explanationDe: string;
  explanationAr: string;
  evidenceQuote?: string;
}

export interface QuickStartTestPayload {
  level: EntryHubLevel;
  titleDe: string;
  titleAr: string;
  questions: QuickStartQuestionItem[];
}

export interface QuickStartProgressInfo {
  currentNumber: number;
  total: number;
  percent: number;
  labelDe: string;
  labelAr: string;
}

/**
 * Stellt für A1, A2, B1 oder B2 direkt 5 authentische Einstiegsfragen
 * aus den vorhandenen GoGermany-Prüfungsmodellen (bevorzugt telc) zusammen.
 */
export function buildQuickStartTestForLevel(
  level: EntryHubLevel,
  limit = 5
): QuickStartTestPayload {
  const levelExams = BUILT_IN_EXAMS.filter((e) => e.level === level);
  // Prioritize telc exams first so students practice real telc tasks immediately
  const orderedExams = [
    ...levelExams.filter((e) => e.provider === 'telc'),
    ...levelExams.filter((e) => e.provider !== 'telc'),
  ];

  const collected: QuickStartQuestionItem[] = [];
  const seenIds = new Set<string>();

  for (const exam of orderedExams) {
    if (collected.length >= limit) break;
    // Prefer Lesen & Sprachbausteine sections (directly playable without audio dependency)
    const preferredSections = [
      ...exam.sections.filter((s) => s.skill === 'lesen' || s.skill === 'sprachbausteine'),
      ...exam.sections.filter((s) => s.skill !== 'lesen' && s.skill !== 'sprachbausteine'),
    ];

    for (const section of preferredSections) {
      if (collected.length >= limit) break;
      const passageById = new Map(
        (section.passages ?? []).map((p) => [p.id, p])
      );
      for (const q of section.questions ?? []) {
        if (collected.length >= limit) break;
        if (seenIds.has(q.id)) continue;
        if (!q.options || q.options.length < 2) continue;

        const passage = passageById.get(q.passageId) ?? section.passages?.[0];
        const paragraphs =
          passage?.paragraphs && passage.paragraphs.length > 0
            ? passage.paragraphs
            : passage?.transcript && passage.transcript.length > 0
              ? passage.transcript.map((t) => `${t.speaker}: ${t.line}`)
              : [];

        seenIds.add(q.id);
        collected.push({
          id: q.id,
          examTitle: exam.title,
          passageTitle: passage?.title || section.title,
          passageParagraphs: paragraphs,
          prompt: q.prompt,
          options: q.options,
          correctKey: q.correctKey,
          explanationDe:
            q.explanation?.reasonCorrectDe ||
            'Vergleiche die Antwort direkt mit dem Text oben.',
          explanationAr:
            q.explanation?.reasonCorrectAr ||
            'قارن الإجابة مباشرة مع النص الموجود أعلاه.',
          evidenceQuote: q.explanation?.evidenceQuote,
        });
      }
    }
  }

  return {
    level,
    titleDe: `Test 1 · ${level} (Kostenlos starten)`,
    titleAr: `الاختبار 1 · ${level} (ابدأ مجاناً)`,
    questions: collected,
  };
}

export function getQuickStartProgress(
  currentIndex: number,
  total: number
): QuickStartProgressInfo {
  const safeTotal = Math.max(1, total);
  const currentNumber = Math.min(safeTotal, Math.max(1, currentIndex + 1));
  const percent = Math.round((currentNumber / safeTotal) * 100);
  return {
    currentNumber,
    total: safeTotal,
    percent,
    labelDe: `Frage ${currentNumber} von ${safeTotal}`,
    labelAr: `السؤال ${currentNumber} من ${safeTotal}`,
  };
}

export function evaluateQuickStartAnswer(
  question: QuickStartQuestionItem,
  selectedKey: string | null | undefined
): boolean {
  if (!selectedKey) return false;
  return selectedKey.trim().toLowerCase() === question.correctKey.trim().toLowerCase();
}

export function summarizeQuickStartScore(results: boolean[]): {
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
} {
  const total = results.length;
  const correct = results.filter(Boolean).length;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  return {
    correct,
    total,
    percent,
    passed: percent >= 60,
  };
}
