import type { TelcB2OfficialExam } from '../types/telcB2Official';
import {
  GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS,
  GOGERMANY_TELC_B2_KOMPLETTPAKET_META,
} from '../utils/telcB2KomplettpaketAdapter';
import { TELC_B2_OFFICIAL_EXAMS_PART_1 } from './telcB2OfficialPart1';
import { TELC_B2_OFFICIAL_EXAMS_PART_2 } from './telcB2OfficialPart2';

export {
  GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS,
  GOGERMANY_TELC_B2_KOMPLETTPAKET_META,
};

export const TELC_B2_OFFICIAL_EXAMS: TelcB2OfficialExam[] = [
  ...TELC_B2_OFFICIAL_EXAMS_PART_1,
  ...TELC_B2_OFFICIAL_EXAMS_PART_2,
];

export const ALL_TELC_B2_OFFICIAL_EXAMS: TelcB2OfficialExam[] = [
  ...GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS,
  ...TELC_B2_OFFICIAL_EXAMS,
];

export function getTelcB2OfficialExamByNumber(
  examNumber: 1 | 2 | 3 | 4 | 5 | 6
): TelcB2OfficialExam {
  return (
    TELC_B2_OFFICIAL_EXAMS.find((e) => e.examNumber === examNumber) ??
    TELC_B2_OFFICIAL_EXAMS[0]
  );
}

export function getTelcB2OfficialExamById(examId: string): TelcB2OfficialExam {
  return (
    ALL_TELC_B2_OFFICIAL_EXAMS.find((e) => e.id === examId) ??
    GOGERMANY_TELC_B2_KOMPLETTPAKET_EXAMS[0] ??
    TELC_B2_OFFICIAL_EXAMS[0]
  );
}
