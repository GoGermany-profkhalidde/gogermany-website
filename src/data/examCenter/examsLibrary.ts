import type {
  ExamCenterLevel,
  ExamCenterModelExam,
  ExamCenterProvider,
} from '../../types/examCenter';
import { EXAMS_A1_A2 } from './examsA1A2';
import { EXAMS_B1_B2 } from './examsB1B2';
import { EXAMS_C1_C2 } from './examsC1C2';
import { EXAMS_MORE_MODELS } from './examsMoreModels';
import { EXAMS_PRO_SET } from './examsProSet';
import { EXAMS_FULL_SIM_A1_A2 } from './examsFullSimA1A2';
import { EXAMS_FULL_SIM_B1_B2 } from './examsFullSimB1B2';
import { EXAMS_FULL_SIM_C1_C2 } from './examsFullSimC1C2';
import { EXAMS_FULL_SIM_A1_A2_EXTRA } from './examsFullSimA1A2Extra';
import { EXAMS_FULL_SIM_B1_B2_EXTRA } from './examsFullSimB1B2Extra';
import { EXAMS_FULL_SIM_TELC_B2_EXTRA } from './examsFullSimTelcB2Extra';
import { EXAMS_EXPANSION_A1_A2 } from './examsExpansionA1A2';
import { EXAMS_EXPANSION_B1_PART1 } from './examsExpansionB1Part1';
import { EXAMS_EXPANSION_B1_PART2 } from './examsExpansionB1Part2';
import { EXAMS_EXPANSION_B2_PART1 } from './examsExpansionB2Part1';
import { EXAMS_EXPANSION_B2_PFLEGE } from './examsExpansionB2Part2';
import { EXAMS_EXPANSION_C1_C2 } from './examsExpansionC1C2';
import { TELC_A1_A2_B1_EXAM_CENTER_SIMULATIONS } from '../telcLevels/telcLevelsToExamCenterAdapter';
import { getFormatById } from './formatsCatalog';

export const FLAGSHIP_FULL_SIMULATIONS: ExamCenterModelExam[] = [
  ...EXAMS_FULL_SIM_A1_A2,
  ...EXAMS_FULL_SIM_B1_B2,
  ...EXAMS_FULL_SIM_C1_C2,
];

export const ALL_FULL_SIMULATIONS: ExamCenterModelExam[] = [
  ...TELC_A1_A2_B1_EXAM_CENTER_SIMULATIONS,
  ...FLAGSHIP_FULL_SIMULATIONS,
  ...EXAMS_FULL_SIM_A1_A2_EXTRA,
  ...EXAMS_FULL_SIM_B1_B2_EXTRA,
  ...EXAMS_FULL_SIM_TELC_B2_EXTRA,
];

export const BUILT_IN_EXAMS: ExamCenterModelExam[] = [
  ...ALL_FULL_SIMULATIONS,
  ...EXAMS_A1_A2,
  ...EXAMS_B1_B2,
  ...EXAMS_C1_C2,
  ...EXAMS_MORE_MODELS,
  ...EXAMS_PRO_SET,
  ...EXAMS_EXPANSION_A1_A2,
  ...EXAMS_EXPANSION_B1_PART1,
  ...EXAMS_EXPANSION_B1_PART2,
  ...EXAMS_EXPANSION_B2_PART1,
  ...EXAMS_EXPANSION_B2_PFLEGE,
  ...EXAMS_EXPANSION_C1_C2,
];

export function getAllExamCenterExams(
  customAdminExams: ExamCenterModelExam[] = [],
  includeUnpublished = false
): ExamCenterModelExam[] {
  const combined = [...customAdminExams, ...BUILT_IN_EXAMS];
  if (includeUnpublished) return combined;
  return combined.filter((exam) => exam.published);
}

export function getExamsForLevelAndProvider(
  allExams: ExamCenterModelExam[],
  level: ExamCenterLevel,
  provider: ExamCenterProvider | 'all' = 'all'
): ExamCenterModelExam[] {
  return allExams.filter((exam) => {
    const format = getFormatById(exam.formatId);
    const matchesLevel = exam.level === level || Boolean(format?.levels.includes(level));
    const matchesProvider = provider === 'all' || exam.provider === provider;
    return matchesLevel && matchesProvider;
  });
}

export function getExamById(
  allExams: ExamCenterModelExam[],
  examId: string
): ExamCenterModelExam | undefined {
  return allExams.find((exam) => exam.id === examId);
}
