import type {
  ExamLevel,
  Lesen1Exercise,
  Lesen2Exercise,
  Lesen3Exercise,
  Sprachbausteine1Exercise,
  Sprachbausteine2Exercise,
} from '../types/exam';

export function makeLesen1(
  level: ExamLevel,
  id: string,
  title: string,
  items: {
    texts: { content: string; correct: string; explanation: string }[];
    distractors: string[];
  },
  isExtra = false
): Lesen1Exercise {
  const keys = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const allHeadlines = [
    ...items.texts.map((t) => ({ text: t.correct })),
    ...items.distractors.map((d) => ({ text: d })),
  ];
  const shift = id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 10;
  const ordered = allHeadlines.map((_, idx) => allHeadlines[(idx + shift) % 10]);
  const headlines = ordered.map((item, idx) => ({ key: keys[idx], text: item.text }));

  const texts = items.texts.map((t, idx) => {
    const found = headlines.find((h) => h.text === t.correct);
    return {
      number: idx + 1,
      content: t.content,
      correctHeadline: found ? found.key : 'A',
      explanation: t.explanation,
    };
  });

  return {
    id,
    level,
    category: 'lesen-1',
    title,
    isExtra,
    instructions:
      'Lesen Sie die fünf Kurztexte (1–5) und ordnen Sie jedem Text die am besten passende Überschrift (A–J) zu.',
    headlines,
    texts,
  };
}

export function makeLesen2(
  level: ExamLevel,
  id: string,
  title: string,
  subtitle: string,
  paragraphs: string[],
  questions: {
    prompt: string;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
  }[],
  isExtra = false
): Lesen2Exercise {
  const keys: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
  return {
    id,
    level,
    category: 'lesen-2',
    title,
    isExtra,
    subtitle,
    paragraphs,
    questions: questions.map((q, idx) => ({
      number: idx + 1,
      prompt: q.prompt,
      options: q.options.map((text, oIdx) => ({ key: keys[oIdx], text })),
      correct: keys[q.correctIndex],
      explanation: q.explanation,
    })),
  };
}

export function makeLesen3(
  level: ExamLevel,
  id: string,
  title: string,
  ads: { key: string; headline: string; body: string }[],
  situations: { text: string; correctAd: string; explanation: string }[],
  isExtra = false
): Lesen3Exercise {
  return {
    id,
    level,
    category: 'lesen-3',
    title,
    isExtra,
    instructions:
      'Lesen Sie die zehn Situationen (1–10) und die zwölf Anzeigen (A–L). Ordnen Sie jeder Situation die passende Anzeige zu. Wenn keine Anzeige passt, wählen Sie X.',
    ads,
    situations: situations.map((s, idx) => ({
      number: idx + 1,
      text: s.text,
      correctAd: s.correctAd,
      explanation: s.explanation,
    })),
  };
}

export function makeSb1(
  level: ExamLevel,
  id: string,
  title: string,
  salutation: string,
  paragraphs: string[],
  closing: string,
  gaps: {
    number: number;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
  }[],
  isExtra = false
): Sprachbausteine1Exercise {
  const keys: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
  return {
    id,
    level,
    category: 'sprachbausteine-1',
    title,
    isExtra,
    salutation,
    paragraphs,
    closing,
    gaps: gaps.map((g) => ({
      number: g.number,
      options: g.options.map((text, idx) => ({ key: keys[idx], text })),
      correct: keys[g.correctIndex],
      explanation: g.explanation,
    })),
  };
}

export function makeSb2(
  level: ExamLevel,
  id: string,
  title: string,
  paragraphs: string[],
  wordBank: string[],
  solutions: Record<number, string>,
  explanations: Record<number, string>,
  isExtra = false
): Sprachbausteine2Exercise {
  return {
    id,
    level,
    category: 'sprachbausteine-2',
    title,
    isExtra,
    paragraphs,
    wordBank,
    solutions,
    explanations,
  };
}
