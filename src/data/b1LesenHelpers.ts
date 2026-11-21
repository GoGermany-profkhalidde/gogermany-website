import type { Lesen1Exercise, Lesen2Exercise, Lesen3Exercise } from '../types/exam';

export function makeB1Lesen1(
  id: string,
  title: string,
  items: {
    texts: { content: string; correct: string; explanation: string }[];
    distractors: string[];
  }
): Lesen1Exercise {
  const keys = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const allHeadlines = [
    ...items.texts.map((t) => ({ text: t.correct, isTarget: true })),
    ...items.distractors.map((d) => ({ text: d, isTarget: false })),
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
    level: 'B1',
    category: 'lesen-1',
    title,
    instructions:
      'Lesen Sie die fünf Kurztexte (1–5) und ordnen Sie jedem Text die am besten passende Überschrift (A–J) zu.',
    headlines,
    texts,
  };
}

export function makeB1Lesen2(
  id: string,
  title: string,
  subtitle: string,
  paragraphs: string[],
  questions: {
    prompt: string;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
  }[]
): Lesen2Exercise {
  const keys: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
  return {
    id,
    level: 'B1',
    category: 'lesen-2',
    title,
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

export function makeB1Lesen3(
  id: string,
  title: string,
  ads: { key: string; headline: string; body: string }[],
  situations: { text: string; correctAd: string; explanation: string }[]
): Lesen3Exercise {
  return {
    id,
    level: 'B1',
    category: 'lesen-3',
    title,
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
