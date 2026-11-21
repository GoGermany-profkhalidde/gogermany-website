import type { Lesen2Exercise } from '../types/exam';
import { buildB2Lesen2 } from './b2LesenHelpers';
import { B2_LESEN2_SEEDS_A } from './b2Lesen2PartA';
import { B2_LESEN2_SEEDS_B } from './b2Lesen2PartB';
import { B2_LESEN2_SEEDS_C } from './b2Lesen2PartC';

export const B2_LESEN2_FULL: Lesen2Exercise[] = [
  ...B2_LESEN2_SEEDS_A,
  ...B2_LESEN2_SEEDS_B,
  ...B2_LESEN2_SEEDS_C,
].map(buildB2Lesen2);
