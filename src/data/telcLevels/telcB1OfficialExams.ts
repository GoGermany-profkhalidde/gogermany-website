import type { TelcB1OfficialExam } from '../../types/telcLevels';
import { TELC_B1_EXAMS_PART_1 } from './telcB1ExamsPart1';
import { TELC_B1_EXAMS_PART_2 } from './telcB1ExamsPart2';

export const TELC_B1_OFFICIAL_EXAMS: TelcB1OfficialExam[] = [
  ...TELC_B1_EXAMS_PART_1,
  ...TELC_B1_EXAMS_PART_2,
];
