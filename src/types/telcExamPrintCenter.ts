export type TelcPrintLevel = 'A1' | 'A2' | 'B1' | 'B2';

export type TelcPrintModuleId =
  | 'hoeren-1'
  | 'hoeren-2'
  | 'hoeren-3'
  | 'lesen-1'
  | 'lesen-2'
  | 'lesen-3'
  | 'sprachbausteine-1'
  | 'sprachbausteine-2'
  | 'schreiben-1'
  | 'schreiben-2'
  | 'muendlich-1'
  | 'muendlich-2'
  | 'muendlich-3';

export type TelcPrintMode = 'student' | 'teacher';

export type TelcPrintSourceGroup =
  | 'a2-official-start-deutsch-2'
  | 'b1-spezial'
  | 'b1-lesen-teil-1'
  | 'b1-lesen-teil-2'
  | 'b1-lesen-teil-3'
  | 'b1-sprechen-teil-2'
  | 'b1-sprechen-teil-3'
  | 'modellpruefung'
  | 'b2-spezial-1'
  | 'b2-spezial-2'
  | 'b2-muendlich-54'
  | 'b2-schreiben-63';

export type TelcQuickPreset = 'all' | 'written' | 'oral' | 'clear';

export interface TelcPrintModuleMeta {
  id: TelcPrintModuleId;
  labelDe: string;
  shortLabelDe: string;
  group: 'hoeren' | 'lesen' | 'sprachbausteine' | 'schreiben' | 'muendlich';
  allowedLevels: readonly TelcPrintLevel[];
  noteDe?: string;
}

export interface PrintableKeyTextItem {
  key: string;
  title?: string;
  text: string;
}

export interface PrintableLesenTextBlock {
  label: string;
  title?: string;
  paragraphs: string[];
}

export interface PrintableQuestionOption {
  key: string;
  label: string;
}

export interface PrintableQuestionItem {
  number: number;
  prompt: string;
  targetLabel?: string;
  notePrefix?: string;
  noteSuffix?: string;
  options: PrintableQuestionOption[];
  correctKey: string;
  correctLabel?: string;
  evidenceQuote?: string;
  explanationDe: string;
  explanationAr?: string;
}

export interface PrintableTranscriptBlock {
  title: string;
  lines: Array<{ speaker: string; text: string }>;
}

export interface PrintableHoerenModule {
  kind: 'hoeren';
  moduleId: 'hoeren-1' | 'hoeren-2' | 'hoeren-3';
  partTitleDe: string;
  instructionDe: string;
  maxPlays: 1 | 2;
  referenceList?: PrintableKeyTextItem[];
  questions: PrintableQuestionItem[];
  transcriptBlocks: PrintableTranscriptBlock[];
}

export interface PrintableLesenModule {
  kind: 'lesen';
  moduleId: 'lesen-1' | 'lesen-2' | 'lesen-3';
  partTitleDe: string;
  instructionDe: string;
  durationMinutes?: number;
  questionLayout?: 'matching-strip' | 'mc-list';
  referenceList?: PrintableKeyTextItem[];
  texts: PrintableLesenTextBlock[];
  questions: PrintableQuestionItem[];
}

export interface PrintableSprachbausteineModule {
  kind: 'sprachbausteine';
  moduleId: 'sprachbausteine-1' | 'sprachbausteine-2';
  partTitleDe: string;
  instructionDe: string;
  textTitle: string;
  paragraphs: string[];
  wordBank?: PrintableKeyTextItem[];
  questions: PrintableQuestionItem[];
}

export interface PrintableSchreibenModule {
  kind: 'schreiben';
  moduleId: 'schreiben-1' | 'schreiben-2';
  partTitleDe: string;
  instructionDe: string;
  situationDe: string;
  wordTargetLabelDe?: string;
  formTitle?: string;
  staticFields?: Array<{ label: string; value: string }>;
  questions?: PrintableQuestionItem[];
  contentPoints?: PrintableSpeakingPoint[];
  redemittel?: PrintableSpeakingPoint[];
  modelSolutionDe?: string;
  modelSolutionAr?: string;
}

export interface PrintableSpeakingPoint {
  de: string;
  ar?: string;
}

export interface PrintableDialogueTurn {
  speaker: string;
  text: string;
}

export interface PrintableMuendlichModule {
  kind: 'muendlich';
  moduleId: 'muendlich-1' | 'muendlich-2' | 'muendlich-3';
  partNumber: 1 | 2 | 3;
  partTitleDe: string;
  instructionDe: string;
  topicTitleDe: string;
  articleParagraphs?: string[];
  promptDe: string;
  guidingQuestions: string[];
  redemittel: PrintableSpeakingPoint[];
  proArguments?: PrintableSpeakingPoint[];
  contraArguments?: PrintableSpeakingPoint[];
  solutionIdeas?: PrintableSpeakingPoint[];
  sampleDialogue?: PrintableDialogueTurn[];
  modelApproachDe: string;
}

export type PrintableExamModule =
  | PrintableHoerenModule
  | PrintableLesenModule
  | PrintableSprachbausteineModule
  | PrintableSchreibenModule
  | PrintableMuendlichModule;

export interface TelcPrintableExamSet {
  id: string;
  level: TelcPrintLevel;
  sourceGroup: TelcPrintSourceGroup;
  sourceLabelDe: string;
  code: string;
  title: string;
  subtitleDe: string;
  searchText: string;
  modules: Partial<Record<TelcPrintModuleId, PrintableExamModule>>;
}

export interface TelcOralRubricRow {
  id: string;
  category: 'inhalt' | 'sprache';
  titleDe: string;
  subtitleDe: string;
  maxPointsPerCriterion: string;
  selectedForExam: boolean;
}

export interface TelcOralRubricModel {
  level: TelcPrintLevel;
  examTitleDe: string;
  examinerName: string;
  maxTotalPoints: number;
  passThresholdPoints: number;
  gradeLegend: ReadonlyArray<{ code: 'A' | 'B' | 'C' | 'D'; labelDe: string }>;
  taskRows: TelcOralRubricRow[];
  languageRows: TelcOralRubricRow[];
}

export interface TelcExamPrintDocumentModel {
  mode: TelcPrintMode;
  isTeacherSheet: boolean;
  level: TelcPrintLevel;
  examId: string;
  examTitle: string;
  examSubtitle: string;
  sourceLabelDe: string;
  headerLeftRed: string;
  headerRightNavy: string;
  watermarkLine1: string;
  watermarkLine2: string;
  watermarkDomain: string;
  includeSpeakingHelpOnStudentSheet: boolean;
  selectedModuleIds: TelcPrintModuleId[];
  modules: PrintableExamModule[];
  oralRubric: TelcOralRubricModel | null;
  estimatedPages: number;
  footerLeft: string;
  footerRight: string;
}
