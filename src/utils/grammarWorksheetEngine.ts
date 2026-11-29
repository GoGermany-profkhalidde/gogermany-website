import {
  GrammarGapEvaluation,
  GrammarItemEvaluation,
  GrammarWorksheetAnswers,
  GrammarWorksheetEvaluation,
  GrammarWorksheetTopic,
} from '../types/grammarWorksheets';

export function normalizeGermanAnswer(value: string): string {
  return (value || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export function isGapAnswerCorrect(userInput: string, acceptedAnswers: readonly string[]): boolean {
  const normalizedInput = normalizeGermanAnswer(userInput);
  if (!normalizedInput) return false;
  return acceptedAnswers.some((acc) => normalizeGermanAnswer(acc) === normalizedInput);
}

/**
 * Pure deterministic evaluator for any grammar worksheet topic (fill-in-the-blank or multiple-choice).
 * Handles multi-gap sentences (e.g. Perfekt Hilfsverb + Partizip II) and alternative accepted answers.
 */
export function evaluateGrammarWorksheet(
  topic: GrammarWorksheetTopic,
  answers: GrammarWorksheetAnswers
): GrammarWorksheetEvaluation {
  const items: GrammarItemEvaluation[] = topic.items.map((item) => {
    if (item.type === 'fill') {
      const gapResults: GrammarGapEvaluation[] = item.gaps.map((gap) => {
        const userValue = answers[gap.id] ?? '';
        return {
          gapId: gap.id,
          userValue,
          canonicalAnswer: gap.canonicalAnswer,
          isCorrect: isGapAnswerCorrect(userValue, gap.acceptedAnswers),
        };
      });

      const isCorrect = gapResults.every((g) => g.isCorrect);
      const correctDisplay = item.gaps
        .map((g) =>
          g.acceptedAnswers.length > 1
            ? g.acceptedAnswers.join(' / ')
            : g.canonicalAnswer
        )
        .join(' … ');

      return {
        itemId: item.id,
        isCorrect,
        gapResults,
        correctDisplay,
        explanation: item.explanation,
      };
    }

    const answerKey = `mc-${item.id}`;
    const chosenKey = answers[answerKey] ? answers[answerKey].trim().toLowerCase() : null;
    const isCorrect = chosenKey === item.correctKey;
    const correctOpt = item.options.find((opt) => opt.key === item.correctKey);

    return {
      itemId: item.id,
      isCorrect,
      chosenKey,
      correctDisplay: correctOpt ? `${correctOpt.key}) ${correctOpt.label}` : item.correctKey,
      explanation: item.explanation,
    };
  });

  const correctItems = items.filter((i) => i.isCorrect).length;
  const totalItems = items.length;
  const percentage = totalItems > 0 ? Math.round((correctItems / totalItems) * 1000) / 10 : 0;

  return {
    topicId: topic.id,
    correctItems,
    totalItems,
    percentage,
    passed: percentage >= 60,
    items,
  };
}

/**
 * Renders a complete solved sentence string for the printable A4 Lösungsblatt.
 */
export function buildSolvedSentence(item: GrammarWorksheetTopic['items'][number]): string {
  if (item.type === 'fill') {
    let result = item.segments[0] ?? '';
    item.gaps.forEach((gap, idx) => {
      const answerLabel =
        gap.acceptedAnswers.length > 1
          ? gap.acceptedAnswers.join(' / ')
          : gap.canonicalAnswer;
      result += `[${answerLabel}]` + (item.segments[idx + 1] ?? '');
    });
    return result;
  }

  const correctOpt = item.options.find((o) => o.key === item.correctKey);
  const label = correctOpt ? correctOpt.label : item.correctKey;
  return `${item.sentenceBefore}[${label}]${item.sentenceAfter}`;
}

/**
 * Renders an empty printable sentence line with clean write-in blanks for the A4 Arbeitsblatt.
 */
export function buildBlankWorksheetSentence(item: GrammarWorksheetTopic['items'][number]): string {
  if (item.type === 'fill') {
    let result = item.segments[0] ?? '';
    item.gaps.forEach((_gap, idx) => {
      result += ' ________________ ' + (item.segments[idx + 1] ?? '');
    });
    return result;
  }

  return `${item.sentenceBefore} ________________ ${item.sentenceAfter}`;
}
