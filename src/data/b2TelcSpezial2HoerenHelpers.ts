import type {
  B2TelcSpezial2HoerenItem,
  B2TelcSpezial2HoerenItemNumber,
  B2TelcSpezial2HoerenMessage,
  B2TelcSpezial2HoerenTopic,
} from '../types/b2TelcSpezial2Hoeren';
import {
  getOriginalHoerenMp3Path,
  SPEZIAL2_HOEREN_MAX_POINTS,
} from '../utils/b2TelcSpezial2HoerenLogic';

export interface HoerenTeil1SeedItem {
  number: B2TelcSpezial2HoerenItemNumber;
  statement: string;
  solution: boolean;
  /** Spoken German radio news bulletin matching this statement */
  news: string;
  /** Exact verbatim substring inside `news` that proves Richtig/Falsch */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface HoerenTeil1TopicSeed {
  topicNumber: number;
  tocTitle: string;
  subtitleAr: string;
  items: [
    HoerenTeil1SeedItem,
    HoerenTeil1SeedItem,
    HoerenTeil1SeedItem,
    HoerenTeil1SeedItem,
    HoerenTeil1SeedItem,
  ];
}

export function buildHoerenTeil1Topic(
  seed: HoerenTeil1TopicSeed
): B2TelcSpezial2HoerenTopic {
  const code = String(seed.topicNumber).padStart(2, '0');
  const title = `${code} ${seed.tocTitle}`;
  const originalMp3Path = getOriginalHoerenMp3Path(seed.topicNumber) ?? undefined;

  const transcriptMessages: B2TelcSpezial2HoerenMessage[] = seed.items.map(
    (item, idx) => ({
      number: item.number,
      label: `Meldung ${idx + 1} [${item.number}]`,
      text: item.news,
    })
  );

  const items: B2TelcSpezial2HoerenItem[] = seed.items.map((item) => ({
    number: item.number,
    statement: item.statement,
    solution: item.solution,
    evidenceQuote: item.evidenceQuote,
    explanationDe: item.explanationDe,
    explanationAr: item.explanationAr,
  }));

  return {
    id: `b2sp2-hv1-${code}`,
    topicNumber: seed.topicNumber,
    code,
    tocTitle: seed.tocTitle,
    title,
    subtitleAr: seed.subtitleAr,
    part: 1,
    durationMinutes: 8,
    maxPoints: SPEZIAL2_HOEREN_MAX_POINTS,
    originalMp3Path,
    audioTitle: `Radionachrichten · ${title}`,
    transcriptMessages,
    items,
  };
}
