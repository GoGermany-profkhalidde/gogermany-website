import rawDataset from '../data/telcB2RedemittelSprechen.json';

export interface TelcB2VokabelItem {
  wort: string;
  erklaerung: string;
}

export interface TelcB2SprechenTeil1MasterItem {
  id: string;
  thema: string;
  leitpunkte: string[];
  vokabeln: TelcB2VokabelItem[];
  musterloesung: string;
}

export interface TelcB2SprechenTeil2MasterItem {
  id: string;
  titel: string;
  pro_argumente: string[];
  kontra_argumente: string[];
  vokabeln: TelcB2VokabelItem[];
  musterloesung: string;
}

export interface TelcB2SprechenTeil3MasterItem {
  id: string;
  titel: string;
  aufgabenpunkte: string[];
  vokabeln: TelcB2VokabelItem[];
  musterloesung: string;
}

export interface TelcB2RedemittelSprechenDataset {
  meta: {
    pruefung: string;
    version: string;
    sprache: string;
    zielgruppe: string;
  };
  redemittel: {
    sprechen_teil_1_praesentation: {
      einleitung: string[];
      hauptteil: string[];
      schluss: string[];
    };
    sprechen_teil_2_diskussion: {
      meinung_aeussern: string[];
      zustimmen_und_widersprechen: string[];
    };
    sprechen_teil_3_problemloesung: {
      vorschlaege_machen: string[];
      einigung: string[];
    };
    schreiben_formell: {
      beschwerde_einleitung: string[];
      forderung_und_schluss: string[];
      anfrage_einleitung: string[];
    };
  };
  sprechen: {
    teil_1_praesentation: TelcB2SprechenTeil1MasterItem[];
    teil_2_diskussion: TelcB2SprechenTeil2MasterItem[];
    teil_3_problemloesung: TelcB2SprechenTeil3MasterItem[];
  };
}

export type TelcB2RedemittelCategoryId =
  | 'all'
  | 'sprechen_teil_1'
  | 'sprechen_teil_2'
  | 'sprechen_teil_3'
  | 'schreiben_formell';

export interface TelcB2RedemittelGroup {
  id: string;
  category: Exclude<TelcB2RedemittelCategoryId, 'all'>;
  categoryLabelDe: string;
  subLabelDe: string;
  phrases: string[];
}

export const TELC_B2_REDEMITTEL_DATASET =
  rawDataset as TelcB2RedemittelSprechenDataset;

export const TELC_B2_REDEMITTEL = TELC_B2_REDEMITTEL_DATASET.redemittel;
export const TELC_B2_SPRECHEN_T1_MASTER =
  TELC_B2_REDEMITTEL_DATASET.sprechen.teil_1_praesentation;
export const TELC_B2_SPRECHEN_T2_MASTER =
  TELC_B2_REDEMITTEL_DATASET.sprechen.teil_2_diskussion;
export const TELC_B2_SPRECHEN_T3_MASTER =
  TELC_B2_REDEMITTEL_DATASET.sprechen.teil_3_problemloesung;

export const TELC_B2_REDEMITTEL_GROUPS: TelcB2RedemittelGroup[] = [
  {
    id: 's1_einleitung',
    category: 'sprechen_teil_1',
    categoryLabelDe: 'Sprechen · Teil 1 (Präsentation)',
    subLabelDe: 'Einleitung',
    phrases: TELC_B2_REDEMITTEL.sprechen_teil_1_praesentation.einleitung,
  },
  {
    id: 's1_hauptteil',
    category: 'sprechen_teil_1',
    categoryLabelDe: 'Sprechen · Teil 1 (Präsentation)',
    subLabelDe: 'Hauptteil',
    phrases: TELC_B2_REDEMITTEL.sprechen_teil_1_praesentation.hauptteil,
  },
  {
    id: 's1_schluss',
    category: 'sprechen_teil_1',
    categoryLabelDe: 'Sprechen · Teil 1 (Präsentation)',
    subLabelDe: 'Schluss & Rückfragen',
    phrases: TELC_B2_REDEMITTEL.sprechen_teil_1_praesentation.schluss,
  },
  {
    id: 's2_meinung',
    category: 'sprechen_teil_2',
    categoryLabelDe: 'Sprechen · Teil 2 (Diskussion)',
    subLabelDe: 'Meinung äußern',
    phrases: TELC_B2_REDEMITTEL.sprechen_teil_2_diskussion.meinung_aeussern,
  },
  {
    id: 's2_zustimmen',
    category: 'sprechen_teil_2',
    categoryLabelDe: 'Sprechen · Teil 2 (Diskussion)',
    subLabelDe: 'Zustimmen & Widersprechen',
    phrases: TELC_B2_REDEMITTEL.sprechen_teil_2_diskussion.zustimmen_und_widersprechen,
  },
  {
    id: 's3_vorschlaege',
    category: 'sprechen_teil_3',
    categoryLabelDe: 'Sprechen · Teil 3 (Problemlösung)',
    subLabelDe: 'Vorschläge machen',
    phrases: TELC_B2_REDEMITTEL.sprechen_teil_3_problemloesung.vorschlaege_machen,
  },
  {
    id: 's3_einigung',
    category: 'sprechen_teil_3',
    categoryLabelDe: 'Sprechen · Teil 3 (Problemlösung)',
    subLabelDe: 'Einigung & Aufgabenverteilung',
    phrases: TELC_B2_REDEMITTEL.sprechen_teil_3_problemloesung.einigung,
  },
  {
    id: 'schreiben_beschwerde',
    category: 'schreiben_formell',
    categoryLabelDe: 'Schreiben · Formeller Brief',
    subLabelDe: 'Beschwerde · Einleitung',
    phrases: TELC_B2_REDEMITTEL.schreiben_formell.beschwerde_einleitung,
  },
  {
    id: 'schreiben_forderung',
    category: 'schreiben_formell',
    categoryLabelDe: 'Schreiben · Formeller Brief',
    subLabelDe: 'Forderung & Schluss',
    phrases: TELC_B2_REDEMITTEL.schreiben_formell.forderung_und_schluss,
  },
  {
    id: 'schreiben_anfrage',
    category: 'schreiben_formell',
    categoryLabelDe: 'Schreiben · Formeller Brief',
    subLabelDe: 'Informationsanfrage · Einleitung',
    phrases: TELC_B2_REDEMITTEL.schreiben_formell.anfrage_einleitung,
  },
];

export const TELC_B2_REDEMITTEL_TOTAL_COUNT = TELC_B2_REDEMITTEL_GROUPS.reduce(
  (sum, g) => sum + g.phrases.length,
  0
);

export function filterTelcB2RedemittelGroups(
  category: TelcB2RedemittelCategoryId,
  query = ''
): TelcB2RedemittelGroup[] {
  const q = query.trim().toLowerCase();
  return TELC_B2_REDEMITTEL_GROUPS.filter(
    (g) => category === 'all' || g.category === category
  )
    .map((g) => {
      if (!q) return g;
      const groupMatches =
        g.categoryLabelDe.toLowerCase().includes(q) ||
        g.subLabelDe.toLowerCase().includes(q);
      if (groupMatches) return g;
      const filteredPhrases = g.phrases.filter((p) => p.toLowerCase().includes(q));
      return { ...g, phrases: filteredPhrases };
    })
    .filter((g) => g.phrases.length > 0);
}
