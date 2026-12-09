import type { B2TelcSpezial2Topic } from '../types/b2TelcSpezial2';
import { B2_TELC_SPEZIAL2_PART1_TOPICS } from './b2TelcSpezial2Part1';
import {
  B2_TELC_SPEZIAL2_PART2_TOPICS,
  B2_TELC_SPEZIAL2_TOPIC08_SB2,
} from './b2TelcSpezial2Part2';

import {
  B2_TELC_SPEZIAL2_PART3_TOPICS,
  B2_TELC_SPEZIAL2_TOPIC16_COMPLETION,
} from './b2TelcSpezial2Part3';
import {
  B2_TELC_SPEZIAL2_PART4_TOPICS,
  B2_TELC_SPEZIAL2_TOPIC25_COMPLETION,
} from './b2TelcSpezial2Part4';
import {
  B2_TELC_SPEZIAL2_PART5_TOPICS,
  B2_TELC_SPEZIAL2_TOPIC33_COMPLETION,
} from './b2TelcSpezial2Part5';
import { B2_TELC_SPEZIAL2_PART6_TOPICS } from './b2TelcSpezial2Part6';

/**
 * Aggregierte Themen-Sammlung für „B2 telc Spezial 2“ (6-teilige Sammlung · Komplett).
 * Vollständig importiert: Teil 1–6 (alle 71 Themen-Sets: 01 Batata – 71 Sprachwandel),
 * vollständig abgeglichen mit dem offiziellen Antwortschlüssel (Seiten 501–525).
 */
export const B2_TELC_SPEZIAL2_ALL_TOPICS: B2TelcSpezial2Topic[] = [
  ...B2_TELC_SPEZIAL2_PART1_TOPICS.map((topic) =>
    topic.code === '08' && !topic.sprachbausteine2
      ? { ...topic, sprachbausteine2: B2_TELC_SPEZIAL2_TOPIC08_SB2 }
      : topic
  ),
  ...B2_TELC_SPEZIAL2_PART2_TOPICS.map((topic) =>
    topic.code === '16'
      ? {
          ...topic,
          ...B2_TELC_SPEZIAL2_TOPIC16_COMPLETION,
          subtitleAr: 'هواتف الأطفال والميديا · مليونيرات الإنترنت · البرنامج التلفزيوني · الجري',
        }
      : topic
  ),
  ...B2_TELC_SPEZIAL2_PART3_TOPICS.map((topic) =>
    topic.code === '25'
      ? {
          ...topic,
          ...B2_TELC_SPEZIAL2_TOPIC25_COMPLETION,
          subtitleAr: 'الترامبولين والأمان · صانع الدمى · فعاليات الثقافة · دعوة شتاير · المنتجات العضوية',
        }
      : topic
  ),
  ...B2_TELC_SPEZIAL2_PART4_TOPICS.map((topic) =>
    topic.code === '33'
      ? {
          ...topic,
          ...B2_TELC_SPEZIAL2_TOPIC33_COMPLETION,
          subtitleAr: 'الحمامات والسبا · السفر مع الأطفال · إعلانات العروض · دانييلا · التطوع في ألمانيا',
        }
      : topic
  ),
  ...B2_TELC_SPEZIAL2_PART5_TOPICS,
  ...B2_TELC_SPEZIAL2_PART6_TOPICS,
];

export function findB2TelcSpezial2TopicById(
  id: string
): B2TelcSpezial2Topic | undefined {
  return B2_TELC_SPEZIAL2_ALL_TOPICS.find((t) => t.id === id);
}
