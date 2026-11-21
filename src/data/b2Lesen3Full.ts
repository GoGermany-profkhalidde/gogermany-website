import type { Lesen3Exercise } from '../types/exam';
import { B2_LESEN3_PART_A } from './b2Lesen3PartA';
import { B2_LESEN3_PART_B } from './b2Lesen3PartB';
import { B2_LESEN3_PART_C } from './b2Lesen3PartC';

export const B2_LESEN3_FULL: Lesen3Exercise[] = [
  ...B2_LESEN3_PART_A,
  ...B2_LESEN3_PART_B,
  ...B2_LESEN3_PART_C,
];
