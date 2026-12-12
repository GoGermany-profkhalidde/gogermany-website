export type B1SprechenTeil3CategoryId =
  | 'feste-treffen'
  | 'veranstaltungen-firma'
  | 'gemeinsame-abende'
  | 'tagesausflug-planen'
  | 'reisen-uebernachtungen'
  | 'schiffsreise'
  | 'kurs-auswaehlen'
  | 'kochen-essen'
  | 'deutsch-lernen'
  | 'kinder-betreuen'
  | 'im-alltag-helfen'
  | 'bauen-renovieren'
  | 'hilfsaktion-planen'
  | 'einzelthemen';

export interface B1SprechenTeil3CategoryMeta {
  id: B1SprechenTeil3CategoryId;
  labelDe: string;
  labelAr: string;
}

export interface B1SprechenTeil3BilingualSentence {
  de: string;
  ar: string;
}

export interface B1SprechenTeil3Task {
  id: string;
  code: string;
  taskNumber: number;
  pdfPage: number;
  title: string;
  categoryId: B1SprechenTeil3CategoryId;
  isTraining: boolean;
  isFreeForGuests: boolean;
  /** Original German prompt text from the PDF */
  aufgabeDe: string;
  /** Original Arabic / Darija summary from the PDF */
  summaryAr: string;
  /** Original planning points (Planungspunkte) from the PDF */
  planungspunkte: string[];
  /** 1) 💡 Vorschläge machen (grüner Rahmen) — 3 tailored B1 sentences DE+AR */
  vorschlaege: [
    B1SprechenTeil3BilingualSentence,
    B1SprechenTeil3BilingualSentence,
    B1SprechenTeil3BilingualSentence,
  ];
  /** 2) 👍 Zustimmen & Ergänzen (hellblauer Rahmen) — 3 tailored reaction sentences DE+AR */
  zustimmen: [
    B1SprechenTeil3BilingualSentence,
    B1SprechenTeil3BilingualSentence,
    B1SprechenTeil3BilingualSentence,
  ];
  /** 3) 🤔 Widersprechen & Alternativen nennen (roter Rahmen) — 3 polite counter-suggestions DE+AR */
  widersprechen: [
    B1SprechenTeil3BilingualSentence,
    B1SprechenTeil3BilingualSentence,
    B1SprechenTeil3BilingualSentence,
  ];
  /** 4) 🤝 Aufgabenverteilung & Einigung (gelber Rahmen) — 3 closing agreement sentences DE+AR */
  einigung: [
    B1SprechenTeil3BilingualSentence,
    B1SprechenTeil3BilingualSentence,
    B1SprechenTeil3BilingualSentence,
  ];
}

export type B1SprechenTeil3ProgressMap = Record<
  string,
  {
    practiced: boolean;
    updatedAt: string;
  }
>;
