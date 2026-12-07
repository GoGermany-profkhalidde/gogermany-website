import type { TelcB1OfficialExam } from '../../types/telcLevels';
import { TELC_B1_EXAMS_PART_1 } from './telcB1ExamsPart1';
import { TELC_B1_EXAMS_PART_2 } from './telcB1ExamsPart2';
import { TELC_B1_EXPANSION_1 } from './telcB1Expansion1';
import { TELC_B1_EXPANSION_2 } from './telcB1Expansion2';
import { TELC_B1_EXPANSION_3 } from './telcB1Expansion3';
import { TELC_B1_EXPANSION_4 } from './telcB1Expansion4';
import { UPLOADED_TELC_B1_EXAM } from './telcUploadedJsonAdapter';

const EXISTING_B1_RENUMBERED: TelcB1OfficialExam[] = [
  ...TELC_B1_EXAMS_PART_1,
  ...TELC_B1_EXAMS_PART_2,
].map((exam, idx) => {
  const num = idx + 2;
  return {
    ...exam,
    id: `telc-b1-modell-${num}`,
    examNumber: num,
    label: `telc Deutsch B1 · Modellprüfung ${num}`,
    isFreeForGuests: false,
  };
});

export const TELC_B1_OFFICIAL_EXAMS: TelcB1OfficialExam[] = [
  UPLOADED_TELC_B1_EXAM,
  ...EXISTING_B1_RENUMBERED,
  ...TELC_B1_EXPANSION_1,
  ...TELC_B1_EXPANSION_2,
  ...TELC_B1_EXPANSION_3,
  ...TELC_B1_EXPANSION_4,
];

