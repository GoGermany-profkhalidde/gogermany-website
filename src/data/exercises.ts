import { A1_EXERCISES } from './a1Exercises';
import { A1_HOEREN_FULL } from './a1HoerenFull';
import { A2_EXERCISES } from './a2Exercises';
import { A2_HOEREN_FULL } from './a2HoerenFull';
import { B1_EXERCISES } from './b1Exercises';
import { B1_HOEREN_FULL } from './b1HoerenFull';
import { B1_LESEN1_FULL } from './b1Lesen1Full';
import { B1_LESEN2_FULL } from './b1Lesen2Full';
import { B1_LESEN3_FULL } from './b1Lesen3Full';
import { B1_SB1_FULL } from './b1Sb1Full';
import { B1_SB2_FULL } from './b1Sb2Full';
import { B2_HOEREN_FULL } from './b2HoerenFull';
import { B2_LESEN1_FULL } from './b2Lesen1Full';
import { B2_LESEN2_FULL } from './b2Lesen2Full';
import { B2_LESEN3_FULL } from './b2Lesen3Full';
import { B2_SB1_FULL } from './b2Sb1Full';
import { B2_SB2_FULL } from './b2Sb2Full';
import {
  B2_SCHREIBEN_FULL,
  B2_SPRECHEN_FULL,
} from './b2SchreibenSprechenFull';
import { ADDITIONAL_LEVEL_TESTS } from './additionalLevelTests';
import { C1_EXERCISES } from './c1Exercises';
import { C1_HOEREN_FULL } from './c1HoerenFull';
import { C1_TOPICS_EXTRA } from './c1TopicsExtra';
import { EXTRA_EXERCISES } from './extraExercises';
import { GRAMMATIK_EXERCISES } from './grammatikData';
import { MODELLTEST_EXERCISES } from './modelltestsData';
import { TIPPS_EXERCISES } from './tippsData';
import type { Exercise } from '../types/exam';
import { getCanonicalExerciseImagePath } from '../utils/exerciseImageLogic';

const RAW_EXERCISES: Exercise[] = [
  ...A1_EXERCISES,
  ...A1_HOEREN_FULL,
  ...A2_EXERCISES,
  ...A2_HOEREN_FULL,
  ...B1_LESEN1_FULL,
  ...B1_LESEN2_FULL,
  ...B1_LESEN3_FULL,
  ...B1_SB1_FULL,
  ...B1_SB2_FULL,
  ...B1_HOEREN_FULL,
  ...B1_EXERCISES,
  ...B2_LESEN1_FULL,
  ...B2_LESEN2_FULL,
  ...B2_LESEN3_FULL,
  ...B2_SB1_FULL,
  ...B2_SB2_FULL,
  ...B2_HOEREN_FULL,
  ...B2_SCHREIBEN_FULL,
  ...B2_SPRECHEN_FULL,
  ...C1_HOEREN_FULL,
  ...C1_EXERCISES,
  ...C1_TOPICS_EXTRA,
  ...EXTRA_EXERCISES,
  ...ADDITIONAL_LEVEL_TESTS,
  ...GRAMMATIK_EXERCISES,
  ...TIPPS_EXERCISES,
  ...MODELLTEST_EXERCISES,
];

function extractExerciseTopicHint(exercise: Exercise): string {
  if ('topic' in exercise && typeof exercise.topic === 'string') {
    return exercise.topic;
  }
  if ('subtitle' in exercise && typeof exercise.subtitle === 'string') {
    return exercise.subtitle;
  }
  return '';
}

export const ALL_EXERCISES: Exercise[] = RAW_EXERCISES.map((exercise) => ({
  ...exercise,
  image:
    exercise.image ??
    getCanonicalExerciseImagePath(
      exercise.id,
      exercise.title,
      extractExerciseTopicHint(exercise),
      exercise.category
    ),
}));
