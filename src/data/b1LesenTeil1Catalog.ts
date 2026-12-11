import type { B1LesenTeil1Exercise } from '../types/b1LesenTeil1';
import { B1_LESEN_TEIL1_PART1 } from './b1LesenTeil1Part1';
import { B1_LESEN_TEIL1_PART2 } from './b1LesenTeil1Part2';
import { B1_LESEN_TEIL1_PART3 } from './b1LesenTeil1Part3';

export const B1_LESEN_TEIL1_EXERCISES: readonly B1LesenTeil1Exercise[] = [
  ...B1_LESEN_TEIL1_PART1,
  ...B1_LESEN_TEIL1_PART2,
  ...B1_LESEN_TEIL1_PART3,
];

export const B1_LESEN_TEIL1_TOTAL = B1_LESEN_TEIL1_EXERCISES.length;
