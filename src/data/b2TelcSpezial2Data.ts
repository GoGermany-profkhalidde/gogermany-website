import type { B2TelcSpezial2Topic } from '../types/b2TelcSpezial2';
import { B2_TELC_SPEZIAL2_PART1_TOPICS } from './b2TelcSpezial2Part1';
import {
  B2_TELC_SPEZIAL2_PART2_TOPICS,
  B2_TELC_SPEZIAL2_TOPIC08_SB2,
} from './b2TelcSpezial2Part2';

/**
 * Aggregierte Themen-Sammlung für „B2 telc Spezial 2“ (6-teilige Sammlung).
 * Aktuell importiert: Teil 1–2 (Themen 01 Batata – 16 Kindertelefon).
 * Weitere Teile (Teil 3–6) werden hier nahtlos fortlaufend angehängt.
 */
export const B2_TELC_SPEZIAL2_ALL_TOPICS: B2TelcSpezial2Topic[] = [
  ...B2_TELC_SPEZIAL2_PART1_TOPICS.map((topic) =>
    topic.code === '08' && !topic.sprachbausteine2
      ? { ...topic, sprachbausteine2: B2_TELC_SPEZIAL2_TOPIC08_SB2 }
      : topic
  ),
  ...B2_TELC_SPEZIAL2_PART2_TOPICS,
];

export function findB2TelcSpezial2TopicById(
  id: string
): B2TelcSpezial2Topic | undefined {
  return B2_TELC_SPEZIAL2_ALL_TOPICS.find((t) => t.id === id);
}
