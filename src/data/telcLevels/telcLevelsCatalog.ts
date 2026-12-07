import type { TelcJuniorExam, TelcJuniorLevel } from '../../types/telcLevels';
import { TELC_A1_OFFICIAL_EXAMS } from './telcA1OfficialExams';
import { TELC_A2_OFFICIAL_EXAMS } from './telcA2OfficialExams';
import { TELC_B1_OFFICIAL_EXAMS } from './telcB1OfficialExams';

export { TELC_A1_OFFICIAL_EXAMS, TELC_A2_OFFICIAL_EXAMS, TELC_B1_OFFICIAL_EXAMS };

export function getTelcJuniorExamsByLevel(level: TelcJuniorLevel): TelcJuniorExam[] {
  if (level === 'A1') return TELC_A1_OFFICIAL_EXAMS;
  if (level === 'A2') return TELC_A2_OFFICIAL_EXAMS;
  return TELC_B1_OFFICIAL_EXAMS;
}

export function getTelcJuniorExamById(examId: string): TelcJuniorExam | undefined {
  return (
    TELC_A1_OFFICIAL_EXAMS.find((e) => e.id === examId) ||
    TELC_A2_OFFICIAL_EXAMS.find((e) => e.id === examId) ||
    TELC_B1_OFFICIAL_EXAMS.find((e) => e.id === examId)
  );
}
