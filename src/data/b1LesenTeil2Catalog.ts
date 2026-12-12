import type { B1LesenTeil2Exercise } from '../types/b1LesenTeil2';
import { B1_LESEN_TEIL2_PART1 } from './b1LesenTeil2Part1';
import { B1_LESEN_TEIL2_PART2 } from './b1LesenTeil2Part2';
import { B1_LESEN_TEIL2_PART3 } from './b1LesenTeil2Part3';

export const B1_LESEN_TEIL2_EXERCISES: readonly B1LesenTeil2Exercise[] = [
  ...B1_LESEN_TEIL2_PART1,
  ...B1_LESEN_TEIL2_PART2,
  ...B1_LESEN_TEIL2_PART3,
];

export const B1_LESEN_TEIL2_TOTAL = B1_LESEN_TEIL2_EXERCISES.length;
