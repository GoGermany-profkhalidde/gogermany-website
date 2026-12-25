import placementQuestionsJson from './placementQuestions.json';

export type PlacementLevelId = 'A1' | 'A2' | 'B1' | 'B2';

export interface PlacementJsonQuestionItem {
  id: number;
  question: string;
  questionAr: string;
  options: readonly [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface PlacementJsonLevelBlock {
  level: PlacementLevelId;
  label: string;
  labelAr: string;
  questions: readonly PlacementJsonQuestionItem[];
}

export interface PlacementJsonDataset {
  title: string;
  totalQuestions: number;
  levels: readonly PlacementJsonLevelBlock[];
}

export interface PlacementA1B2Question {
  id: string;
  numericId: number;
  level: PlacementLevelId;
  numberInLevel: number;
  globalNumber: number;
  sentenceDe: string;
  questionAr: string;
  options: readonly [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationDe: string;
}

const rawDataset = placementQuestionsJson as unknown as PlacementJsonDataset;

export const PLACEMENT_TEST_TITLE: string = rawDataset.title;
export const PLACEMENT_TEST_TOTAL_QUESTIONS: number = rawDataset.totalQuestions;
export const PLACEMENT_JSON_LEVELS: readonly PlacementJsonLevelBlock[] =
  rawDataset.levels;

export const PLACEMENT_A1_B2_BANK: readonly PlacementA1B2Question[] =
  rawDataset.levels.flatMap((levelBlock) =>
    levelBlock.questions.map((item, idx) => ({
      id: `${levelBlock.level.toLowerCase()}-${String(idx + 1).padStart(2, '0')}`,
      numericId: item.id,
      level: levelBlock.level,
      numberInLevel: idx + 1,
      globalNumber: item.id,
      sentenceDe: item.question.trim(),
      questionAr: item.questionAr.trim(),
      options: item.options,
      correctIndex: item.correctIndex,
      explanationDe: item.explanation.trim(),
    }))
  );
