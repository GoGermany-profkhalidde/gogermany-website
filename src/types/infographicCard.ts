export type InfographicLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type InfographicPresetTopicId =
  // A1 (Anfänger)
  | 'a1-verben-praesens'
  | 'a1-artikel'
  | 'a1-zahlen-uhrzeit-wochentage'
  | 'a1-alltagswoerter'
  | 'a1-hoefliche-fragen'
  // A2 (Grundlagen erweitern)
  | 'a2-dativ-akkusativ'
  | 'a2-wechselpraepositionen'
  | 'a2-perfekt'
  | 'a2-trennbare-verben'
  | 'a2-einkaufen-alltag'
  // B1 (Mittelstufe & telc B1)
  | 'b1-konnektoren-satzbau'
  | 'b1-tekamolo'
  | 'b1-verben-praepositionen'
  | 'b1-relativsaetze-adjektive'
  | 'b1-redewendungen-beruf'
  // B2 (Prüfungsvorbereitung telc B2 / Goethe B2)
  | 'b2-redewendungen-alltag'
  | 'b2-redewendungen-beruf'
  | 'b2-konjunktiv2'
  | 'b2-passiv-fvg'
  | 'b2-nominalisierung'
  // C1 (Fortgeschritten)
  | 'c1-wendungen-stilmittel'
  | 'c1-partizipialattribute'
  | 'c1-modalpartikeln'
  | 'c1-fvg-praepositionale'
  | 'c1-fach-akademisch';

export type InfographicTopicId = InfographicPresetTopicId | 'custom' | (string & {});

export interface InfographicTopicOption {
  id: InfographicPresetTopicId;
  level: InfographicLevel;
  order: number;
  label: string;
  shortLabel: string;
  defaultSubtitleHint: string;
}

export interface InfographicCardEntry {
  term: string;
  explanation: string;
}

export interface InfographicCardColumn {
  title: string;
  accent: 'blue' | 'coral';
  items: InfographicCardEntry[];
}

export interface InfographicCardData {
  id: string;
  level: InfographicLevel;
  topicId: InfographicTopicId;
  topicLabel: string;
  title: string;
  subtitle: string;
  leftColumn: InfographicCardColumn;
  rightColumn: InfographicCardColumn;
  /** 3 clear German example sentences; optional **bold** segments are safely formatted without raw HTML */
  examples: string[];
  source: 'ai' | 'template';
  createdAt: string;
  seed: number;
}

export type InfographicExportFormat = 'png' | 'jpg' | 'pdf';

export interface InfographicExportResult {
  filename: string;
  format: InfographicExportFormat;
  method: 'file-download' | 'print-fallback';
  byteSize?: number;
}
