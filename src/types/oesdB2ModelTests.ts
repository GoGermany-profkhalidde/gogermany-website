export type OesdB2SkillId = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';

export type OesdB2TestId = 'test-1' | 'test-2' | 'test-3';

export type MultipleChoiceOptionId = 'A' | 'B' | 'C';

export type TrueFalseChoice = 'R' | 'F';

export interface OesdB2ReadingTask1Question {
  number: number;
  prompt: string;
  options: Record<MultipleChoiceOptionId, string>;
  correctOption: MultipleChoiceOptionId;
}

export interface OesdB2ReadingTask1 {
  points: number;
  instructions: string;
  articleTitle: string;
  articleSubtitle?: string;
  articleSections: Array<{
    heading?: string;
    paragraphs: string[];
  }>;
  questions: OesdB2ReadingTask1Question[];
}

export interface OesdB2ReadingTask2Heading {
  letter: string;
  text: string;
}

export interface OesdB2ReadingTask2Text {
  number: number;
  content: string;
  correctHeading: string;
}

export interface OesdB2ReadingTask2 {
  points: number;
  instructions: string;
  headings: OesdB2ReadingTask2Heading[];
  texts: OesdB2ReadingTask2Text[];
}

export interface OesdB2ReadingTask3Line {
  gapNumber: number | null;
  textBeforeGap: string;
  trailingPunctuation?: string;
  officialFragment?: string;
  officialFullWord?: string;
  acceptedAnswers?: string[];
}

export interface OesdB2ReadingTask3 {
  points: number;
  situation: string;
  instructions: string;
  articleHeadingPrefix: string;
  articleHeadingExampleGap: string;
  lines: OesdB2ReadingTask3Line[];
}

export interface OesdB2ReadingTask4Gap {
  number: number;
  officialAnswerDisplay: string;
  acceptedAnswers: string[];
}

export interface OesdB2ReadingTask4 {
  points: number;
  situation: string;
  instructions: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signatureName: string;
  signatureOrg: string;
  gaps: OesdB2ReadingTask4Gap[];
}

export interface OesdB2ReadingModule {
  durationLabel: string;
  totalPoints: number;
  task1: OesdB2ReadingTask1;
  task2: OesdB2ReadingTask2;
  task3: OesdB2ReadingTask3;
  task4: OesdB2ReadingTask4;
}

export interface OesdB2ListeningTask1Statement {
  number: number;
  sectionLabel: string;
  statement: string;
  correctAnswer: TrueFalseChoice;
}

export interface OesdB2TranscriptTurn {
  speaker: string;
  text: string;
}

export interface OesdB2ListeningTask1 {
  points: number;
  trackLabel: string;
  situation: string;
  instructions: string;
  statements: OesdB2ListeningTask1Statement[];
  transcriptTitle: string;
  transcriptIntro?: string;
  transcriptTurns: OesdB2TranscriptTurn[];
  transcriptNote?: string;
}

export type OesdB2TableCellKind = 'text' | 'range' | 'checkboxes' | 'radio';

export interface OesdB2ListeningTableCellSpec {
  kind: OesdB2TableCellKind;
  prefix?: string;
  suffix?: string;
  rangeSeparator?: string;
  rangeStartPrefix?: string;
  options?: string[];
  officialDisplay: string;
  acceptedTextAnswers?: string[];
  acceptedRangePairs?: Array<[string, string]>;
  correctCheckboxes?: string[];
  correctRadio?: string;
}

export interface OesdB2ListeningTableRow {
  id: string;
  label: string;
  cells: [
    OesdB2ListeningTableCellSpec,
    OesdB2ListeningTableCellSpec,
    OesdB2ListeningTableCellSpec,
  ];
}

export interface OesdB2ListeningTask2 {
  points: number;
  trackLabel: string;
  situation: string;
  instructions: string;
  columns: [string, string, string];
  rows: OesdB2ListeningTableRow[];
  transcriptTitle: string;
  transcriptTurns: OesdB2TranscriptTurn[];
  transcriptNote?: string;
}

export interface OesdB2ListeningModule {
  durationLabel: string;
  totalPoints: number;
  task1: OesdB2ListeningTask1;
  task2: OesdB2ListeningTask2;
}

export interface OesdB2WritingTask1 {
  points: number;
  situation: string;
  instructions: string;
  minWords: number;
  adEyebrow?: string;
  adTitle: string;
  adBodyParagraphs: string[];
  adBullets?: string[];
  adFooterLines: string[];
  marginNotes: Array<{
    note: string;
    relatesTo: string;
  }>;
  modelGuidancePoints: string[];
}

export interface OesdB2WritingVariant {
  id: 'A' | 'B' | 'C';
  topicTitle: string;
  promptIntro: string;
  stimulusTitle?: string;
  stimulusQuotes: string[];
  bulletPoints: string[];
}

export interface OesdB2WritingTask2 {
  points: number;
  instructions: string;
  minWords: number;
  variants: [OesdB2WritingVariant, OesdB2WritingVariant, OesdB2WritingVariant];
}

export interface OesdB2WritingModule {
  durationLabel: string;
  totalPoints: number;
  task1: OesdB2WritingTask1;
  task2: OesdB2WritingTask2;
}

export interface OesdB2SpeakingImageItem {
  id: string;
  label: string;
  imageUrl: string;
  altText: string;
  themeHints: string[];
}

export interface OesdB2SpeakingOpinion {
  heading?: string;
  authorLabel: string;
  text: string;
}

export interface OesdB2SpeakingModule {
  durationLabel: string;
  totalPoints: number;
  task1: {
    title: string;
    durationLabel: string;
    situation: string;
    bulletPoints: string[];
    closingPrompt: string;
  };
  task2: {
    title: string;
    durationLabel: string;
    instructions: string;
    bulletPoints: string[];
    images: [OesdB2SpeakingImageItem, OesdB2SpeakingImageItem, OesdB2SpeakingImageItem];
  };
  task3: {
    title: string;
    durationLabel: string;
    topicTitle: string;
    situation: string;
    opinions: [OesdB2SpeakingOpinion, OesdB2SpeakingOpinion];
  };
}

export interface OesdB2ModelTest {
  id: OesdB2TestId;
  testNumber: 1 | 2 | 3;
  title: string;
  subtitle: string;
  topicsSummary: string;
  sourceLabel: string;
  reading: OesdB2ReadingModule;
  listening: OesdB2ListeningModule;
  writing: OesdB2WritingModule;
  speaking: OesdB2SpeakingModule;
}

export interface OesdB2ListeningTableAnswer {
  text?: string;
  rangeStart?: string;
  rangeEnd?: string;
  checkboxes?: string[];
  radio?: string;
}

export interface OesdB2TestUserAnswers {
  readingTask1: Record<number, MultipleChoiceOptionId>;
  readingTask2: Record<number, string>;
  readingTask3: Record<number, string>;
  readingTask4: Record<number, string>;
  listeningTask1: Record<number, TrueFalseChoice>;
  listeningTask2: Record<string, OesdB2ListeningTableAnswer>;
  writingTask1Draft: string;
  writingTask2Variant: 'A' | 'B' | 'C';
  writingTask2Draft: string;
  speakingSelectedImageId: string;
  speakingNotes: string;
}

export interface OesdB2SubtaskGrade {
  correctItems: number;
  totalItems: number;
  pointsEarned: number;
  maxPoints: number;
  itemResults: Record<string, boolean>;
}

export interface OesdB2ReadingGradeResult {
  task1: OesdB2SubtaskGrade;
  task2: OesdB2SubtaskGrade;
  task3: OesdB2SubtaskGrade;
  task4: OesdB2SubtaskGrade;
  totalPointsEarned: number;
  totalMaxPoints: number;
  percent: number;
}

export interface OesdB2ListeningGradeResult {
  task1: OesdB2SubtaskGrade;
  task2: OesdB2SubtaskGrade;
  totalPointsEarned: number;
  totalMaxPoints: number;
  percent: number;
}
