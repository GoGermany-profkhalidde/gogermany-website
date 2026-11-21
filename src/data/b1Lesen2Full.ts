import type { Lesen2Exercise } from '../types/exam';
import { B1_LESEN2_PART_A } from './b1Lesen2PartA';
import { B1_LESEN2_PART_B } from './b1Lesen2PartB';

export const B1_LESEN2_FULL: Lesen2Exercise[] = [
  ...B1_LESEN2_PART_A,
  ...B1_LESEN2_PART_B,
];
