import type { TelcA2OfficialSet } from '../types/telcA2Official';
import { TELC_A2_OFFICIAL_PART_1 } from './telcA2OfficialPart1';
import { TELC_A2_OFFICIAL_PART_2 } from './telcA2OfficialPart2';
import { TELC_A2_OFFICIAL_PART_3 } from './telcA2OfficialPart3';
import { TELC_A2_OFFICIAL_PART_4 } from './telcA2OfficialPart4';
import { TELC_A2_OFFICIAL_PART_5 } from './telcA2OfficialPart5';
import { TELC_A2_OFFICIAL_PART_6 } from './telcA2OfficialPart6';
import { TELC_A2_OFFICIAL_PART_7 } from './telcA2OfficialPart7';
import { TELC_A2_OFFICIAL_PART_8 } from './telcA2OfficialPart8';
import { TELC_A2_OFFICIAL_PART_9 } from './telcA2OfficialPart9';
import { TELC_A2_OFFICIAL_PART_10 } from './telcA2OfficialPart10';
import { TELC_A2_OFFICIAL_PART_11 } from './telcA2OfficialPart11';
import { TELC_A2_OFFICIAL_PART_12 } from './telcA2OfficialPart12';

export const TELC_A2_OFFICIAL_SETS: readonly TelcA2OfficialSet[] = [
  ...TELC_A2_OFFICIAL_PART_1,
  ...TELC_A2_OFFICIAL_PART_2,
  ...TELC_A2_OFFICIAL_PART_3,
  ...TELC_A2_OFFICIAL_PART_4,
  ...TELC_A2_OFFICIAL_PART_5,
  ...TELC_A2_OFFICIAL_PART_6,
  ...TELC_A2_OFFICIAL_PART_7,
  ...TELC_A2_OFFICIAL_PART_8,
  ...TELC_A2_OFFICIAL_PART_9,
  ...TELC_A2_OFFICIAL_PART_10,
  ...TELC_A2_OFFICIAL_PART_11,
  ...TELC_A2_OFFICIAL_PART_12,
];

export function getTelcA2OfficialSetById(id: string): TelcA2OfficialSet | undefined {
  return TELC_A2_OFFICIAL_SETS.find((set) => set.id === id);
}

export function getTelcA2OfficialSetByNumber(num: number): TelcA2OfficialSet | undefined {
  return TELC_A2_OFFICIAL_SETS.find((set) => set.setNumber === num);
}
