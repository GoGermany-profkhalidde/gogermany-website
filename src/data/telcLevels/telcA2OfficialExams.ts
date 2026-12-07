import type { TelcA2OfficialExam } from '../../types/telcLevels';
import { TELC_A2_EXAMS_PART_1 } from './telcA2ExamsPart1';
import { TELC_A2_EXAMS_PART_2 } from './telcA2ExamsPart2';

export const TELC_A2_OFFICIAL_EXAMS: TelcA2OfficialExam[] = [
  ...TELC_A2_EXAMS_PART_1,
  ...TELC_A2_EXAMS_PART_2,
];
