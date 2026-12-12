import type { B1LesenTeil3Exercise } from '../types/b1LesenTeil3';
import { B1_LESEN_TEIL3_PART1 } from './b1LesenTeil3Part1';
import { B1_LESEN_TEIL3_PART2 } from './b1LesenTeil3Part2';
import { B1_LESEN_TEIL3_PART3 } from './b1LesenTeil3Part3';

export const B1_LESEN_TEIL3_EXERCISES: readonly B1LesenTeil3Exercise[] = [
  ...B1_LESEN_TEIL3_PART1,
  ...B1_LESEN_TEIL3_PART2,
  ...B1_LESEN_TEIL3_PART3,
];

export const B1_LESEN_TEIL3_TOTAL = B1_LESEN_TEIL3_EXERCISES.length; // 21

export function getB1LesenTeil3ById(
  id: string
): B1LesenTeil3Exercise | undefined {
  return B1_LESEN_TEIL3_EXERCISES.find((ex) => ex.id === id);
}
