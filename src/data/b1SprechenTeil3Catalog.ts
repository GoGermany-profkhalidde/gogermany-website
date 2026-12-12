import type { B1SprechenTeil3Task } from '../types/b1SprechenTeil3';
import { B1_SPRECHEN_TEIL3_PART1 } from './b1SprechenTeil3Part1';
import { B1_SPRECHEN_TEIL3_PART2 } from './b1SprechenTeil3Part2';
import { B1_SPRECHEN_TEIL3_PART3 } from './b1SprechenTeil3Part3';
import { B1_SPRECHEN_TEIL3_PART4 } from './b1SprechenTeil3Part4';

export const B1_SPRECHEN_TEIL3_TASKS: readonly B1SprechenTeil3Task[] = [
  ...B1_SPRECHEN_TEIL3_PART1,
  ...B1_SPRECHEN_TEIL3_PART2,
  ...B1_SPRECHEN_TEIL3_PART3,
  ...B1_SPRECHEN_TEIL3_PART4,
];

export const B1_SPRECHEN_TEIL3_TOTAL = B1_SPRECHEN_TEIL3_TASKS.length; // 55
