import type { TelcA1OfficialExam } from '../../types/telcLevels';
import { TELC_A1_EXAMS_PART_1 } from './telcA1ExamsPart1';
import { TELC_A1_EXAMS_PART_2 } from './telcA1ExamsPart2';
import { TELC_A1_EXPANSION_A } from './telcA1ExpansionA';
import { TELC_A1_EXPANSION_B } from './telcA1ExpansionB';
import { UPLOADED_TELC_A1_EXAM } from './telcUploadedJsonAdapter';

const EXISTING_A1_RENUMBERED: TelcA1OfficialExam[] = [
  ...TELC_A1_EXAMS_PART_1,
  ...TELC_A1_EXAMS_PART_2,
].map((exam, idx) => {
  const num = idx + 2;
  return {
    ...exam,
    id: `telc-a1-modell-${num}`,
    examNumber: num,
    label: `telc Deutsch A1 · Modellprüfung ${num}`,
    isFreeForGuests: false,
  };
});

export const TELC_A1_OFFICIAL_EXAMS: TelcA1OfficialExam[] = [
  UPLOADED_TELC_A1_EXAM,
  ...EXISTING_A1_RENUMBERED,
  ...TELC_A1_EXPANSION_A,
  ...TELC_A1_EXPANSION_B,
];

