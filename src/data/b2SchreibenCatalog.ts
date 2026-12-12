import type { B2SchreibenTopic } from '../types/b2Schreiben';
import { B2_SCHREIBEN_PART_1 } from './b2SchreibenPart1';
import { B2_SCHREIBEN_PART_2 } from './b2SchreibenPart2';
import { B2_SCHREIBEN_PART_3 } from './b2SchreibenPart3';
import { B2_SCHREIBEN_PART_4 } from './b2SchreibenPart4';

export const B2_SCHREIBEN_TOPICS: B2SchreibenTopic[] = [
  ...B2_SCHREIBEN_PART_1,
  ...B2_SCHREIBEN_PART_2,
  ...B2_SCHREIBEN_PART_3,
  ...B2_SCHREIBEN_PART_4,
];

export const B2_SCHREIBEN_TOTAL = B2_SCHREIBEN_TOPICS.length;

export const B2_SCHREIBEN_HAUPTTHEMEN_COUNT = B2_SCHREIBEN_TOPICS.filter(
  (t) => t.group === 'hauptthemen'
).length;

export const B2_SCHREIBEN_ZUSATZTHEMEN_COUNT = B2_SCHREIBEN_TOPICS.filter(
  (t) => t.group === 'zusatzthemen'
).length;
