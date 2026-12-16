export type InfographicLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type InfographicTopicId =
  | 'redewendungen'
  | 'praepositionen-kasus'
  | 'konnektoren-satzbau'
  | 'tekamolo'
  | 'homonyme'
  | 'verben-praepositionen'
  | 'uhrzeit-alltag'
  | 'custom';

export interface InfographicTopicOption {
  id: InfographicTopicId;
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
