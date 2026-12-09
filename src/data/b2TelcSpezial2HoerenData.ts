import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import { B2_TELC_SPEZIAL2_HOEREN_PART1 } from './b2TelcSpezial2HoerenPart1';
import { B2_TELC_SPEZIAL2_HOEREN_PART2 } from './b2TelcSpezial2HoerenPart2';
import { B2_TELC_SPEZIAL2_HOEREN_PART3 } from './b2TelcSpezial2HoerenPart3';

/**
 * Vollständige Hören-Teil-1-Sammlung für „⭐ B2 telc Spezial 2 -> Hören“.
 * Enthält alle 62 Original-Themen (01 Die Deutsche Lufthansa bis 62 Belegschaftsengpass):
 * - Themen 01–29: verknüpft mit den 29 Original-MP3s (/audio/01.mp3 bis /audio/29.mp3)
 *   + automatischem deutschem Nachrichtentext als Transkript & Sprachausgabe-Fallback
 * - Themen 30–62: automatische deutsche Sprachausgabe (de-DE) + Transkript nach „Abschicken“
 */
export const B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS: B2TelcSpezial2HoerenTopic[] = [
  ...B2_TELC_SPEZIAL2_HOEREN_PART1,
  ...B2_TELC_SPEZIAL2_HOEREN_PART2,
  ...B2_TELC_SPEZIAL2_HOEREN_PART3,
].sort((a, b) => a.topicNumber - b.topicNumber);

export function findB2TelcSpezial2HoerenTopicById(
  id: string
): B2TelcSpezial2HoerenTopic | undefined {
  return B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.find((t) => t.id === id);
}
