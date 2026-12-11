import type { B1TelcSpezialSet } from '../types/b1TelcSpezial';
import { B1_TELC_SPEZIAL_PART_1 } from './b1TelcSpezialPart1';
import { B1_TELC_SPEZIAL_PART_2 } from './b1TelcSpezialPart2';
import { B1_TELC_SPEZIAL_PART_3 } from './b1TelcSpezialPart3';

/**
 * Planned full target size for ⭐ B1 telc Spezial (Teil 1–4 · 20 Prüfungssets).
 * Sets 01–05 are integrated first; Sets 06–10, 11–15, 16–20 append cleanly here.
 */
export const B1_TELC_SPEZIAL_TARGET_TOTAL = 20;

export const B1_TELC_SPEZIAL_SETS: B1TelcSpezialSet[] = [
  ...B1_TELC_SPEZIAL_PART_1,
  ...B1_TELC_SPEZIAL_PART_2,
  ...B1_TELC_SPEZIAL_PART_3,
];
