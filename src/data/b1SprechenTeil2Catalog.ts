import type { B1SprechenTeil2Topic } from '../types/b1SprechenTeil2';
import { B1_SPRECHEN_TEIL2_PART1 } from './b1SprechenTeil2Part1';
import { B1_SPRECHEN_TEIL2_PART2 } from './b1SprechenTeil2Part2';
import { B1_SPRECHEN_TEIL2_PART3 } from './b1SprechenTeil2Part3';
import { B1_SPRECHEN_TEIL2_PART4 } from './b1SprechenTeil2Part4';

export const B1_SPRECHEN_TEIL2_TOPICS: readonly B1SprechenTeil2Topic[] = [
  ...B1_SPRECHEN_TEIL2_PART1,
  ...B1_SPRECHEN_TEIL2_PART2,
  ...B1_SPRECHEN_TEIL2_PART3,
  ...B1_SPRECHEN_TEIL2_PART4,
];

export const B1_SPRECHEN_TEIL2_TOTAL = B1_SPRECHEN_TEIL2_TOPICS.length; // 62
