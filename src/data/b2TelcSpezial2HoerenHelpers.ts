import type {
  B2TelcSpezial2HoerenItem,
  B2TelcSpezial2HoerenItemNumber,
  B2TelcSpezial2HoerenMessage,
  B2TelcSpezial2HoerenTeil2ItemNumber,
  B2TelcSpezial2HoerenTeil3ItemNumber,
  B2TelcSpezial2HoerenTopic,
} from '../types/b2TelcSpezial2Hoeren';
import {
  getOptionalHoerenTeil2Mp3Path,
  getOptionalHoerenTeil3Mp3Path,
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

export interface HoerenTeil2SeedItem {
  number: B2TelcSpezial2HoerenTeil2ItemNumber;
  statement: string;
  solution: boolean;
  /** Moderator/in interview question */
  question: string;
  /** Guest spoken reply in German containing `evidenceQuote` verbatim */
  answer: string;
  /** Exact verbatim substring inside `answer` proving Richtig/Falsch */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface HoerenTeil2TopicSeed {
  topicNumber: number;
  tocTitle: string;
  subtitleAr: string;
  guestName: string;
  moderatorLabel?: string;
  items: [
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
    HoerenTeil2SeedItem,
  ];
}

export function buildHoerenTeil2Topic(
  seed: HoerenTeil2TopicSeed
): B2TelcSpezial2HoerenTopic {
  const code = String(seed.topicNumber).padStart(2, '0');
  const title = `${code} ${seed.tocTitle}`;
  const moderatorLabel = seed.moderatorLabel ?? 'Moderatorin';
  const optionalMp3ProbePath =
    getOptionalHoerenTeil2Mp3Path(seed.topicNumber) ?? undefined;

  const transcriptMessages: B2TelcSpezial2HoerenMessage[] = seed.items.map(
    (item, idx) => ({
      number: item.number,
      label: `Interview-Abschnitt ${idx + 1} [${item.number}]`,
      moderatorLabel,
      moderatorQuestion: item.question,
      guestName: seed.guestName,
      text: item.answer,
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
    id: `b2sp2-hv2-${code}`,
    topicNumber: seed.topicNumber,
    code,
    tocTitle: seed.tocTitle,
    title,
    subtitleAr: seed.subtitleAr,
    part: 2,
    durationMinutes: 12,
    maxPoints: SPEZIAL2_HOEREN_MAX_POINTS,
    optionalMp3ProbePath,
    guestName: seed.guestName,
    audioTitle: `Rundfunk-Interview · ${title}`,
    transcriptMessages,
    items,
  };
}

export interface HoerenTeil3SeedItem {
  number: B2TelcSpezial2HoerenTeil3ItemNumber;
  statement: string;
  solution: boolean;
  /** Spoken German everyday announcement / answering-machine / station / traffic / radio message */
  announcement: string;
  /** Exact verbatim substring inside `announcement` proving Richtig/Falsch */
  evidenceQuote: string;
  explanationDe: string;
  explanationAr: string;
}

export interface HoerenTeil3TopicSeed {
  topicNumber: number;
  tocTitle: string;
  subtitleAr: string;
  items: [
    HoerenTeil3SeedItem,
    HoerenTeil3SeedItem,
    HoerenTeil3SeedItem,
    HoerenTeil3SeedItem,
    HoerenTeil3SeedItem,
  ];
}

export function buildHoerenTeil3Topic(
  seed: HoerenTeil3TopicSeed
): B2TelcSpezial2HoerenTopic {
  const code = String(seed.topicNumber).padStart(2, '0');
  const title = `${code} ${seed.tocTitle}`;
  const optionalMp3ProbePath =
    getOptionalHoerenTeil3Mp3Path(seed.topicNumber) ?? undefined;

  const transcriptMessages: B2TelcSpezial2HoerenMessage[] = seed.items.map(
    (item, idx) => ({
      number: item.number,
      label: `Ansage ${idx + 1} [${item.number}]`,
      text: item.announcement,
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
    id: `b2sp2-hv3-${code}`,
    topicNumber: seed.topicNumber,
    code,
    tocTitle: seed.tocTitle,
    title,
    subtitleAr: seed.subtitleAr,
    part: 3,
    durationMinutes: 8,
    maxPoints: SPEZIAL2_HOEREN_MAX_POINTS,
    optionalMp3ProbePath,
    audioTitle: `Durchsagen & Ansagen · ${title}`,
    transcriptMessages,
    items,
  };
}
