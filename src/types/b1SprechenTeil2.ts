export type B1SprechenTeil2CategoryId =
  | 'handy-internet-kommunikation'
  | 'einkaufen-geld'
  | 'essen-kochen'
  | 'mobilitaet'
  | 'wohnen-nachbarschaft'
  | 'urlaub-abenteuer'
  | 'sport-gesundheit'
  | 'freizeit-arbeit-zeit'
  | 'film-fernsehen-hobbys'
  | 'familie-generationen'
  | 'freundschaft-gaeste-feste'
  | 'lernen-zukunftsplaene';

export interface B1SprechenTeil2CategoryMeta {
  id: B1SprechenTeil2CategoryId;
  labelDe: string;
  labelAr: string;
  shortLabelDe: string;
}

export interface B1SprechenTeil2BilingualItem {
  de: string;
  ar: string;
  tagDe?: string;
}

export interface B1SprechenTeil2Topic {
  id: string;
  topicNumber: number; // 1..62
  code: string; // B1-S2-01..B1-S2-62
  title: string;
  categoryId: B1SprechenTeil2CategoryId;
  pdfPage: number;
  isFreeForGuests: boolean;
  personA: string;
  personB: string;
  proPersonA: [
    B1SprechenTeil2BilingualItem,
    B1SprechenTeil2BilingualItem,
    B1SprechenTeil2BilingualItem,
  ];
  contraPersonB: [
    B1SprechenTeil2BilingualItem,
    B1SprechenTeil2BilingualItem,
    B1SprechenTeil2BilingualItem,
  ];
  opinionSamples: [
    B1SprechenTeil2BilingualItem,
    B1SprechenTeil2BilingualItem,
    B1SprechenTeil2BilingualItem,
  ];
  partnerQuestions: [
    B1SprechenTeil2BilingualItem,
    B1SprechenTeil2BilingualItem,
    B1SprechenTeil2BilingualItem,
  ];
}

export interface B1SprechenTeil2TopicProgress {
  practiced: boolean;
  practicedAt: string;
}

export type B1SprechenTeil2ProgressMap = Record<
  string,
  B1SprechenTeil2TopicProgress
>;
