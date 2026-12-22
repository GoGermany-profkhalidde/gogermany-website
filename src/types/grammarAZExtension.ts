export type GrammarAZContextTag = 'Alltag' | 'Beruf/Ausbildung' | 'Prüfung';

export type GrammarAZCefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface GrammarAZExample {
  de: string;
  ar: string;
  context: GrammarAZContextTag;
}

export interface GrammarAZContrast {
  wrong: string;
  right: string;
  noteDe: string;
}

export interface GrammarAZMiniTestItem {
  id: string;
  prompt: string;
  answer: string;
  explanationDe: string;
}

export interface GrammarAZExtensionBlock {
  sourceLabel: string;
  addedAt: string;
  title?: string;
  levels?: string;
  rule_de?: string;
  explanation_ar_darija?: string;
  examples?: Array<{ de: string; ar?: string; context?: GrammarAZContextTag }>;
  pitfall?: string;
}

export interface GrammarAZEntry {
  id: string;
  key: string;
  title: string;
  levels: string;
  cefrTags: GrammarAZCefrLevel[];
  examFocus: string;
  rule_de: string;
  explanation_ar_darija: string;
  examples: GrammarAZExample[];
  pitfall: string;
  contrast: GrammarAZContrast;
  merksatz: string;
  miniTest: GrammarAZMiniTestItem[];
  source: 'extension-json' | 'compendium-az' | 'custom-merge';
  extensions: GrammarAZExtensionBlock[];
}

export interface RawGrammarAZJsonEntry {
  id?: string;
  key?: string;
  title?: string;
  levels?: string;
  examFocus?: string;
  rule_de?: string;
  explanation_ar_darija?: string;
  examples?: Array<{
    de?: string;
    ar?: string;
    context?: string;
  }>;
  pitfall?: string;
  contrast?: {
    wrong?: string;
    right?: string;
    noteDe?: string;
  };
  merksatz?: string;
  miniTest?: Array<{
    id?: string;
    prompt?: string;
    answer?: string;
    explanationDe?: string;
  }>;
}

export interface RawGrammarAZJsonBundle {
  brand?: string;
  domain?: string;
  author?: string;
  initials?: string;
  module?: string;
  preservation_rule?: string;
  entries?: RawGrammarAZJsonEntry[];
}

export interface GrammarAZMergeResult {
  entries: GrammarAZEntry[];
  addedKeys: string[];
  extendedKeys: string[];
  preservedKeys: string[];
  skippedDuplicates: number;
}

export type GrammarAZPrintMode = 'student' | 'solutions';
