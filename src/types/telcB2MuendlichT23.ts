export interface BilingualPoint {
  de: string;
  ar: string;
}

export interface TelcB2MuendlichHelp {
  proArguments: BilingualPoint[];
  contraArguments: BilingualPoint[];
  opinionPhrases: BilingualPoint[];
  solutionIdeas: BilingualPoint[];
}

export interface TelcB2MuendlichT23Topic {
  id: string;
  number: number;
  numberLabel: string;
  title: string;
  titleAr: string;
  categoryDe: string;
  categoryAr: string;
  isFreeForGuests: boolean;
  teil2: {
    instructionDe: string;
    articleParagraphs: string[];
  };
  teil3: {
    titleDe: string;
    titleAr: string;
    promptDe: string;
  };
  help: TelcB2MuendlichHelp;
}

export type TelcB2MuendlichPrintMode = 'student' | 'teacher';
