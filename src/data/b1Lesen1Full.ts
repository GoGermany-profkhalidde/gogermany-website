import type { Lesen1Exercise } from '../types/exam';
import { B1_LESEN1_PART_A } from './b1Lesen1PartA';
import { B1_LESEN1_PART_B } from './b1Lesen1PartB';

export const B1_LESEN1_FULL: Lesen1Exercise[] = [
  ...B1_LESEN1_PART_A,
  ...B1_LESEN1_PART_B,
];
