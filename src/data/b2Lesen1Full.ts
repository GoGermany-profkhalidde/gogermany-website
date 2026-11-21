import type { Lesen1Exercise } from '../types/exam';
import { buildB2Lesen1 } from './b2LesenHelpers';
import { B2_LESEN1_SEEDS_A } from './b2Lesen1PartA';
import { B2_LESEN1_SEEDS_B } from './b2Lesen1PartB';
import { B2_LESEN1_SEEDS_C } from './b2Lesen1PartC';

export const B2_LESEN1_FULL: Lesen1Exercise[] = [
  ...B2_LESEN1_SEEDS_A,
  ...B2_LESEN1_SEEDS_B,
  ...B2_LESEN1_SEEDS_C,
].map(buildB2Lesen1);
