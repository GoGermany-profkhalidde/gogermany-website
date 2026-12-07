import type { TelcA1OfficialExam } from '../../types/telcLevels';
import { TELC_A1_EXAMS_PART_1 } from './telcA1ExamsPart1';
import { TELC_A1_EXAMS_PART_2 } from './telcA1ExamsPart2';

export const TELC_A1_OFFICIAL_EXAMS: TelcA1OfficialExam[] = [
  ...TELC_A1_EXAMS_PART_1,
  ...TELC_A1_EXAMS_PART_2,
];
