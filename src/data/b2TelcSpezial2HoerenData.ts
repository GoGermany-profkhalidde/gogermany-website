import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import { B2_TELC_SPEZIAL2_HOEREN_PART1 } from './b2TelcSpezial2HoerenPart1';
import { B2_TELC_SPEZIAL2_HOEREN_PART2 } from './b2TelcSpezial2HoerenPart2';
import { B2_TELC_SPEZIAL2_HOEREN_PART3 } from './b2TelcSpezial2HoerenPart3';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART1 } from './b2TelcSpezial2HoerenTeil2Part1';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART2 } from './b2TelcSpezial2HoerenTeil2Part2';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART3 } from './b2TelcSpezial2HoerenTeil2Part3';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART4 } from './b2TelcSpezial2HoerenTeil2Part4';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART5 } from './b2TelcSpezial2HoerenTeil2Part5';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART6 } from './b2TelcSpezial2HoerenTeil2Part6';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART1 } from './b2TelcSpezial2HoerenTeil3Part1';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART2 } from './b2TelcSpezial2HoerenTeil3Part2';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART3 } from './b2TelcSpezial2HoerenTeil3Part3';
import { B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART4 } from './b2TelcSpezial2HoerenTeil3Part4';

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

/**
 * Vollständige Hören-Teil-2-Sammlung (PDF-Teil 2 & 3 · Rundfunk-Interviews · Aussagen 46–55)
 * für „⭐ B2 telc Spezial 2 -> Hören Teil 2“.
 * Enthält alle 73 Original-Themen (01 Matthias bis 73 Tarek · Komplett):
 * - Deutsches Radio-Interview (Moderator/in & Gast) über deutsche Sprachausgabe (de-DE)
 *   sowie automatische Erkennung optionaler Original-MP3s (/audio/teil2/01.mp3 ..)
 * - Transkript mit Belegstellen [46]–[55] & DE/AR-Begründungen erst nach „Abschicken“
 */
export const B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS: B2TelcSpezial2HoerenTopic[] = [
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART1,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART2,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART3,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART4,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART5,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART6,
].sort((a, b) => a.topicNumber - b.topicNumber);

/**
 * Vollständige Hören-Teil-3-Sammlung (PDF-Teil 4 · 5 kurze Durchsagen/Ansagen · Aussagen 56–60)
 * für „⭐ B2 telc Spezial 2 -> Hören Teil 3“.
 * Enthält alle 56 Original-Themen (01 Telefon bis 56 In Raum C23 · Komplett):
 * - 5 realistische Alltagsdurchsagen/Anrufbeantworter-Texte über deutsche Sprachausgabe (de-DE)
 *   sowie automatische Erkennung optionaler Original-MP3s (/audio/teil3/01.mp3 ..)
 * - Transkript mit Belegstellen [56]–[60] & DE/AR-Begründungen erst nach „Abschicken“
 */
export const B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS: B2TelcSpezial2HoerenTopic[] = [
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART1,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART2,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART3,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL3_PART4,
].sort((a, b) => a.topicNumber - b.topicNumber);

/**
 * Komplette Hörverstehen-Sammlung in „⭐ B2 telc Spezial 2“:
 * 62 (Teil 1) + 73 (Teil 2) + 56 (Teil 3) = 191 Hör-Übungen.
 */
export const B2_TELC_SPEZIAL2_HOEREN_COMPLETE_ALL_TOPICS: B2TelcSpezial2HoerenTopic[] = [
  ...B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS,
  ...B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS,
];

export function findB2TelcSpezial2HoerenTopicById(
  id: string
): B2TelcSpezial2HoerenTopic | undefined {
  return (
    B2_TELC_SPEZIAL2_HOEREN_ALL_TOPICS.find((t) => t.id === id) ??
    B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS.find((t) => t.id === id) ??
    B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS.find((t) => t.id === id)
  );
}

export function findB2TelcSpezial2HoerenTeil2TopicById(
  id: string
): B2TelcSpezial2HoerenTopic | undefined {
  return B2_TELC_SPEZIAL2_HOEREN_TEIL2_ALL_TOPICS.find((t) => t.id === id);
}

export function findB2TelcSpezial2HoerenTeil3TopicById(
  id: string
): B2TelcSpezial2HoerenTopic | undefined {
  return B2_TELC_SPEZIAL2_HOEREN_TEIL3_ALL_TOPICS.find((t) => t.id === id);
}
