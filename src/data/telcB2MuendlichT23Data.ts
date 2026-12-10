import type { TelcB2MuendlichT23Topic } from '../types/telcB2MuendlichT23';
import { TELC_B2_MUENDLICH_T23_PART1 } from './telcB2MuendlichT23Part1';
import { TELC_B2_MUENDLICH_T23_PART2 } from './telcB2MuendlichT23Part2';
import { TELC_B2_MUENDLICH_T23_PART3 } from './telcB2MuendlichT23Part3';
import { TELC_B2_MUENDLICH_T23_PART4 } from './telcB2MuendlichT23Part4';
import { TELC_B2_MUENDLICH_T23_PART5 } from './telcB2MuendlichT23Part5';

export const TELC_B2_MUENDLICH_T23_ALL_TOPICS: TelcB2MuendlichT23Topic[] = [
  ...TELC_B2_MUENDLICH_T23_PART1,
  ...TELC_B2_MUENDLICH_T23_PART2,
  ...TELC_B2_MUENDLICH_T23_PART3,
  ...TELC_B2_MUENDLICH_T23_PART4,
  ...TELC_B2_MUENDLICH_T23_PART5,
];

export function findTelcB2MuendlichT23TopicById(
  id: string
): TelcB2MuendlichT23Topic | undefined {
  return TELC_B2_MUENDLICH_T23_ALL_TOPICS.find((t) => t.id === id);
}
