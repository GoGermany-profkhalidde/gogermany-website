import type { Lesen3Exercise } from '../types/exam';
import { B1_LESEN3_PART_A } from './b1Lesen3PartA';
import { B1_LESEN3_PART_B } from './b1Lesen3PartB';

export const B1_LESEN3_FULL: Lesen3Exercise[] = [
  ...B1_LESEN3_PART_A,
  ...B1_LESEN3_PART_B,
];
