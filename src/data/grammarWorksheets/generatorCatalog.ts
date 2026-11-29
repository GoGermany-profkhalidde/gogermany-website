import {
  GeneratorLevelDefinition,
  GeneratorTopicBank,
  GrammarWorksheetLevel,
} from '../../types/grammarWorksheets';
import { GENERATOR_BANK_A1_A2 } from './generatorBankA1A2';
import { GENERATOR_BANK_B1_B2 } from './generatorBankB1B2';
import { GENERATOR_BANK_C1_C2 } from './generatorBankC1C2';

export const GENERATOR_LEVEL_DEFINITIONS: GeneratorLevelDefinition[] = [
  {
    level: 'A1',
    label: 'A1 (Anfänger – A1.1 & A1.2)',
    shortLabel: 'A1 · Anfänger',
    sublevels: ['A1.1', 'A1.2'],
    registerLabel: 'Kurze Alltagssätze & Grundwortschatz',
    complexitySummary:
      'Klare, kurze Hauptsätze mit häufigem Alltagswortschatz für Start Deutsch 1 (A1.1 & A1.2).',
  },
  {
    level: 'A2',
    label: 'A2 (Grundlagen – A2.1 & A2.2)',
    shortLabel: 'A2 · Grundlagen',
    sublevels: ['A2.1', 'A2.2'],
    registerLabel: 'Alltagssichere Sätze & Basis-Nebensätze',
    complexitySummary:
      'Übersichtliche Sätze mit Grundwortschatz zu Reisen, Gesundheit, Beruf und ersten Nebensätzen.',
  },
  {
    level: 'B1',
    label: 'B1 (Mittelstufe – B1.1 & B1.2)',
    shortLabel: 'B1 · Mittelstufe',
    sublevels: ['B1.1', 'B1.2'],
    registerLabel: 'Prüfungsstrukturen (telc / Goethe B1)',
    complexitySummary:
      'Authentische B1-Prüfungssätze mit Nebensatz-Vielfalt, Passiv, Konjunktiv II und Gesellschaftswortschatz.',
  },
  {
    level: 'B2',
    label: 'B2 (Selbstständige Sprachverwendung – B2.1 & B2.2)',
    shortLabel: 'B2 · Beruf & Prüfung',
    sublevels: ['B2.1', 'B2.2'],
    registerLabel: 'Prüfungsstandard (telc / Goethe B2)',
    complexitySummary:
      'Anspruchsvolle B2-Sprachbausteine mit Nomen-Verb-Verbindungen, Passiversatzformen und Fachwortschatz.',
  },
  {
    level: 'C1',
    label: 'C1 (Fortgeschritten / Hochschule)',
    shortLabel: 'C1 · Hochschule',
    sublevels: ['C1'],
    registerLabel: 'Akademische & journalistische Satzstrukturen',
    complexitySummary:
      'Komplexe Hochschul- und Pressetexte mit Konjunktiv I, Linksattributen, Nominalisierung und Genitiv-Präpositionen.',
  },
  {
    level: 'C2',
    label: 'C2 (Annähernd muttersprachlich)',
    shortLabel: 'C2 · Muttersprachlich',
    sublevels: ['C2'],
    registerLabel: 'Feuilleton, Politik, Kultur & Stilistik',
    complexitySummary:
      'Höchste stilistische Präzision mit Modalpartikeln, Register-Transformationen, Rhetorik und Idiomatik.',
  },
];

export const GENERATOR_TOPIC_BANKS: GeneratorTopicBank[] = [
  ...GENERATOR_BANK_A1_A2,
  ...GENERATOR_BANK_B1_B2,
  ...GENERATOR_BANK_C1_C2,
];

export function getGeneratorLevelDefinition(
  level: GrammarWorksheetLevel
): GeneratorLevelDefinition {
  return (
    GENERATOR_LEVEL_DEFINITIONS.find((d) => d.level === level) ??
    GENERATOR_LEVEL_DEFINITIONS[0]
  );
}
