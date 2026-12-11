import type { TelcA2OfficialSet } from '../types/telcA2Official';
import { TELC_A2_OFFICIAL_PART_1 } from './telcA2OfficialPart1';
import { TELC_A2_OFFICIAL_PART_2 } from './telcA2OfficialPart2';
import { TELC_A2_OFFICIAL_PART_3 } from './telcA2OfficialPart3';

export const TELC_A2_OFFICIAL_SETS: readonly TelcA2OfficialSet[] = [
  ...TELC_A2_OFFICIAL_PART_1,
  ...TELC_A2_OFFICIAL_PART_2,
  ...TELC_A2_OFFICIAL_PART_3,
];

export function getTelcA2OfficialSetById(id: string): TelcA2OfficialSet | undefined {
  return TELC_A2_OFFICIAL_SETS.find((set) => set.id === id);
}

export function getTelcA2OfficialSetByNumber(num: number): TelcA2OfficialSet | undefined {
  return TELC_A2_OFFICIAL_SETS.find((set) => set.setNumber === num);
}
