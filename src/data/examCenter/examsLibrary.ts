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
import { getFormatById } from './formatsCatalog';

export const BUILT_IN_EXAMS: ExamCenterModelExam[] = [
  ...EXAMS_A1_A2,
  ...EXAMS_B1_B2,
  ...EXAMS_C1_C2,
  ...EXAMS_MORE_MODELS,
  ...EXAMS_PRO_SET,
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
