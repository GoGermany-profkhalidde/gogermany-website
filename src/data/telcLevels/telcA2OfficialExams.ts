import type { TelcA2OfficialExam } from '../../types/telcLevels';
import { TELC_A2_EXAMS_PART_1 } from './telcA2ExamsPart1';
import { TELC_A2_EXAMS_PART_2 } from './telcA2ExamsPart2';
import { TELC_A2_EXPANSION_A } from './telcA2ExpansionA';
import { TELC_A2_EXPANSION_B } from './telcA2ExpansionB';
import { UPLOADED_TELC_A2_EXAM } from './telcUploadedJsonAdapter';

const EXISTING_A2_RENUMBERED: TelcA2OfficialExam[] = [
  ...TELC_A2_EXAMS_PART_1,
  ...TELC_A2_EXAMS_PART_2,
].map((exam, idx) => {
  const num = idx + 2;
  return {
    ...exam,
    id: `telc-a2-modell-${num}`,
    examNumber: num,
    label: `telc Deutsch A2 · Modellprüfung ${num}`,
    isFreeForGuests: false,
  };
});

export const TELC_A2_OFFICIAL_EXAMS: TelcA2OfficialExam[] = [
  UPLOADED_TELC_A2_EXAM,
  ...EXISTING_A2_RENUMBERED,
  ...TELC_A2_EXPANSION_A,
  ...TELC_A2_EXPANSION_B,
];

