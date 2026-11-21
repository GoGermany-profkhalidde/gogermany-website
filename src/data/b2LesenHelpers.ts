import type { Lesen1Exercise, Lesen2Exercise, Lesen3Exercise } from '../types/exam';

export interface B2Lesen1Seed {
  id: string;
  title: string;
  items: [string, string][];
  distractors: [string, string, string, string, string];
}

export interface B2Lesen2Seed {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  questions: {
    prompt: string;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
  }[];
}

const KEYS_L1 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const KEYS_L3 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

export function buildB2Lesen1(seed: B2Lesen1Seed): Lesen1Exercise {
  const pool = [
    ...seed.items.map(([content, headline]) => ({ content, headline })),
    ...seed.distractors.map((headline) => ({ content: '', headline })),
  ];
  const shift = seed.id.split('').reduce((s, c) => s + c.charCodeAt(0), 0) % 10;
  const rotated = pool.map((_, idx) => pool[(idx + shift) % 10]);
  const headlines = rotated.map((entry, idx) => ({
    key: KEYS_L1[idx],
    text: entry.headline,
  }));

  const texts = seed.items.map(([content, headline], idx) => {
    const match = headlines.find((h) => h.text === headline);
    return {
      number: idx + 1,
      content,
      correctHeadline: match ? match.key : 'A',
      explanation: `Der Abschnitt befasst sich gezielt mit dem Aspekt: „${headline}“.`,
    };
  });

  return {
    id: seed.id,
    level: 'B2',
    category: 'lesen-1',
    title: seed.title,
    instructions:
      'Lesen Sie die fünf Kurztexte (1–5) und ordnen Sie jedem Text die am besten passende Überschrift (A–J) zu.',
    headlines,
    texts,
  };
}

export function buildB2Lesen2(seed: B2Lesen2Seed): Lesen2Exercise {
  const keys: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
  return {
    id: seed.id,
    level: 'B2',
    category: 'lesen-2',
    title: seed.title,
    subtitle: seed.subtitle,
    paragraphs: seed.paragraphs,
    questions: seed.questions.map((q, idx) => ({
      number: idx + 1,
      prompt: q.prompt,
      options: q.options.map((text, oIdx) => ({ key: keys[oIdx], text })),
      correct: keys[q.correctIndex],
      explanation: q.explanation,
    })),
  };
}

export function makeB2Lesen3Set(
  id: string,
  title: string,
  mainAds: [string, string, string, string, string, string, string, string],
  fillerAds: [string, string, string, string],
  situations: { text: string; adIdx: number | 'X'; hint: string }[]
): Lesen3Exercise {
  const allRaw = [...mainAds, ...fillerAds];
  const ads = allRaw.map((entry, idx) => {
    const [headline, body] = entry.split(' :: ');
    return { key: KEYS_L3[idx], headline, body: body ?? headline };
  });

  return {
    id,
    level: 'B2',
    category: 'lesen-3',
    title,
    instructions:
      'Ordnen Sie den zehn Situationen (1–10) die am besten passende Anzeige (A–L) zu. Wenn keine Anzeige passt, wählen Sie X.',
    ads,
    situations: situations.map((s, idx) => ({
      number: idx + 1,
      text: s.text,
      correctAd: s.adIdx === 'X' ? 'X' : KEYS_L3[s.adIdx],
      explanation: s.hint,
    })),
  };
}
